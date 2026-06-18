import { useState , useContext , createContext } from "react";

export const ToggleContext = createContext({
    theme: "dark",
    toggleTheme: () =>{},
});

export default function ToggleThemeContextProvider({children}){
   const [ toggleState , setToggleState ] = useState("light");

   function handleToggleTheme(){
    setToggleState((prevState) =>
      prevState === "light" ? "dark" : "light"
    );
   };

   const ctxVaue = {
    theme : toggleState,
    toggleTheme: handleToggleTheme,
   };
   return<ToggleContext.Provider value={ctxVaue}>
    {children}
   </ToggleContext.Provider>

}