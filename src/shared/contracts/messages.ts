import { z } from "zod";
const request = { version: z.literal(1), requestId: z.string().uuid() };
export const ready = z.strictObject({
  ...request,
  type: z.literal("webview/ready"),
});
export const initialized = z.strictObject({
  ...request,
  type: z.literal("workspace/initialized"),
  payload: z.strictObject({
    folders: z.array(z.string()),
    trusted: z.boolean(),
  }),
});
export type WebviewMessage = z.infer<typeof ready>;
export type HostMessage = z.infer<typeof initialized>;
