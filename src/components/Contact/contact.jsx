import React, { useRef } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import {  FiGithub,FiLinkedin, FiFacebook } from "react-icons/fi";
import emailjs from '@emailjs/browser';

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm('service_5r01vhl', 'template_xkra9ir', form.current, {
        publicKey: 'JePfsed_J1dDGCxsV',
      })
      .then(
        () => { alert('Message sent successfully!'); form.current?.reset(); },
        (error) => { alert('Failed to send message. Please try again.'); console.log('FAILED...', error.text); }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-[calc(100vh-4rem)] w-full flex flex-col items-center bg-[#000000] px-[6%] py-16 text-center overflow-hidden"
    >
      <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#6b6b6b] mb-4">
        Get In Touch
      </span>

      <p className="text-[#f5f0eb]/60 text-sm mb-20 max-w-[500px]">
        Feel free to reach out for collaborations or just a friendly hello
      </p>

      <div className="flex flex-col md:flex-row justify-center items-start gap-10 w-full max-w-[1000px]">

        <form
          ref={form}
          onSubmit={sendEmail}
          className="flex flex-col gap-4 w-full md:flex-1 md:max-w-[500px] order-first md:order-last"
        >
          <input
            type="text" name="name" placeholder="Your Name" required
            className="px-4 py-3 rounded-xl text-sm text-[#f5f0eb] placeholder-[#f5f0eb]/30
                       bg-[#2a0a1a]/30 border border-[#e8a0b4]/10
                       focus:outline-none focus:border-[#e8a0b4]/40 transition-all duration-300"
          />
          <input
            type="email" name="email" placeholder="Your Email" required
            className="px-4 py-3 rounded-xl text-sm text-[#f5f0eb] placeholder-[#f5f0eb]/30
                       bg-[#2a0a1a]/30 border border-[#e8a0b4]/10
                       focus:outline-none focus:border-[#e8a0b4]/40 transition-all duration-300"
          />
          <textarea
            name="message" placeholder="Your Message" rows="5"
            className="px-4 py-3 rounded-xl text-sm text-[#f5f0eb] placeholder-[#f5f0eb]/30
                       bg-[#2a0a1a]/30 border border-[#e8a0b4]/10
                       focus:outline-none focus:border-[#e8a0b4]/40 transition-all duration-300 resize-none"
          />
          <button
            type="submit"
            className="py-3 rounded-xl text-sm font-bold tracking-widest uppercase
                       text-[#f5f0eb] border border-[#e8a0b4]/20 bg-[#4d122f]/40
                       hover:bg-[#4d122f]/70 hover:border-[#e8a0b4]/50
                       hover:shadow-[0_0_20px_rgba(232,160,180,0.15)]
                       transition-all duration-300 cursor-pointer"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info — mobile pe baad mein */}
        <div className="flex flex-col gap-5 w-full md:flex-1 md:min-w-[250px] text-left max-md:items-center max-md:text-center order-last md:order-first">
          {[
            { icon: <FaEnvelope />, text: "saad004ahmad@gmail.com" },
            { icon: <FaPhone />,    text: "+92 301 6439786" },
            { icon: <FaMapMarkerAlt />, text: "Gujranwala, Pakistan" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-[#f5f0eb]/70 text-sm
                         hover:text-[#f5f0eb] hover:translate-x-1 transition-all duration-300
                         max-md:justify-center max-md:hover:translate-x-0"
            >
              <span className="text-[#e8a0b4] text-base shrink-0">{item.icon}</span>
              {item.text}
            </div>
          ))}

          <div className="flex gap-3 mt-4 flex-wrap max-md:justify-center">
            {[
              { icon: <FiGithub />,   href: "https://github.com/Saaad-Ahmad" },
              { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/saad-ahmad-21ab6b357/" },
              { icon: <FiFacebook />, href: "https://www.facebook.com/saad.ahmad.833994" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-xl text-[#f5f0eb]/60 p-2.5 rounded-lg
                           bg-[#2a0a1a]/30 border border-[#e8a0b4]/10
                           hover:text-[#e8a0b4] hover:border-[#e8a0b4]/40
                           hover:-translate-y-0.5 transition-all duration-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}