"""Local membership persistence."""
import json
from dataclasses import asdict
from pathlib import Path

from invcircles.members import Membership, MembershipStatus, MemberType


class MembershipRepository:
    def __init__(self, path: Path):
        self.path = path

    def list(self) -> list[Membership]:
        if not self.path.exists():
            return []
        return [
            Membership(**{**r, "member_type": MemberType(r["member_type"]),
                          "status": MembershipStatus(r["status"])})
            for r in json.loads(self.path.read_text(encoding="utf-8"))
        ]

    def get(self, membership_id: str) -> Membership:
        for member in self.list():
            if member.id == membership_id:
                return member
        raise ValueError(f"Membership not found: {membership_id}")

    def save(self, member: Membership) -> None:
        members = self.list()
        if any(m.id != member.id and m.circle_id == member.circle_id
               and m.member_ref == member.member_ref and m.status == MembershipStatus.ACTIVE
               for m in members):
            raise ValueError("Member already active in this circle")
        members = [m for m in members if m.id != member.id] + [member]
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text(json.dumps([asdict(m) for m in members], ensure_ascii=False, indent=2),
                             encoding="utf-8")
