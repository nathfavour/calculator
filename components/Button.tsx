import React from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`text-white text-2xl font-semibold rounded-full h-20 w-20 flex items-center justify-center transition-colors duration-200 ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;
