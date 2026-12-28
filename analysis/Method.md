# Which records would make the shortlist?

This independent Python demonstration revisits the decision behind a campaign response study. It uses historical public records and a simple, inspectable ranking. The numbers belong to this reanalysis alone.

## Data and attribution

Moro, S., Rita, P., & Cortez, P. (2014). [Bank Marketing](https://doi.org/10.24432/C5K306) [Dataset]. UCI Machine Learning Repository. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [UCI data description](https://archive.ics.uci.edu/dataset/222/bank+marketing) identifies the 41,188 rows in `bank-additional-full.csv` as ordered by date from May 2008 to November 2010. This adaptation retains only the previous campaign outcome and current term-deposit subscription flag, then produces aggregate counts.

## Method

1. Preserve the source order. Fit on the first 32,950 records and reserve the last 8,238 for evaluation.
2. Estimate the historical subscription rate within each previous campaign outcome group. The earlier rates were 63/168 for success, 1,912/30,675 for no prior campaign and 125/2,107 for failure. This single input would already be known before the current contact. Duration, demographics and all other fields are excluded.
3. Rank later records from highest to lowest earlier group rate. Break ties by a fixed pseudorandom key independent of outcome (Python seed 42). The three groups create many ties, so exact counts at smaller capacities depend on tie order.
4. Round each capacity to the nearest whole record, with halves rounded up. Count observed subscriptions in the shortlist. Random selection of the same size would yield an average of 2,540 × shortlist size / 8,238 subscribers. A historical record may include multiple contacts.
5. At 20% capacity, 946 of the 1,648 selected records show a subscription. Random selection would average approximately 508. This gives 1.86 times the expected count, while still missing 1,594 of the observed subscribers.

## How much does tie order matter?

At 20% capacity, the first 1,205 records all had a successful previous campaign. They account for 831 recorded subscriptions. The remaining 443 places come from 4,888 equally ranked records with no prior campaign, including 1,229 subscribers. If each tie order is equally likely, **926 to 960** subscribers make the shortlist in 95.53% of orders. At 100% capacity, every order includes all 2,540 subscribers.

For each capacity, the script holds the records and scores fixed. Only the group at the cutoff can change the count. Randomly ordering that group is equivalent to drawing records without replacement, so the count in those places follows a hypergeometric distribution. The script uses exact integer counts of possible subsets to find its 2.5th and 97.5th percentiles, then adds the subscribers in all higher-ranked groups to get `low` and `high`.

The central 95% interval applies separately at each capacity. Because the counts are whole numbers, the interval can cover more than 95% of tie orders. It measures only sensitivity to tie order and says nothing about uncertainty in future campaign results.

## Limits

The subscription rate changed from 6.4% in the earlier rows to 30.8% in the later ones. The scores are useful here for sorting, but a forecast based on the earlier rates would be poorly calibrated. The ranking pools the later rows in one retrospective list. Individual customers cannot be tracked across the split. This exercise measures how existing responses concentrate in a shortlist. Estimating the extra subscriptions caused by outbound calls would require a separate experiment.

## Reproduce

With Python 3.9 or newer, run `python3 campaign.py PATH_TO_ZIP` using the UCI download or its nested `bank-additional.zip`. The script uses only the standard library. Running `python3 campaign.py` without a path downloads the archive into memory. Both commands write only `campaign.js` beside the script. The browser demo reads the precomputed aggregates offline.
