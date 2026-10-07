type Mark = { path: string; hex: string };

const MARKS: Record<string, Mark> = {
  "React.js": {
    hex: "#61DAFB",
    path: "M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm0-9.3c2.5.1 4.6 1.3 6.1 3.2-1.6-.6-3.3-.9-5-.9-1.8 0-3.5.3-5.1.9C7.4 5.5 9.5 4.3 12 4.2zm0 15.6c-2.5-.1-4.6-1.3-6.1-3.2 1.6.6 3.3.9 5 .9 1.8 0 3.5-.3 5.1-.9-1.5 1.8-3.6 3-6 3.2zM4.7 8.2c.9-1.5 2.1-2.7 3.5-3.5 1.2 1.6 2 3.6 2.3 5.8-1.3.5-2.5 1.2-3.5 2.1-.9-1.4-1.6-2.9-2.3-4.4zm14.6 0c-.7 1.5-1.4 3-2.3 4.4-1-.9-2.2-1.6-3.5-2.1.3-2.2 1.1-4.2 2.3-5.8 1.4.8 2.6 2 3.5 3.5zM4.7 15.8c.7-1.5 1.4-3 2.3-4.4 1 .9 2.2 1.6 3.5 2.1-.3 2.2-1.1 4.2-2.3 5.8-1.4-.8-2.6-2-3.5-3.5zm14.6 0c-.9 1.5-2.1 2.7-3.5 3.5-1.2-1.6-2-3.6-2.3-5.8 1.3-.5 2.5-1.2 3.5-2.1.9 1.4 1.6 2.9 2.3 4.4z",
  },
  Java: { hex: "#E76F00", path: "M8 16c2 2 6 2 8 0-1 2-3 3-4 3s-3-1-4-3zm2-8c0 2 1 3 2 3s2-1 2-3-1-4-2-4-2 2-2 4z" },
  "Spring Boot": { hex: "#6DB33F", path: "M12 4c2 3 2 6 0 9 3-1 6-1 8 1-3 0-5 2-6 4 0-3-1-6-2-8-2 2-3 5-3 8-1-2-3-4-6-4 2-2 5-2 8-1-2-3-2-6 1-9z" },
  TypeScript: { hex: "#3178C6", path: "M4 4h16v16H4V4zm6 5v2h2v5h2v-5h2V9H10z" },
  JavaScript: { hex: "#F7DF1E", path: "M4 4h16v16H4V4zm8 7c0-1 .8-1.4 2-1.4.8 0 1.4.2 1.4.2v1.4s-.6-.3-1.2-.3c-.5 0-.7.2-.7.6v3.1h-1.5V11zm-3.2 0c0-1 .7-1.4 1.8-1.4.7 0 1.2.2 1.2.2v1.4s-.5-.3-1-.3c-.5 0-.6.2-.6.6v3.1H8.8V11z" },
  PostgreSQL: { hex: "#4169E1", path: "M12 4c3 0 5 2 5 5 0 4-2 6-5 11-3-5-5-7-5-11 0-3 2-5 5-5z" },
  MySQL: { hex: "#4479A1", path: "M6 16c2-6 4-8 6-8s4 2 6 8c-2-3-4-4-6-4s-4 1-6 4z" },
  Docker: { hex: "#2496ED", path: "M4 13h3v2H4v-2zm4 0h3v2H8v-2zm4 0h3v2h-3v-2zM8 10h3v2H8v-2zm4 0h3v2h-3v-2zm4 3h3c1 2-1 4-4 4H7c-2 0-3-1-3-3h12z" },
  GitHub: { hex: "#181717", path: "M12 4a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.1-.9-1.1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.7 7.7 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2.1 0 3.1-1.9 3.7-3.6 3.9.3.3.6.8.6 1.6v2.2c0 .2.1.5.5.4A8 8 0 0 0 12 4z" },
  AWS: { hex: "#FF9900", path: "M6 14c2 2 10 2 12 0-1 2-4 3-6 3s-5-1-6-3zm3-6h2l1 4 1-4h2l-2 6h-2l-2-6z" },
  Azure: { hex: "#0078D4", path: "M11 4 5 14h6l4-3-4-7zm2 6-3 8h9L13 10z" },
};

export function TechMark({ name, size = 84 }: { name: string; size?: number }) {
  const mark = MARKS[name];
  if (!mark) {
    return (
      <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
        <circle cx="42" cy="42" r="30" fill="none" stroke="#111" strokeWidth="1.5" />
        <text x="42" y="48" textAnchor="middle" fontSize="18" fontFamily="ui-monospace, monospace" fill="#111">
          {name.slice(0, 2)}
        </text>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill={mark.hex} d={mark.path} />
    </svg>
  );
}

export function brandTint(name: string) {
  return MARKS[name]?.hex ?? "#3a3a3a";
}
