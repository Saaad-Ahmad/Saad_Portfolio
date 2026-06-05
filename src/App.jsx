import Intro from "./components/Intro/intro.jsx";
import Navbar from "./components/Navbar/navbar.jsx";
import Skills from './components/Skills/skill.jsx';
import Projects from './components/Projects/projects.jsx';
import Contact from './components/Contact/contact.jsx';

function App() {
  return (
   <div className="bg-theme-bg min-h-screen">
     <Navbar />
     <Intro />
     <Skills />
     <Projects />
     <Contact />
   </div>
  )
}

export default App