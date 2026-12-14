const api = acquireVsCodeApi(),
  $ = (id) => document.getElementById(id),
  ns = "http://www.w3.org/2000/svg";
let nodes = [],
  edges = [],
  docs = {},
  selected = null,
  scale = 1,
  x = 20,
  y = 20,
  drag = null;
function el(tag, attrs, parent) {
  const e = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  parent.appendChild(e);
  return e;
}
function transform() {
  $("world").setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);
}
function edgeId(e) {
  return JSON.stringify([e.from, e.to, e.kind]);
}
function select(id, edge) {
  selected = { id, edge };
  $("title").textContent = edge ? "Relationship" : "File";
  $("detail").textContent = edge
    ? `${edge.from} → ${edge.to} (${edge.kind})`
    : id;
  $("doc").value = docs[id] || "";
  $("status").textContent = "";
  $("open").disabled = !!edge;
  $("connections").replaceChildren();
  if (!edge)
    for (const e of edges.filter((e) => e.from === id || e.to === id)) {
      const o = document.createElement("option");
      o.value = edgeId(e);
      o.textContent =
        (e.from === id ? "Uses: " + e.to : "Used by: " + e.from) +
        " (" +
        e.kind +
        ")";
      $("connections").append(o);
    }
}
function render() {
  const w = $("world");
  w.replaceChildren();
  const q = $("search").value.toLowerCase();
  const visible = nodes.filter((n) => n.id.toLowerCase().includes(q));
  const pos = new Map();
  const cols = Math.max(1, Math.ceil(Math.sqrt(visible.length)));
  visible.forEach((n, i) =>
    pos.set(n.id, { x: (i % cols) * 230, y: Math.floor(i / cols) * 100 }),
  );
  for (const e of edges) {
    const a = pos.get(e.from),
      b = pos.get(e.to);
    if (!a || !b) continue;
    const d = `M${a.x + 95} ${a.y + 20} L${b.x + 95} ${b.y + 20}`;
    el(
      "path",
      {
        d,
        stroke: "#8190a5",
        "stroke-opacity": ".55",
        fill: "none",
        "marker-end": "url(#arrow)",
      },
      w,
    );
    const hit = el(
      "path",
      {
        d,
        stroke: "transparent",
        "stroke-width": 12,
        fill: "none",
        cursor: "pointer",
      },
      w,
    );
    hit.onclick = () => select(edgeId(e), e);
  }
  for (const n of visible) {
    const p = pos.get(n.id),
      g = el(
        "g",
        { transform: `translate(${p.x} ${p.y})`, cursor: "pointer" },
        w,
      );
    el(
      "rect",
      {
        width: 190,
        height: 40,
        rx: 6,
        fill: docs[n.id] ? "#285d50" : "#34445e",
        stroke: "#8190a5",
      },
      g,
    );
    const t = el("text", { x: 8, y: 24, fill: "white", "font-size": 11 }, g);
    t.textContent = n.id.length > 29 ? "…" + n.id.slice(-28) : n.id;
    el("title", {}, g).textContent = n.id;
    g.onclick = () => select(n.id);
  }
  transform();
}
window.addEventListener("message", ({ data: m }) => {
  if (m.type === "graph") {
    nodes = m.nodes;
    edges = m.edges;
    docs = m.docs;
    $("stats").textContent =
      `${nodes.length} files · ${edges.length} edges${m.truncated ? " · limited to 5000 files" : ""}`;
    render();
  }
  if (m.type === "saved") {
    docs = m.docs;
    $("status").textContent = "Saved";
    render();
  }
});
$("search").oninput = render;
$("refresh").onclick = () => api.postMessage({ type: "scan" });
$("reset").onclick = () => {
  scale = 1;
  x = y = 20;
  transform();
};
$("save").onclick = () => {
  if (selected)
    api.postMessage({ type: "save", id: selected.id, text: $("doc").value });
};
$("open").onclick = () => {
  if (selected && !selected.edge)
    api.postMessage({ type: "open", id: selected.id });
};
$("connections").onchange = () => {
  const e = edges.find((e) => edgeId(e) === $("connections").value);
  if (e) select(edgeId(e), e);
};
const svg = $("svg");
svg.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    scale = Math.max(0.05, Math.min(4, scale * Math.exp(-e.deltaY * 0.001)));
    transform();
  },
  { passive: false },
);
svg.onpointerdown = (e) => {
  if (e.target === svg) {
    drag = { x: e.clientX - x, y: e.clientY - y };
    svg.setPointerCapture(e.pointerId);
  }
};
svg.onpointermove = (e) => {
  if (drag) {
    x = e.clientX - drag.x;
    y = e.clientY - drag.y;
    transform();
  }
};
svg.onpointerup = () => (drag = null);
api.postMessage({ type: "scan" });
