import { useState } from 'react';
import Header from './components/header.jsx';
import UserInput from './components/userInput.jsx';
import Results from './components/Results.jsx';
function App() {
    const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const inputIsValid=userInput.duration>=1;

  function handelChange(inpitIdentifier, newwValue) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inpitIdentifier]: +newwValue,
      };
    });
  }
  
  return(
    <> 
  <Header/>;
  <UserInput userInput={userInput} onChange={handelChange} />;
  {!inputIsValid&&<p className='center'>please enter duration greater than zero 0 . </p>}
  {inputIsValid&&<Results input={userInput}/>};
  </>
  );}

export default App
