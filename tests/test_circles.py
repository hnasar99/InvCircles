import unittest

from invcircles.circles import Circle, CircleStatus


class CircleTests(unittest.TestCase):
    def make_circle(self, vertical="mining"):
        return Circle.create("Investment Circle", vertical, "es", ("es", "en"))

    def test_two_verticals_share_model(self):
        mining = self.make_circle()
        agriculture = self.make_circle("agriculture")
        self.assertNotEqual(mining.id, agriculture.id)
        self.assertEqual(agriculture.vertical, "agriculture")

    def test_default_locale_must_be_enabled(self):
        with self.assertRaises(ValueError):
            Circle.create("Mining", "mining", "fr", ("es", "en"))

    def test_duplicate_locales_are_rejected(self):
        with self.assertRaises(ValueError):
            Circle.create("Mining", "mining", "es", ("es", "es"))

    def test_lifecycle(self):
        draft = self.make_circle()
        active = draft.activate()
        self.assertEqual(draft.status, CircleStatus.DRAFT)
        self.assertEqual(active.close().status, CircleStatus.CLOSED)
        with self.assertRaises(ValueError):
            draft.close()
        with self.assertRaises(ValueError):
            active.close().activate()


if __name__ == "__main__":
    unittest.main()
