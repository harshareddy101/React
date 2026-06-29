import { useState } from 'react'

export default function Home() {

    // const [count, setCount] = useState(0)
    // const [input, setInput] = useState('')

    const [count, setCount] = useState(0)
    const [value, setvalue] = useState(0)

     const incCount = () => {
        setCount((prev) => prev + 1)
     }
     const decCount = () => {
        if(count>0){
        setCount((prev) => prev - 1)
        }
     }


    // const incCount = () => {
    //     setCount((prev) => prev + 1) //for single time increment
        // setCount((prev) => prev + 1) //for double increment
    //}

    return (
        <>
        <h1>{count}</h1>

        <button onClick = {incCount}>+</button>
        <button onClick={decCount}>-</button>

            
        {/* <input type="text" onChange={(e) => setInput(e.target.value)} />

        <h1>{input}</h1> */}
        </>
    )
}