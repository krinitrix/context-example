import { useContext } from "react"
import countContext from "../contexts/counterContext"

export default function Counter(){
    const {count,setCount}=useContext(countContext)

    return <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>+</button>
        <button onClick={()=>setCount(count+-1)}>-</button>
    </div>
}