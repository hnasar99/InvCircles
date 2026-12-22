"""Circle configuration and lifecycle, independent of industry."""
from dataclasses import dataclass, replace
from enum import Enum
from uuid import uuid4


class CircleStatus(str, Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    CLOSED = "closed"


@dataclass(frozen=True)
class Circle:
    id: str
    name: str
    vertical: str
    default_locale: str
    enabled_locales: tuple[str, ...]
    status: CircleStatus = CircleStatus.DRAFT

    def __post_init__(self) -> None:
        if not self.name.strip() or not self.vertical.strip():
            raise ValueError("Name and vertical are required")
        if not self.enabled_locales or any(not locale.strip() for locale in self.enabled_locales):
            raise ValueError("At least one locale is required")
        if len(set(self.enabled_locales)) != len(self.enabled_locales):
            raise ValueError("Locales must be unique")
        if self.default_locale not in self.enabled_locales:
            raise ValueError("Default locale must be enabled")

    @classmethod
    def create(cls, name: str, vertical: str, default_locale: str,
               enabled_locales: tuple[str, ...]) -> "Circle":
        return cls(str(uuid4()), name.strip(), vertical.strip(),
                   default_locale, enabled_locales)

    def activate(self) -> "Circle":
        if self.status != CircleStatus.DRAFT:
            raise ValueError("Only draft circles can be activated")
        return replace(self, status=CircleStatus.ACTIVE)

    def close(self) -> "Circle":
        if self.status != CircleStatus.ACTIVE:
            raise ValueError("Only active circles can be closed")
        return replace(self, status=CircleStatus.CLOSED)
