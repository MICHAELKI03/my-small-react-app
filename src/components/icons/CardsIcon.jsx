import React from "react";

const CardsIcon = ({ className = "", ...props }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M3 2h18v3H3zm0 5h18v3H3zm0 5h18v3H3zm0 5h18v3H3z" />
    </svg>
  );
};

export default CardsIcon;
