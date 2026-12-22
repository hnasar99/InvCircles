"""Local persistence for the circle prototype."""
import json
from dataclasses import asdict
from pathlib import Path

from invcircles.circles import Circle, CircleStatus


class CircleRepository:
    def __init__(self, path: Path):
        self.path = path

    def _load(self) -> dict[str, Circle]:
        if not self.path.exists():
            return {}
        records = json.loads(self.path.read_text(encoding="utf-8"))
        return {
            record["id"]: Circle(
                **{**record, "enabled_locales": tuple(record["enabled_locales"]),
                   "status": CircleStatus(record["status"])}
            )
            for record in records
        }

    def list(self) -> list[Circle]:
        return list(self._load().values())

    def get(self, circle_id: str) -> Circle:
        try:
            return self._load()[circle_id]
        except KeyError:
            raise ValueError(f"Circle not found: {circle_id}") from None

    def save(self, circle: Circle) -> None:
        circles = self._load()
        circles[circle.id] = circle
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text(
            json.dumps([asdict(c) for c in circles.values()], ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
