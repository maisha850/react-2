import { useState } from 'react'
export default function Counter(){
    const [count, setCount]=useState(0)

    const handleCount=()=>{
        const counts=count+1;
        setCount(counts)
    }

    return(
        <div style={{border:'2px solid peru',padding:'20px' , borderRadius:'12px'}}>
            <h2>Count:{count}</h2>
            <button onClick={handleCount}>Add</button>
        </div>
    )

}