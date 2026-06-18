import { useContext } from 'react';
import logo from "../assets/investment-calculator-logo.png"
import { ToggleContext } from "../store/toggle-theme-context";


export default function Header(){
   const {toggleTheme , theme} = useContext(ToggleContext);


    return(
        <header id="header">
            <div>
            <img  src={logo} alt="investment calculator logo" />
            <h1>React Investment Calculator</h1>
            </div>
            <div>
                <button onClick={toggleTheme} >{(theme === "dark")? "light" : "dark"} mode</button>
            </div>
        </header>
    );
}