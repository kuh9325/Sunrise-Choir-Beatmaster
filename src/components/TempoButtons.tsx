import { tempoMarkings } from "../data/tempoMarkings";

type TempoButtonsProps = {
  bpm: number;
  onSelect: (bpm: number) => void;
};

export function TempoButtons({ bpm, onSelect }: TempoButtonsProps) {
  return (
    <section className="controlBlock tempoButtons" aria-label="빠르기표">
      <div className="controlHeader">
        <h3>빠르기표</h3>
      </div>
      <div className="tempoGrid">
        {tempoMarkings.map((marking) => (
          <button
            key={marking.id}
            type="button"
            className={bpm === marking.bpm ? "isSelected" : ""}
            onClick={() => onSelect(marking.bpm)}
            aria-pressed={bpm === marking.bpm}
          >
            {marking.label} {marking.bpm}
          </button>
        ))}
      </div>
    </section>
  );
}
