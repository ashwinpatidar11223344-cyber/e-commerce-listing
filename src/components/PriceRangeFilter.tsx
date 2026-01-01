interface Props {
  min: number;
  max: number;
  value: [number, number];
  onChange: (val: [number, number]) => void;
}

const PriceRangeFilter: React.FC<Props> = ({ min, max, value, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <input
        type="range"
        min={min}
        max={max}
        value={value[0]}
        onChange={(e) => onChange([Number(e.target.value), value[1]])}
        className="w-24"
      />
      <input
        type="range"
        min={min}
        max={max}
        value={value[1]}
        onChange={(e) => onChange([value[0], Number(e.target.value)])}
        className="w-24"
      />
      <span className="text-sm">{`$${value[0]} - $${value[1]}`}</span>
    </div>
  );
};

export default PriceRangeFilter;
