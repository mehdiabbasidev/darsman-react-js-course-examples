import React, { useState } from 'react'

const MyComponent = () => {
    const [count, setCount] = useState(0);
    const clickHandler = () => {
        setCount(count + 1)
    }
    if(count>3){
        throw new Error("Error...")
    }
    return (
        <div>
            <h1>Counter : {count}</h1>
            <button onClick={clickHandler}>Up</button>
        </div>
    )
}

export default MyComponent