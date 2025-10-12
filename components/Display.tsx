import React from "react";

interface DisplayProps {
  value: string;
}

const Display: React.FC<DisplayProps> = ({ value }) => {
  return (
    <div className="bg-gray-800 text-white text-right p-4 rounded-t-lg text-5xl font-light">
      {value}
    </div>
  );
};

export default Display;
