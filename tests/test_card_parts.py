"""A card's missing parts are all named at once, and the real cards lack none."""

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import check_card_parts as parts  # noqa: E402

NOTHING = parts.Records(homes=set(), checked=set(), ux_ids={}, audited=set(), pictures=set())


class TestCardParts(unittest.TestCase):
    def test_the_real_cards_lack_nothing(self) -> None:
        records = parts.load_records(ROOT)
        lacking = {card: found for card in parts.load_cards(ROOT) if (found := parts.missing_parts(card, records))}
        self.assertEqual(lacking, {})

    def test_a_new_card_is_told_every_part_its_dictionary_needs(self) -> None:
        self.assertEqual(
            parts.missing_parts(("ux", "새 카드"), NOTHING),
            [parts.HOME, parts.CHECKED, parts.MANIFEST, parts.AUDIT, parts.PICTURE],
        )
        self.assertEqual(parts.missing_parts(("dev", "새 카드"), NOTHING), [parts.HOME, parts.CHECKED, parts.PICTURE])
        self.assertEqual(parts.missing_parts(("game", "새 카드"), NOTHING), [parts.HOME, parts.CHECKED])

    def test_audit_and_picture_are_looked_up_by_the_manifest_id(self) -> None:
        records = NOTHING._replace(ux_ids={"새 카드": "ch01-99"}, audited={"ch01-99"})
        self.assertEqual(parts.missing_parts(("ux", "새 카드"), records), [parts.HOME, parts.CHECKED, parts.PICTURE])


if __name__ == "__main__":
    unittest.main()
