import { useMemo, useState } from "react";
import countContext from "./contexts/counterContext";
import Counter from "./components/Counter";
import Card from "./components/Card";

function App() {

  const [count,setCount]=useState(0)
  const obj=useMemo(()=>({count,setCount}),[count])
  return (
    

    <countContext.Provider value={obj}>
      <Counter/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
      </countContext.Provider>
      
  );
}

export default App;
