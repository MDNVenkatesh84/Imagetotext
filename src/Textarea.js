import React from "react";

const Textarea = ({ className, value, onChange, placeholder }) => {
  return (
    <textarea
      className={className}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
};

export default Textarea;