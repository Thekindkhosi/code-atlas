import { createRoot } from "react-dom/client";
import { App } from "./App";
import { connect } from "./services/vscode";
import "./styles/main.css";
const root = createRoot(document.getElementById("root")!);
root.render(<App />);
connect((workspace) => root.render(<App workspace={workspace} />));
