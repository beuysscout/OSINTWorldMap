import { LAYER_PROVENANCE, PROVENANCE_META, type Provenance } from '../../data/provenance';

/** Provenance label, with the explanation as visible text (`showNote`) or a hover title. */
export default function SourceFlag({
  provenance: { status, note },
  showNote = false,
}: {
  provenance: Provenance;
  showNote?: boolean;
}) {
  return (
    <span className={`source-flag source-flag--${status}`} title={showNote ? undefined : note}>
      <span className="source-flag-label">{PROVENANCE_META[status].label}</span>
      {showNote && <span className="source-flag-note">{note}</span>}
    </span>
  );
}

/** One flag per distinct status among the given map layers, for map tooltips. */
export function LayerFlags({ ids }: { ids: (string | null | undefined)[] }) {
  const byStatus = new Map(
    ids
      .map((id) => LAYER_PROVENANCE[id as keyof typeof LAYER_PROVENANCE] as Provenance | undefined)
      .filter((p) => p !== undefined)
      .map((p) => [p.status, p]),
  );
  return (
    <div className="tooltip-flags">
      {[...byStatus.values()].map((p) => (
        <SourceFlag key={p.status} provenance={p} />
      ))}
    </div>
  );
}
