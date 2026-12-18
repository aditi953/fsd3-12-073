import React from 'react'

const MyButton = () => {
    let click = 0;
    function handleClick(){
        click++;
        console.log("Button clicked",click)
    }
  return (
    <div>
      <p>click on the button</p>
      <h2>Button Clicked :(click)</h2>
      <button onClick={(handleClick)}>clicks me</button>
    </div>
  );
};

export default MyButton
