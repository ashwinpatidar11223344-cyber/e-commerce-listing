import React from "react";

interface Props {
  value: number;
  onChange: (val: number) => void;
}

const RatingFilter: React.FC<Props> = ({ value, onChange }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className={`text-yellow-400 focus:outline-none transition-transform hover:scale-110 ${
            star <= value ? "text-yellow-400" : "text-gray-300"
          } text-3xl`} 
        >
          {star <= value ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
};

export default RatingFilter;
