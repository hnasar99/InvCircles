import tempfile
import unittest
from pathlib import Path

from invcircles.members import Membership, MemberType, MembershipStatus
from invcircles.membership_repository import MembershipRepository


class MembershipTests(unittest.TestCase):
    def test_membership_lifecycle(self):
        with tempfile.TemporaryDirectory() as directory:
            repo = MembershipRepository(Path(directory) / "members.json")
            member = Membership.create("circle-a", "org-1", MemberType.SPONSOR)
            repo.save(member)
            with self.assertRaises(ValueError):
                repo.save(Membership.create("circle-a", "org-1", MemberType.INVESTOR))
            repo.save(Membership.create("circle-b", "org-1", MemberType.INVESTOR))
            repo.save(member.leave())
            self.assertEqual(repo.get(member.id).status, MembershipStatus.LEFT)
            with self.assertRaises(ValueError):
                repo.get(member.id).leave()
