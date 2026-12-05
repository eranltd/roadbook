export function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="tile flex min-w-0 flex-col p-3">
      <span className="micro truncate text-brand">{label}</span>
      <span className="font-num mt-2 block truncate text-[1.625rem] leading-none font-bold tracking-[-0.03em] text-ink">
        {value}
      </span>
    </div>
  );
}
