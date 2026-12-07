"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { TextParis } from '../ui';

export const Events: React.FC = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="relative z-10 bg-[#0a0a0a] border-t border-white/10 py-16 md:py-20 px-6 text-white">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
        <TextParis as="h2" className="font-bold text-3xl md:text-4xl tracking-tight">
          Organiza tus eventos en El Sendero Café
        </TextParis>

        <p className="text-zinc-400 text-sm md:text-base max-w-xl leading-relaxed">
          Revisa los próximos eventos, actividades especiales y fechas disponibles en nuestro restaurante.
        </p>

        <Link
          href="/events"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
            transition: 'transform 250ms ease-out, background-color 250ms ease-out',
          }}
          className="mt-2 inline-block px-8 py-3.5 rounded-full border border-white/20 bg-white text-black font-semibold text-sm uppercase tracking-wider hover:bg-zinc-200 cursor-pointer"
        >
          Calendario de eventos
        </Link>
      </div>
    </section>
  );
};