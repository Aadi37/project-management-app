import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
   const  main = document.getElementById('root')
    if (theme === "dark") {
      main.classList.add("dark");
      main.classList.remove("light");
    } else {
      main.classList.remove("dark");
       main.classList.add("light");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// ✅ THIS WAS MISSING
export const useTheme = () => {
  return useContext(ThemeContext);
};
