import { ready, type HostMessage } from "../shared/contracts/messages";
export function handleMessage(
  input: unknown,
  workspace: HostMessage["payload"],
): HostMessage | undefined {
  const result = ready.safeParse(input);
  if (!result.success) return;
  return {
    version: 1,
    type: "workspace/initialized",
    requestId: result.data.requestId,
    payload: workspace,
  };
}
