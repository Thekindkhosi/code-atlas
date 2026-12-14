export function Explorer({ folders }: { folders?: string[] }) {
  return (
    <aside aria-label="Explorer">
      <h2>Explorer</h2>
      {folders?.length === 0 ? (
        <p>Open a folder in VS Code to get started.</p>
      ) : (
        <ul>
          {folders?.map((name, i) => (
            <li key={i} className="py-1 break-all">
              {name}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
