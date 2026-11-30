export function TitleWords({ children }: { children: string }) {
  return children.split(/(\s+)/).map((part, index) =>
    /^\s*$/.test(part) ? part : <span className="motion-word" key={index}>{part}</span>,
  );
}
