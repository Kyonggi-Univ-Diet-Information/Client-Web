import type { JSX } from 'solid-js';

import './HeroCollage.css';

const vars = (v: Record<string, string | number>) =>
  Object.fromEntries(
    Object.entries(v).map(([k, val]) => [`--${k}`, String(val)]),
  ) as JSX.CSSProperties;

export default function HeroCollage() {
  return (
    <div class='hero-collage' aria-hidden='true'>
      <div class='hero-collage__canvas'>
        <img
          src='/landing/hero-circle.svg'
          alt=''
          class='hero-collage__abs hero-collage__circle'
          style={vars({ x: 95, y: 70 })}
        />
        <img
          src='/landing/orbit-outer.png'
          alt=''
          class='hero-collage__center hero-collage__orbit-outer'
          style={vars({ cx: 354.61, cy: 277.28, r: '-7deg' })}
        />
        <img
          src='/landing/orbit-inner.png'
          alt=''
          class='hero-collage__abs hero-collage__orbit-inner'
          style={vars({ x: 118, y: 93 })}
        />

        <div
          class='hero-collage__center hero-collage__phone'
          style={vars({ cx: 280.05, cy: 238.6, r: '-11deg', w: 226, h: 473 })}
        >
          <img src='/landing/hero-dorm.png' alt='' />
        </div>
        <div
          class='hero-collage__center hero-collage__phone'
          style={vars({ cx: 403.05, cy: 361.93, r: '12deg', w: 221, h: 462 })}
        >
          <img src='/landing/hero-campus.png' alt='' />
        </div>

        <div
          class='hero-collage__center hero-collage__bowl'
          style={vars({ cx: 543.27, cy: 101.34, r: '12deg' })}
        >
          <img src='/landing/bowl-symbol.png' alt='' />
        </div>
        <span
          class='hero-collage__center hero-collage__chip hero-collage__chip--glass'
          style={vars({ cx: 95.08, cy: 463.85, r: '-10deg' })}
        >
          간이 잘 맞아요
        </span>
        <span
          class='hero-collage__center hero-collage__chip hero-collage__chip--dark'
          style={vars({ cx: 551.14, cy: 536.43, r: '6deg' })}
        >
          가성비 괜찮아요
        </span>
        <span
          class='hero-collage__abs hero-collage__sparkle'
          style={vars({ x: 83, y: 121 })}
        >
          ✦
        </span>
      </div>
    </div>
  );
}
