# Which games CONVERT best to sales on Google Play Indonesia

Data pulled 25 Dec 2026. Confidence tags: [H]igh / [M]edium / [L]ow. "Derived" = my arithmetic from cited inputs, not a published figure.

**Note on inputs.** `baseline_appbrain.md` contained only its header (3 lines, no chart rows) when I opened it, so I re-pulled the AppBrain and Similarweb charts. The key rows are reproduced under question 2.

## 1. What is and is not public about conversion in Indonesia?

### Takeaway
No title-level conversion figure (store view -> install, install -> payer, ARPPU, revenue per download) was found in public sources for any game in Indonesia. The best public substitute is Sensor Tower's Q1 2025 country and subgenre data. It gives about $0.14 IAP revenue per download for Indonesia overall, about $0.35 for sports and battle royale, and under $0.05 for the "Simulator" subgenre. So the genre with the most local viral hits is, on average, one of the weakest IAP converters.

### Cited Findings

Status by meaning of "conversion":

| Meaning | Per title, Indonesia | Best public substitute |
|---|---|---|
| Store page view -> install | Not public (only the developer sees it in Play Console) | Genre averages, not Indonesia-specific |
| Install -> payer | Not public | 2019 SEA-wide gaming figure; no recent one found |
| ARPU / ARPPU | Not public | None found with a visible number |
| Revenue per download | Not public for free | Sensor Tower Q1 2025 country/subgenre totals (derived below) |

**Revenue per download, by country (Sensor Tower Q1 2025; iOS + Google Play; gross IAP, no ad revenue, no third-party stores)**
- Indonesia: 870M downloads, $118M IAP. Thailand 180M / $162M. Malaysia 129M / $103M. Philippines 366M / $73M. Vietnam 329M / $71M — [Sensor Tower SEA report, PDF copy](https://investgame.net/wp-content/uploads/2025/06/2025_Southeast_Asia_Mobile_Game_Insights.pdf). SEA total 1.93B / $625M — [Sensor Tower blog](https://sensortower.com/blog/southeast-asia-mobile-gaming-2025) [H for the published numbers; they are vendor estimates]
- Derived IAP per download: Indonesia **$0.14**, Vietnam $0.22, Philippines $0.20, Malaysia $0.80, Thailand $0.90, SEA $0.32. Indonesia is the lowest of these [M]. This is quarterly revenue from all players divided by that quarter's new downloads. It is not lifetime value.

**Revenue per download, by subgenre in Indonesia (derived from the same PDF)**

The PDF gives Q4 2024 values and QoQ growth. Q1 2025 = Q4 x (1 + growth). The values were machine-extracted from bar charts, so treat them as rounded.

| Subgenre | Q1 2025 downloads | Q1 2025 IAP | Derived IAP / download |
|---|---|---|---|
| Realistic Sports (eFootball, EA FC) | ~26M | ~$9.7M | **~$0.37** |
| Battle Royale (Free Fire) | ~32M | ~$11.3M | **~$0.35** |
| Sandbox (Roblox) | ~41M | ~$6.6M | ~$0.16 |
| Driving / Flight Simulator (Bus Simulator Indonesia) | ~35M | below top-10 cutoff (~$3.2M) | **< ~$0.09** |
| Simulator (#1 by downloads: Jelly Master) | ~71M | below top-10 cutoff (~$3.2M) | **< ~$0.045** |
| Platformer / Runner | ~82M | below top-10 cutoff (~$3.2M) | < ~$0.04 |

- MOBA (~$23M), 4X (~$19M), MMORPG (~$5.8M), Virtual Casino (~$4.9M, down 53% QoQ; #1 app Higgs Games Island) and Tycoon/Crafting (~$4.1M) are in the revenue top 10 but NOT in the downloads top 10. Their downloads were each below ~26M, so their revenue per download is above ~$0.88, ~$0.73, ~$0.22, ~$0.19 and ~$0.16 respectively. The true values could be far higher — derived from [same PDF](https://investgame.net/wp-content/uploads/2025/06/2025_Southeast_Asia_Mobile_Game_Insights.pdf) [M]
- Ad revenue is excluded. This understates simulators, which lean on ads.

**Store view -> install (NOT Indonesia)**
- Google Play genre averages: Music 45%, Educational 40.6%, Sports 23.1%, Racing 20.6%, Casino 19.3%, Action 18.3%, Puzzle 16.7%, **Simulation 16.7%**, RPG 15.3%, Casual 14.3%, Strategy 10%, Card 8.3%, Board 7.3%; mean 17.9% — [Mistplay, Apr 2026, citing Business of Apps](https://business.mistplay.com/resources/app-conversion-rates). Country and sample period are not stated; second-hand [L for Indonesia]
- US Google Play 2025: all-category average 16.15%; Games-Strategy lowest at 6.6% — [AppTweak](https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category?format=md). The article contradicts itself on the App Store average (8.56% vs 25%), so use it with care [M for US, L for Indonesia]
- High store conversion does not mean revenue. Strategy has among the lowest store conversion but the largest 2025 global IAP growth (+$3.44B); Simulation IAP fell $723M — [Mistplay citing Sensor Tower](https://business.mistplay.com/resources/app-conversion-rates) [M]

**Install -> payer**
- The only SEA figure found: 1.5% install-to-purchase for gaming apps in 2019 (Liftoff) — [Statista](https://www.statista.com/statistics/1012903/asia-gaming-app-conversion-rates-by-type/). Seen in a search summary only, page not opened, 7 years old, no genre split [L]
- Jakpat Sept 2025: 52% of respondents say in-app purchase / top-up is where they most often spend on games — [GoodStats](https://data.goodstats.id/statistic/simak-pengeluaran-publik-ri-untuk-bermain-game-2025-6GGwG). Search summary only; sample size is reported inconsistently (590 vs 1,203). It is a share of survey answers, NOT a payer conversion rate [L]

### Inferences
- Copying the average local "simulator" would mean copying a weak IAP converter. A sim has to be designed for spending to beat the genre average.
- Indonesia is a volume market: low IAP per download makes paid user acquisition hard for a small team, so organic/viral installs matter more.

### Gaps
- No 2024-2026 payer %, ARPU or ARPPU for Indonesia or SEA with a visible number. FoxData, AppsFlyer, Niko Partners and paid Sensor Tower/AppMagic may have them; not confirmed.
- No store-listing conversion for Indonesia by genre.

## 2. A transparent proxy: grossing rank versus installs

### Takeaway
Among Indonesia-focused titles, the best earners per install are domino/social-casino games and a licensed MMORPG. Local slice-of-life sims come next. Warung Life Simulator is the strongest sim in absolute rank: #16 grossing at only 2.07M installs, 39 days after release.

### Cited Findings

**Chart sources**
- [AppBrain top grossing games ID, 25 Dec 2026](https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id). Top 10: Higgs Games Island, Roblox, Mobile Legends, eFootball, Gossip Harbor, Free Fire, Free Fire MAX, PUBG Mobile, Kingshot, Magic Chess Go Go.
- [Similarweb top-grossing ID, snapshot 20 Dec 2026](https://www.similarweb.com/api/topapps?store=google&country=indonesia&category=games&mode=top-grossing).
- Installs, release date, IAP range and rating come from each Google Play listing (country=ID), read 25 Dec 2026. **Installs are global and cumulative.**

| Title (Play listing) | Released | Days | Installs (global) | Installs/day | IAP per item (Rp) | Rating (count) | Grossing rank 25 Dec / 20 Dec |
|---|---|---|---|---|---|---|---|
| [Higgs Games Island](https://play.google.com/store/apps/details?id=com.neptune.domino&gl=ID) | 12 Nov 2018 | 2,965 | 131.97M | 44,511 | 3,000-760,000 | 4.3 (5.30M) | 1 / 1 |
| [Warung Life Simulator](https://play.google.com/store/apps/details?id=com.neopawstudio.warunglife&gl=ID) | 15 Nov 2026 | 39 | 2.07M | 52,487 | 15,000-99,000 | 4.9 (29.1K) | **16 / 26** |
| [Royal Dream Island: Domino](https://play.google.com/store/apps/details?id=com.idngames.royaldream.island&gl=ID) | 4 Sep 2026 | 112 | 253K | 2,264 | 3,000-1,000,000 | 4.1 (1.7K) | **30 / 35** |
| [Ragnarok: GO](https://play.google.com/store/apps/details?id=com.ggv.rogosea.aos&gl=ID) | 27 Oct 2026 | 59 | 350K | 5,943 | 19,000-1,899,000 | 4.7 (52.2K) | **35 / 31** |
| [Boss Party](https://play.google.com/store/apps/details?id=com.bossgame.domino&gl=ID) (domino) | 23 Mar 2024 | 1,007 | 4.51M | 4,476 | 3,000-1,000,000 | 4.1 (22.9K) | 67 / not in top 51 |
| [Warteg Simulator](https://play.google.com/store/apps/details?id=com.wartegsim.perlium&gl=ID) | 18 Nov 2026 | 37 | 462K | 12,447 | 5,000-25,000 | 4.8 (2.8K) | 77 / not in top 51 |
| [Juragan Kosan](https://play.google.com/store/apps/details?id=com.juragankos.simulator&gl=ID) | 12 Nov 2026 | 43 | 342K | 8,000 | 9,000-179,000 | 4.8 (4.0K) | 88 / not in top 51 |
| [Onthel Life](https://play.google.com/store/apps/details?id=com.Malala.OnthelLifeStreetBike&gl=ID) | 5 Nov 2026 | 50 | 9.14M | 184,055 | **none listed** | 4.6 (77.3K) | not in top 100 (but #1 free) |
| [Drag Bike 201m Sunmori](https://play.google.com/store/apps/details?id=com.MariBerkembang.DragBike201mSunmori&gl=ID) | 24 Aug 2026 | 122 | 18.72M | 152,973 | **none listed** | 4.5 (121.7K) | not in top 100 (but #5 free) |
| [Bus Simulator Indonesia](https://play.google.com/store/apps/details?id=com.maleo.bussimulatorid&gl=ID) | 27 Mar 2017 | 3,560 | 249.41M | 70,056 | **none listed** | 4.1 (3.76M) | not in top 100 (#28 free) |
| *Global titles, for context only: installs are mostly outside Indonesia* | | | | | | | |
| [Mobile Legends](https://play.google.com/store/apps/details?id=com.mobile.legends&gl=ID) | 24 Sep 2016 | 3,744 | 970.42M | 259,183 | 3,000-1,678,880 | 3.7 (39.3M) | 3 / 3 |
| [Gossip Harbor](https://play.google.com/store/apps/details?id=com.mergegames.gossipharbor&gl=ID) | 9 Sep 2022 | 1,568 | 115.04M | 73,367 | 15,000-1,690,000 | 4.3 (761K) | 5 / 5 |
| [Kingshot](https://play.google.com/store/apps/details?id=com.run.tower.defense&gl=ID) | 3 Mar 2025 | 662 | 64.15M | 96,911 | 17,000-1,999,000 | 4.7 (1.68M) | 9 / 13 |
| [Magic Chess: Go Go](https://play.google.com/store/apps/details?id=com.mobilechess.gp&gl=ID) | 20 Feb 2025 | 673 | 45.75M | 67,983 | 2,700-1,678,880 | 4.1 (384K) | 10 / 9 |
| [Top Lords](https://play.google.com/store/apps/details?id=com.gamespark.topking.gp&gl=ID) | 25 Jun 2026 | 182 | 7.04M | 38,585 | 15,500-1,539,000 | 4.9 (139K) | 29 / 34 |

Free-chart ranks: [Similarweb top-free ID, 20 Dec](https://www.similarweb.com/api/topapps?store=google&country=indonesia&category=games&mode=top-free). AppBrain and Play installs disagree for some titles (e.g. Magic Chess 32M vs 45.75M); Play values are used above.

**Proxy index (derived).** Revenue by rank is not public, so I assumed revenue is proportional to 1/rank^k and tested k = 0.7, 1.0, 1.3. Index = (1/rank^k) / millions of installs, using the 25 Dec AppBrain rank. Indonesia-focused titles only. Higher = more revenue rank per install. Units are meaningless; only the order matters.

| Title | per cumulative install: k=0.7 / 1.0 / 1.3 | per recent-30-day install (AppBrain): k=0.7 / 1.0 / 1.3 |
|---|---|---|
| Royal Dream Island | 0.365 / 0.132 / 0.047 | 0.71 / 0.26 / 0.09 |
| Ragnarok: GO | 0.237 / 0.082 / 0.028 | 1.02 / 0.35 / 0.12 |
| Juragan Kosan | 0.127 / 0.033 / 0.009 | 0.14 / 0.04 / 0.010 |
| Warteg Simulator | 0.103 / 0.028 / 0.008 | 0.12 / 0.03 / 0.009 |
| Warung Life Simulator | 0.069 / 0.030 / 0.013 | 0.08 / 0.03 / 0.015 |
| Boss Party | 0.012 / 0.003 / 0.001 | 1.17 / 0.33 / 0.09 |
| Higgs Games Island | 0.008 / 0.008 / 0.008 | 0.91 / 0.91 / 0.91 |

**Warung Life Simulator over time**
- 25 Nov: #21 grossing, #6 free, 199,215 installs — [Industry.co.id](https://m.industry.co.id/read/159811/warung-life-simulator-masuk-25-besar-terlaris-ini-isi-update-1-2)
- 5 Dec and 13 Dec: #6 free, but outside the 25 grossing ranks shown — [Sensor Tower 5 Dec](https://app.sensortower.com/top-charts?os=android&country=ID&category=game&device=android&date=2026-12-05), [13 Dec](https://app.sensortower.com/top-charts?os=android&country=ID&category=game&device=android&date=2026-12-13). Ragnarok: GO was #25 on both dates.
- 20 Dec: #26 (Similarweb). 25 Dec: #16 (AppBrain), one day after its 24 Dec update.
- So it has stayed in roughly the top 16-30 band for a month rather than spiking once, though the exact rank on 5 and 13 Dec is unknown [M]
- Monetisation: ads plus optional IAP; "support" packs that remove ads and give a leaderboard title — [Gizmologi](https://gizmologi.id/game/warung-life-simulator-500-ribu-unduhan/)

### Inferences
- Popularity is not conversion. Onthel Life (#1 free, 9.1M installs), Drag Bike Sunmori (18.7M) and Bus Simulator Indonesia (249M) list no IAP and do not appear in the grossing top 100. They may earn well from ads, which this chart cannot see [H on absence from the chart; ad income unknown]
- Warung reached #16 with a top item of only Rp 99,000, against Rp 0.76-1.9M ceilings for casino/MMO/4X titles. That fits many small payers rather than a few whales, but no payer data confirms it [L-M]
- Three sims released within a week of each other (12-18 Nov 2026) all reached the grossing top 100 with under 2.1M installs. This suggests the theme-plus-IAP format monetises, not just one title [M]. It also means the niche is crowding quickly.

### Gaps: what the proxy cannot show
- **Launch spikes.** All three sims are 37-43 days old. Nearly all their installs are recent, so rank reflects early enthusiasm. Nothing here shows day-60 or day-180 revenue. A small cumulative denominator mechanically favours new games.
- **Seasonality.** The 25 Dec chart falls in the holiday period.
- **Actual revenue, payer count or payer %.** A rank is ordinal; the gap between #16 and #77 is unknown.
- **Ad revenue, and payments outside Google Play** (third-party top-up sites, web shops). This may understate Mobile Legends, Free Fire and Higgs in particular.
- **Indonesian installs.** Play counts are global. "Indonesia-focused" is my judgement from language and theme.
- **Installs that bypass Play or belong to an older app.** Ragnarok: GO has 52K ratings on 350K installs (15%, versus 1.4% for Warung), so its install count probably understates its real audience and flatters its index. Royal Dream Island could also be receiving players from elsewhere; not verified.

## 3. Which title or genre is best on the proxy, and how robust is it?

### Takeaway
On pure revenue rank per install, domino/social-casino and MMORPG win at every setting tested among recent releases. For an original game by a tiny team, the most relevant winner is the local slice-of-life business sim, with Warung Life Simulator as the best case. That second conclusion rests on about 40 days of data and one clear standout.

### Cited Findings
- Royal Dream Island and Ragnarok: GO rank above all three sims at every k and with both denominators (tables above). Higgs and Boss Party beat the sims only on recent installs, and lose or tie on cumulative installs. Boss Party's recent base is just 45K — [AppBrain](https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id)
- The order **among** the three sims is not robust. Warung leads at k=1.3, Juragan at k=0.7 and k=1.0. Differences at k=1.0 are too small to interpret.
- Warung's lead in absolute grossing rank is robust across sources: #21, #26 and #16 on three dates from three sources, versus #77 and #88 for the other two.

### Inferences

| Candidate | Proxy strength | Fit for solo/tiny original game | Confidence |
|---|---|---|---|
| Domino / social casino | Highest | Poor: 18+ rating, IAP up to Rp 1M, simulated-gambling exposure (legal check needed; not researched here) | M that it converts |
| MMORPG | High | Poor: licensed IP, live servers, large content load | M |
| MOBA / 4X / sports / battle royale | High revenue per download at subgenre level | Poor: scale and marketing budgets | M |
| **Local business/life sim with IAP** | Medium, well above the "Simulator" genre average implied by Q1 2025 data | **Best** | M for "converts now"; L for "lasts" |
| Local vehicle/bike sims without IAP | None on this chart | Easy to build, but ad-only | H that they are absent from the grossing chart |

- The two datasets do not conflict. The average Indonesian simulator converts poorly (Section 1), while a few emotionally strong, IAP-equipped local sims convert far better (Section 2). Survivorship bias applies: failed warung-style sims are invisible in a top-100 chart.
- Practical test before committing: re-check grossing rank for Warung, Warteg and Juragan Kosan in late January and late February 2027. If all fall out of the top 100, the niche is a launch-spike market.

### Gaps
- No revenue figure for NeoPaw Studio or any of the three sims was found.
- How many similar local sims launched and failed is unknown, so the odds of success cannot be estimated.
