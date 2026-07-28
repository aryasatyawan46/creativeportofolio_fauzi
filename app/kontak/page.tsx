"use client";

import Navbar from "@/components/Navbar";

export default function ContactPage() {
  // Data Media Sosial dengan Logo dari folder /Software/
  const socialMedia = [
    {
      name: "WhatsApp",
      handle: "085706013518",
      link: "https://wa.me/6285706013518",
      logo: "/Software/WhatsApp.png",
    },
    {
      name: "Email",
      handle: "aryafauzi315@gmail.com",
      link: "mailto:aryafauzi315@gmail.com",
      logo: "/Software/gmail.png",
    },
    {
      name: "Instagram",
      handle: "@aryasatyawann",
      link: "https://www.instagram.com/aryasatyawann",
      logo: "/Software/instagram.png",
    },
    {
      name: "TikTok",
      handle: "@ahsiaboyy",
      link: "https://www.tiktok.com/@ahsiaboyy",
      logo: "/Software/tiktok.png",
    },
    {
      name: "LinkedIn",
      handle: "Fauzi Dwi Aryasatyawan",
      link: "https://www.linkedin.com/in/aryasatyawan/",
      logo: "/Software/linkedin.png",
    },
  ];

  return (
    <main className="min-h-screen bg-[#011C40] text-white flex flex-col font-sans pt-28 pb-16 select-none">
      <Navbar />

      <div className="max-w-6xl mx-auto w-full px-6 flex-1 flex flex-col justify-center my-auto">
        
        {/* LAYOUT MODEL FOTO LINGKARAN & LIST SOSMED */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#023859]/40 border border-[#54ACBF]/30 p-8 sm:p-12 rounded-3xl backdrop-blur-md shadow-[0_0_40px_rgba(84,172,191,0.15)] relative overflow-hidden">
          
          {/* BACKGROUND AMBIENT GLOW */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-[#54ACBF]/20 rounded-full blur-3xl pointer-events-none" />

          {/* SISI KIRI: FOTO LINGKARAN & NAMA */}
          <div className="lg:col-span-5 flex flex-col items-center text-center z-10">
            
            {/* AVATAR FOTO LINGKARAN */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-[#54ACBF]/50 shadow-[0_0_30px_rgba(167,235,242,0.3)] mb-5 bg-[#011C40]">
              <img
                src="/bghome.jpeg"
                alt="Fauzi Dwi Aryasatyawan"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105"
              />
            </div>

            {/* NAMA & DETAIL */}
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-white">
              Fauzi Dwi A.
            </h2>
            <p className="text-xs font-mono text-[#A7EBF2] tracking-widest uppercase mt-1">
              Surabaya, Indonesia
            </p>
          </div>

          {/* SISI KANAN: LIST SOSMED DENGAN LOGO SOFTWARE */}
          <div className="lg:col-span-7 z-10 space-y-4">
            
            <div className="mb-6">
              <span className="text-xs font-mono tracking-widest text-[#A7EBF2] uppercase">
                Get In Touch
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white mt-0.5">
                Contact Me
              </h3>
            </div>

            {/* DAFTAR BARIS SOSMED */}
            <div className="space-y-3">
              {socialMedia.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 bg-[#011C40]/80 border border-[#54ACBF]/30 hover:border-[#A7EBF2] p-3.5 sm:p-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-md"
                >
                  {/* WADAH LOGO GAMBAR LOKAL */}
                  <div className="w-10 h-10 rounded-xl bg-[#023859] border border-[#54ACBF]/40 p-2 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#A7EBF2] transition-all shadow-inner overflow-hidden">
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="w-full h-full object-contain rounded filter drop-shadow-sm group-hover:brightness-110 transition-all"
                    />
                  </div>

                  {/* NAMA & USERNAME */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase font-mono tracking-widest text-[#A7EBF2]">
                      {item.name}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-[#A7EBF2] transition-colors">
                      {item.handle}
                    </p>
                  </div>

                  {/* PANAH SELEKSI */}
                  <span className="text-xs text-[#54ACBF] group-hover:text-white group-hover:translate-x-1 transition-all pr-2">
                    ↗
                  </span>
                </a>
              ))}
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}