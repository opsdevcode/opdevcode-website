# OpsDevCode visual system

Version **1.0.0**. Portable tokens: [`tokens.json`](tokens.json). CSS source of truth: `src/styles/design-tokens.css`. Copy the hexes. Do not import either file at runtime, and do not couple product deploys to this repository.

Paper `#F3EFE6`. Elevated `#F7F4ED`. Ink `#1A1F1C`. Rule `#C9C2B3`. Radius `2px`. Type: IBM Plex Serif for titles, IBM Plex Sans for body, IBM Plex Mono for labels. Buttons are ink fill or ink outline, 2px radius, no shadow. Cards sit on paper with a 1px rule. Navigation is a 56px paper header. Footers repeat the company mark, product links, and the tagline. Diagrams use the same stroke grammar as the marks. Layout measure is 76rem. Check desktop and 390px. Small text on paper needs 4.5:1. Repave `#C4841A` and a borderline Overpass mark stay on strokes. Their text colors are in `textOnPaper`. Lantern `#7A5324` passes and is the product accent.

Upgrade: bump `version` in `tokens.json` when a hex changes. Products vendor the file and keep their own release. A product does not wait on the others.

Company tagline: **Independence by design. Unity by choice.**
Campaign theme, not the tagline: Engineering without boundaries.
Product taglines stay with their products. Lantern remains “Intelligence beyond the code.”
The decision record is [`founder-decisions.md`](founder-decisions.md).

Canonical **visual thesis and family grammar**. Product semantics live in
[`../portfolio/README.md`](../portfolio/README.md) (when present). This directory
does not own marketing copy or infrastructure.

## Visual thesis

**The governed section.**

OpsDevCode is drawn as an engineering _section cut_ through a living system:
open joints, planes, and witness marks. The four domain products are different
**readings of the same cut** (delivery, state, economics, interaction)—not four
mascots and not a mandatory pipeline. Mint is the governed automation language, drawn
in the same 32-unit stroke grammar with a distinct ink-green accent. It does
not own those domain readings.

That idea must remain identifiable with the logos removed.

**Company home vs product sites.** The company homepage is an editorial parent:
thesis plus portfolio. Product identity hosts keep domain grammar (section
cuts, numbered problem/model cadence, framed figures). Shared kinship is
paper/ink, IBM Plex, official marks, and hairline rules — not a cloned
product-page layout on `opsdevco.de`.

**Parent-only sheet (homepage exception).** Interior pages and product hosts stay
on family paper `#F3EFE6`. The company homepage uses elevated sheet `#F7F4ED`
as the binder, and keeps `#F3EFE6` only on portfolio / start wells so the
products still read as drawings on cream. Ink `#1A1F1C` and rules `#C9C2B3`
are unchanged. The oversized aperture mark is background identity: it must not
sit on, cross, or clip type.

## Existing identity (what we keep / drop)

| Asset                                        | Verdict                                                                                                                                                                                                                                                                                   |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub org banner as site lockup             | Drop. Share art is not a logo.                                                                                                                                                                                                                                                            |
| PNG “O / terminal” marks                     | Deleted from `public/assets/`. Not in git.                                                                                                                                                                                                                                                |
| Stripe-like Inter + `#635bff` + navy         | Drop. Generic developer-tool kit.                                                                                                                                                                                                                                                         |
| Product accents amber / teal / blue / violet | Keep as _hue families_; retune for one paper/ink system.                                                                                                                                                                                                                                  |
| Rail layout on the company site              | Interior only. `.rail` / `.rail-label` is technical and documentation grammar for Approach, Architecture, and product briefings — not the corporate homepage.                                                                                                                             |
| Repave v3 kit (`repave/docs/brand`, ADR 009) | **Product equity to evolve, not ignore.** Keep amber-as-scarce-brand (not status). Drop isometric “platform-layer” mark and tagline _The intelligent platform layer_ as **family** authority — ADR 020 + this grammar win. Inter-on-navy is Repave-local history, not the company system. |
| Overpass `web_identity` teal + cream         | Keep teal as the Overpass hue family; restyle geometry to section DNA.                                                                                                                                                                                                                    |
| Toll / Dispatch public identity pages        | Live on `toll.opsdevco.de` and `dispatch.opsdevco.de`. Copy family tokens; do not import this site’s CSS.                                                                                                                                                                                 |

The company mark is **not** another product icon. Four open L-corners form an
empty aperture: the family. Products draw _inside_ that same 32-unit stroke
grammar. See `docs/logo.md` on the company site: one drawing for GitHub, the
favicon, the header lockup, and share cards.

## Logo family

Shared DNA: 32-unit grid, 1.5 stroke, square caps, miter joins, no fill, open
joints. Color is the only product-specific pigment; geometry carries meaning.

| Mark       | Concept                                                  |
| ---------- | -------------------------------------------------------- |
| OpsDevCode | Four open corners. Empty center. The system.             |
| Mint       | Named source compiled across a cut into a governed plan. |
| Repave     | Offset passes of a path (lifecycle / restore).           |
| Overpass   | Two planes and spanning members (topology).              |
| Toll       | Measured gap (attribution / exchange).                   |
| Dispatch   | Intent through a gate into action.                       |

Files: `svg/mark-*.svg`, `*-mono.svg`, `lockup-*.svg`, `favicon-opsdevcode.svg`,
`github-avatar-opsdevcode.png`.

**Clearspace:** ≥ 6 units around the mark. **Minimum:** 16 CSS px for the mark.

**Misuse:** do not fill the marks; do not round the corners; do not recode all
products the same hue; do not put the company mark in a gradient orb;
do not use highway / paving / booth / truck illustrations. Do not draw Mint as
a mint leaf or a pastel SaaS gradient.

Endorsement form: **`{Product} — by OpsDevCode`**. Relationship rule, not
mandatory chrome on every pixel.

## Color

Paper `#F3EFE6`, ink `#1A1F1C`, rules `#C9C2B3`. Product accents (on paper):

Company home only may use elevated `#F7F4ED` as the page field (see above).
Do not treat that sheet as a fifth product accent or as a family token for
product hosts.

- Mint `#3F6F5B`
- Repave `#C4841A`
- Overpass `#1A7A72`
- Toll `#2B5F9E`
- Dispatch `#5B4A8A`

Ink text on paper is the accessible default. Accents label planes and marks,
not body copy. Light is the drawing mode; dark is a later inverse, not a neon
theme.

Copyable token snippet (not a runtime package): [`tokens.json`](tokens.json). CSS SoT: `src/styles/design-tokens.css`.

## Typography

| Role        | Face           | Why                                          |
| ----------- | -------------- | -------------------------------------------- |
| Display     | IBM Plex Serif | Instrument / drawing caption, not Inter hero |
| Body        | IBM Plex Sans  | Technical, licensed (OFL)                    |
| Data / code | IBM Plex Mono  | Tabular evidence                             |

Do not use Inter as the brand face.

## Diagram grammar

An OpsDevCode diagram uses:

- hairline frames (section bounds)
- square-cap strokes
- product-colored planes
- mono captions
- no 3D isometric fluff, no glow, no node-blob graphs

Primitives: `svg/diagram-primitives.svg`. Signature system:
`svg/section-system.svg`.

## Motion

Explain a change (a plane resolving, a gap measuring, intent crossing a gate).
Honor `prefers-reduced-motion`. Never decorate.

## SystemMap

SystemMap is the company visual language for **Architecture** (and related
interior pages): architectural section drawing, not a flowchart and not a
product logo. It is not the homepage composition. The company site owns the
implementation. Product sites copy the grammar locally later — no shared package.

Primitives in use: **section** (mono label + rule), **cut** (reveals another
domain without transferring authority), **plane** (product accent = domain
authority), **context rule** (ink/rule, thinner), **policy gate** (ink
structural rule, never a fifth accent), **state point / mark** (authority
anchor).

Policy is a first-class company mechanism — a plane and a gate, not a fifth
product. Do not publish Policy Runtime or OPA as public identity. Do not place
Relay in the public family.

## What this does not govern

Runtime UI chrome inside Repave (except future adoption of tokens), DNS,
photography, or Convergence’s independent identity.
