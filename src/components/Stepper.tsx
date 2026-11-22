import Icon from './Icons';

export default function Stepper({ value, min = 1, max, onChange, label }: {
  value: number; min?: number; max: number; onChange: (n: number) => void; label: string;
}) {
  const set = (n: number) => onChange(Math.max(min, Math.min(max, n)));
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" onClick={() => set(value - 1)} disabled={value <= min} aria-label="Diminuir quantidade">
        <Icon name="minus" size={16} />
      </button>
      <input type="number" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value) || min)} aria-label={label} />
      <button type="button" onClick={() => set(value + 1)} disabled={value >= max} aria-label="Aumentar quantidade">
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
