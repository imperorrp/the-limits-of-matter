# Editorial guide — The Limits of Matter

Voice and structure for the HLM-scale report. Follow this on every chapter.

## Product voice

Write like a clear technical report for smart generalists and builders:

- Concrete nouns (blade, wafer, melt, crack) over abstractions
- Short-to-medium sentences
- Explain a term the first time it matters
- Trade-offs and practice, not slogans

**Ban list:** revolutionary, game-changing, unlock synergy, curriculum CTAs, unrelated software digressions, empty “why it matters” hype.

## Three questions (keep visible in the intro)

The report always serves:

1. How do the core material systems work?
2. Where do the real engineering trade-offs sit?
3. What is expensive or hard to scale — and what compresses with volume?

## Chapter template

Every chapter file uses frontmatter (see content schema) and body structure:

1. **Takeaways** (required in frontmatter) — one dense paragraph. Skimmable. Decision-oriented. Concrete.  
2. **Body** — plain teaching: what it is, how it works, options, trade-offs, practice/cost.  
3. **Optional subsections** with clear `##` headings.  
4. **Links** to material records or explorer presets when useful.

### Takeaways format

```text
Takeaways: [Who uses this / what it is]. [Main options and where each wins]. [Key trade-off or cost driver]. [What fails or stays hard at scale].
```

Good (HLM-like):

> Takeaways: Aluminum builds most frames (strong, light, easy to machine); steel goes where parts grind (gears, shafts, bearings); titanium saves weight at hardpoints; composites lighten limbs; polymers cover and route. Mass, wear, and manufacturability decide—not a single “best metal.”

Bad:

> Takeaways: Materials are incredibly important for the future of technology and innovation across many industries.

## Numbers and sources

- Prefer **indicative** engineering values for intuition.
- Mark non-design values clearly when needed.
- Frontier or precise claims get a source in the Sources chapter or inline citation note.
- Never invent statistics.

## Reading level

Assume a curious engineer, founder, or advanced student. Do not assume a materials PhD. Do not write down.

## Visual stage

Each chapter sets `visual` to an id the report stage understands (`intro`, `structure`, `process`, `explorer`, `placeholder`, …). The stage must never be empty: diagram, takeaway echo, or figure label.

## Length

**Hard cap: ~12,000 words across all chapters.** This is a report to be read, not a textbook to be shelved.

- Spine chapters (00–08): ~250–400 words. Enough to teach without padding.  
- Family chapters (09–17): ~550–800 words. Deep enough for mechanism + trade-off + cost; not a survey of everything.  
- World layer (18–22): ~300–500 words.  
- Prefer one clear chapter over five thin ones.

**The density test.** Before adding a paragraph, ask whether it carries a mechanism, a number, or a trade-off that changes what a reader would do. If it only restates the takeaway in longer form, cut it. Length is the easiest thing to add and the least valuable.
