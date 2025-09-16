import React from 'react';

const Button = (props) => {
  return (
    <button
      style={{
        width: 'auto',
        height: '50px',
        border: '1px solid #333',
        cursor: 'pointer',
        padding: '0 15px',
        borderRadius: '5px',
        color: '#333',
        backgroundColor: '#fff' 
      }}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
};

export default Button;