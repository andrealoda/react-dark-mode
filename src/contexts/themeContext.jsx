import { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

// creo il componente
function ThemeProvider({ children }) {

    const [theme, setTheme] = useState("light");

    function toggleTheme() {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    }


return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}> 
        {children}
    </ThemeContext.Provider>
)
}


// creo la hook per accedere al contesto

function useTheme() {
    const context = useContext(ThemeContext);

    // if (!context) {
    //     throw new Error("useTheme must be used within a ThemeProvider");
    // }

    return context; // restituisco il contesto value che contiene sia il tema che la funzione per cambiarlo
}


// esportazione del contesto e del provider

export { ThemeProvider, useTheme };