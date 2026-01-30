import React from 'react';

const EventHandling = () => {
  const clickHandler = () => {
    console.log('Clicked the button');
  };

  return (
    <div>
      <button onClick={clickHandler}>Click Me</button>
    </div>
  );
};

export default EventHandling;
