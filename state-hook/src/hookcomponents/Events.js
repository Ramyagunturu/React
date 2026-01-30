import React, { useState } from 'react';

const Events = () => {
  const [message, setMessage] = useState('Hello');
  const clickHandler = () => {
    setMessage('Ramyasri');
  };

  return (
    <div>
      <div>{message}</div>
      <button onClick={clickHandler}>Click</button>
    </div>
  );
};

export default Events;
