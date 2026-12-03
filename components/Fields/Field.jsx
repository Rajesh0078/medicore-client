import React from "react";

const Field = ({
  id,
  type = "text",
  label,
  placeholder = "",
  required = false,
  register,
  errors,
  validation = {},
}) => {
  const error = errors?.[id];

  return (
    <div className="flex flex-col w-full">
      <label
        htmlFor={id}
        className="text-xs font-medium text-gray-600"
      >
        {label}
        {required && <span className="text-red-600 ml-1">*</span>}
      </label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...register(id, {
          required: required ? `${label} is required` : false,
          ...validation,
        })}
        className={`mt-1 w-full rounded-[6px] border px-3 py-1 text-sm outline-none transition-colors placeholder:text-slate-400 placeholder:text-xs
          ${error
            ? "border-red-500 focus:border-red-500"
            : "border-header-muted focus:border-primary-light/60"
          }`}
      />

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default Field;