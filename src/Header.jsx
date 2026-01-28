import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Header() {
  const theme = useContext(ThemeContext);

  return <h3>Theme actuel : {theme}</h3>;
}

export default Header;
