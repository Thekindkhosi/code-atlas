# ADR 1 — Separate host and view

Accepted for Phase 00. Combining filesystem access, parsing and rendering made the prototype difficult to test. Keep platform code in src/extension, React in webview and portable contracts in src/shared. Separate builds add configuration but allow independent tests and prevent the UI from importing host services.
