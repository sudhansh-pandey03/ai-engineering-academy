export function ArchitectureLegend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-mist-400" aria-label="Legend">
      <li className="flex items-center gap-2"><span className="size-3 rounded border border-dashed border-mist-400/50" /> Not started</li>
      <li className="flex items-center gap-2"><span className="size-3 rounded border border-amber-400" /> Building</li>
      <li className="flex items-center gap-2"><span className="size-3 rounded border border-cyan-300 bg-cyan-400/20" /> Built</li>
      <li className="flex items-center gap-2"><span className="h-0.5 w-5 rounded bg-cyan-300/70" /> Live data flow</li>
    </ul>
  );
}
