import { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  const links = ["intro", "skills", "projects", "contact"];

  return (
    <nav className={`fixed top-0 w-full z-50 flex items-center justify-between h-16 px-6 md:px-8 transition-all duration-300 ${scrolled ? "bg-[#000000]/80 backdrop-blur-lg border-b border-[#e8a0b4]/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "bg-transparent"}`}>

      {/* Logo */}
      <Link to="intro" smooth duration={500} className="cursor-pointer flex items-center gap-2 group">
        <img src={logo} alt="Logo" className="h-9 w-auto opacity-90 group-hover:opacity-100 transition-opacity" />
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((section) => (
          <Link
            key={section}
            to={section}
            spy
            smooth
            duration={500}
            offset={-64}
            activeClass="text-[#f5f0eb] drop-shadow-[0_0_8px_rgba(232,160,180,0.8)]"
            className="nav-link text-[#f5f0eb]/60 text-sm font-medium tracking-widest uppercase
                       hover:text-[#e8a0b4] transition-all duration-300 cursor-pointer relative
                       after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px]
                       after:bg-gradient-to-r after:from-[#e8a0b4] after:to-[#f5f0eb] after:transition-all after:duration-300
                       hover:after:w-full"
            onClick={() => setIsOpen(false)}
          >
            {section}
          </Link>
        ))}
      </div>

      {/* CTA Button */}
      <div className="hidden md:block">
        <Link to="contact" smooth duration={500} offset={-64}>
          <button className="relative group overflow-hidden bg-[#2a0a1a]/30 backdrop-blur-sm border border-[#e8a0b4]/20 text-[#f5f0eb] text-xs font-semibold tracking-widest uppercase px-6 py-2.5 rounded-full cursor-pointer transition-all duration-300 hover:bg-[#2a0a1a]/60 hover:border-[#e8a0b4]/50 hover:shadow-[0_0_20px_rgba(232,160,180,0.2)]">
            <span className="relative z-10">Get in Touch</span>
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-[#e8a0b4]/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
          </button>
        </Link>
      </div>

      {/* Hamburger */}
      <button
        className="md:hidden text-[#f5f0eb] text-2xl z-[1001] transition-transform duration-300 hover:scale-110"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile menu */}
      <div className={`md:hidden fixed inset-0 w-full h-screen bg-[#000000]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 z-[999] transition-all duration-500 ease-in-out ${isOpen ? "opacity-100 visible translate-x-0" : "opacity-0 invisible translate-x-full"}`}>
        {links.map((section) => (
          <Link
            key={section}
            to={section}
            spy
            smooth
            duration={500}
            offset={-64}
            activeClass="text-[#e8a0b4]"
            className="nav-link text-[#f5f0eb]/60 text-2xl font-heading font-semibold tracking-widest uppercase hover:text-[#f5f0eb] transition-all duration-300 cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            {section}
          </Link>
        ))}
        <Link to="contact" smooth duration={500} offset={-64} onClick={() => setIsOpen(false)} className="mt-6">
          <button className="bg-gradient-to-r from-[#e8a0b4] to-[#f5f0eb] text-[#0a0a0a] text-sm font-bold tracking-widest uppercase px-8 py-3 rounded-full">
            Get in Touch
          </button>
        </Link>
      </div>
    </nav>
  );
}