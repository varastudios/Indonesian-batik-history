import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface GlitterParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

const PARTICLES: GlitterParticle[] = [
  { id: 1, left: '6%', top: '14%', size: 4, delay: '0s', duration: '3.4s', color: '#E8A8B3' },
  { id: 2, left: '14%', top: '26%', size: 3, delay: '0.9s', duration: '4.1s', color: '#D49BA4' },
  { id: 3, left: '22%', top: '11%', size: 5, delay: '1.6s', duration: '3.8s', color: '#DFB684' },
  { id: 4, left: '34%', top: '22%', size: 3, delay: '0.4s', duration: '4.5s', color: '#E8A8B3' },
  { id: 5, left: '62%', top: '16%', size: 4, delay: '1.2s', duration: '3.9s', color: '#E8A8B3' },
  { id: 6, left: '74%', top: '28%', size: 3, delay: '2.1s', duration: '3.6s', color: '#DFB684' },
  { id: 7, left: '84%', top: '12%', size: 5, delay: '0.7s', duration: '4.3s', color: '#D49BA4' },
  { id: 8, left: '91%', top: '32%', size: 3, delay: '1.9s', duration: '3.5s', color: '#E8A8B3' },
  { id: 9, left: '48%', top: '8%', size: 3, delay: '2.4s', duration: '4.2s', color: '#DFB684' },
  { id: 10, left: '11%', top: '68%', size: 4, delay: '1.1s', duration: '4.0s', color: '#E8A8B3' },
  { id: 11, left: '88%', top: '74%', size: 4, delay: '0.3s', duration: '3.7s', color: '#D49BA4' },
  { id: 12, left: '54%', top: '82%', size: 3, delay: '1.8s', duration: '4.4s', color: '#E8A8B3' }
];

export const PinkGlitterField: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="animate-pink-glitter absolute block"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size * 2.5}px`,
            height: `${p.size * 2.5}px`,
            animationDelay: p.delay,
            animationDuration: p.duration
          }}
        >
          <svg viewBox="0 0 16 16" className="h-full w-full" fill="none">
            <path
              d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8L8 0Z"
              fill={p.color}
              fillOpacity="0.85"
            />
          </svg>
        </span>
      ))}
    </div>
  );
};

export const BotanicalCanopy: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Left Indonesian tropical banyan & frangipani branch */}
      <svg
        viewBox="0 0 380 420"
        className="animate-botanical-sway absolute -left-8 -top-6 h-72 w-64 text-[#6E5A54]/20 sm:h-96 sm:w-80 lg:h-[420px] lg:w-[380px]"
        fill="none"
      >
        {/* Main curved branch */}
        <path
          d="M-10,18 C65,42 125,85 178,162 C205,202 225,245 268,288"
          stroke="#5A4239"
          strokeOpacity="0.32"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M95,62 C142,58 188,78 228,112"
          stroke="#5A4239"
          strokeOpacity="0.25"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M52,38 C42,95 58,155 95,212"
          stroke="#5A4239"
          strokeOpacity="0.22"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Tropical leaves */}
        <path
          d="M115,72 C135,48 165,45 178,62 C158,82 130,85 115,72 Z"
          fill="#8E9B84"
          fillOpacity="0.24"
          stroke="#5F6D56"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <path
          d="M174,108 C202,88 235,92 248,115 C224,132 192,128 174,108 Z"
          fill="#8E9B84"
          fillOpacity="0.22"
          stroke="#5F6D56"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path
          d="M148,142 C122,155 108,185 122,208 C148,195 162,165 148,142 Z"
          fill="#9E5D68"
          fillOpacity="0.16"
          stroke="#9E5D68"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <path
          d="M210,202 C238,188 272,196 286,222 C258,236 226,228 210,202 Z"
          fill="#8E9B84"
          fillOpacity="0.2"
        />

        {/* Delicate frangipani / kamboja blossom */}
        <g transform="translate(222,110)" opacity="0.65">
          <ellipse cx="0" cy="-10" rx="4.5" ry="9" fill="#F4DCE0" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="9.5" cy="-3" rx="4.5" ry="9" transform="rotate(72 9.5 -3)" fill="#FBF8F3" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="6" cy="8" rx="4.5" ry="9" transform="rotate(144 6 8)" fill="#F4DCE0" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="-6" cy="8" rx="4.5" ry="9" transform="rotate(216 -6 8)" fill="#FBF8F3" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="-9.5" cy="-3" rx="4.5" ry="9" transform="rotate(288 -9.5 -3)" fill="#F4DCE0" stroke="#B5727C" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="3.2" fill="#D4AC6E" />
        </g>

        {/* Hanging aerial banyan root filaments */}
        <path
          d="M134,82 C132,145 142,205 138,275"
          stroke="#A67E46"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <path
          d="M84,148 C82,212 92,268 88,332"
          stroke="#9E5D68"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>

      {/* Right swaying tropical branch */}
      <svg
        viewBox="0 0 360 380"
        className="animate-botanical-sway-reverse absolute -right-8 -top-4 h-64 w-56 sm:h-88 sm:w-72 lg:h-[380px] lg:w-[340px]"
        fill="none"
      >
        <path
          d="M370,22 C295,48 232,96 184,166 C158,205 134,242 98,272"
          stroke="#5A4239"
          strokeOpacity="0.28"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M275,70 C235,62 195,80 158,108"
          stroke="#5A4239"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M236,92 C215,65 182,64 166,84 C188,102 218,104 236,92 Z"
          fill="#8E9B84"
          fillOpacity="0.22"
        />
        <path
          d="M196,154 C218,168 228,196 210,218 C186,204 178,176 196,154 Z"
          fill="#9E5D68"
          fillOpacity="0.16"
        />
        <path
          d="M148,192 C122,182 95,192 84,218 C110,228 136,218 148,192 Z"
          fill="#8E9B84"
          fillOpacity="0.2"
        />
        <g transform="translate(158,108)" opacity="0.6">
          <ellipse cx="0" cy="-9" rx="4" ry="8" fill="#F4DCE0" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="8.5" cy="-2.5" rx="4" ry="8" transform="rotate(72 8.5 -2.5)" fill="#FBF8F3" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="5.2" cy="7.2" rx="4" ry="8" transform="rotate(144 5.2 7.2)" fill="#F4DCE0" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="-5.2" cy="7.2" rx="4" ry="8" transform="rotate(216 -5.2 7.2)" fill="#FBF8F3" stroke="#B5727C" strokeWidth="0.7" />
          <ellipse cx="-8.5" cy="-2.5" rx="4" ry="8" transform="rotate(288 -8.5 -2.5)" fill="#F4DCE0" stroke="#B5727C" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="2.8" fill="#D4AC6E" />
        </g>
      </svg>
    </div>
  );
};

export const ScrollRootsDivider: React.FC<{ label?: string }> = ({ label }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center']
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.35, 0.85, 1]);

  return (
    <div ref={ref} className="relative mx-auto my-8 flex max-w-5xl flex-col items-center px-6">
      <svg viewBox="0 0 800 72" className="h-14 w-full max-w-3xl overflow-visible" fill="none">
        {/* Central botanical root spine */}
        <motion.path
          d="M40,36 C160,36 220,18 320,36 C360,44 385,36 400,36 C415,36 440,44 480,36 C580,18 640,36 760,36"
          stroke="#A67E46"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          style={{ pathLength, opacity }}
        />
        {/* Delicate downward organic roots */}
        <motion.path
          d="M400,36 C398,52 382,62 365,68 M400,36 C404,54 420,62 438,67 M285,32 C275,48 258,56 242,60 M515,32 C525,48 542,56 558,60"
          stroke="#9E5D68"
          strokeOpacity="0.45"
          strokeWidth="1.1"
          strokeLinecap="round"
          style={{ pathLength, opacity }}
        />
        {/* Tender botanical leaves at center */}
        <motion.path
          d="M400,34 C390,22 380,18 372,22 C378,31 389,34 400,34 Z"
          fill="#8E9B84"
          fillOpacity="0.42"
          style={{ opacity }}
        />
        <motion.path
          d="M400,34 C410,22 420,18 428,22 C422,31 411,34 400,34 Z"
          fill="#D49BA4"
          fillOpacity="0.45"
          style={{ opacity }}
        />
        <circle cx="400" cy="35" r="3" fill="#A67E46" fillOpacity="0.7" />
      </svg>
      {label && (
        <span className="mt-1 font-serif text-xs italic tracking-wider text-[#6E5A54]">
          {label}
        </span>
      )}
    </div>
  );
};
