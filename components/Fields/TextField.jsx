import React from "react";

const TextField = ({
  id,
  type = "text",
  label,
  placeholder = "",
  required = false,
  register,
  errors,
  min, max, step,
  validation = {},
}) => {
  const error = errors?.[id];

  const inputValidation = {
    required: required ? `${label} is required` : false,
    ...validation,
  };

  if (type === "number") {
    if (min !== undefined) {
      inputValidation.min = {
        value: min,
        message: `${label} must be at least ${min}`,
      };
    }

    if (max !== undefined) {
      inputValidation.max = {
        value: max,
        message: `${label} cannot exceed ${max}`,
      };
    }
  }

  return (
    <div className="flex flex-col w-full">
      <label
        htmlFor={id}
        className="text-xs font-medium text-gray-700"
      >
        {label}
        {required && <span className="text-red-600 ml-1">*</span>}
      </label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        {...register(id, inputValidation)}
        className={`w-full rounded-[6px] border px-3 h-8 text-xs! font-semibold! outline-none transition-colors placeholder:font-light! placeholder:text-slate-400 placeholder:text-xs
          ${error
            ? "border-red-500! focus:border-red-500!"
            : "border-header-muted focus:border-primary-light/60"
          }`}
      />

      {error && (
        <p className="mt-1 text-[11px] text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default TextField;