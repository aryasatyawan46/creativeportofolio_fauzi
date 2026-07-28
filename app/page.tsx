"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  const softwareSkills = [
    { name: "CapCut", logo: "/Software/capcut.png" },
    { name: "VN Editor", logo: "/Software/vn.png" },
    { name: "Adobe Lightroom", logo: "/Software/lightroom.png" },
    { name: "Adobe Illustrator", logo: "/Software/illustrator.png" },
    { name: "Adobe After Effects", logo: "/Software/after-effects.png" },
  ];

  return (
    <main className="relative min-h-screen w-full bg-[#011C40] text-white font-sans select-none overflow-x-hidden scroll-smooth">
      
      <Navbar />

      {/* ==================== SECTION 1: HERO / LANDING PAGE ==================== */}
      <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-10 bg-gradient-to-b from-[#011C40] via-[#023859] to-[#26658C]">
        <div className="absolute inset-0 z-0">
          <img 
            src="/bghome.jpeg" 
            alt="Background" 
            className="w-full h-full object-cover opacity-15 contrast-125 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#011C40]/80 via-[#023859]/60 to-[#26658C]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 flex-1 flex flex-col justify-center items-center text-center my-auto">
          
          <div className="flex items-center gap-2 text-sm md:text-base font-medium text-[#A7EBF2] tracking-wider mb-2">
            <p>Hi, my name is <span className="text-white font-bold">Fauzi</span> and I am a freelance</p>
          </div>

          <div className="font-extrabold text-[13vw] md:text-[9.5rem] leading-[0.85] uppercase tracking-tight text-white drop-shadow-lg">
            Creative
          </div>

          {/* ENTHUSIAST (LUNA GLOW) */}
          <div className="font-extrabold text-[12vw] md:text-[8.8rem] leading-[0.85] uppercase tracking-tight mt-1 relative">
            <span 
              className="block drop-shadow-[0_0_25px_rgba(167,235,242,0.6)] animate-pulse"
              style={{
                WebkitTextStroke: "2px #A7EBF2",
                WebkitTextFillColor: "rgba(167, 235, 242, 0.15)",
              }}
            >
              Enthusiast
            </span>
          </div>

          <div className="mt-8 md:mt-12 z-20">
            <a
              href="#profile-section"
              className="inline-flex items-center gap-2 bg-[#A7EBF2] text-[#011C40] font-black px-8 py-3.5 rounded-full text-xs md:text-sm tracking-widest uppercase hover:bg-white transition-all shadow-[0_0_20px_rgba(167,235,242,0.4)] hover:scale-105"
            >
              See More <span className="text-base animate-bounce">↓</span>
            </a>
          </div>

        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 flex items-center justify-between text-xs md:text-sm tracking-widest text-[#A7EBF2] uppercase">
          <div>
            Based in <span className="text-white font-bold">Surabaya, Indonesia.</span>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: PROFILE ==================== */}
      <section id="profile-section" className="relative min-h-screen w-full bg-[#011C40] py-20 px-6 lg:px-12 border-t border-[#54ACBF]/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT: PROFILE PHOTO */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] bg-[#54ACBF]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="text-center mb-4 z-10">
                <span className="text-xs tracking-widest uppercase text-[#A7EBF2] font-mono">HELLO, I AM</span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-wider uppercase text-white mt-0.5">
                  Fauzi Dwi Aryasatyawan
                </h2>
              </div>

              <div className="relative z-10 overflow-hidden rounded-2xl border border-[#54ACBF]/30 shadow-[0_10px_35px_rgba(84,172,191,0.25)] max-w-[320px] sm:max-w-[360px] bg-[#023859]/40">
                <img 
                  src="/bghome.jpeg" 
                  alt="Fauzi Dwi Aryasatyawan" 
                  className="w-full h-auto object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            {/* RIGHT: DETAILS */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* ABOUT ME */}
              <div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-wider text-white border-b-2 border-[#54ACBF]/40 pb-2 mb-3">
                  About Me
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light tracking-wide">
                  Hi! I'm Fauzi, a Creative Enthusiast based in Surabaya. I work as a freelance creative, available for both onsite and remote projects. My expertise includes photography, videography, video editing, and digital media design, helping transform ideas into engaging visual stories.
                </p>
              </div>

              {/* SOFTWARE SKILLS */}
<div>
  <h3 className="text-xl md:text-2xl font-black uppercase tracking-wider text-white border-b-2 border-[#54ACBF]/40 pb-2 mb-4">
    Software Skills
  </h3>
  <div className="flex flex-wrap gap-4">
    {softwareSkills.map((skill) => (
      <div 
        key={skill.name} 
        className="group relative w-14 h-14 rounded-xl bg-[#023859]/60 border border-[#54ACBF]/40 p-2.5 flex items-center justify-center shadow-md hover:scale-110 hover:border-[#A7EBF2] transition-all cursor-pointer backdrop-blur-sm"
      >
        {/* LOGO SOFTWARE */}
        <img
          src={skill.logo}
          alt={skill.name}
          className="w-full h-full object-contain filter drop-shadow-sm group-hover:brightness-110 transition-all"
        />

        {/* TOOLTIP MELAYANG DI BAWAH LOGO SAAT HOVER */}
        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-[#011C40] text-white text-[10px] font-semibold uppercase px-2.5 py-1 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-[#54ACBF]/40 z-30">
          {skill.name}
        </span>
      </div>
    ))}
  </div>
</div>

              {/* EDUCATION & EXPERIENCE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                
                {/* EDUCATION */}
                <div className="bg-[#023859]/40 p-5 rounded-xl border border-[#54ACBF]/20 space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#A7EBF2] border-b border-[#54ACBF]/20 pb-1">
                    Education
                  </h4>
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-white text-sm">SMAN 9 Surabaya</p>
                    <p className="text-white/70">Mathematics and Science</p>
                    <p className="text-[#54ACBF] text-[11px] font-mono">Aug 2019 – Aug 2022</p>
                  </div>
                  <div className="text-xs space-y-1 pt-1">
                    <p className="font-bold text-white text-sm">Institut Teknologi Sepuluh Nopember (ITS)</p>
                    <p className="text-white/50 text-[10px]">Surabaya, East Java, Indonesia</p>
                    <p className="text-white/80">Diploma Education, Business Statistics</p>
                    <p className="text-[#54ACBF] text-[11px] font-mono">Aug 2022 – Present</p>
                  </div>
                </div>

                {/* EXPERIENCE / DOWNLOAD CV (CENTERED) */}
                <div className="bg-[#023859]/40 p-5 rounded-xl border border-[#54ACBF]/20 flex flex-col justify-start space-y-4 h-full">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#A7EBF2] border-b border-[#54ACBF]/20 pb-1 w-full text-left">
                    Experience & Resume
                  </h4>

                  <div className="flex-1 flex items-center justify-center w-full pt-2">
                    <a
                      href="/file/CV_FAUZI DWI ARYASATYAWAN.pdf"
                      download="CV_Fauzi_Dwi_Aryasatyawan.pdf"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#54ACBF] text-[#011C40] font-black px-4 py-3.5 rounded-lg text-xs tracking-wider uppercase hover:bg-[#A7EBF2] transition-all shadow-md hover:scale-[1.02] active:scale-95 text-center"
                    >
                      <span>📄 Download Resume / CV</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* CALL TO ACTION CARD */}
          <div className="mt-24 p-8 sm:p-10 rounded-2xl bg-[#023859]/60 border border-[#54ACBF]/30 backdrop-blur-md text-center max-w-3xl mx-auto space-y-5 shadow-[0_0_40px_rgba(84,172,191,0.2)] relative z-20">
            <h4 className="text-base sm:text-xl font-black tracking-wider uppercase text-white">
              Interested in Collaboration or Viewing My Works?
            </h4>
            <p className="text-xs sm:text-sm text-[#A7EBF2] max-w-xl mx-auto">
              Let's connect to discuss creative projects or explore my full visual gallery.
            </p>
            
            <div className="flex items-center justify-center gap-4 pt-2">
              <Link
                href="/portofolio"
                className="bg-[#A7EBF2] text-[#011C40] font-black px-6 py-3 rounded-full text-xs tracking-wider uppercase hover:bg-white transition-all shadow-lg hover:scale-105"
              >
                Portfolio
              </Link>
              <Link
                href="/kontak"
                className="bg-transparent border border-[#A7EBF2]/50 text-white font-bold px-6 py-3 rounded-full text-xs tracking-wider uppercase hover:bg-[#A7EBF2]/10 transition-all backdrop-blur-sm hover:scale-105"
              >
                Contact Me
              </Link>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}