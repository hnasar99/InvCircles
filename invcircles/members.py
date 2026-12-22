"""Business membership records for the local prototype."""
from dataclasses import dataclass, replace
from enum import Enum
from uuid import uuid4


class MemberType(str, Enum):
    INVESTOR = "investor"
    SPONSOR = "sponsor"
    STRATEGIC = "strategic"


class MembershipStatus(str, Enum):
    ACTIVE = "active"
    LEFT = "left"


@dataclass(frozen=True)
class Membership:
    id: str
    circle_id: str
    member_ref: str
    member_type: MemberType
    status: MembershipStatus = MembershipStatus.ACTIVE

    @classmethod
    def create(cls, circle_id: str, member_ref: str, member_type: MemberType) -> "Membership":
        if not circle_id.strip() or not member_ref.strip():
            raise ValueError("Circle and member reference are required")
        return cls(str(uuid4()), circle_id, member_ref.strip(), member_type)

    def leave(self) -> "Membership":
        if self.status != MembershipStatus.ACTIVE:
            raise ValueError("Membership is already inactive")
        return replace(self, status=MembershipStatus.LEFT)
