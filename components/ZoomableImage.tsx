"use client";

import { useState } from 'react';

export default function ZoomableImage({ src, alt }: { src: string, alt: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* התמונה הרגילה בדף */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={src} 
        alt={alt} 
        onClick={() => setIsOpen(true)}
        className="rounded-xl shadow-md max-h-[500px] w-auto object-contain border border-slate-200 cursor-zoom-in hover:opacity-90 transition-opacity"
      />

      {/* החלון הקופץ (Lightbox) שמופיע רק כשלוחצים */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/90 flex items-center justify-center p-4 cursor-zoom-out backdrop-blur-sm transition-all"
          onClick={() => setIsOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={src} 
            alt={alt} 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl scale-100 animate-in zoom-in duration-200"
          />
          <button className="absolute top-6 right-8 text-white text-4xl font-bold hover:text-slate-300 transition-colors">
            &times;
          </button>
        </div>
      )}
    </>
  );
}