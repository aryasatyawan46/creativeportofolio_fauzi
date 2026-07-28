"use client";

import { useState, useEffect, use, useRef } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";

interface MediaItem {
  id: number;
  src: string;
  type: "image" | "video";
}

// 1. DAFTAR FILE EKSPLISIT ANTINRML
const antinrmlMediaList: MediaItem[] = [
  { id: 1, src: "/Foto/ANTINRML/1.jpeg", type: "image" },
  { id: 2, src: "/Foto/ANTINRML/2.mp4", type: "video" },
  { id: 3, src: "/Foto/ANTINRML/3.mp4", type: "video" },
  { id: 4, src: "/Foto/ANTINRML/4.jpeg", type: "image" },
  { id: 5, src: "/Foto/ANTINRML/5.jpeg", type: "image" },
  { id: 6, src: "/Foto/ANTINRML/6.mp4", type: "video" },
  { id: 7, src: "/Foto/ANTINRML/7.mp4", type: "video" },
  { id: 8, src: "/Foto/ANTINRML/8.jpeg", type: "image" },
  { id: 9, src: "/Foto/ANTINRML/9.jpeg", type: "image" },
  { id: 10, src: "/Foto/ANTINRML/10.mp4", type: "video" },
  { id: 11, src: "/Foto/ANTINRML/11.mp4", type: "video" },
  { id: 12, src: "/Foto/ANTINRML/12.jpeg", type: "image" },
  { id: 13, src: "/Foto/ANTINRML/13.jpeg", type: "image" },
  { id: 14, src: "/Foto/ANTINRML/14.jpeg", type: "image" },
  { id: 15, src: "/Foto/ANTINRML/15.mp4", type: "video" },
  { id: 16, src: "/Foto/ANTINRML/16.jpeg", type: "image" },
  { id: 17, src: "/Foto/ANTINRML/17.jpeg", type: "image" },
  { id: 18, src: "/Foto/ANTINRML/18.mp4", type: "video" },
  { id: 19, src: "/Foto/ANTINRML/19.jpeg", type: "image" },
  { id: 20, src: "/Foto/ANTINRML/20.mp4", type: "video" },
  { id: 21, src: "/Foto/ANTINRML/21.jpeg", type: "image" },
  { id: 22, src: "/Foto/ANTINRML/22.jpeg", type: "image" },
  { id: 23, src: "/Foto/ANTINRML/23.mp4", type: "video" },
  { id: 24, src: "/Foto/ANTINRML/24.jpeg", type: "image" },
];

// 2. GENERATOR OTOMATIS BERURUTAN UNTUK EVENT FOTO SAJA
function generateSequentialMedia(folderName: string, total: number, ext: string = "jpg"): MediaItem[] {
  const items: MediaItem[] = [];
  for (let i = 1; i <= total; i++) {
    items.push({
      id: i,
      src: `/Foto/${folderName}/${i}.${ext}`,
      type: "image",
    });
  }
  return items;
}

export default function DetailPortofolio({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  let daftarMedia: MediaItem[] = [];
  let judulEvent = "";

  // PENENTUAN DAFTAR MEDIA & JUDUL BASED ON SLUG
  if (slug === "antinrml") {
    daftarMedia = antinrmlMediaList;
    judulEvent = "ANTINRML";
  } else if (slug === "voitsfest") {
    daftarMedia = generateSequentialMedia("VOITSFEST", 16, "jpg");
    judulEvent = "VOITSFEST";
  } else if (slug === "swara-surabaya") {
    daftarMedia = generateSequentialMedia("SWARA SURABAYA", 6, "jpg");
    judulEvent = "SWARA SURABAYA";
  } else {
    judulEvent = slug.replace(/-/g, " ").toUpperCase();
    daftarMedia = generateSequentialMedia(judulEvent, 12, "jpg");
  }

  // --- STATE LIGHTBOX PREVIEW & ZOOM ---
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const imageRef = useRef<HTMLImageElement>(null);

  // Helper tukar .jpg <-> .jpeg otomatis saat gambar gagal di-load
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, src: string) => {
    const target = e.currentTarget;
    if (src.endsWith(".jpg")) {
      target.src = src.replace(/\.jpg$/, ".jpeg");
    } else if (src.endsWith(".jpeg")) {
      target.src = src.replace(/\.jpeg$/, ".jpg");
    }
  };

  const openLightbox = (index: number) => {
    setPhotoIndex(index);
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
  };

  const closeLightbox = () => {
    setPhotoIndex(null);
    setIsZoomed(false);
  };

  const showNext = () => {
    if (photoIndex !== null) {
      setPhotoIndex((prev) => (prev !== null ? (prev + 1) % daftarMedia.length : 0));
      setIsZoomed(false);
      setZoomOrigin({ x: 50, y: 50 });
    }
  };

  const showPrev = () => {
    if (photoIndex !== null) {
      setPhotoIndex((prev) => (prev !== null ? (prev - 1 + daftarMedia.length) % daftarMedia.length : 0));
      setIsZoomed(false);
      setZoomOrigin({ x: 50, y: 50 });
    }
  };

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    e.stopPropagation();
    if (!isZoomed && imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setZoomOrigin({ x, y });
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
      setZoomOrigin({ x: 50, y: 50 });
    }
  };

  useEffect(() => {
    if (photoIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (photoIndex === null) return;
      if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [photoIndex]);

  const currentMedia = photoIndex !== null ? daftarMedia[photoIndex] : null;

  return (
    <main className="min-h-screen bg-[#011C40] text-white flex flex-col font-sans select-none pt-28 pb-16">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto w-full p-6 lg:p-10">
        
        {/* TOMBOL BACK */}
        <Link
          href="/portofolio"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#A7EBF2] bg-[#023859]/60 border border-[#54ACBF]/30 px-4 py-2 rounded-full hover:bg-[#A7EBF2] hover:text-[#011C40] transition-all shadow-md hover:scale-105 mb-8"
        >
          <span>←</span> Back to Portfolio
        </Link>

        {/* JUDUL EVENT */}
        <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-wider uppercase text-white">
          {judulEvent}
        </h1>
        <p className="text-[#A7EBF2] mb-8 tracking-wide text-xs sm:text-sm">
          Displaying visual archive collection for {judulEvent}.
        </p>

        {/* WADAH GALERI */}
        <div 
          className="bg-[#023859]/40 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-[#54ACBF]/30 shadow-[0_0_35px_rgba(84,172,191,0.15)]"
          style={{
            clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)"
          }}
        >
          {/* MASONRY GRID */}
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {daftarMedia.map((media, index) => (
              <div
                key={media.id}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid overflow-hidden rounded-xl border border-[#54ACBF]/20 transition-all duration-300 hover:border-[#A7EBF2] hover:scale-[1.01] cursor-pointer group bg-[#011C40] relative"
              >
                {media.type === "image" ? (
                  <div className="relative w-full aspect-[4/5]">
                    <Image
                      src={media.src}
                      alt={`${judulEvent} - ${media.id}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                      quality={75}
                      loading="lazy"
                      onError={(e) => handleImageError(e, media.src)}
                      className="object-cover block group-hover:opacity-90 transition-opacity"
                    />
                  </div>
                ) : (
                  <div className="relative">
                    <video
                      src={media.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-auto object-cover block group-hover:opacity-90 transition-opacity"
                    />
                    <div className="absolute top-2 right-2 bg-black/60 text-[#A7EBF2] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded backdrop-blur-md border border-white/10">
                      ▶ MP4
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- LIGHTBOX PREVIEW --- */}
      {photoIndex !== null && currentMedia && (
        <div
          onClick={closeLightbox}
          className={`fixed inset-0 z-50 bg-[#011C40]/95 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300 ${
            isZoomed ? "overflow-y-auto" : "overflow-hidden"
          }`}
        >
          {/* TOMBOL CLOSE */}
          <button
            onClick={closeLightbox}
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-[#023859] border border-[#54ACBF]/40 hover:bg-[#A7EBF2] hover:text-[#011C40] text-white font-bold flex items-center justify-center transition-all text-lg z-50 shadow-lg"
          >
            ✕
          </button>

          {/* INDIKATOR NOMOR */}
          <div className="fixed top-6 left-6 text-[#A7EBF2] text-xs tracking-widest font-mono z-50 bg-[#023859]/80 px-3 py-1 rounded-full border border-[#54ACBF]/30">
            {photoIndex + 1} / {daftarMedia.length} {currentMedia.type === "video" && "(MP4)"}
          </div>

          {/* TOMBOL PREVIOUS */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="fixed left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#023859]/80 hover:bg-[#A7EBF2] hover:text-[#011C40] border border-[#54ACBF]/40 text-[#A7EBF2] font-bold text-2xl flex items-center justify-center transition-all z-50 hover:scale-110 shadow-lg"
          >
            &#10094;
          </button>

          {/* CONTAINER PREVIEW */}
          <div 
            className="w-full min-h-full flex items-center justify-center p-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {currentMedia.type === "image" ? (
              <img
                ref={imageRef}
                src={currentMedia.src}
                alt="Preview"
                onClick={handleImageClick}
                onError={(e) => handleImageError(e, currentMedia.src)}
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: isZoomed ? "scale(1.75)" : "scale(1)",
                }}
                className={`max-w-full max-h-[82vh] object-contain transition-transform duration-300 rounded-lg shadow-[0_0_50px_rgba(84,172,191,0.25)] border border-[#54ACBF]/30 ${
                  isZoomed ? "cursor-zoom-out my-10" : "cursor-zoom-in"
                }`}
              />
            ) : (
              <video
                src={currentMedia.src}
                controls
                autoPlay
                loop
                className="max-w-full max-h-[82vh] object-contain rounded-lg shadow-[0_0_50px_rgba(84,172,191,0.25)] border border-[#54ACBF]/30"
              />
            )}
          </div>

          {/* TOMBOL NEXT */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="fixed right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#023859]/80 hover:bg-[#A7EBF2] hover:text-[#011C40] border border-[#54ACBF]/40 text-[#A7EBF2] font-bold text-2xl flex items-center justify-center transition-all z-50 hover:scale-110 shadow-lg"
          >
            &#10095;
          </button>
        </div>
      )}
    </main>
  );
}