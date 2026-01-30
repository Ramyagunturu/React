import React from 'react'

const EventHandler = () => {
    console.log('Button clicked');

  return (
    <div>
      <button onClick={EventHandler}>Click</button>
    </div>
  );
}

  export default EventHandler;