"""The source check: text is read out of pages, and words that are not on a page are named. No internet."""

import contextlib
import io
import re
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_sources as sources  # noqa: E402

PAGE = "A grid is a set of columns.\nUse 1,000 ms at most, or three steps. Write `gap: 8px`. " + "More words. " * 40
KOREAN = "격자는 여러 열로 이루어진다. " * 30


class TestReading(unittest.TestCase):
    def test_apple_and_github_pages_are_read_where_their_text_is(self) -> None:
        self.assertEqual(
            sources.reading_url("https://developer.apple.com/design/human-interface-guidelines/Gestures"),
            "https://developer.apple.com/tutorials/data/design/human-interface-guidelines/gestures.json",
        )
        self.assertEqual(
            sources.reading_url("https://github.com/a/b/blob/main/x.md"), "https://raw.githubusercontent.com/a/b/main/x.md"
        )

    def test_a_korean_law_is_read_where_its_articles_are(self) -> None:
        self.assertEqual(
            sources.reading_url("https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839&efYd=20260911"),
            "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=283839&efYd=20260911",
        )
        self.assertEqual(
            sources.reading_url("https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000280130"),
            "https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000280130",
        )
        other = "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839"
        self.assertEqual(sources.reading_url(other), other)

    def test_html_and_apple_json_become_plain_text(self) -> None:
        self.assertEqual(sources.html_text("<head><title>x</title></head><p>A &amp; <b>B</b></p><script>no</script>").strip(), "A & B")
        node = {"type": "paragraph", "inlineContent": [{"type": "text", "text": "Use "}, {"type": "codeVoice", "code": "gap"}]}
        self.assertEqual(sources.apple_text({"content": [node], "references": {"r": {"type": "text", "text": "no"}}}), "Use gap\n")

    def test_a_notice_is_read_with_its_attached_hangul_documents(self) -> None:
        packed = io.BytesIO()
        with zipfile.ZipFile(packed, "w") as document:
            document.writestr("Contents/section10.xml", "<hp:p><hp:t>끝</hp:t></hp:p>")
            document.writestr("Contents/section0.xml", '<hp:p><hp:tab/><hp:t charPrIDRef="1">가격 <hp:fwSpace/>&amp; 재고</hp:t><hp:t/><hp:t>는</hp:t></hp:p>')
        self.assertEqual(sources.hwpx_text(packed.getvalue()), "가격 & 재고는\n끝")

        notice = f"{sources.KFTC_NOTICE}?key=12&nttSn=1"
        page = (
            f'<p>{KOREAN}</p><a href="./downloadBbsFile.do?atchmnflNo=7" class="x">안내서.hwpx &nbsp;</a>'
            '<a href="./downloadBbsFile.do?atchmnflNo=8" class="x">안내서.pdf</a>'
        )
        answers = {notice: page.encode(), "https://www.ftc.go.kr/www/downloadBbsFile.do?atchmnflNo=7": packed.getvalue()}
        with mock.patch.object(sources, "download", side_effect=lambda address: (answers[address], address)):
            self.assertIn("가격 & 재고는", sources.fetch_plain(notice).text)
            answers["https://www.ftc.go.kr/www/downloadBbsFile.do?atchmnflNo=7"] = b"not a document"
            self.assertIn(sources.UNREADABLE, sources.fetch_plain(notice).problem)

    def test_empty_and_missing_pages_are_problems(self) -> None:
        self.assertIn("거의 없음", sources.page_problem("Loading"))
        self.assertIn("없는 쪽", sources.page_problem("Page not found. " + "x " * 400))
        self.assertEqual(sources.page_problem(PAGE), "")

    def test_a_page_that_turns_programs_away_is_a_problem(self) -> None:
        for shown in ("Making sure you're not a bot!", "Unusual Traffic Detected (Error 418)",
                      "There was a problem providing the content you requested"):
            self.assertIn("막음", sources.page_problem(f"{shown}\n{'Contact support. ' * 40}"))
        self.assertEqual(sources.page_problem("An article about unusual traffic detected by sites. " + PAGE * 10), "")

    def test_a_law_is_found_by_its_name(self) -> None:
        page = (
            '<input type="hidden" id="frm_lsiSeq" name="lsiSeq" value="292285" />'
            '<input type="hidden" id="frm_efYd" name="efYd" value="20261201" />'
            '<input type="hidden" id="lsNm" value="가나 법률 시행령" />'
        )
        with mock.patch.object(sources, "download", side_effect=lambda address: (page.encode(), address)) as download:
            self.assertEqual(sources.law_url("가나 법률 시행령"), "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=292285&efYd=20261201")
            self.assertTrue(download.call_args[0][0].isascii())
            with self.assertRaises(ValueError):
                sources.law_url("가나 법률")

    def test_a_card_can_be_named_without_its_english_part(self) -> None:
        cards = ["ux > 격자 (Grid)", "ux > 탭 (Tab)", "ux > 탭 (Tap)"]
        self.assertEqual(sources.full_name("ux > 격자", cards), "ux > 격자 (Grid)")
        self.assertEqual(sources.full_name("ux > 탭", cards), "ux > 탭")

    def test_an_empty_page_is_read_again_in_the_browser(self) -> None:
        with mock.patch.object(sources, "fetch_plain", return_value=sources.Page("", "u", f"{sources.THIN}(0자)")), \
                mock.patch.object(sources, "read_with_browser", return_value=PAGE):
            self.assertEqual(sources.fetch("https://a.example/x"), sources.Page(PAGE, "https://a.example/x", ""))

    def test_a_paper_pmc_will_not_show_is_read_from_europe_pmc(self) -> None:
        url = "https://pmc.ncbi.nlm.nih.gov/articles/PMC123/"
        full = "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC123/fullTextXML"
        answers = {url: b"<p>Checking your browser</p>", full: f"<article><p>{PAGE}</p></article>".encode()}

        def download(address: str) -> tuple[bytes, str]:
            if address not in answers:
                raise OSError("HTTP Error 500")
            return answers[address], address

        with mock.patch.object(sources, "download", side_effect=download), \
                mock.patch.object(sources, "read_with_browser", return_value="Checking your browser"):
            page = sources.fetch(url)
            self.assertEqual((page.problem, page.final_url), ("", url))
            self.assertIn("A grid is a set of columns.", page.text)
            del answers[full]
            self.assertIn(sources.THIN, sources.fetch(url).problem)


class TestComparing(unittest.TestCase):
    def test_quotes_match_despite_punctuation_and_gaps(self) -> None:
        self.assertEqual(sources.missing_quotes("“A grid is a set of columns” \"A grid … three steps\"", [PAGE]), [])
        self.assertEqual(sources.missing_quotes('"A grid is a set of rows"', [PAGE]), ["A grid is a set of rows"])

    def test_a_korean_quote_is_compared_only_with_korean_pages(self) -> None:
        self.assertEqual(sources.missing_quotes('"격자는 줄로 이루어진다"', [PAGE]), [])
        self.assertEqual(sources.missing_quotes('"격자는 줄로 이루어진다"', [KOREAN]), ["격자는 줄로 이루어진다"])

    def test_numbers_and_code_missing_from_the_page_are_listed(self) -> None:
        self.assertEqual(sources.missing_details("1000ms, `gap:8px`", [PAGE]), [])
        self.assertEqual(sources.missing_details("100ms, `gap: 4px`", [PAGE]), ["`gap: 4px`", "100"])

    def test_our_own_dates_and_addresses_are_not_claims(self) -> None:
        entry = {"fields": {"실무 기준": "[글](https://a.example/404)(2026년 12월 29일 확인)은 3단계다."}, "notes": None}
        self.assertEqual(sources.NUMBER_RE.findall(sources.card_words(entry)), ["3"])

    def test_evidence_with_a_condition_or_a_hedge_is_listed(self) -> None:
        def row(card: str, sentence: str) -> dict[str, str]:
            return {"카드": card, "주장": "가격", "원문문장": sentence, "주소": "https://a.example/x"}

        rows = [
            row("ux > 가", "단위가격을 표시하는 것이 바람직하다"), row("ux > 가", "It may not be in their best interests."),
            row("ux > 가", "재고가 있는 것처럼 알려서는 안 된다"), row("ux > 나", "다만, 사유를 알린 경우는 제외한다"),
        ]
        listed = sources.hedged_rows(rows, ["ux > 가"])
        self.assertEqual(len(listed), 2)
        self.assertIn("[바람직]: 단위가격을", listed[0])
        self.assertIn("[may]", listed[1])

    def test_evidence_mistakes_are_named(self) -> None:
        url = "https://a.example/x"
        row = {"카드": "ux > 격자", "주장": "정의", "원문문장": "A grid is a set of columns.", "주소": url + "#part"}

        def errors(*rows) -> str:
            pages = {url: sources.Page(PAGE, url, "")}
            return "\n".join(sources.evidence_errors(list(rows), ["ux > 격자"], pages, {"ux > 격자": [url]}))

        self.assertEqual(errors(row), "")
        self.assertIn("정의 줄이 없음", errors())
        self.assertIn("원문에 없는 문장", errors({**row, "원문문장": "A grid is a set of rows."}))
        self.assertIn("원문에 없는 문장", errors({**row, "원문문장": ""}))
        cut = errors({**row, "원문문장": "A grid is a set of columns. 05 frontiersin.org Use 1,000 ms at most"})
        self.assertIn("가장 비슷한 대목: A grid is a set of columns. Use 1,000 ms", cut)
        self.assertNotIn("비슷한", errors({**row, "원문문장": "Nothing like it"}))
        self.assertIn("카드에 없는 주소", errors({**row, "주소": "https://b.example/"}))

    def test_the_closest_passage_starts_before_the_first_difference(self) -> None:
        page = "More words. Shared products are often misused, due to users not feeling a sense of ownership."
        self.assertIn("often misused, due to", sources.nearest("Shared products are often abused, due to users not feeling a sense of ownership", [page]))
        korean = "안내입니다. 목표 금액을 못 채우면 결제되지 않습니다."
        self.assertIn("못 채우면 결제되지", sources.nearest("목표 금액을 채우지 못하면 결제되지 않습니다", [korean]))


class TestDates(unittest.TestCase):
    URL = "https://a.example/x"

    def gaps(self, written: str, shown: str) -> tuple[list[str], list[str]]:
        entry = {"fields": {"실무 기준": f"[글]({self.URL}#part)({written})은 이렇게 말한다."}}
        return sources.date_gaps(entry, {self.URL: sources.Page(f"{PAGE}\n{shown}", self.URL, "")})

    def test_the_date_readers_see_is_read(self) -> None:
        for shown in ("Last updated on \n\t2025-08-11", "This page was last modified on Aug 11, 2025 by", "Date: Updated 11 August 2025."):
            self.assertEqual(str(sources.shown_date(shown)), "2025-08-11", shown)
        self.assertIsNone(sources.shown_date("Released on 2025-08-11. Last updated on request."))

    def test_a_date_later_than_the_page_is_wrong_and_an_earlier_one_means_it_changed(self) -> None:
        shown = "Last updated on 2025-08-11"
        wrong, changed = self.gaps("2026년 11월 24일 갱신", shown)
        self.assertEqual((len(wrong), changed), (1, []))
        self.assertIn("카드 2026-11-24, 원문 쪽 2025-08-11", wrong[0])
        wrong, changed = self.gaps("WCAG 2.2, AA, 2024년 1월 2일 수정본", shown)
        self.assertEqual((wrong, len(changed)), ([], 1))

    def test_time_zones_and_days_we_looked_are_not_gaps(self) -> None:
        self.assertEqual(self.gaps("2025년 8월 12일 갱신", "Last updated on 2025-08-11"), ([], []))
        self.assertEqual(self.gaps("2026년 11월 24일 확인", "Last updated on 2025-08-11"), ([], []))
        self.assertEqual(self.gaps("2026년 11월 24일 갱신", ""), ([], []))


class TestCommand(unittest.TestCase):
    ENTRY = {"term": "격자", "fields": {"실무 기준": 'NN/g: "A grid is a set of columns"'}, "sources": ["https://a.example/x"]}

    def run_with(self, page: sources.Page) -> tuple[int, str]:
        out = io.StringIO()
        payload = {"dictionaries": [{"id": "ux", "entries": [self.ENTRY]}]}
        with tempfile.TemporaryDirectory() as root, mock.patch.object(sources, "build_payload", return_value=(payload, None)), \
                mock.patch.object(sources, "fetch", return_value=page), \
                contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = sources.main(["--repo-root", root, "--card", "ux > 격자", "--find", "columns"])
        return code, out.getvalue()

    def test_a_good_card_passes_and_a_dead_page_fails(self) -> None:
        code, shown = self.run_with(sources.Page(PAGE, "https://a.example/x", ""))
        self.assertEqual(code, 0, shown)
        self.assertRegex(shown, re.escape("· A grid is a set of columns."))
        code, shown = self.run_with(sources.Page("", "https://a.example/x", "열지 못함: HTTP Error 404"))
        self.assertEqual(code, 1)
        self.assertIn("https://a.example/x: 열지 못함", shown)


    def test_a_source_is_read_before_any_card_has_it(self) -> None:
        out = io.StringIO()
        with tempfile.TemporaryDirectory() as root, \
                mock.patch.object(sources, "build_payload", return_value=({"dictionaries": []}, None)), \
                mock.patch.object(sources, "fetch", return_value=sources.Page(PAGE, "https://a.example/new", "")), \
                contextlib.redirect_stdout(out):
            code = sources.main(["--repo-root", root, "--url", "https://a.example/new", "--find", "columns"])
        self.assertEqual(code, 0)
        self.assertIn("· A grid is a set of columns.", out.getvalue())

    def test_a_saved_file_stands_in_for_the_page(self) -> None:
        out = io.StringIO()
        payload = {"dictionaries": [{"id": "ux", "entries": [self.ENTRY]}]}
        with tempfile.TemporaryDirectory() as root, mock.patch.object(sources, "build_payload", return_value=(payload, None)), \
                mock.patch.object(sources, "fetch", side_effect=AssertionError("the saved file was not used")), \
                contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            saved = Path(root, "paper.txt")
            saved.write_text(PAGE, encoding="utf-8")
            self.assertEqual(sources.main(["--repo-root", root, "--card", "ux > 격자", "--page", f"https://a.example/x={saved}"]), 0)
            with self.assertRaises(SystemExit):
                sources.main(["--repo-root", root, "--card", "ux > 격자", "--page", f"https://b.example/={saved}"])
        self.assertIn("볼 원문에 없음", out.getvalue())

    def test_a_list_of_saved_files_stands_in_for_the_pages(self) -> None:
        out = io.StringIO()
        payload = {"dictionaries": [{"id": "ux", "entries": [self.ENTRY]}]}
        with tempfile.TemporaryDirectory() as root, mock.patch.object(sources, "build_payload", return_value=(payload, None)), \
                mock.patch.object(sources, "fetch", side_effect=AssertionError("the saved file was not used")), \
                contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            Path(root, "paper.txt").write_text(PAGE, encoding="utf-8")
            listed = Path(root, "pages.txt")
            listed.write_text("https://a.example/x=paper.txt\n\nhttps://b.example/=paper.txt\n", encoding="utf-8")
            self.assertEqual(sources.main(["--repo-root", root, "--card", "ux > 격자", "--pages", str(listed)]), 0)
            self.assertIn("쓰지 않은 주소: https://b.example/", out.getvalue())
            listed.write_text("https://a.example/x=gone.txt\n", encoding="utf-8")
            with self.assertRaises(SystemExit):
                sources.main(["--repo-root", root, "--card", "ux > 격자", "--pages", str(listed)])
        self.assertIn("gone.txt", out.getvalue())


if __name__ == "__main__":
    unittest.main()
