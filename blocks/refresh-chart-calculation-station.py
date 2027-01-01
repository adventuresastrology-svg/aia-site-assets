#!/usr/bin/env python3
"""Compare or refresh the Chart Calculation Station master copy from the live page.

  python3 blocks/refresh-chart-calculation-station.py           compare only
  python3 blocks/refresh-chart-calculation-station.py --write   update the master copy
"""
import os
import sys
import urllib.request

URL = "https://www.adventuresinastrology.com/chart-calculation-station"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "chart-calculation-station.html")
START = "<!-- Chart Calculation Station |"
END = "<!-- AIA Sabian Symbols by Date | end -->"
# Squarespace rewrites every plain <html> tag when it serves the page, even inside scripts.
SERVED = ('<html xmlns:og="http://opengraphprotocol.org/schema/" '
          'xmlns:fb="http://www.facebook.com/2008/fbml" lang="en-US" >')

req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0", "Cache-Control": "no-cache"})
page = urllib.request.urlopen(req, timeout=90).read().decode("utf-8")
if page.count(START) != 1 or page.count(END) != 1:
    sys.exit("Start or end marker not found exactly once. Nothing was changed.")
a = page.index(START)
b = page.index(END) + len(END)
if b < a:
    sys.exit("Markers are out of order. Nothing was changed.")
live = page[a:b].replace(SERVED, "<html>") + "\n"

with open(OUT, encoding="utf-8", newline="") as f:
    saved = f.read()
if live == saved:
    print("Master copy matches the live page.")
elif "--write" in sys.argv:
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        f.write(live)
    print("Master copy updated from the live page.")
else:
    sys.exit("Master copy is behind the live page. Run again with --write to update it.")
