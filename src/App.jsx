import { useState,useEffect } from "react";
import { ThemeContext } from "./ThemeContext";
import Header from "./Header";
import "./App.css";

function App() {
  //useState : c'est pour définir un state
  const [count, setCount] = useState(0); // state local
  
  const [theme, setTheme] = useState("light");

  // componentDidMount
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  // componentDidUpdate (count)
  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  const counter=() => setCount(count + 1);

  return (
    <ThemeContext.Provider value={theme}>
      {/* class theme */}
      <div className={`app ${theme}`}>
        <div className="card">
          <Header />

          <h2>Counter</h2>
          <p>{count}</p>

          <button onClick={counter}>
            + Increment
          </button>

          <button
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
          >
            Change Theme
          </button>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
