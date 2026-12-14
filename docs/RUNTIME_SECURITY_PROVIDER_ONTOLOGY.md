# Runtime Security Provider Ontology

## Core distinction

```text
Policy Authority != Enforcement Provider
Detection != Authorization
Tool Availability != Permission
Credential != Mandate
Mandate != Execution
Provider Finding != Canonical Verdict
Provider Failure != Authority Expansion
```

## Institutional naming boundary

**TRUST54** is the canonical name for the AGENTROPOLIS institution for technical trust, cryptographic verification, attestations, and provenance. This ontology describes the namespace; the institution's citywide anchor remains in [`AGENTROPOLIS-CANON.yaml`](https://github.com/AGENTROPOLIS-CITY-OF-AGENTS/PUBLIC-PORT-DISTRIBUTION-MEMBRANE/blob/main/AGENTROPOLIS-CANON.yaml). The pending machine-readable anchor is `registry/institutions/trust54.anchor.yaml` in [PUBLIC-PORT PR #235](https://github.com/AGENTROPOLIS-CITY-OF-AGENTS/PUBLIC-PORT-DISTRIBUTION-MEMBRANE/pull/235); no claim is made that it is on main. This designation does not create a runtime, identity issuer, signature authority, policy decision point, or execution permission.

- **ENTITY54** retains identity and authorization. **ATG** retains semantic contracts. **AEGIS** retains risk and policy assurance. **APEX54** retains security governance and release verification. **FORENSIC54** retains audit and evidence examination.
- **NETWORK54** and **GRIDMESH** consume verification evidence when properly bound. They are not sources of authority. Missing or unqualified verifiers fail closed; no dependency or live route is enabled by this name.
- **NETERU**, **NTRU Studios**, and their related story, media, and entertainment identities are separate. A real cryptographic algorithm named **NTRU** is an algorithm reference, not a name or alias for TRUST54.
- A legacy technical identifier may be retained only as a scoped discovery/display compatibility reference. It must not resolve lore into the technical namespace, grant authority, or change any signed payload, key, receipt, or authorization record.

## Entities

### RuntimeSecurityProvider
A replaceable implementation that intercepts or constrains execution.

Attributes:
- provider_id
- provider_type
- version
- deployment_scope
- trust_level
- health_state
- supported_capabilities

### CanonicalActionEvent
Provider-neutral normalized representation of a requested action.

### EnforcementDecision
Canonical decision produced under AEGIS policy:
ALLOW, DENY, STEP_UP, REDACT, REWRITE, SANDBOX, QUARANTINE.

### ProviderFinding
Security evidence emitted by a provider. Findings may influence assurance and risk but do not independently grant or revoke authority.

### RuntimeEnforcementReceipt
Evidence connecting request, policy, provider, decision, execution result, and timestamps.

## Relationships

```text
Agent -> possesses -> Credential
Agent -> operates_under -> Mandate
Mandate -> constrains -> ExecutionEnvelope
AEGISPolicy -> governs -> CanonicalActionEvent
RuntimeSecurityProvider -> enforces -> EnforcementDecision
RuntimeSecurityProvider -> emits -> ProviderFinding
EnforcementDecision -> produces -> RuntimeEnforcementReceipt
54T -> verifies -> RuntimeEnforcementReceipt
Audit -> preserves -> RuntimeEnforcementReceipt
```

## Invariants

1. Provider replacement MUST NOT change authority semantics.
2. Provider findings are evidence, never self-executing governance.
3. A provider may reduce effective capability under fail-safe policy but may not enlarge declared authority.
4. Runtime enforcement receipts remain interpretable without provider-specific software.
5. Economic authority is modeled separately from generic execution capability.
