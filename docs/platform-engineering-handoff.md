# Platform engineering handoff

Source: founder decision FD-IDENTITY-1 in `docs/founder-decisions.md`.

This is an evaluation request. It does not add a runtime, a version lock, or release tooling.

## Approved constraints

- Each product releases, patches, and ships on its own cycle.
- No product is the required entry point, and no product owns the platform.
- Unification is explicit and optional.
- Interoperability is a versioned contract, not an implicit dependency.
- Customers may keep third-party technology.
- The platform release mechanism is not decided.

## Evaluate

- Independent product release cycles, including security patches that do not wait on other products.
- Platform capability milestones that are not a synchronized product version.
- Compatibility certification for combinations the company claims to support.
- Versioned interoperability contracts.
- Which product combinations are supported, and what happens when one product is absent.
- How third-party systems participate without becoming a required OpsDevCode product.
- Upgrade semantics when one product moves and the others do not.

Capability-driven milestones and compatibility certification are proposed directions.
They are not approved implementation requirements.
