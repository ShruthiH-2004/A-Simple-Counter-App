'use client'
import { useState } from "react"

export default 
function HomePage() {
  const [numState,  setNumState] = useState(0);
  const addToNumber = () => {
    setNumState(prevState => prevState + 1);
    
  }
  const subtractFromNumber = () => {
    setNumState(prevState => prevState - 1);
  }
  return (
    <div className="app">
    <div className="h-screen w-screen flex flex-col justify-center items-center text-[40px]">
    {/* <p>Counter App</p> */}
    <p>{numState}</p>
    <div className="flex flex-row gap-10">
    <button className="h-16 w-16 rounded-full border border white flex flex-col items-center justify center" onClick={subtractFromNumber}>-</button>
    <button className="h-16 w-16 rounded-full border border white flex flex-col items-center justify center" onClick={addToNumber} >+</button>
    </div>
    </div>
    </div>
  )
}


