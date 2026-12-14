import type { HostMessage } from "../../src/shared/contracts/messages";
import { Explorer } from "./components/Explorer";
import { GraphCanvas } from "./components/GraphCanvas";
import { Inspector } from "./components/Inspector";
export function App({ workspace }: { workspace?: HostMessage["payload"] }) {
  return (
    <>
      <header className="flex justify-between items-center px-4 py-3">
        <h1 className="font-semibold">CodeAtlas</h1>
        <span role="status">
          {!workspace
            ? "Connecting…"
            : workspace.trusted
              ? "Connected"
              : "Restricted mode"}
        </span>
      </header>
      <main>
        <Explorer folders={workspace?.folders} />
        <GraphCanvas />
        <Inspector />
      </main>
    </>
  );
}
