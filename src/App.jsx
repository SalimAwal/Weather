import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";

export default function App() {
  // Both preferences are persisted in localStorage
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [unit, setUnit] = useLocalStorage("unit", "C");

  // Apply the theme to the whole page
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home unit={unit} setUnit={setUnit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}
