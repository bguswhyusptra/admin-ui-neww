import React from 'react'

export default function LabeledInput(props) {
  const { label, id, type = 'text', placeholder, name, ...rest } = props;

  return (
    <>
      <label htmlFor={id} className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        className="py-3 pl-4 text-sm rounded-md w-full bg-white dark:bg-[#2a2a2a] border text-gray-700 dark:text-gray-200 dark:placeholder-gray-500 focus:border-black dark:focus:border-gray-400 focus:outline-none focus:ring-0 transition-colors duration-200"
        style={{
          padding: '0.6rem 0.75rem',
          borderRadius: 8,
          width: '100%',
          border: '1px solid #e6e6e6',
          boxSizing: 'border-box',
          fontSize: 14,
        }}
        {...rest}
      />
    </>
  );
}

    