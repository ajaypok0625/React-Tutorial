import React, {useState} from "react";
import './Counter.css';

function Counter(){
    const [Count, setCount]= useState(0);


    const increment = () =>{
        setCount(Count+1);
    };

    const decrement = () =>{
        setCount(Count-1);
    };

    const reset = () =>{
        setCount(0);            
    };


return (

<div className="container">
    <div className="show-count">
        <h2>Total Count:{Count}</h2>
    
    </div>
<div className="button-main-container">

    <button onClick={increment} className="increment-button">
        Increment 
    </button>
    <button onClick={decrement} className="decrement-button">
        Decrement
    </button>
    <button onClick={reset} className="reset-button">
        Reset
    </button>
</div>

</div>

);

}
export default  Counter;