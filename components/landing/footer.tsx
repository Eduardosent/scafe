"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { FaInstagram, FaTiktok, FaFacebookF } from 'react-icons/fa';
import { FiMapPin, FiClock } from 'react-icons/fi';

export const Footer: React.FC = () => {
  const t = useTranslations('Landing.Footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8 px-6 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* COLUMNA 1: BRAND & UBICACIÓN */}
          <div className="flex flex-col gap-4">
            <Image
              src="/logo-text.png"
              alt="El Sendero Café"
              width={173}
              height={32}
              className="h-7 w-auto object-contain self-start"
            />
            <div className="flex items-start gap-3 text-zinc-400 mt-2">
              <FiMapPin className="w-5 h-5 mt-1 flex-shrink-0 text-white" aria-hidden="true" />
              <p className="text-sm leading-relaxed">
                San Juan Talpa, La Paz,<br />
                El Salvador.
              </p>
            </div>
          </div>

          {/* COLUMNA 2: HORARIOS */}
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t('hoursTitle')}
            </h4>
            <div className="flex items-start justify-center md:justify-start gap-3 text-zinc-400">
              <FiClock className="w-5 h-5 mt-0.5 flex-shrink-0 text-white" aria-hidden="true" />
              <ul className="text-sm space-y-2">
                <li>
                  <span className="font-bold text-white block">{t('daysRange')}</span>
                  7:00 AM — 9:00 PM
                </li>
                <li>
                  <span className="text-red-500 font-bold uppercase text-xs tracking-wider">
                    {t('closed')}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* COLUMNA 3: SOCIAL */}
          <div className="flex flex-col gap-4 items-center md:items-end">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-zinc-500">
              {t('socialTitle')}
            </h4>
            <div className="flex gap-3 mt-2">
              <Link 
                href="https://www.instagram.com/elsenderocafe" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 rounded-full hover:bg-white hover:text-black transition-all duration-300 border border-white/10"
                aria-label="Siguenos en Instagram"
              >
                <FaInstagram size={20} aria-hidden="true" />
              </Link>
              <Link 
                href="https://www.tiktok.com/@elsenderocafe" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 rounded-full hover:bg-white hover:text-black transition-all duration-300 border border-white/10"
                aria-label="Siguenos en TikTok"
              >
                <FaTiktok size={20} aria-hidden="true" />
              </Link>
              <Link 
                href="https://www.facebook.com/people/El-Sendero-Cafe/61578642612254/" 
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 rounded-full hover:bg-white hover:text-black transition-all duration-300 border border-white/10"
                aria-label="Siguenos en Facebook"
              >
                <FaFacebookF size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">
            {t('rights', { year: currentYear })}
          </p>
        </div>
      </div>
    </footer>
  );
};