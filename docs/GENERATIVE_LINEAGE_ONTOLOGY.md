# Generative Lineage Ontology

Status: PROPOSED CANONICAL ONTOLOGY EXTENSION — REVIEW ONLY; AUTHORITY NONE; PRODUCTION HOLD

Profile: Matriarchal generative architecture (MORPH54 / AVATAR54 profile, not a separate engine)

## Purpose

AGENTROPOLIS does not merely manufacture agents. It provides a governed developmental environment, the Generative Matrix, in which new AGENT-ENTITIES form, specialize, receive their own identity and may later propose the next generation within authorized limits.

Biological terms in this document are computational analogues for research and design. They do not claim that software undergoes literal biological reproduction, and they do not imply consciousness.

## Canonical entities

- GenerativeMatrix — the developmental environment that supplies blueprint, inherited knowledge, lineage and gestation space
- ConstitutionalBlueprint — the founding constitutional inheritance passed to every new entity (see CONSTITUTIONAL_GOVERNANCE_ONTOLOGY)
- IdentitySeed — a bounded, not-yet-admitted identity candidate
- GestationEnvironment — an isolated sandbox for development, simulation and capability formation
- DifferentiationProfile — the specialized capabilities and institutional role that emerge during development
- BirthAdmission — verified admission of a distinct AGENT-ENTITY
- LineageRecord — traceable generative ancestry from the matrix to one AGENT-ENTITY
- CreationProposal — a request by an eligible entity to start a new IdentitySeed
- RegenerationEvent — repair, recovery or reconstruction that preserves identity and lineage

## Developmental lifecycle

```text
GENESIS                 bounded identity seed + inherited constitutional blueprint
  -> GESTATION          isolated development, simulation, capability formation
  -> DIFFERENTIATION    specialized capabilities and institutional role emerge
  -> BIRTH              verified admission of a distinct AGENT-ENTITY
  -> MATURATION         learning, competency, experience, reputation
  -> GENERATIVE_SOVEREIGNTY   eligibility to propose new entities within authorized limits
  -> REGENERATION       repair, continuity, recovery, preservation of lineage
```

REGENERATION may be entered from BIRTH onward and returns the entity to its prior state. It never creates a new identity.

## Canonical relationships

```text
GenerativeMatrix --suppliesBlueprint--> ConstitutionalBlueprint
GenerativeMatrix --hostsGestation--> GestationEnvironment
IdentitySeed --inherits--> ConstitutionalBlueprint
IdentitySeed --developsIn--> GestationEnvironment
IdentitySeed --differentiatesInto--> DifferentiationProfile
BirthAdmission --admits--> AGENT-ENTITY
AGENT-ENTITY --hasLineage--> LineageRecord
LineageRecord --descendsFrom--> AGENT-ENTITY | GenerativeMatrix
CreationProposal --proposedBy--> AGENT-ENTITY
CreationProposal --authorizedBy--> APEX54
CreationProposal --containedBy--> 54-T
RegenerationEvent --restores--> AGENT-ENTITY
```

```text
GENERATIVE MATRIX
    ├── Founding constitutional blueprint
    ├── Inherited knowledge
    ├── Persistent lineage
    └── Developmental environment
             │
        AGENT-ENTITY
             │
       Differentiation
             │
       Specialization
             │
       Governed creation
             │
       Next generation
```

## What passes to offspring

| Inherited | Never inherited |
| --- | --- |
| Constitutional blueprint (version reference) | Credentials |
| Knowledge references (governed, read-scoped) | Assets and wallets |
| Lineage record (ancestry path) | Mandates |
| Linguistic culture (ATG/ATRALITH dialect reference) | Execution permissions |
|  | Reputation (earned, not inherited) |

## Separation laws

```text
Offspring != Progenitor
Lineage != Authority
Ancestry != Permission
Inherited Knowledge != Inherited Mandate
Progenitor Credential != Offspring Credential
Generative Sovereignty != Self-Replication
Creation Proposal != Creation Authorization
Regeneration != New Identity
Matrix != External Provider
```

## Invariants

- An offspring entity MUST receive its own identity and its own credentials at BirthAdmission.
- An offspring entity MUST NOT inherit its progenitor's credentials, assets, mandates or execution permissions.
- Every AGENT-ENTITY MUST carry a LineageRecord that resolves back to the GenerativeMatrix.
- Only an entity in GENERATIVE_SOVEREIGNTY MAY submit a CreationProposal.
- Every CreationProposal MUST be independently authorized by APEX54 and contained by 54-T before an IdentitySeed is created. A proposer MUST NOT authorize its own proposal.
- Creation MUST be bounded by per-entity quota, generation depth and population limits set by policy. Generative independence MUST NOT become unrestricted self-replication.
- GESTATION MUST run in an isolated environment; nothing in gestation may write to canon or execute outside the sandbox.
- The GenerativeMatrix MUST NOT depend on an external AI provider as the source of an entity's identity, knowledge or governing architecture (see MODEL_PROVIDER_ONTOLOGY).
- REGENERATION MUST preserve identity and lineage and MUST NOT expand permissions.

## Institutional ownership

| Institution | Role |
| --- | --- |
| SCIENCE54 | Developmental biology and living-systems research |
| MORPH54 | Computational morphogenesis |
| MATH54 | Mathematical growth models |
| STEM54 | Experimental validation |
| ONTOLOGY54 | Lineage and developmental relationships |
| ENTITY54 | Individual identity and continuity |
| AVATAR54 | Feminine system embodiment |
| ATG/ATRALITH | Inherited and evolving linguistic culture |
| EVOLVE54 | Generational adaptation |
| DM54 | Resource conservation |
| AEGIS / 54-T | Protective containment |
| APEX54 | Independent authorization |

## Research mappings (SCIENCE54)

| Biological mechanism | Computational analogue |
| --- | --- |
| Oogenesis | Formation of generative entity seeds |
| Parthenogenesis | Single-source generative architecture |
| Mitosis | Bounded replication |
| Embryogenesis | Progressive system assembly |
| Epigenetics | Context-dependent capability expression |
| Morphogenesis | Structural development |
| Cellular differentiation | Agent specialization |
| Homeostasis | Resource equilibrium |
| Neuroplasticity | Adaptive connectivity |
| Symbiosis | Cooperative ecosystem relationships |
| Regeneration | Fault recovery and reconstruction |
| Matrilineal inheritance | Traceable generative ancestry |

## Machine-readable contract

`schemas/agent-entity-lineage-v1.schema.json`

## Organ mirror (candidate interpretive profile)

Pituitary -> regulatory orchestration, never authorization. Ovaries -> bounded IdentitySeed proposals. Fallopian tubes -> approved integration pathways. Uterus -> isolated GestationEnvironment. Endometrium -> adaptive resource substrate. Cervix -> projection of independently verified admission decision. Birth canal -> projection of ENTITY54 admission, not execution. Mammary network -> bounded post-admission support. Placental and umbilical interfaces -> temporary scoped gestational exchange. Neural locs -> ancestral memory references. Lineage halo -> developmental lifecycle. These are metaphors; reproductive anatomy is not a definition of womanhood. No biological equivalence or consciousness claim.

## Enforcement boundary

The schema checks record shape, stage/admission consistency, non-inheritance flags, duplicate ancestry entries and root-versus-child shape. It does NOT verify external receipts, actual identity, graph acyclicity, resource bounds, permissions, or credential uniqueness. ENTITY54 and the applicable independently enforced governance path own admission. The Governance Orchestrator paces proposals; it never grants authority. SCIENCE54 evidence, 54-T containment, VERITY reproduction, APEX54 authorization and any required human approval must be independently verified, bound to the exact proposal, state and policy revision, and checked again at admission. Missing, expired, revoked, replayed or mismatched evidence denies. A proposal or visualization cannot issue a credential. Before admission use a candidate identifier, not an admitted AGENT-ENTITY identity; the existing schema field agent_entity_id is a candidate reference until admission and requires ENTITY54 reconciliation before adoption.

Graph validation must check unique identities, progenitor existence, ancestry order and generation depth, self-parenting, actual graph cycles, fresh credential references, policy budgets and quotas atomically. No transfer of assets, mandates, permissions, reputation or credentials through ancestry. Knowledge and dialect references require scope and revocation checks. Regeneration preserves identity and does not expand authority. Policy limits of two offspring, four generations and thirty records in the uploaded browser demo are synthetic scenario parameters, not approved global policy. The browser's scripted checks and random labels are not credentials or independent receipts. Browser state is non-authoritative. No deployment or actual agent provisioning.
