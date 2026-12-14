// @vitest-environment jsdom
import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { App } from "../../webview/src/App";
it("shows connection, empty workspace and restricted folder states", () => {
  const view = render(<App />);
  expect(screen.getByRole("status").textContent).toContain("Connecting");
  view.rerender(<App workspace={{ folders: [], trusted: true }} />);
  expect(screen.getByText(/Open a folder/)).toBeTruthy();
  view.rerender(<App workspace={{ folders: ["sample"], trusted: false }} />);
  expect(screen.getByText("sample")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("Restricted mode");
});
