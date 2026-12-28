"""Rebuild campaign.js from the public UCI Bank Marketing ZIP, using Python 3.9+.

Moro, S., Rita, P., & Cortez, P. (2014). Bank Marketing [Dataset].
UCI Machine Learning Repository. https://doi.org/10.24432/C5K306
CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
This new analysis turns historical campaign rows into aggregate ranking results.

python3 campaign.py               # download UCI's archive into memory
python3 campaign.py bank.zip      # outer UCI download or bank-additional.zip
"""
from bisect import bisect_left, bisect_right
from collections import Counter
import csv
from io import BytesIO, TextIOWrapper
import json
from math import comb
from pathlib import Path
from random import Random
import sys
from urllib.request import urlopen
from zipfile import ZipFile

SOURCE = 'https://archive.ics.uci.edu/static/public/222/bank+marketing.zip'
CSV = 'bank-additional/bank-additional-full.csv'


def read_records(archive):
    with ZipFile(BytesIO(archive)) as outer:
        if 'bank-additional.zip' in outer.namelist():
            archive = outer.read('bank-additional.zip')
    with ZipFile(BytesIO(archive)) as z, z.open(CSV) as data:
        rows = csv.DictReader(TextIOWrapper(data, encoding='utf-8'), delimiter=';')
        # Discard every field except previous campaign outcome and target.
        observations = []
        for row in rows:
            assert row['y'] in {'yes', 'no'}
            observations.append((row['poutcome'], int(row['y'] == 'yes')))
    assert len(observations) == 41188
    return observations


def tie_interval(size, subscribers, draws):
    """Exact 2.5th and 97.5th percentiles for a uniform sample without replacement."""
    others = size - subscribers
    x = max(0, draws - others)
    # Count subsets with x subscribers. Update adjacent counts by their exact ratio.
    ways = comb(subscribers, x) * comb(others, draws - x)
    total = comb(size, draws)
    cumulative = 0
    low = None
    while True:
        cumulative += ways
        # Compare integer counts at 1/40 and 39/40 to avoid rounding probabilities.
        if low is None and 40 * cumulative >= total:
            low = x
        if 40 * cumulative >= 39 * total:
            return low, x
        ways = (ways * (subscribers - x) * (draws - x)
                // ((x + 1) * (others - draws + x + 1)))
        x += 1


def evaluate(rows):
    cut = len(rows) * 4 // 5
    train, test = rows[:cut], rows[cut:]
    counts = Counter(x for x, _ in train)
    successes = Counter(x for x, y in train if y)
    scores = {x: successes[x] / counts[x] for x in counts}
    default = sum(successes.values()) / cut
    # Assign random tie keys before sorting, independent of outcome.
    rng = Random(42)
    keys = [-scores.get(x, default) for x, _ in test]
    ranking = sorted(range(len(test)), key=lambda i: (keys[i], rng.random()))
    ranked_keys = [keys[i] for i in ranking]
    hits = [0]
    for i in ranking:
        hits.append(hits[-1] + test[i][1])
    positives = hits[-1]
    points = []
    for pct in range(5, 101, 5):
        k = (len(test) * pct + 50) // 100
        # Only the tied group containing the last selected record can vary.
        key = ranked_keys[k - 1]
        start = bisect_left(ranked_keys, key)
        end = bisect_right(ranked_keys, key)
        low, high = tie_interval(end - start, hits[end] - hits[start], k - start)
        points.append(dict(pct=pct, calls=k, hits=hits[k],
                           expected=round(k * positives / len(test), 4),
                           low=hits[start] + low, high=hits[start] + high))
    assert points[-1]['hits'] == positives == points[-1]['expected']
    assert points[-1]['low'] == points[-1]['high'] == positives
    return dict(n=len(rows), test=len(test), positives=positives, points=points)


if __name__ == '__main__':
    if len(sys.argv) == 2:
        archive = Path(sys.argv[1]).read_bytes()
    elif len(sys.argv) == 1:
        with urlopen(SOURCE, timeout=60) as response:
            archive = response.read()
    else:
        raise SystemExit('Usage: python3 campaign.py [path-to-uci-zip]')
    results = evaluate(read_records(archive))
    header = ('// Aggregated from Moro, Rita & Cortez, Bank Marketing (2014), UCI.\n'
              '// https://doi.org/10.24432/C5K306 · https://creativecommons.org/licenses/by/4.0/\n')
    Path(__file__).with_suffix('.js').write_text(
        header + 'window.CAMPAIGN = ' + json.dumps(results, indent=2) + ';\n',
        encoding='utf-8')
