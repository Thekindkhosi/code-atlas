# ADR 2 — Validate messages at both endpoints

Accepted for Phase 00. Static types cannot validate messages at runtime. Use strict Zod schemas, protocol version 1 and a UUID echoed by the response. Ignore unrelated responses. Reject unknown fields. Avoid sending absolute paths. Additional operations require explicit contracts and host authorization. The runtime validation cost is acceptable for initialization.
