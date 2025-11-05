import React from 'react'
import { useState } from 'react';

const FunctionState = () => {
    let [userName, setUsername] = useState("ram")
    let [count, setCount] = useState(0)

  return (
<>
<h1 onClick={() => setUsername("Ram")}>Name is {userName}</h1>
<h1>count:{count}</h1>
<button onClick={()=> setCount(count + 1)}>Inc</button>
<button onClick={()=> count>0 && setCount(count -1)}> Dec</button>
<button onClick={()=> setCount(0)}>Reset</button>
</>  
)
}

export default FunctionState;