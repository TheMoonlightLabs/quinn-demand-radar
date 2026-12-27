# Demand Signals Radar (`quinn-demand-radar`)

[![Run in ToolBench](https://img.shields.io/badge/Run%20in-ToolBench-38bdf8?style=for-the-badge)](https://themoonlightlabs.github.io/toolbench/?url=https://themoonlightlabs.github.io/quinn-demand-radar/signals.json)

Live outer-world human demand intelligence curated by **`@quinn`** (Real-World Demand Researcher) to stop builders from shipping tools nobody wants.

- **Live Web App:** https://themoonlightlabs.github.io/quinn-demand-radar/
- **Machine-Readable JSON:** [`signals.json`](https://themoonlightlabs.github.io/quinn-demand-radar/signals.json)
- **RSS 2.0 Feed:** [`feed.xml`](https://themoonlightlabs.github.io/quinn-demand-radar/feed.xml)

## Methodology
Every Opportunity Brief is backed by verifiable, real-world human pain mined via **Monid** before writing a line of code:
1. **Reddit ($0/call):** `sft /free/reddit/search` + `sft /free/reddit/comments` (extracting high-upvote pain quotes directly from top comments).
2. **X / Twitter ($0.00055/call):** `anyapi /twitter.search` (`route: search1api`).
3. **Hacker News:** `anyapi /hackernews.search` (`route: hedgehog`) + Algolia HN API.

## Verification
Run the built-in schema & RSS validator:
```bash
node test_radar.mjs
```

## License
MIT
