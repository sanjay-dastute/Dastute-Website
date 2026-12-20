"""Refresh Dastute's published blog snapshot. Requires beautifulsoup4.
Run from the repository root, review the diff, then rebuild the site.
"""
import json
import re
import sys
from pathlib import Path
from urllib.request import urlopen

from bs4 import BeautifulSoup

feed = "https://app.trysoro.com/api/embed/49021993-0c98-4669-8906-b7c75c346115/articles"
target = Path("src/content/posts")
target.mkdir(parents=True, exist_ok=True)
allowed = set("p h2 h3 a li strong ol ul td tr th em table thead tbody".split())


def load(url):
    with urlopen(url, timeout=25) as res:
        return json.load(res)


def articles():
    if len(sys.argv) > 1:
        for f in Path(sys.argv[1]).glob("*.json"):
            yield json.loads(f.read_text(encoding="utf8"))
        return
    page = 1
    while True:
        data = load(f"{feed}?page={page}")
        for item in data["articles"]:
            if not re.fullmatch("[a-z0-9-]+", item["slug"]):
                raise ValueError(item["slug"])
            yield load(feed + "/" + item["slug"])
        if page >= data["totalPages"]:
            break
        page += 1


def normalise(s):
    return re.sub(r"[\u2013\u2014]", ", ", s).replace(" , ", ", ")


posts = {}
for article in articles():
    slug = article["slug"]
    if not re.fullmatch("[a-z0-9-]+", slug):
        raise ValueError(slug)
    soup = BeautifulSoup(normalise(article["content"]), "html.parser")
    for tag in soup.find_all():
        if tag.name not in allowed:
            raise ValueError(f"Review unexpected tag {tag.name} in {slug}")
        url = tag.get("href", "")
        tag.attrs.clear()
        if tag.name == "a":
            if re.fullmatch("https://dastute[.]co[.]uk/[a-z0-9/-]+", url):
                tag["href"] = url.removeprefix("https://dastute.co.uk")
            else:
                tag.unwrap()
    posts[slug] = {k: normalise(article[k]) for k in ("slug", "title", "excerpt", "date", "isoDate")}
    (target / (slug + ".html")).write_text(str(soup), encoding="utf8")

index = sorted(posts.values(), key=lambda p: p["isoDate"], reverse=True)
if not index:
    raise ValueError("Empty feed")
target.with_suffix(".json").write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
