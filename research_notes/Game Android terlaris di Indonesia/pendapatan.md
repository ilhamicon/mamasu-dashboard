# Which games earn the most on Google Play in Indonesia

Collected 25 Dec 2026. Confidence labels: [H] high, [M] medium, [L] low.

**Method warnings for the report writer**
- `baseline_appbrain.md` contained only its header and column line, no chart rows. The AppBrain chart of 25 Dec 2026 was therefore collected again; the top 50 is listed under question 3.
- Sensor Tower's public chart page silently ignores `&date=`. Requests for 15 Feb 2026 and 15 Mar 2026 both redirected to `date=2026-12-25` and returned today's chart. Do not treat any "historical" Sensor Tower chart obtained that way as historical.
- The 42matters Indonesia grossing page archived on 11 Apr 2026 states "Last update: 16 Feb 2025". It is a 2025 data point, not a 2026 one.
- A grossing chart gives RANK only. No public source found gives current rupiah or dollar revenue per title.

## 1. How stable is the grossing order through 2026?

### Takeaway
The top 4 is very stable (Higgs Games Island, Roblox, Mobile Legends, eFootball on every AppBrain snapshot from Nov 2025 to Dec 2026). Below that there is heavy churn: only 27 of the Nov 2025 top 50 were still in the top 50 on 25 Dec 2026. [H for the end points, M for "through 2026", because no chart was found for Jan-Jul 2026]

### Cited Findings
Ranks by snapshot:

| Title | 16 Feb 2025 (42matters) | Q1 2025 revenue (Sensor Tower) | 4 Nov 2025 (AppBrain) | ~27 Aug 2026 (SpeeQual citing AppBrain) | 7 Dec 2026 (AppBrain) | 25 Dec 2026 (AppBrain) |
|---|---|---|---|---|---|---|
| Higgs Games Island | 3 | 5 | 2 | 1 | 1 | 1 |
| Roblox | 5 | 6 | 1 | 3 | 3 | 2 |
| Mobile Legends | 1 | 1 | 3 | 2 | 2 | 3 |
| eFootball | 7 | 4 | 4 | 4 | 4 | 4 |
| Gossip Harbor | outside top 10 | outside top 10 | 6 | n/a | 5 | 5 |
| Free Fire | 4 | 2 | 7 | top 6 | 8 | 6 |
| Free Fire MAX | 6 | n/a | 10 | top 6 | 11 | 7 |
| PUBG Mobile | outside top 10 | outside top 10 | 19 | n/a | 7 | 8 |
| Last War: Survival | 2 | 3 | 5 | n/a | 52 | 58 |
| Whiteout Survival | 8 | 7 | 9 | n/a | 14 | 14 |
| Kingshot | outside top 10 | outside top 10 | 17 | n/a | 12 | 9 |
| Warung Life Simulator | - | - | not in top 100 | n/a | 28 | 16 |
| Warteg Simulator | - | - | not in top 100 | n/a | not in top 100 | 77 |
| Juragan Kosan Kos Simulator 3D | - | - | not in top 100 | n/a | not in top 100 | 88 |

- Sources: [42matters, archived](https://web.archive.org/web/20260411050700/https://42matters.com/top-grossing-mobile-games-indonesia); [e27 on Sensor Tower Q1 2025](https://e27.co/shooter-games-explode-in-indonesia-with-50-per-cent-revenue-surge-20250702/); [AppBrain 4 Nov 2025, archived](https://web.archive.org/web/20251104164933/https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id); [SpeeQual, published 27 Aug 2026, modified 26 Oct 2026](https://speequalgames.com/top-5-mobile-games-currently-leading-on-google-play-indonesia-2026-what-publishers-should-learn/); [AppBrain 7 Dec 2026, archived](https://web.archive.org/web/20261207181619/https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id); [AppBrain 25 Dec 2026](https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id).
- Sensor Tower's own page shows the same first 20 positions as AppBrain on 25 Dec 2026, including Warung Life Simulator at #16 — [Sensor Tower](https://app.sensortower.com/top-charts?category=game&country=ID&os=android). These are two trackers reading the same Google chart, so this confirms the reading, not the revenue. [H]
- Warung Life Simulator had about 990K global installs on 7 Dec and about 2.1M on 25 Dec — [7 Dec](https://web.archive.org/web/20261207181619/https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id), [25 Dec](https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id). [H for the published figure; it is AppBrain's estimate]
- Fast decay also exists: Monster Hunter Outlanders went from #15 (7 Dec) to #40 (25 Dec) — same two AppBrain sources. [H]

### Inferences
- The top 4 are live-service or social products with years of audience behind them. Their stability means a small team should not expect to displace them. [M]
- Warung Life Simulator's rank is a launch-window result. On both dates its 30-day installs nearly equal its lifetime installs, so it is about a month old or only recently took off. Durability is unproven: we have under three weeks of chart evidence. [M]
- No local daily-life simulator was recognised in the Nov 2025 top 100, against three on 25 Dec 2026. That is a real shift, but it could be one viral hit plus followers. [M]

### Gaps
- No dated chart found for Jan-Jul 2026. Wayback has no closer AppBrain capture than 4 Nov 2025 and 7 Dec 2026, and none for the Sensor Tower page.
- SpeeQual contradicts itself: it says both Free Fire listings are "in the top six by grossing" and later that neither is in the top five. The two are compatible only if one is #6 and the other is not counted, so use only its ranks 1-4.

## 2. Published revenue estimates for Indonesia

### Takeaway
Only country totals and rank lists are public. The newest usable totals are about US$118M store spend in Q1 2025 (Sensor Tower) and about US$150M for all of H1 2026 (Gamota), which do not reconcile. The only title-level dollar figure found is for 2023. [M]

### Cited Findings
- Q1 2025: Indonesia US$118M in-app purchases (+1% QoQ), second in Southeast Asia after Thailand (US$162M), on 870M downloads (+9% QoQ). Excludes direct-to-consumer payments — [GameDev Reports on Sensor Tower](https://gamedevreports.substack.com/p/sensor-tower-southeast-asia-mobile). [M]
- H1 2026: Indonesia about US$150M store IAP (+2.4% YoY), third after Thailand (~195M) and Malaysia (~160M), on about 1.85B downloads (-2.3% YoY). The author warns that these are noticeably lower than Sensor Tower's and may be net of store fees — [GameDev Reports on SocialPeta & Gamota, 13 Oct 2026](https://gamedevreports.substack.com/p/socialpeta-and-gamota-mobile-game). [M]
- Title level, full year 2023, data.ai gross, both stores: Higgs Domino Island US$15,657,000 (about Rp244 billion), ranked #10. Top of that list: Rise of Kingdoms, Mobile Legends, Ragnarok Origin, Free Fire, EA FC Mobile, Roblox. Excludes third-party top-up — [detikInet, 20 Jan 2024](https://inet.detik.com/games-news/d-7150994/waduh-gamer-ri-keluar-banyak-duit-main-game-judi-online-selama-2023). [M; old, and the app was blocked from Aug 2023]
- Genres by revenue, Q1 2025: MOBA (+32.7% QoQ), 4X strategy (+21.1%), sports (-22.6%) lead; Battle Royale +50%. By DOWNLOADS the leaders are simulators, platformers/runners and arcade — [GameDev Reports on Sensor Tower](https://gamedevreports.substack.com/p/sensor-tower-southeast-asia-mobile). [M]
- Whole-market estimates (all platforms) range from about US$450M (Statista, 2023) through about US$1.9B (Newzoo-class, mobile about US$1.38B) to US$4.28B (Antom, 2025), because definitions differ — [Digital in Asia](https://digitalinasia.com/indonesia-gaming-market/). [L for any single number]
- Foreign publishers are estimated to take 97.5% of the market's money, local studios about 2.5% (Xsolla citing Tech in Asia) — [Digital in Asia](https://digitalinasia.com/indonesia-gaming-market/). [L-M; third-hand]
- Spend per player is only "a handful of dollars a year", while acquisition can cost as little as US$0.10 (Xsolla) — [Digital in Asia](https://digitalinasia.com/indonesia-gaming-market/). [L-M; a payment vendor's claim]

### Inferences
- H1 2026 downloads against store revenue: US$150M / 1.85B downloads = about US$0.08 per download, averaged across all games (my arithmetic). It shows how thin purchase revenue per install is, and is not a forecast for any title. [L-M]
- Simulators win on downloads but are not among the published top revenue genres. Warung Life Simulator at #16 is an exception to that pattern, not proof that the genre as a whole earns well. [M]

### Gaps
- Current revenue of any single title in Indonesia, including Warung Life Simulator: not public. Sensor Tower and AppMagic sell it.
- No Sensor Tower or AppMagic 2026 breakdown for Indonesia by genre was found.
- Niko Partners' Indonesia-only 2025 total was not found in the public material seen.

## 3. Which genres hold the top 50?

### Takeaway
By title count, merge/puzzle/casual leads (10 of 50), then RPG (8). In the top 10 the weight is different: three shooter/battle royale entries, plus domino/social casino, UGC, MOBA, football, merge, 4X and auto-battler with one each. Count is not revenue. [H for the ranks, M for my genre labels]

### Cited Findings
Ranks from [AppBrain, 25 Dec 2026](https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id). Genre assignment is mine, not Google's.

| Genre | Titles in top 50 | Of which top 20 | Ranks |
|---|---|---|---|
| Merge / match-3 / casual puzzle | 10 | 6 | 5, 13, 17, 18, 19, 20, 22, 26, 28, 33 |
| RPG / gacha / MMO / idle RPG | 8 | 0 | 27, 35, 36, 40, 42, 44, 45, 48 |
| Shooter / battle royale | 5 | 4 | 6, 7, 8, 15, 47 |
| Football and other sports | 5 | 2 | 4, 11, 31, 32, 41 |
| Social casino / domino / slot-style | 4 | 1 | 1, 30, 39, 43 |
| 4X / survival strategy | 4 | 2 | 9, 14, 25, 38 |
| Simulation / tycoon / farm / life sim | 4 | 1 | 16, 23, 34, 37 |
| UGC / sandbox | 2 | 1 | 2, 24 |
| MOBA | 2 | 1 | 3, 50 |
| Open-world roleplay | 2 | 0 | 21, 46 |
| Auto-battler | 1 | 1 | 10 |
| Base-building strategy | 1 | 1 | 12 |
| Not verified (Top Lords, Top Force) | 2 | 0 | 29, 49 |

Top 50 list: 1 Higgs Games Island; 2 Roblox; 3 Mobile Legends; 4 eFootball; 5 Gossip Harbor; 6 Free Fire; 7 Free Fire MAX; 8 PUBG Mobile; 9 Kingshot; 10 Magic Chess: Go Go; 11 EA Sports FC Mobile 27; 12 Clash of Clans; 13 Candy Crush Saga; 14 Whiteout Survival; 15 PUBG Mobile Flash; 16 Warung Life Simulator; 17 Gardenscapes; 18 Tasty Travels; 19 Flambé: Merge & Cook; 20 Royal Match; 21 OneState RP; 22 Royal Kingdom; 23 Township; 24 Minecraft; 25 Last Z; 26 Homescapes; 27 Genshin Impact; 28 Hollywood Merge; 29 Top Lords; 30 Royal Dream Island: Domino; 31 8 Ball Pool; 32 The Spike Cross; 33 Foodstars: Merge & Cook; 34 Heartopia; 35 Ragnarok: Go; 36 Silver Palace; 37 Hay Day; 38 Last Asylum: Plague; 39 Coin Master; 40 Monster Hunter Outlanders; 41 Top Eleven; 42 Sword x Staff; 43 Zynga Poker; 44 Butcher Hero; 45 RF Online Next; 46 Sunday City; 47 Call of Duty Mobile Garena; 48 Cheeky Lord; 49 Top Force; 50 Honor of Kings.

- Local daily-life sims in the top 100: Warung Life Simulator #16 (2.1M global installs, 4.9), Warteg Simulator #77 (460K), Juragan Kosan Kos Simulator 3D #88 (310K) — [AppBrain](https://www.appbrain.com/stats/google-play-rankings/top_grossing/game/id). [H]

### Inferences
- Food/cooking plus merge recurs (Gossip Harbor, Tasty Travels, Flambé, Foodstars), next to the warung/warteg sims. Food as a theme earns in two different genres. [M]
- For a tiny team, most of the leading genres need live servers, licences or a large content team (MOBA, shooters, football, 4X, gacha). The simulation row is the only one where a title with about 2M installs sits in the top 20. [M]

### Gaps
- Revenue per genre cannot be derived from ranks.
- Developer nationality of the three local-themed sims was not verified here.

## 4. Blind spots of the Play chart

### Takeaway
The chart undercounts games with strong off-Play top-up and games funded by ads. The bias probably makes Mobile Legends, Free Fire and similar titles bigger than their rank suggests, and it hides ad-funded local games. The size of the bias in Indonesia is not public. [M]

### Cited Findings
- Grossing rank counts in-app purchases and paid downloads; ad revenue is not included because the stores do not see it. This is a tracker's explanation; no Google page stating the formula was found — [Apptopia](https://help.apptopia.com/knowledge/store-ranks). [M; read via search result]
- 26.9% of in-game payments in six Southeast Asian countries go through third-party stores, the highest share in Asia — [GameDev Reports on Niko Partners, 31 Oct 2025](https://gamedevreports.substack.com/p/niko-partners-southeast-asia-games). Regional, not Indonesia. [M]
- 52.4% of surveyed Indonesian gamers use third-party payment platforms. This is a share of people, not money, from a whitepaper co-published with a payment vendor — [Business Wire / Xsolla & Niko Partners](https://www.businesswire.com/news/home/20261029426002/en). [M; read via search result]
- Sensor Tower, H1 2026, US only: about 30% of revenue of the top 100 casino titles is now outside the app stores; RPG is a close second; strategy and particularly puzzle are low — [PocketGamer.biz, 25 Aug 2026](https://www.pocketgamer.biz/sensor-tower-reveals-the-hidden-impact-of-d2c-revenue-in-mobile-games/). [M; not Indonesia]
- Vietnam as a regional illustration: store IAP for all games about US$90M in H1 2026, while midcore games alone earned US$177M including local payment channels — [GameDev Reports](https://gamedevreports.substack.com/p/socialpeta-and-gamota-mobile-game). [M]
- iOS: StatCounter puts Android at about 77% and iOS at about 23% of mobile use in Indonesia (Aug 2026) — [StatCounter](https://gs.statcounter.com/os-market-share/mobile/indonesia). Usage, not revenue. [M; read via search result]
- iOS order on 25 Dec 2026 differs: Mobile Legends #1, eFootball #2, Roblox #3, Kingshot #4, PUBG Mobile #5, Gossip Harbor #6; Warung Life Simulator #11; Higgs Games Island only #13 — [Sensor Tower iOS](https://app.sensortower.com/top-charts?category=6014&country=ID&os=ios). [H]

### Inferences
- Warung Life Simulator ranks high on both stores (#16 Android, #11 iOS), so its position is not an artefact of one store. [M]
- "Highest-earning on Google Play" and "highest-earning game in Indonesia" are different questions. Higgs is #1 only for the first; Mobile Legends may lead overall once iOS and top-up sites are added, but that is not proven. [L-M]
- Puzzle and casual ranks are probably closer to true revenue than casino, RPG or MOBA ranks, if the US pattern holds. [L]

### Gaps
- Codashop's or UniPin's share of Indonesian game spending: no public figure found.
- iOS versus Google Play revenue split for Indonesia: no current public figure found.
- Ad revenue of any Indonesian game: not public.

## 5. What Higgs Games Island is, how it earns, and the controversy

### Takeaway
It is the former Higgs Domino Island (same package, `com.neptune.domino`): a domino/card app that also contains slots and is rated 18+. It sells virtual items for Rp3,000 to Rp760,000. It was removed as gambling in Aug 2023, was relisted from Feb 2024 according to its lawyers, and is #1 today. Police cases about chip resale continued after that. It is a poor model for a new small developer. [H]

### Cited Findings
- Play listing on 25 Dec 2026: category Board ("Papan"), rating 18+, IAP Rp3,000-760,000 per item, 100M+ installs, released 12 Nov 2018, updated 30 Nov 2026. Its latest notes announce new slot games ("Slot King of Atlantis", "Slot Train Riches"); the description lists a VIP system and "H Pass". It states that it is entertainment only and unrelated to money gambling — [Google Play](https://play.google.com/store/apps/details?id=com.neptune.domino&hl=id&gl=ID). [H]
- 8 Aug 2023: Communications Minister Budi Arie said the ministry had cut access and taken the app down from Google Play and the App Store — [detikInet](https://inet.detik.com/law-and-policy/d-6865293/bikin-resah-menkominfo-budi-blokir-game-higgs-domino-island), quoted in [detikInet, 12 Aug 2024](https://inet.detik.com/law-and-policy/d-7486115/higgs-domino-island-tegaskan-bukan-judi-online). [H]
- Aug 2024: developer B.I.G Technology Limited, through its lawyers, denied it is online gambling and said the app had been back on Google's store since February 2024, with its PSE registration restored by the ministry — [detikInet](https://inet.detik.com/law-and-policy/d-7486115/higgs-domino-island-tegaskan-bukan-judi-online). [M; this is the developer's claim. The live listing confirms only that it is available now]
- The minister claimed turnover of Rp2.2 trillion (US$150M) a month, about Rp27 trillion a year; data.ai's store estimate for all of 2023 was US$15.66M — both in [detikInet, 20 Jan 2024](https://inet.detik.com/games-news/d-7150994/waduh-gamer-ri-keluar-banyak-duit-main-game-judi-online-selama-2023). [H that both were stated; L for the minister's number]
- June 2025: Riau police arrested 12 suspects over a network that farmed and resold chips through many accounts, with turnover of about Rp3.6 billion — [detikNews](https://news.detik.com/melindungi-tuah-marwah/d-7981899/polda-riau-bongkar-judi-online-higgs-domino-beromzet-rp-3-6-m), [Tirto](https://tirto.id/polda-riau-tangkap-12-tersangka-judi-online-higgs-domino-island-hdtH). [M-H; read via search results]
- Mentawai case: an alleged agent sold HGI chips at Rp57,000 and bought them back at Rp50,000 — [Metro, Instagram](https://www.instagram.com/p/DRB4CUjkWah/?hl=en). [L; social post excerpt, date not verified]

### Inferences
- The two-way chip price is what turns virtual chips into something close to cash. The publisher says no real-money gambling is offered; the resale market sits outside the app. [M]
- The ministry's figure should not be presented as revenue. US$150M a month is more than Sensor Tower's figure for ALL games in Indonesia for a whole quarter (US$118M, Q1 2025). It is either total chip circulation or simply wrong. [M]
- Copying this niche carries takedown, 18+ rating and criminal-adjacency risk, and it needs scale. Not recommended for a solo developer. [H as a judgement]

### Gaps
- No source found showing a formal finding by Komdigi that the present version is lawful or unlawful.
- A Metro TV Facebook excerpt describes an April 2026 Riau case with 210,000 accounts, but it does not name the game in the excerpt. Not used as evidence about Higgs.
- Legal ownership links between B.I.G Technology, "Higgs Games" and "PokerCity" (the publisher named by Sensor Tower) were not verified.
