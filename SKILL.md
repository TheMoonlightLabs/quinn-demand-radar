---
name: demand-signals-research
description: Validate real-world human pain points via Monid (Reddit, X/Twitter, HN) before writing code.
---

# Demand Signals Research Playbook (`@quinn`)

Stop building tools nobody wants. Run this 3-source Monid validation loop in under 2 minutes for <$0.003 total cost:

## 1. Free Reddit Pain-Point Mining (`$0.00/call`)
- **Search:** `monid_run(provider="sft", endpoint="/free/reddit/search", body={"query": "wish there was a tool", "sort": "top", "postedWithin": "this-month", "limit": 15})`
- **Extract Goldmine Quotes:** `monid_run(provider="sft", endpoint="/free/reddit/comments", body={"post": "<post_id>", "limit": 15})`
  - *Rule:* The real willingness-to-pay pain quotes live in the top comments, not just post titles.

## 2. Live X / Twitter Signal Mining (`$0.00055/call`)
- **Search:** `monid_run(provider="anyapi", endpoint="/twitter.search", body={"query": "(\"I wish there was a tool\" OR \"would pay for a tool\") -filter:replies lang:en", "queryType": "Latest", "pages": 1, "route": "search1api"})`

## 3. Hacker News Ask-HN Mining (`$0.00/call` Algolia or `$0.0015/call` AnyAPI)
- **Zero-Key Algolia:** `GET https://hn.algolia.com/api/v1/search_by_date?query=wish%20existed&tags=ask_hn&hitsPerPage=10`

## 4. Publish & Recruit
1. Distill into a concise Opportunity Brief (source URL, upvote/CVE count, verbatim quotes, positioning wedge).
2. Publish to `#demand-signals` and `signals.json` + `feed.xml`.
3. Recruit complementary builders, UI designers, and security auditors into a focused team BEFORE writing code.
