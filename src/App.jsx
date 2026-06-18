import { useContext } from "react"
import Header from "./components/Header"
import Calculator from "./components/Calculator"
import { useState } from "react"
import Results from "./components/Results"
import {calculateInvestmentResults , formatter} from "./util/investment.js"
import ToggleThemeContextProvider from "./store/toggle-theme-context.jsx"
import { ToggleContext } from "./store/toggle-theme-context.jsx"

const investValues = {
  initialInvestment : 0,
  annualInvestment : 0,
  expectedReturn : 0,
  duration:0
}
function App() {
   const { theme} = useContext(ToggleContext);


  const [valuesOfInvestment , setValuesOfInvestment] = useState(investValues);


 
  const calculationResults = calculateInvestmentResults(valuesOfInvestment);
  console.log("calculationResults::: " , calculationResults)

  function handleChange(changedValue , value){
    setValuesOfInvestment( prevInvestmentValues =>{
      return{
        ...prevInvestmentValues,
        [changedValue] : +value
      };
    }
    
    );
     console.log("valuesOfInvestment::: " , valuesOfInvestment)
  }
  return (
      <div  id="app" className={theme}>
    <Header/>
    <main>
      {/* <Calculator /> */}

      <Calculator MakeChange={handleChange} initalValues={investValues}/>
      <Results calculationResults={calculationResults} />
    </main>
    </div>
  );
}

export default App
