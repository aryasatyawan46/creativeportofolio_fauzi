"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import Image from "next/image";

// FUNGSI HELPER UNTUK MENGAMBIL THUMBNAIL YOUTUBE
function getYoutubeThumbnail(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://img.youtube.com/vi/${match[2]}/hqdefault.jpg`;
  }
  return null;
}

// --- DATA KARYA PORTOFOLIO ---
const dataKarya = [
  // ==================== KATEGORI PHOTO ====================
  { 
    id: 3, 
    jenis: "Photo", 
    judul: "ANTINRML", 
    tahun: "2026", 
    kategori: "Music", 
    tipe: "Concert Event", 
    slug: "antinrml", 
    cover: "/Foto/ANTINRML/0.jpeg" 
  },
  { 
    id: 2, 
    jenis: "Photo", 
    judul: "SWARA SURABAYA", 
    tahun: "2025", 
    kategori: "Music", 
    tipe: "Concert Event", 
    slug: "swara-surabaya", 
    cover: "/Foto/SWARA SURABAYA/0.jpg" 
  },
  { 
    id: 1, 
    jenis: "Photo", 
    judul: "VOITSFEST", 
    tahun: "2024", 
    kategori: "Music", 
    tipe: "Concert Event", 
    slug: "voitsfest", 
    cover: "/Foto/VOITSFEST/0.jpg" 
  },

  // ==================== KATEGORI VIDEO: SHORT MOVIE ====================
  { 
    id: 102, 
    jenis: "Video", 
    judul: "INANIS SHORT MOVIE", 
    tahun: "2023", 
    kategori: "Short Movie", 
    tipe: "Short Movie", 
    role: "Videography",
    link: "https://www.youtube.com/watch?v=DTRUbvnHiRA",
    cover: getYoutubeThumbnail("https://www.youtube.com/watch?v=DTRUbvnHiRA") || ""
  },
  { 
    id: 103, 
    jenis: "Video", 
    judul: "BEHIND MY MASK", 
    tahun: "2023", 
    kategori: "Short Movie", 
    tipe: "Short Movie", 
    role: "Videography",
    link: "https://www.youtube.com/watch?v=scRHbkMUQ9k",
    cover: getYoutubeThumbnail("https://www.youtube.com/watch?v=scRHbkMUQ9k") || ""
  },
  { 
    id: 104, 
    jenis: "Video", 
    judul: "LARA : When Circumstances Force to do Evil", 
    tahun: "2023", 
    kategori: "Short Movie", 
    tipe: "Short Movie", 
    role: "Videography",
    link: "https://www.youtube.com/watch?v=nNJEEMqCZ0A",
    cover: getYoutubeThumbnail("https://www.youtube.com/watch?v=nNJEEMqCZ0A") || ""
  },
  { 
    id: 101, 
    jenis: "Video", 
    judul: "Jawa Pos SMA Awards (Cinematografi)", 
    tahun: "2021", 
    kategori: "Short Movie", 
    tipe: "Short Movie", 
    role: "Sound Recordist & Editor",
    link: "https://www.youtube.com/watch?v=u4TnCX_lC-M",
    cover: getYoutubeThumbnail("https://www.youtube.com/watch?v=u4TnCX_lC-M") || ""
  },

  // ==================== KATEGORI VIDEO: OLIMPIADE ====================
  { 
    id: 201, 
    jenis: "Video", 
    judul: "TEASER OLFACTION 2024", 
    tahun: "2024", 
    kategori: "Olimpiade", 
    tipe: "IG Reel", 
    role: "Director Of Photography",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/p/C_W3mSCqgKx/",
    cover: "" 
  },
  { 
    id: 202, 
    jenis: "Video", 
    judul: "VOITFEST 2024", 
    tahun: "2024", 
    kategori: "Olimpiade", 
    tipe: "IG Reel", 
    role: "Head Of Division Content",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/p/C_lCSGYIwpq/",
    cover: "" 
  },
  { 
    id: 203, 
    jenis: "Video", 
    judul: "TEASER OLFACTION 2023", 
    tahun: "2023", 
    kategori: "Olimpiade", 
    tipe: "IG Reel", 
    role: "Videography",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/p/CxHa67cSyZT/",
    cover: "" 
  },

  // ==================== KATEGORI VIDEO: CONTENT CREATOR ====================
  { 
    id: 301, 
    jenis: "Video", 
    judul: "INDIMIX PARFUM (Dorkas Fest 2026)", 
    tahun: "2026 (7 Mar - 20 Mar)", 
    kategori: "Content Creator", 
    tipe: "IG Reel", 
    role: "Content Creator",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/p/DVqL-2ZkUXU/",
    cover: "" 
  },
  { 
    id: 302, 
    jenis: "Video", 
    judul: "GAFIN LAB", 
    tahun: "2025 - Present", 
    kategori: "Content Creator", 
    tipe: "IG Reels", 
    role: "Content Creator",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/gafinlab.id/reels/",
    cover: "" 
  },
  { 
    id: 303, 
    jenis: "Video", 
    judul: "VOITFEST 2024", 
    tahun: "2024 (Feb - Dec)", 
    kategori: "Content Creator", 
    tipe: "IG Reel", 
    role: "Head Of Division Content",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/reel/C7G9-q3JujD/",
    cover: "" 
  },
];

export default function PortofolioPage() {
  const [kategoriAktif, setKategoriAktif] = useState("Music");
  const [isFotoBuka, setIsFotoBuka] = useState(true);
  const [isVideoBuka, setIsVideoBuka] = useState(true);
  const router = useRouter();

  const karyaTampil = dataKarya.filter((karya) => karya.kategori === kategoriAktif);

  const tanganiKlikCard = (karya: any) => {
    if (karya.jenis === "Video") {
      window.open(karya.link, "_blank");
    } else if (karya.jenis === "Photo") {
      router.push(`/portofolio/${karya.slug}`);
    }
  };

  // Helper jika ada error ekstensi pada gambar lokal/external
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, src: string) => {
    const target = e.currentTarget;
    if (src.endsWith(".jpg")) {
      target.src = src.replace(/\.jpg$/, ".jpeg");
    } else if (src.endsWith(".jpeg")) {
      target.src = src.replace(/\.jpeg$/, ".jpg");
    } else if (src.includes("hqdefault.jpg")) {
      target.src = src.replace("hqdefault.jpg", "mqdefault.jpg");
    }
  };

  return (
    <main className="min-h-screen bg-[#011C40] text-white flex flex-col font-sans pt-24 select-none">
      <Navbar />
      
      <div className="flex flex-1 max-w-7xl mx-auto w-full border-t border-[#54ACBF]/20">
        
        {/* --- SIDEBAR --- */}
        <aside className="w-64 p-6 border-r border-[#54ACBF]/20 hidden md:block">
          <h2 className="text-sm font-bold mb-6 text-[#A7EBF2] uppercase tracking-widest">Project Categories</h2>
          
          <div className="flex flex-col gap-6 text-sm tracking-wider">
            
            {/* GRUP PHOTO */}
            <div>
              <div 
                onClick={() => setIsFotoBuka(!isFotoBuka)}
                className="font-semibold text-white flex items-center gap-2 cursor-pointer hover:text-[#A7EBF2] transition-colors mb-2"
              >
                <span className="text-[10px]">{isFotoBuka ? "▼" : "►"}</span> PHOTO
              </div>
              
              {isFotoBuka && (
                <div className="pl-4 flex flex-col gap-1 text-white/70">
                  <button 
                    onClick={() => setKategoriAktif("Music")}
                    className={`text-left px-3 py-2 transition-all uppercase text-xs ${
                      kategoriAktif === "Music" ? "text-white font-bold border-l-2 border-[#A7EBF2]" : "hover:text-white"
                    }`}
                  >
                    Music
                  </button>
                </div>
              )}
            </div>
            
            {/* GRUP VIDEO */}
            <div>
              <div 
                onClick={() => setIsVideoBuka(!isVideoBuka)}
                className="font-semibold text-white flex items-center gap-2 cursor-pointer hover:text-[#A7EBF2] transition-colors mb-2"
              >
                <span className="text-[10px]">{isVideoBuka ? "▼" : "►"}</span> VIDEO
              </div>
              
              {isVideoBuka && (
                <div className="pl-4 flex flex-col gap-1 text-white/70">
                  <button 
                    onClick={() => setKategoriAktif("Short Movie")}
                    className={`text-left px-3 py-2 transition-all uppercase text-xs ${
                      kategoriAktif === "Short Movie" ? "text-white font-bold border-l-2 border-[#A7EBF2]" : "hover:text-white"
                    }`}
                  >
                    Short Movie
                  </button>
                  <button 
                    onClick={() => setKategoriAktif("Olimpiade")}
                    className={`text-left px-3 py-2 transition-all uppercase text-xs ${
                      kategoriAktif === "Olimpiade" ? "text-white font-bold border-l-2 border-[#A7EBF2]" : "hover:text-white"
                    }`}
                  >
                    Olimpiade
                  </button>
                  <button 
                    onClick={() => setKategoriAktif("Content Creator")}
                    className={`text-left px-3 py-2 transition-all uppercase text-xs ${
                      kategoriAktif === "Content Creator" ? "text-white font-bold border-l-2 border-[#A7EBF2]" : "hover:text-white"
                    }`}
                  >
                    Content Creator
                  </button>
                </div>
              )}
            </div>

          </div>
        </aside>

        {/* --- KONTEN GALERI --- */}
        <section className="flex-1 p-6 lg:p-10">
          <h1 className="text-xl font-bold mb-10 tracking-widest uppercase">
            Collection <span className="text-[#A7EBF2]">/ {kategoriAktif}</span>
          </h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {karyaTampil.length > 0 ? (
              karyaTampil.map((karya) => (
                <div 
                  key={karya.id} 
                  onClick={() => tanganiKlikCard(karya)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div 
                    className="w-full aspect-[16/9] bg-[#023859]/60 relative transition-all duration-500 group-hover:-translate-y-2 overflow-hidden border border-[#54ACBF]/30 rounded-xl shadow-lg group-hover:border-[#A7EBF2]"
                  >
                    {/* BADGE FOTO / VIDEO */}
                    <div className="absolute top-3 right-3 text-[10px] font-bold text-white tracking-widest uppercase z-30 bg-[#011C40]/80 px-2.5 py-1 rounded border border-[#54ACBF]/40 backdrop-blur-md">
                      {karya.jenis === "Video" ? "▶ Video" : "■ Photo"}
                    </div>

                    {/* FOTO COVER / THUMBNAIL OPTIMIZED */}
                    {karya.cover ? (
                      <>
                        <Image 
                          src={karya.cover} 
                          alt={karya.judul}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          quality={75}
                          loading="lazy"
                          onError={(e) => handleImageError(e, karya.cover)}
                          className="object-cover object-center absolute inset-0 z-10 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#011C40] via-[#011C40]/70 to-transparent z-20 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="font-extrabold text-sm sm:text-base tracking-wider uppercase text-white drop-shadow-md leading-tight transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            {karya.judul}
                          </h3>
                          {karya.role && (
                            <p className="text-[10px] font-mono tracking-wider text-[#A7EBF2] font-semibold mt-1 uppercase transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                              Role: {karya.role}
                            </p>
                          )}
                          <p className="text-[10px] tracking-widest text-white/60 font-medium mt-0.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            {karya.tahun}
                          </p>
                        </div>
                      </>
                    ) : (
                      /* TYPOGRAPHY CARD */
                      <div className="w-full h-full p-5 flex flex-col justify-between z-10 bg-gradient-to-br from-[#023859] via-[#011C40] to-[#011C40]">
                        <div>
                          <p className="text-[9px] font-mono tracking-widest uppercase text-[#A7EBF2]">
                            {karya.platform || "Instagram Media"}
                          </p>
                          <h3 className="font-black text-sm sm:text-base tracking-wider uppercase text-white mt-1 group-hover:text-[#A7EBF2] transition-colors leading-tight">
                            {karya.judul}
                          </h3>
                        </div>

                        <div className="border-t border-[#54ACBF]/20 pt-2">
                          <p className="text-[10px] font-mono text-white/60 uppercase">Role / Jobdesk:</p>
                          <p className="text-xs font-semibold text-[#A7EBF2] uppercase tracking-wide truncate">
                            {karya.role}
                          </p>
                          <p className="text-[10px] font-mono text-white/40 mt-1">{karya.tahun}</p>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              ))
            ) : (
              <p className="text-[#A7EBF2] col-span-3 tracking-widest uppercase text-sm">
                No works available in this category yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}