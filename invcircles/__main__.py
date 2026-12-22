"""Command-line interface for the circle prototype."""
import argparse
import json
import sys
from dataclasses import asdict
from pathlib import Path

from invcircles.circles import Circle
from invcircles.repository import CircleRepository
from invcircles.members import Membership, MemberType
from invcircles.membership_repository import MembershipRepository


def main() -> int:
    parser = argparse.ArgumentParser(description="Investment Circles")
    parser.add_argument("--data", type=Path, default=Path(".data/circles.json"))
    commands = parser.add_subparsers(dest="command", required=True)
    create = commands.add_parser("create")
    create.add_argument("--name", required=True)
    create.add_argument("--vertical", required=True)
    create.add_argument("--default-locale", default="es")
    create.add_argument("--locales", nargs="+", default=["es", "en"])
    commands.add_parser("list")
    for action in ("show", "activate", "close"):
        commands.add_parser(action).add_argument("id")
    member_add = commands.add_parser("member-add")
    member_add.add_argument("circle_id")
    member_add.add_argument("member_ref")
    member_add.add_argument("--type", choices=[t.value for t in MemberType], required=True)
    commands.add_parser("members").add_argument("circle_id")
    commands.add_parser("member-leave").add_argument("id")
    args = parser.parse_args()
    repo = CircleRepository(args.data)
    try:
        members = MembershipRepository(args.data.with_name(args.data.name + ".members.json"))
        if args.command == "member-add":
            circle = repo.get(args.circle_id)
            if circle.status.value == "closed":
                raise ValueError("Cannot add members to a closed circle")
            member = Membership.create(circle.id, args.member_ref, MemberType(args.type))
            members.save(member)
            result = asdict(member)
        elif args.command == "members":
            repo.get(args.circle_id)
            result = [asdict(m) for m in members.list() if m.circle_id == args.circle_id]
        elif args.command == "member-leave":
            member = members.get(args.id).leave()
            members.save(member)
            result = asdict(member)
        elif args.command == "create":
            circle = Circle.create(args.name, args.vertical, args.default_locale, tuple(args.locales))
            repo.save(circle)
            result = asdict(circle)
        elif args.command == "list":
            result = [asdict(circle) for circle in repo.list()]
        else:
            circle = repo.get(args.id)
            if args.command == "activate":
                circle = circle.activate()
                repo.save(circle)
            elif args.command == "close":
                circle = circle.close()
                repo.save(circle)
            result = asdict(circle)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    except (ValueError, OSError) as error:
        print(str(error), file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
