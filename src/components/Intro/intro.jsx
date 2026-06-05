import { Link } from "react-scroll";
import bg from "../../assets/image.jpg";
import "./Intro.css";

export default function Intro() {
  return (
 <section
  id="intro"
  className="relative flex min-h-screen w-full flex-wrap items-center justify-center gap-12 overflow-hidden px-[5%] py-24 text-[#f5f0eb] lg:px-12"
>
  {/* Image — pehle DOM mein, mobile pe uper dikhega */}
  <div className="introImage w-full flex justify-center lg:flex-1 lg:w-auto animate-[fadeInUp_1s_ease_forwards] [animation-delay:0.3s] order-first lg:order-last">
    <img
      src={bg}
      alt="Saad Ahmad"
      className="grayscale hover:grayscale-0 transition-all duration-700"
    />
  </div>

  {/* Content — mobile pe neeche */}
  <div className="flex w-full max-w-[700px] lg:flex-[1.5] animate-[fadeInUp_0.8s_ease_forwards] flex-col justify-center gap-8 max-lg:items-center max-lg:text-center mt-10 order-last lg:order-first">

    <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-heading font-extrabold leading-[1.1] text-[#f5f0eb] tracking-tight">
      Hello, I'm <br />
      <span className="text-[#e8a0b4]">Saad Ahmad</span>
    </h1>

    <p className="max-w-[600px] text-[clamp(1rem,2vw,1.15rem)] leading-relaxed text-[#f5f0eb]/70 font-light max-lg:max-w-[90%]">
      A passionate and dedicated IT student with a strong foundation in
      programming, web development, and problem-solving. Eager to apply my
      skills in real-world projects while continuously growing in the tech
      industry.
    </p>

    <div className="flex gap-4 mt-4 flex-wrap max-lg:justify-center">
      <Link to="projects" smooth={true} duration={600} offset={-80}>
        <button
          aria-label="View My Work"
          className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold tracking-widest uppercase text-[#0a0a0a] bg-gradient-to-r from-[#e8a0b4] to-[#f5f0eb] rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(232,160,180,0.4)]"
        >
          View Work
        </button>
      </Link>
      <Link to="contact" smooth={true} duration={600} offset={-80}>
        <button
          aria-label="Contact Me"
          className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold tracking-widest uppercase text-[#f5f0eb] bg-transparent border border-[#e8a0b4]/40 rounded-full transition-all duration-300 hover:bg-[#e8a0b4]/20 hover:border-[#e8a0b4]"
        >
          Let's Talk
        </button>
      </Link>
    </div>
  </div>
</section>
  );
}