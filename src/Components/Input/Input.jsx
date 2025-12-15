import React, { useState } from "react";

const Input = ({
  label,
  name,
  type = "text",
  value,
  placeholder,
  onChange,
  error,
  required = false,
}) => {
  const [visible, setVisible] = useState(false);

  const inputType =
    type === "password" ? (visible ? "text" : "password") : type;

  return (
    <div className="w-full flex flex-col gap-1 mb-4">
      <label className="text-black text-sm">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>

      <div className="relative">
        <input
          className="w-full h-[45px] px-2 border border-gray-400 rounded-md"
          type={inputType}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
        />

        {type === "password" && (
          <img
            src={visible ? "/images/EyeVisible.svg" : "/images/EyeInvisible.svg"}
            alt="toggle"
            className="absolute right-2 top-2 h-6 w-6 cursor-pointer"
            onClick={() => setVisible(!visible)}
          />
        )}
      </div>

      {error && <span className="text-red-600 text-xs">{error}</span>}
    </div>
  );
};

export default Input;
