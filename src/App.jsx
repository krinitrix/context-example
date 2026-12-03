import { useState } from "react";
import countContext from "./contexts/counterContext";
import Counter from "./components/Counter";
import Card from "./components/Card";

function App() {

  const [count,setCount]=useState(0)
  return (
    <countContext.Provider value={{count,setCount}}>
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
