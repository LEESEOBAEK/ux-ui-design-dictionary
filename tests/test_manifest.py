"""Adding cards to the audit manifest leaves the recorded entries alone."""

import copy
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import extract_dictionary_manifest as extract  # noqa: E402
from card_source import CardSourceError  # noqa: E402


class TestAddNewCards(unittest.TestCase):
    def setUp(self) -> None:
        self.manifest = json.loads((ROOT / extract.DEFAULT_MANIFEST_REL).read_text(encoding="utf-8"))
        self.fresh = extract.build_manifest((ROOT / extract.DEFAULT_DICTIONARY_REL).read_text(encoding="utf-8"))

    def add(self, removed: set[str] = frozenset()) -> list[dict]:
        return extract.add_new_cards(self.manifest, self.fresh, removed)

    def test_nothing_changes_when_every_card_is_recorded(self) -> None:
        before = copy.deepcopy(self.manifest)
        self.assertEqual(self.add(), [])
        self.assertEqual(self.manifest, before)

    def test_a_new_card_goes_after_the_card_before_it_with_an_unused_number(self) -> None:
        before = copy.deepcopy(self.manifest["entries"])
        cards = self.fresh["entries"]
        at = next(index for index, entry in enumerate(cards) if entry["chapter"] == 8) + 1
        cards.insert(at, {**cards[at], "id": "", "term": "새 카드 (New Card)", "original_description": "새 정의"})
        added = self.add()
        entries = self.manifest["entries"]
        self.assertEqual([entry for entry in entries if entry not in added], before)
        self.assertEqual(entries[entries.index(added[0]) - 1]["term"], cards[at - 1]["term"])
        highest = max(int(entry["id"][5:7]) for entry in before if entry["chapter"] == 8)
        self.assertEqual(added[0]["id"], f"ch08-{highest + 1:02d}-new-card")

    def test_a_renamed_card_is_named_instead_of_recorded_twice(self) -> None:
        gone = self.fresh["entries"].pop()
        with self.assertRaises(CardSourceError) as caught:
            self.add()
        self.assertIn(gone["term"], caught.exception.errors[0])

    def test_a_card_the_audit_removed_may_be_missing(self) -> None:
        gone = self.fresh["entries"].pop()
        recorded = next(entry["id"] for entry in self.manifest["entries"] if entry["term"] == gone["term"])
        self.assertEqual(self.add({recorded}), [])


if __name__ == "__main__":
    unittest.main()
