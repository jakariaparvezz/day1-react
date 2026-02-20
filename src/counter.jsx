import { useState } from "react"

export default function Counter(){

    const [count,setCount] = useState(0)
    const addCount = () =>{
        const newcount = count + 1;
        setCount(newcount)
    }
    const subCount = () =>{
        const newcount = count - 1;
        setCount(newcount)
    }
    const Reset = () =>{
        setCount(0)
    }
    

    return(
        <div style={{
            border: "2px solid grey",
            borderRadius: '20px',
            paddingBottom:'10px'
        }}>
            <h3>Count:{count}</h3>

            <div>
                <button onClick={addCount} style={{
                backgroundColor:'lightgreen',
                marginRight:'5px'
            }}>Increase</button>

            <button onClick={subCount} style={{
                backgroundColor:'lightgreen'
            }}>Decrease</button>

            </div>
            <button onClick={Reset} style={{
                backgroundColor:'hsl(348, 100%, 65%)',
                marginTop:'5px'
            }}>Reset</button>

        </div>
    )
}