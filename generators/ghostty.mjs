// Ghostty generator — emits one theme file per theme.
// Ghostty theme files use the same `key = value` syntax as its config.
// Install: copy the files into ~/.config/ghostty/themes/ (Linux/BSD) or
// ~/Library/Application Support/com.mitchellh.ghostty/themes/ (macOS), then
// add `theme = ghostly-rvn-spectre` (or -halo / -ember) to your config.

// The 16 ANSI slots, in palette-index order (0–15).
const ANSI = [
  "black", "red", "green", "yellow", "blue", "magenta", "cyan", "white",
  "brightBlack", "brightRed", "brightGreen", "brightYellow", "brightBlue", "brightMagenta", "brightCyan", "brightWhite",
];

function ghosttyTheme(slug, theme, meta) {
  const a = theme.ansi, s = theme.semantic;
  const lines = [];

  lines.push(`# ${meta.name} — ${theme.label} (${theme.appearance})`);
  lines.push(`# ${theme.blurb ?? meta.description}`);
  lines.push(`# Generated from tokens/palette.json. Do not edit by hand.`);
  lines.push("");

  // ANSI 16 → palette = index=#rrggbb
  ANSI.forEach((name, i) => lines.push(`palette = ${i}=${a[name]}`));
  lines.push("");

  // Primary surfaces + cursor + selection.
  lines.push(`background = ${a.background}`);
  lines.push(`foreground = ${a.foreground}`);
  lines.push(`cursor-color = ${a.cursor}`);
  lines.push(`cursor-text = ${a.background}`);
  lines.push(`selection-background = ${a.selection}`);
  lines.push(`selection-foreground = ${a.foreground}`);

  return lines.join("\n") + "\n";
}

export default function generate({ meta, themes }) {
  return Object.entries(themes).map(([slug, theme]) => ({
    file: `ghostty/ghostly-rvn-${slug}`,
    content: ghosttyTheme(slug, { ...theme, blurb: blurbFor(meta, slug) }, meta),
  }));
}

// Pull the per-theme blurb from meta.themes (parallel to the resolved theme map).
function blurbFor(meta, slug) {
  return (meta.themes ?? []).find((t) => t.slug === slug)?.blurb;
}
