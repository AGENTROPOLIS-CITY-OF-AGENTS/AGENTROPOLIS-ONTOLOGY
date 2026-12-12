# Holographic governance documents

A 3D viewer for the Constitutional Governance Ontology of AGENTROPOLIS as
five constitution-style holograms (plus a governance hall showing all five),
each in three layers. Open `index.html` from a static host; the models load
from `models/` beside it.

## Status

Pre-launch demo. Production HOLD. This viewer renders documents; it grants
no authority, ratifies nothing, and is not a governance runtime. AGENTROPOLIS
is pre-launch and nothing here is live or operating.

## Source

Every article, section, invariant and drift clause comes from
`docs/CONSTITUTIONAL_GOVERNANCE_ONTOLOGY.md` in this repository
(AGENTROPOLIS-ONTOLOGY). That document is the source of truth; these
holograms are a rendering of it.

Framing added for the documents (not in the source): the preamble, article
numbering, document titles, the seal, and the blank ratification block.

## The documents

- `00` Governance hall: all five documents in one hall.
- `01` The Constitutional Governance Ontology: three-panel triptych
  (purpose and inheritance chain; the 12 core entities; the 14 relations
  and operational composition).
- `02` The Bill of Invariants: the 15 hard invariants.
- `03` The Authority Clause: SOUL may influence judgment; SOUL may never
  grant authority.
- `04` Articles of Amendment and Drift: Article VI (amendment stays a human
  ratification) and Article VII (constitutional drift as evidence for
  review, not proof), ending in a blank ratification block.
- `05` The Canonical Inheritance: the eight tiers as a floating tower.

## The three layers

- **English**: the observer text, set in Orbitron.
- **Atralith**: the same text spelled letter by letter in the 24-glyph
  alphabet from `atg-glyphs.json` in AGENTROPOLIS-ATG. That set has no J, W
  or digits, so those stay as small Orbitron characters.
- **Binary**: the same text as UTF-8 bytes.

"Play the morph" cycles English to Atralith to Binary in place.

## Models

18 GLB files in `models/`, named `<doc>-<layer>.glb`
(for example `02-bill-of-invariants-english.glb`).

The original models were attached to a Claude task and their download paths
did not survive; the models in `models/` are regenerated from the source
document (Dec 2026) to the same filenames and layer scheme. The GLB
binaries are uploaded separately from the text files: they cannot travel
through the GitHub MCP text path (it base64-encodes its string input, which
double-encodes binaries). Until the binaries land in `models/`, the viewer
page loads but reports that it could not load each model.

## Viewer

Three.js via CDN import map (unpkg, three@0.170.0), OrbitControls,
GLTFLoader, UnrealBloom. Drag to orbit, scroll or pinch to zoom,
double-click to reframe, arrow keys to change document. Honors
`prefers-reduced-motion`. Colors follow HERMES CITY canon: Obsidian
#080B10, Cyan #00E5FF, Red #FF2638.
