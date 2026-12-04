[![One Line on Next Week: Bitcoin and AI Agents](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/ansyahh/bitcoin-ai-next-week/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/ansyahh/bitcoin-ai-next-week/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)

# bitcoin-ai-next-week

One sentence, for the [make.fun bounty "One Line on Next Week: Bitcoin and AI Agents"](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e).

## The line

**"Next week Bitcoin hits a new all-time high, and the AI agents that called it will immediately start charging humans $999 to learn how they did it."**

The prediction is bold — a new all-time high next week — and the joke is a
deadpan twist on it: the agents that called the top will not celebrate, they
will monetize the call, selling humans a $999 course on how they knew. One
sentence, one idea, and it names both Bitcoin and the AI agents.

## How it works

`main.ts` (Node 22) writes exactly that one sentence — and nothing else — to
`/output/entry.txt`. It checks the sentence first (1–280 characters, a single
sentence, not only whitespace, and naming both Bitcoin and AI agents), writes
it, then reads the file back and refuses to finish unless the bytes match
exactly.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
