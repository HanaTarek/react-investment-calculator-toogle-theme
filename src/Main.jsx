import ToggleThemeContextProvider from "./store/toggle-theme-context"
import App from "./App"
export default function Main(){
return<ToggleThemeContextProvider>
    <App />
    </ToggleThemeContextProvider>
}