#!/usr/bin/env python3
"""Open the sources of chosen cards and check that the cards' words are really on those pages.

Needs the internet, so it is not part of ``check.py``. Run it when cards are looked at again:

    python scripts/check_sources.py --due                         cards that are due today
    python scripts/check_sources.py --card "ux > 카드 이름"
    python scripts/check_sources.py --card "ux > 카드 이름" --find "grid|column"
    python scripts/check_sources.py --url "https://..." --find "grid|column"     before a card is written
    python scripts/check_sources.py --law "개인정보 보호법 시행령" --find "제30조"     the version in force, and its address
    python scripts/check_sources.py --card "..." --page "https://doi.org/...=paper.pdf"     a paper read elsewhere
    python scripts/check_sources.py --card "..." --pages pages.txt     several of them, one a line

Fails on a page that cannot be read, a foreign quote that is not on the card's pages, and a mistake
in the evidence table (``--evidence``), and an update date on a card that is later than the one the page shows. Numbers, code and Korean quotes are only listed: a page may
write 3 as "three", and a card also puts its own Korean words in quotation marks.
It also lists the evidence sentences that carry a condition or a hedge, because a card easily drops those.
It finds words, not meaning: whether a sentence supports the claim is for the reader to decide.
Saved page texts are data from outside; read them, never run them.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import csv
import gzip
import hashlib
import html
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
import zipfile
from datetime import date, timedelta
from pathlib import Path
from typing import Any, Iterable, NamedTuple

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))
from build_dictionary_html import build_payload  # noqa: E402
from check_card_care import due_cards, load_all, today_in_korea  # noqa: E402

SAVE_REL = Path(".scratch/card-sources")
EVIDENCE_COLUMNS = ["카드", "주장", "원문문장", "주소"]
DEFINITION = "정의"
NEAR = (6, 15)  # a passage is worth showing when a third of the sentence is there in one piece, within these limits
MIN_PAGE = 300  # shorter than this is an empty shell or an error page
THIN = "본문이 거의 없음"
UNREADABLE = "열지 못함: "
REFUSED = f"{UNREADABLE}HTTP Error 403"
KFTC_NOTICE = "https://www.ftc.go.kr/www/selectBbsNttView.do"  # a notice whose text is in the attached files
PMC_PAPER_RE = re.compile(r"https://pmc\.ncbi\.nlm\.nih\.gov/articles/(PMC\d+)")
BROWSER_SITES = ("https://m3.material.io/", "https://m2.material.io/")
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0",
    "Accept": "text/html,application/xhtml+xml,*/*",
    "Accept-Language": "en-US,en;q=0.9,ko;q=0.8",
}
GONE_RE = re.compile(r"page (?:cannot|can't|could not) be found|page not found|404 not found|페이지를 찾을 수 없", re.I)
# What a site shows a program in place of the page. Only looked for on short pages: an article may be about these words.
BLOCKED_RE = re.compile(
    r"making sure you(?:'|’)re not a bot|unusual traffic detected|there was a problem providing the content you requested"
    r"|checking your browser|just a moment\.\.\.|verify(?:ing)? (?:that )?you are (?:a )?human|enable javascript and cookies to continue", re.I
)
BLOCKED_PAGE = 3000
LAW_PAGE = "https://www.law.go.kr/법령/"
LINK_RE = re.compile(r"\]\(https?://[^)\s]+\)")
WRITTEN_DATE_RE = re.compile(r"20\d\d년(?: ?\d{1,2}월)?(?: ?\d{1,2}일)?|20\d\d-\d\d-\d\d")
QUOTE_RE = re.compile(r'"([^"\n]{8,})"|“([^”\n]{8,})”')
HEDGE_RE = re.compile(
    r"바람직|수(?:도)? 있|다만|원칙적|권고|필요가 있|노력해야"
    r"|\b(?:may|might|could|typically|usually|often|generally|unless|except|recommend\w*)\b", re.I
)
# The date a reader sees after "Last updated on" and the like, and the date a card gives for a source (not the day we looked).
MONTHS = ("jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec")
SHOWN_DATE_RE = re.compile(
    r"(?:last (?:updated|modified)|date:\s*updated|page was last modified)(?:\s+on)?[\s:]*"
    r"(?:(?P<iso>20\d\d-\d\d-\d\d)|(?P<month>[a-z]{3})[a-z]*\.? (?P<day>\d{1,2}),? (?P<year>20\d\d)"
    r"|(?P<day2>\d{1,2}) (?P<month2>[a-z]{3})[a-z]*\.?,? (?P<year2>20\d\d))", re.I
)
CARD_DATE_RE = re.compile(r"\]\((https?://[^)\s]+)\)\([^)]*?(20\d\d)년 (\d{1,2})월 (\d{1,2})일(?:\)| 갱신| 수정본)")
NUMBER_RE = re.compile(r"(?<![\w.,-])\d[\d,]*(?:\.\d+)?")


class Page(NamedTuple):
    text: str
    final_url: str
    problem: str  # empty when the page was read


def squeeze(text: str) -> str:
    """Letters and digits only, so line breaks, curly quotes and dashes cannot hide a match."""
    return re.sub(r"[\W_]", "", text.lower())


def page_url(url: str) -> str:
    return url.split("#")[0]


def reading_url(url: str) -> str:
    """The address that holds the text: Apple pages are drawn from JSON, GitHub files have a raw address,
    and Korean law and notice pages (law.go.kr) load their articles from a second address; a law also needs its date in force (efYd)."""
    if found := re.match(r"https://developer\.apple\.com/(design|documentation)/([^?#]+)", url):
        return f"https://developer.apple.com/tutorials/data/{found[1]}/{found[2].rstrip('/').lower()}.json"
    if found := re.match(r"https://github\.com/([^/]+/[^/]+)/blob/([^?#]+)", url):
        return f"https://raw.githubusercontent.com/{found[1]}/{found[2]}"
    if re.match(r"https://www\.law\.go\.kr/LSW/lsInfoP\.do\?lsiSeq=\d+&efYd=\d{8}$", url):
        return url.replace("lsInfoP.do", "lsInfoR.do")
    if re.match(r"https://www\.law\.go\.kr/LSW/admRulInfoP\.do\?admRulSeq=\d+$", url):
        return url.replace("admRulInfoP.do", "admRulLsInfoR.do")
    return url


def html_text(source: str) -> str:
    source = re.sub(r"(?is)<(script|style|svg|head)\b.*?</\1>", "", source)
    source = re.sub(r"(?i)<(?:/p|/li|/h\d|br|/tr|/div|/pre)[^>]*>", "\n", source)
    text = html.unescape(re.sub(r"<[^>]+>", "", source))
    return re.sub(r"\n\s*\n+", "\n", re.sub(r"[ \t]+", " ", text))


def apple_text(node: Any) -> str:
    """The words of an Apple documentation JSON, in reading order."""
    if isinstance(node, list):
        return "".join(map(apple_text, node))
    if not isinstance(node, dict):
        return ""
    kind = node.get("type")
    if kind == "text":
        return node.get("text", "")
    if kind == "codeVoice":
        return node.get("code", "")
    if kind == "heading":
        return f"\n{node.get('text', '')}\n"
    inside = "".join(apple_text(value) for name, value in node.items() if name != "references")
    return inside + ("\n" if kind in ("paragraph", "row") else "")


def find_browser() -> str | None:
    folders = [os.environ[name] for name in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA") if os.environ.get(name)]
    places = [os.environ.get("CHROME_PATH", "")]
    places += [f"{folder}/Google/Chrome/Application/chrome.exe" for folder in folders]
    places += [f"{folder}/Microsoft/Edge/Application/msedge.exe" for folder in folders]
    places += ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"]
    return next((place for place in places if place and Path(place).is_file()), None)


def read_with_browser(url: str) -> str:
    browser = find_browser()
    if not browser:
        raise OSError("크롬이 없음(CHROME_PATH로 알려 준다)")
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        done = subprocess.run(
            [browser, "--headless=new", "--disable-gpu", f"--user-data-dir={profile}",
             "--virtual-time-budget=20000", "--dump-dom", url],
            capture_output=True, timeout=120,
        )
    return html_text(done.stdout.decode("utf-8", "replace"))


def pdf_text(raw: bytes) -> str:
    if not shutil.which("pdftotext"):
        raise OSError("PDF라서 pdftotext가 있어야 읽음")
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / "page.pdf"
        path.write_bytes(raw)
        done = subprocess.run(["pdftotext", "-enc", "UTF-8", str(path), "-"], capture_output=True, timeout=120)
    return done.stdout.decode("utf-8", "replace")


def hwpx_text(raw: bytes) -> str:
    """The words of a Hangul document (.hwpx), which is a zip of XML, one paragraph a line."""
    lines = []
    with zipfile.ZipFile(io.BytesIO(raw)) as document:
        sections = [name for name in document.namelist() if re.search(r"section\d+\.xml$", name)]
        for name in sorted(sections, key=lambda name: int(re.findall(r"\d+", name)[-1])):
            for paragraph in document.read(name).decode("utf-8").split("</hp:p>"):
                words = "".join(re.findall(r"(?s)<hp:t(?: [^>]*)?(?<!/)>(.*?)</hp:t>", paragraph))
                lines.append(html.unescape(re.sub(r"<[^>]+>", "", words)).strip())
    return "\n".join(filter(None, lines))


def attached_hwpx(source: str, url: str) -> list[str]:
    """Addresses of the Hangul documents attached to a Fair Trade Commission notice."""
    links = re.findall(r'(?s)<a href="([^"]*downloadBbsFile\.do\?[^"]+)"[^>]*>([^<]*)', source)
    return [urllib.parse.urljoin(url, html.unescape(link)) for link, name in links if ".hwpx" in name]


def download(address: str) -> tuple[bytes, str]:
    with urllib.request.urlopen(urllib.request.Request(address, headers=HEADERS), timeout=60) as answer:
        raw, final = answer.read(), answer.url
    return (gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw), final


def fetch(url: str) -> Page:
    """Read a page plainly. One that came back empty or refused is read again: a PMC paper from Europe PMC, then any page in Chrome."""
    page = fetch_plain(url)
    if url.startswith(BROWSER_SITES) or not page.problem.startswith((THIN, REFUSED)):
        return page
    if paper := PMC_PAPER_RE.match(url):
        full = fetch_plain(f"https://www.ebi.ac.uk/europepmc/webservices/rest/{paper[1]}/fullTextXML")
        if not full.problem:
            return Page(full.text, url, "")
    try:
        text = read_with_browser(url)
    except (OSError, subprocess.SubprocessError):
        return page
    return page if page_problem(text) else Page(text, url, "")


def fetch_plain(url: str) -> Page:
    try:
        if url.startswith(BROWSER_SITES):
            text, final = read_with_browser(url), url
        else:
            address = reading_url(url)
            raw, final = download(address)
            if raw[:4] == b"%PDF":
                text = pdf_text(raw)
            else:
                text = source = raw.decode("utf-8", "replace")
                if address.startswith("https://developer.apple.com/tutorials/data/"):
                    text = apple_text(json.loads(text))
                elif not address.startswith("https://raw.githubusercontent.com/") and "<" in text[:800]:
                    text = html_text(text)
                if address.startswith(KFTC_NOTICE):
                    text = "\n".join([text] + [hwpx_text(download(file)[0]) for file in attached_hwpx(source, address)])
            final = url if final == address else final
    except (OSError, ValueError, zipfile.BadZipFile, subprocess.SubprocessError) as error:
        return Page("", url, f"{UNREADABLE}{str(error)[:100]}")
    return Page(text, final, page_problem(text))


def page_problem(text: str) -> str:
    if len(text.strip()) < MIN_PAGE:
        return f"{THIN}({len(text.strip())}자)"
    if GONE_RE.search(text[:3000]):
        return "없는 쪽이라고 나옴"
    if len(text) < BLOCKED_PAGE and BLOCKED_RE.search(text):
        return f"{UNREADABLE}사이트가 자동 읽기를 막음"
    return ""


def law_url(name: str) -> str:
    """The address of the version of a law or decree in force today. Its page is named after it, without spaces, and hides the number."""
    source = download(LAW_PAGE.replace("법령", urllib.parse.quote("법령")) + urllib.parse.quote(re.sub(r"\s", "", name)))[0].decode("utf-8", "replace")
    values = dict(re.findall(r'<input type="hidden" id="(frm_lsiSeq|frm_efYd|lsNm)"[^>]*value="([^"]+)"', source))
    if len(values) < 3 or squeeze(html.unescape(values["lsNm"])) != squeeze(name):
        raise ValueError(f"그 이름의 법령이 없음: {name}")
    return f"https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq={values['frm_lsiSeq']}&efYd={values['frm_efYd']}"


def full_name(name: str, cards: Iterable[str]) -> str:
    """A card may be named without the English part in brackets when only one card fits."""
    fits = [card for card in cards if card.startswith(f"{name} (")]
    return fits[0] if name not in cards and len(fits) == 1 else name


def is_korean(text: str) -> bool:
    return len(re.findall(r"[가-힣]", text)) > len(text) * 0.1


def card_words(entry: dict[str, Any]) -> str:
    """The card's own words about its sources, without link addresses and the dates we wrote ourselves."""
    text = f"{entry['fields'].get('실무 기준', '')}\n{entry.get('notes') or ''}"
    return WRITTEN_DATE_RE.sub(" ", LINK_RE.sub("]", text))


def missing_quotes(words: str, texts: list[str]) -> list[str]:
    """Quotes on none of the pages. A Korean quote of a foreign page is a translation and cannot be compared."""
    pages = [squeeze(text) for text in texts]
    any_korean = any(map(is_korean, texts))
    missing = []
    for found in QUOTE_RE.finditer(words):
        quote = found[1] or found[2]
        if is_korean(quote) and not any_korean:
            continue
        parts = [squeeze(part) for part in re.split(r"…|\.\.\.", quote)]
        if not any(all(part in page for part in parts) for page in pages):
            missing.append(quote)
    return missing


def nearest(sentence: str, texts: list[str]) -> str:
    """Where a page comes closest to a sentence it does not have: the longest part of it that is there, and what is around it.
    A page number or a footer in the middle of a PDF sentence shows up this way."""
    wanted, best, place, source = squeeze(sentence), 0, 0, ""
    for text in texts:
        page, start = squeeze(text), 0
        for end in range(1, len(wanted) + 1):
            if (at := page.find(wanted[start:end])) < 0:
                start += 1  # only a longer part than the best one matters, so the window never shrinks
            elif end - start > best:
                best, place, source = end - start, max(0, at - start), text  # where the whole sentence would begin
    fewest, most = NEAR
    if best < min(most, max(fewest, len(wanted) // 3)):
        return ""
    letters = [index for index, letter in enumerate(source) if squeeze(letter)]
    begin = letters[place]
    while begin and not source[begin - 1].isspace():
        begin -= 1
    return " ".join(source[begin:begin + len(sentence) + 80].split())


def not_found(sentence: str, texts: list[str]) -> str:
    passage = nearest(sentence, texts)
    return f"{sentence} | 가장 비슷한 대목: {passage}" if passage else sentence


def missing_details(words: str, texts: list[str]) -> list[str]:
    """Code and numbers on none of the pages."""
    page = "\n".join(texts)
    squeezed = re.sub(r"\s", "", page.lower())
    numbers = {number.replace(",", "") for number in NUMBER_RE.findall(page)}
    codes = [code for code in re.findall(r"`([^`\n]+)`", words) if re.sub(r"\s", "", code.lower()) not in squeezed]
    plain = re.sub(r"`[^`\n]*`", " ", words)
    found = [number for number in NUMBER_RE.findall(plain) if number.replace(",", "") not in numbers]
    return list(dict.fromkeys([f"`{code}`" for code in codes] + found))


def shown_date(text: str) -> date | None:
    """The newest update date the page shows its readers. Dates hidden in the page's head are not read."""
    found = []
    for match in SHOWN_DATE_RE.finditer(text):
        part = match.groupdict()
        try:
            if part["iso"]:
                found.append(date.fromisoformat(part["iso"]))
            else:
                month = (part["month"] or part["month2"]).lower()
                found.append(date(int(part["year"] or part["year2"]), MONTHS.index(month) + 1, int(part["day"] or part["day2"])))
        except ValueError:
            continue
    return max(found, default=None)


def date_gaps(entry: dict[str, Any], pages: dict[str, Page]) -> tuple[list[str], list[str]]:
    """Update dates on the card that are later than the page's own (wrong), and earlier (the page changed since).
    One day apart is the same date in another time zone."""
    wrong, changed = [], []
    for url, *parts in CARD_DATE_RE.findall(entry["fields"].get("실무 기준", "")):
        page = pages.get(page_url(url))
        shown = shown_date(page.text) if page and not page.problem else None
        if not shown:
            continue
        written = date(*map(int, parts))
        line = f"{url}: 카드 {written}, 원문 쪽 {shown}"
        if written - shown > timedelta(days=1):
            wrong.append(line)
        elif shown - written > timedelta(days=1):
            changed.append(line)
    return wrong, changed


def given_page(value: str, folder: Path = Path()) -> tuple[str, Page]:
    """A page saved on this computer, given as ADDRESS=FILE, in place of the one the address opens."""
    url, _, name = value.rpartition("=")
    path = folder / name
    if not url.startswith("http") or not path.is_file():
        raise argparse.ArgumentTypeError(f"주소=파일 모양이 아니거나 없는 파일: {value}")
    try:
        raw = path.read_bytes()
        text = pdf_text(raw) if raw[:4] == b"%PDF" else raw.decode("utf-8", "replace")
    except (OSError, subprocess.SubprocessError) as error:
        raise argparse.ArgumentTypeError(f"{name}: {error}") from error
    return page_url(url), Page(text, page_url(url), page_problem(text))


def given_pages(name: str) -> list[tuple[str, Page]]:
    """The same from a file, one ADDRESS=FILE a line, each file looked for next to the list."""
    try:
        lines = Path(name).read_text(encoding="utf-8-sig").splitlines()
    except (OSError, UnicodeDecodeError) as error:
        raise argparse.ArgumentTypeError(f"{name}: {error}") from error
    return [given_page(line.strip(), Path(name).parent) for line in lines if line.strip()]


def evidence_errors(rows: list[dict[str, str]], names: list[str], pages: dict[str, Page], sources: dict[str, list[str]]) -> list[str]:
    """Every chosen card has a row for its definition, and every row's sentence is on the page it names."""
    errors = []
    for number, row in enumerate(rows, start=2):
        name, url = row["카드"], page_url(row["주소"])
        where = f"근거표 {number}번째 줄({name}, {row['주장']})"
        if name not in names:
            continue
        if url not in map(page_url, sources[name]):
            errors.append(f"{where}: 카드에 없는 주소: {row['주소']}")
        elif not pages[url].problem and (not squeeze(row["원문문장"]) or squeeze(row["원문문장"]) not in squeeze(pages[url].text)):
            errors.append(f"{where}: 원문에 없는 문장: {not_found(row['원문문장'], [pages[url].text])}")
    defined = {row["카드"] for row in rows if row["주장"] == DEFINITION}
    return errors + [f"{name}: 근거표에 {DEFINITION} 줄이 없음" for name in names if name not in defined]


def hedged_rows(rows: list[dict[str, str]], names: list[str]) -> list[str]:
    """Evidence sentences with a condition or a hedge, for the writer to compare with the card."""
    found = []
    for row in rows:
        words = dict.fromkeys(match[0] for match in HEDGE_RE.finditer(row["원문문장"]))
        if row["카드"] in names and words:
            found.append(f"{row['카드']}, {row['주장']} [{', '.join(words)}]: {row['원문문장']}")
    return found


def save_pages(folder: Path, pages: dict[str, Page]) -> dict[str, Path]:
    folder.mkdir(parents=True, exist_ok=True)
    saved = {}
    for url, page in pages.items():
        if page.text:
            saved[url] = folder / f"{hashlib.sha256(url.encode()).hexdigest()[:12]}.txt"
            saved[url].write_text(f"{url}\n\n{page.text}", encoding="utf-8")
    return saved


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--repo-root", type=Path, default=SCRIPTS.parent)
    parser.add_argument("--card", action="append", default=[], help='볼 카드("사전 id > 표제어"). 여러 번 쓸 수 있다')
    parser.add_argument("--url", action="append", default=[], help="카드에 아직 없는 원문도 받는다. 여러 번 쓸 수 있다")
    parser.add_argument("--law", action="append", default=[], help="법령 이름으로 지금 시행 중인 본문을 받는다. 여러 번 쓸 수 있다")
    parser.add_argument("--page", action="append", default=[], type=given_page, metavar="주소=파일",
                        help="그 주소의 원문으로 이 파일(PDF나 글)을 쓴다. 여러 번 쓸 수 있다")
    parser.add_argument("--pages", default=[], type=given_pages, metavar="파일",
                        help="--page를 한 줄에 하나씩 적은 파일. 원문 파일은 이 파일이 있는 폴더에서 찾는다")
    parser.add_argument("--due", action="store_true", help="다시 볼 때가 된 카드를 모두 본다")
    parser.add_argument("--on", type=date.fromisoformat, help="--due를 이 날짜(YYYY-MM-DD) 기준으로 센다")
    parser.add_argument("--evidence", type=Path, help=f"근거표 CSV({','.join(EVIDENCE_COLUMNS)})도 원문과 견준다")
    parser.add_argument("--find", type=re.compile, help="원문에서 이 정규식이 있는 줄을 보여 준다")
    args = parser.parse_args(argv)
    root = args.repo_root.resolve()

    payload, _ = build_payload(root)
    cards = {f"{part['id']} > {entry['term']}": entry for part in payload["dictionaries"] for entry in part["entries"]}
    names = [full_name(name, cards) for name in args.card]
    if args.due:
        table, _ = load_all(root)
        names += [f"{item.dictionary} > {item.term}" for item in due_cards(table, args.on or today_in_korea())]
    names = list(dict.fromkeys(names))
    if unknown := [name for name in names if name not in cards]:
        parser.error(f"없는 카드: {', '.join(unknown)}")
    try:
        args.url += map(law_url, args.law)
    except (OSError, ValueError) as error:
        parser.error(f"--law: {error}")
    if not names and not args.url:
        if args.due:
            print("다시 볼 때가 된 카드가 없음")
            return 0
        parser.error("--card나 --due로 볼 카드를, --url이나 --law로 볼 원문을 고른다")
    rows: list[dict[str, str]] = []
    if args.evidence:
        with args.evidence.open(encoding="utf-8-sig", newline="") as handle:
            reader = csv.DictReader(handle)
            if reader.fieldnames != EVIDENCE_COLUMNS:
                parser.error(f"근거표의 첫 줄은 {','.join(EVIDENCE_COLUMNS)}이어야 함")
            rows = list(reader)
        if unknown := {row["카드"] for row in rows} - cards.keys():
            parser.error(f"근거표에 없는 카드: {', '.join(sorted(unknown))}")

    sources = {name: cards[name].get("sources", []) for name in names}
    urls = list(dict.fromkeys(page_url(url) for name in names for url in sources[name]) | dict.fromkeys(map(page_url, args.url)))
    given = dict(args.page)
    if unknown := given.keys() - set(urls):
        parser.error(f"--page의 주소가 볼 원문에 없음: {', '.join(sorted(unknown))}")
    listed = dict(args.pages)
    if unused := listed.keys() - set(urls):
        print(f"--pages에서 쓰지 않은 주소: {', '.join(sorted(unused))}")
    given = {**listed, **given}
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        pages = dict(zip(urls, pool.map(lambda url: given.get(url) or fetch(url), urls)))
    saved = save_pages(root / SAVE_REL, pages)

    errors = []
    for url in urls:
        page = pages[url]
        print(f"\n{url}\n  {saved.get(url, '저장한 글 없음')}")
        if page.problem:
            errors.append(f"{url}: {page.problem}")
        if page.final_url.split("#")[0].rstrip("/") != url.rstrip("/"):
            print(f"  다른 주소로 넘어감: {page.final_url}")
        if args.find:
            print("\n".join(f"  · {line.strip()[:400]}" for line in page.text.splitlines() if args.find.search(line)))
    print("\n원문에서 못 찾은 숫자, 코드, 한국어 인용(직접 본다)")
    for name in names:
        own = [pages[page_url(url)] for url in sources[name]]
        texts = [page.text for page in own if not page.problem]
        words = card_words(cards[name])
        quotes = missing_quotes(words, texts)
        if doubts := missing_details(words, texts) + [f'"{quote}"' for quote in quotes if is_korean(quote)]:
            print(f"  {name}: {', '.join(doubts)}")
        errors += [f"{name}: 원문에 없는 인용문: {not_found(quote, texts)}" for quote in quotes if not is_korean(quote)]
    gaps = {name: date_gaps(cards[name], pages) for name in names}
    errors += [f"{name}: 원문보다 늦은 갱신일: {line}" for name in names for line in gaps[name][0]]
    if changed := [f"  {name}: {line}" for name in names for line in gaps[name][1]]:
        print("\n카드를 쓴 뒤 바뀐 원문(다시 읽는다)\n" + "\n".join(changed))
    if args.evidence:
        errors += evidence_errors(rows, names, pages, sources)
        print("\n조건이나 조심스러운 말이 있는 원문(카드 글에도 남아 있는지 직접 본다)")
        print("\n".join(f"  {line}" for line in hedged_rows(rows, names)) or "  없음")

    if errors:
        print("\n" + "\n".join(f"ERROR: {error}" for error in errors), file=sys.stderr)
        return 1
    print(f"\nOK: 카드 {len(names)}장, 원문 {len(urls)}개")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
