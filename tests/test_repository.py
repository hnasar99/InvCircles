import tempfile
import unittest
from pathlib import Path

from invcircles.circles import Circle, CircleStatus
from invcircles.repository import CircleRepository


class RepositoryTests(unittest.TestCase):
    def test_persistence_and_update(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "circles.json"
            repo = CircleRepository(path)
            self.assertEqual(repo.list(), [])
            circle = Circle.create("Mining", "mining", "es", ("es", "en"))
            repo.save(circle)
            reopened = CircleRepository(path)
            self.assertEqual(reopened.get(circle.id), circle)
            reopened.save(circle.activate())
            self.assertEqual(repo.get(circle.id).status, CircleStatus.ACTIVE)
            self.assertEqual(len(repo.list()), 1)

    def test_missing_circle(self):
        with tempfile.TemporaryDirectory() as directory:
            repo = CircleRepository(Path(directory) / "circles.json")
            with self.assertRaises(ValueError):
                repo.get("missing")
