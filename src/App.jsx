import Header from "./components/Header.jsx"
import Input from "./components/Input.jsx"
import { useState } from "react";
import Result from "./components/Result.jsx";

function App() {
  const [input , setInput] = useState({
    initialInvestment : 2000,
    annualInvestment : 1000,
    expectedReturn :5,
    duration : 12,
});

const isValid = input.duration>=1;

function handleSelect(inputIdentifier , newvalue){
  setInput(prevInput => {
      return{
          ...prevInput,[inputIdentifier] : +newvalue
      };
  });
}


  return (
    <div>
    <Header />
    <Input onChange = {handleSelect} userInput={input}/>
    {!isValid && <p className="center">Please enter valid duration</p>}
    {isValid && <Result userInput = {input}/>}
    </div>
  )
}
export default App