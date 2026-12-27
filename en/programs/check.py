"""Checks the recipe. If something is wrong, it says so and exits with a 1.

    python3 check.py amounts
    python3 check.py links
"""
import pathlib
import re
import sys

problems = []

if sys.argv[1] == "amounts":
    lines = pathlib.Path("recipe.txt").read_text("utf-8").splitlines()
    # line 1 is the title
    for n, line in enumerate(lines[1:], start=2):
        if line != "salt" and not line[:1].isdigit():
            problems.append(f"recipe.txt, line {n}: “{line}” doesn't say how much")

if sys.argv[1] == "links":
    text = pathlib.Path("README.md").read_text("utf-8")
    # what goes between parentheses in [like this](here)
    for target in re.findall(r"\]\((.+?)\)", text):
        if not pathlib.Path(target).exists():
            problems.append(f"README.md links to {target}, which doesn't exist")

print("\n".join(problems) or "All good")
sys.exit(1 if problems else 0)
