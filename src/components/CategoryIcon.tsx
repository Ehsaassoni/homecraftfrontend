const ICONS: Record<string, string> = {
  ceramic: "M8 3h8l1 4-1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9L7 7z",
  pottery: "M8 3h8l1 4-1 3v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9L7 7z",
  wood: "M4 4l7 7M20 4l-7 7M4 20l7-7M20 20l-7-7",
  textile: "M4 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M4 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0",
  fiber: "M4 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M4 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0",
  jewel: "M6 3h12l3 5-9 13L3 8z M6 3l3 5h6l3-5M9 8l3 13 3-13",
  home: "M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z",
  kitchen: "M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z",
  art: "M4 4h16v13H4zM4 20h16M8 17l3-4 2 2 4-5",
  print: "M4 4h16v13H4zM4 20h16M8 17l3-4 2 2 4-5",
};

const DEFAULT_PATH = "M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z";

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const key = Object.keys(ICONS).find((k) => name.toLowerCase().includes(k));
  const d = key ? ICONS[key] : DEFAULT_PATH;

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
