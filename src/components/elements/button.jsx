import React from 'react';

function Button(props) {
  const { children, type = 'submit', variant = 'primary', ...rest } = props;

  const baseClasses = 'rounded-md text-sm w-full';
  const variantClasses = {
    primary: 'bg-primary text-white',
    secondary: 'bg-gray-05 text-gray-02',
  };

  const finalClasses = `${baseClasses} ${variantClasses[variant] || variantClasses.primary}`;

  return (
    <>
      <button
        className={finalClasses}
        type={type}
        style={
          variant === 'primary'
            ? { height: 44, backgroundColor: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14 }
            : { height: 44, backgroundColor: '#f3f3f3', color: '#525256', border: '1px solid #e8e8e8', borderRadius: 8, fontSize: 14 }
        }
        {...rest}
      >
        {children}
      </button>
    </>
  );
}

export default Button;
    