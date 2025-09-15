import { useState } from 'react'
export default function Batman(){
const [runs, setRuns]=useState(0)
const [six, setSix]=useState(0)
const handleSingle=()=>{
    const singleRun=runs+1;
    setRuns(singleRun)
}
const handleFour=()=>{
    const four=runs+4;
    setRuns(four)
}
const handleSix=()=>{
    const sixes=runs+6;
    const sixCount=six+1;
    setSix(sixCount)
    setRuns(sixes)
}

return(
    <div style={{border:'2px solid peru',padding:'20px' , borderRadius:'12px'}}>
        <h4>Player: Batsman</h4>
        <h2>Score:{runs}</h2>
        <p>six: {six}</p>
        {
            runs>50 && 'Your score is up to Halfcentury💥'
        }
        <br></br>
         {
            runs>100 && 'Your score is up to century💥'
        }
         <br></br>
        <button onClick={handleSingle}>Single</button>
        <button onClick={handleFour}>Four</button>
        <button onClick={handleSix}>Six</button>

    </div>
)
}