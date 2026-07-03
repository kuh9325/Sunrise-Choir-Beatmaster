type LionMascotProps = {
  label: string;
  tone?: "mint" | "coral" | "gold";
};

export function LionMascot({ label, tone = "gold" }: LionMascotProps) {
  return (
    <div className={`lionMascot ${tone}`} aria-label={label} role="img">
      <span className="lionMane" />
      <span className="lionFace">
        <span className="lionEye left" />
        <span className="lionEye right" />
        <span className="lionNose" />
        <span className="lionMouth" />
      </span>
      <span className="lionCrown">
        <span />
        <span />
        <span />
      </span>
    </div>
  );
}
