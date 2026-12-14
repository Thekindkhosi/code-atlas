import { it, expect } from "vitest";
import { handleMessage } from "../../src/messaging/messageHandler";
import { initialized } from "../../src/shared/contracts/messages";
const valid = {
  type: "webview/ready",
  version: 1,
  requestId: crypto.randomUUID(),
};
const workspace = { folders: ["demo"], trusted: false };
it("correlates the workspace response", () => {
  const response = initialized.parse(handleMessage(valid, workspace));
  expect(response.requestId).toBe(valid.requestId);
  expect(response.payload).toEqual(workspace);
});
it.each([
  null,
  { ...valid, version: 2 },
  { ...valid, path: "unexpected" },
  { ...valid, requestId: 3 },
  { ...valid, type: "unknown" },
])("rejects invalid request %j", (input) =>
  expect(handleMessage(input, workspace)).toBeUndefined(),
);
