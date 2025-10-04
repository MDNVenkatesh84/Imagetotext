import React from "react";

const Click = ({ className, onClick, children }) => {
  return (
    <button
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Click;