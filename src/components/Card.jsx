import { useContext } from "react"
import countContext from "../contexts/counterContext"

export default function Card(){
    const {count}=useContext(countContext)
    return <div>
        <p>{count}</p>
        <hr />
    </div>
}