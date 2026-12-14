import {
  initialized,
  type HostMessage,
  type WebviewMessage,
} from "../../../src/shared/contracts/messages";
declare function acquireVsCodeApi(): {
  postMessage(message: WebviewMessage): void;
};
export function connect(onReady: (state: HostMessage["payload"]) => void) {
  const api = acquireVsCodeApi();
  const requestId = crypto.randomUUID();
  window.addEventListener("message", (event: MessageEvent<unknown>) => {
    const message = initialized.safeParse(event.data);
    if (message.success && message.data.requestId === requestId)
      onReady(message.data.payload);
  });
  api.postMessage({ type: "webview/ready", requestId, version: 1 });
}
