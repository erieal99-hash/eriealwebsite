import { useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "about":
        return <About />;
      case "skills":
        return <Skills />;
      case "experience":
        return <Experience />;
      case "contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="bg-slate-800 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-center gap-6 py-4">
          <button onClick={() => setCurrentPage("home")} className="hover:text-cyan-400">
            Home
          </button>

          <button onClick={() => setCurrentPage("about")} className="hover:text-cyan-400">
            About
          </button>

          <button onClick={() => setCurrentPage("skills")} className="hover:text-cyan-400">
            Skills
          </button>

          <button onClick={() => setCurrentPage("experience")} className="hover:text-cyan-400">
            Experience
          </button>

          <button onClick={() => setCurrentPage("contact")} className="hover:text-cyan-400">
            Contact
          </button>
        </div>
      </nav>

      {renderPage()}
    </div>
  );
}

export default App;