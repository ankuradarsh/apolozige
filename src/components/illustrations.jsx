// Hand-built SVG illustrations. Everything is inline, so there are no image links to break.

const HEART_PATH = 'M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z';
const STAR_PATH = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z';

// CSS animations replace the SVG `transform` attribute, so the animated element
// is always an inner node and the positioning transform lives on the wrapping <g>.
export const SvgHeart = ({ x = 0, y = 0, s = 1, fill = '#ff6fa0', rot = 0, opacity = 1, className, style }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-12 -12)`}>
    <path d={HEART_PATH} fill={fill} opacity={opacity} className={className} style={{ transformOrigin: '12px 12px', ...style }} />
  </g>
);

export const SvgStar = ({ x = 0, y = 0, s = 1, fill = '#fff3a8', opacity = 1, delay = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-12 -12)`}>
    <path d={STAR_PATH} fill={fill} opacity={opacity} className="twinkle" style={{ transformOrigin: '12px 12px', animationDelay: `${delay}s` }} />
  </g>
);

/* ------------------------------ Teddy bear ------------------------------ */

const FUR = '#e8b98a';
const FUR_DARK = '#d79d6c';
const BELLY = '#fbe3cb';

/**
 * Big teddy bear. `pose`:
 *  - "heart": arms cradling a heart
 *  - "idle": arms down
 *  - "open": arms wide open, waiting for a hug
 *  - "hug": arms wrapped around, eyes closed, blushing
 */
export function TeddyBody({ pose = 'heart' }) {
  const arm = {
    heart: [-38, 38],
    idle: [-8, 8],
    open: [128, -128],
    hug: [-72, 72],
  }[pose];
  const closed = pose === 'hug';
  const transition = 'transform 0.7s cubic-bezier(.34,1.56,.64,1)';

  return (
    <g>
      {/* ears */}
      <circle cx="56" cy="48" r="23" fill={FUR} />
      <circle cx="144" cy="48" r="23" fill={FUR} />
      <circle cx="56" cy="48" r="12" fill="#ffc2d4" />
      <circle cx="144" cy="48" r="12" fill="#ffc2d4" />
      {/* legs */}
      <ellipse cx="68" cy="206" rx="26" ry="17" fill={FUR} />
      <ellipse cx="132" cy="206" rx="26" ry="17" fill={FUR} />
      <ellipse cx="68" cy="208" rx="13" ry="8" fill={BELLY} />
      <ellipse cx="132" cy="208" rx="13" ry="8" fill={BELLY} />
      {/* body */}
      <ellipse cx="100" cy="152" rx="57" ry="60" fill={FUR} />
      <ellipse cx="100" cy="162" rx="36" ry="40" fill={BELLY} />
      {/* bow */}
      <g transform="translate(100 124)">
        <path d="M0 0 L-20 -11 L-20 11 Z" fill="#ff6fa0" />
        <path d="M0 0 L20 -11 L20 11 Z" fill="#ff6fa0" />
        <circle r="5" fill="#f04b86" />
      </g>
      {/* head */}
      <circle cx="100" cy="86" r="53" fill={FUR} />
      <ellipse cx="100" cy="103" rx="23" ry="18" fill={BELLY} />
      <ellipse cx="100" cy="95" rx="7.5" ry="5.2" fill="#6b3f4f" />
      <path
        d="M100 100 v5 M100 105 q-7 7 -13 1 M100 105 q7 7 13 1"
        stroke="#6b3f4f"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      {closed ? (
        <>
          <path d="M70 80 q10 -9 20 0" stroke="#6b3f4f" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <path d="M110 80 q10 -9 20 0" stroke="#6b3f4f" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <g>
          <circle cx="80" cy="80" r="6" fill="#4a2a36" />
          <circle cx="120" cy="80" r="6" fill="#4a2a36" />
          <circle cx="82" cy="77.5" r="2.2" fill="#fff" />
          <circle cx="122" cy="77.5" r="2.2" fill="#fff" />
        </g>
      )}
      <ellipse cx="64" cy="98" rx="10" ry="6.5" fill="#ff94b8" opacity={closed ? 0.8 : 0.5} />
      <ellipse cx="136" cy="98" rx="10" ry="6.5" fill="#ff94b8" opacity={closed ? 0.8 : 0.5} />

      {pose === 'heart' && <SvgHeart x={100} y={158} s={2.3} fill="#ff4f8f" />}
      {pose === 'heart' && <ellipse cx="92" cy="148" rx="4" ry="2.6" fill="#fff" opacity="0.55" transform="rotate(-30 92 148)" />}

      {/* arms (pivot at the shoulders) */}
      <g style={{ transform: `rotate(${arm[0]}deg)`, transformOrigin: '46px 120px', transition }}>
        <ellipse cx="46" cy="148" rx="15" ry="34" fill={FUR} />
        <ellipse cx="46" cy="176" rx="8" ry="6" fill={FUR_DARK} opacity="0.35" />
      </g>
      <g style={{ transform: `rotate(${arm[1]}deg)`, transformOrigin: '154px 120px', transition }}>
        <ellipse cx="154" cy="148" rx="15" ry="34" fill={FUR} />
        <ellipse cx="154" cy="176" rx="8" ry="6" fill={FUR_DARK} opacity="0.35" />
      </g>
    </g>
  );
}

export function Teddy({ pose = 'heart', className = '', label = 'A cute teddy bear' }) {
  return (
    <svg viewBox="0 0 200 228" className={className} role="img" aria-label={label}>
      <TeddyBody pose={pose} />
    </svg>
  );
}

/* ------------------------------- Flower ------------------------------- */

export function Flower({ color = '#ff94b8', center = '#ffe27a', className = '', size = 56, delay = 0 }) {
  return (
    <svg
      viewBox="0 0 60 100"
      width={size}
      height={size * 1.66}
      className={`sway ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <path d="M30 40 C28 65 32 80 30 100" stroke="#8fcf9e" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M30 78 C14 74 10 64 12 58 C24 60 30 68 30 78z" fill="#a8dfb4" />
      <path d="M30 66 C46 62 50 52 48 46 C36 48 30 56 30 66z" fill="#8fcf9e" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="30" cy="16" rx="9" ry="13" fill={color} transform={`rotate(${a} 30 28)`} />
      ))}
      <circle cx="30" cy="28" r="8" fill={center} />
    </svg>
  );
}

export function FlowerRow({ className = '' }) {
  const colors = ['#ff94b8', '#cfb8ff', '#ffbcd3', '#f7a8d6', '#e4d6ff', '#ff94b8', '#cfb8ff'];
  return (
    <div className={`pointer-events-none flex items-end justify-around overflow-hidden ${className}`} aria-hidden="true">
      {colors.map((c, i) => (
        <Flower key={i} color={c} size={i % 2 ? 40 : 52} delay={i * 0.35} className={i > 3 ? 'hidden sm:block' : ''} />
      ))}
    </div>
  );
}

/* --------------------------- Scene primitives --------------------------- */

const MiniBear = ({ x, y, s = 1, flip = false, fur = FUR, belly = BELLY, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt} 0 -40)`}>
    <circle cx="-21" cy="-103" r="11" fill={fur} />
    <circle cx="21" cy="-103" r="11" fill={fur} />
    <circle cx="-21" cy="-103" r="6" fill="#ffc2d4" />
    <circle cx="21" cy="-103" r="6" fill="#ffc2d4" />
    <ellipse cx="-17" cy="-3" rx="13" ry="8" fill={fur} />
    <ellipse cx="17" cy="-3" rx="13" ry="8" fill={fur} />
    <ellipse cx="0" cy="-36" rx="31" ry="36" fill={fur} />
    <ellipse cx="0" cy="-30" rx="19" ry="23" fill={belly} />
    <circle cx="0" cy="-80" r="29" fill={fur} />
    <ellipse cx="0" cy="-72" rx="13" ry="10" fill={belly} />
    <ellipse cx="0" cy="-77" rx="4.4" ry="3.2" fill="#6b3f4f" />
    <path d="M-8 -70 q8 8 16 0" stroke="#6b3f4f" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="-11" cy="-86" r="3.2" fill="#4a2a36" />
    <circle cx="11" cy="-86" r="3.2" fill="#4a2a36" />
    <ellipse cx="-19" cy="-74" rx="5" ry="3.2" fill="#ff94b8" opacity="0.6" />
    <ellipse cx="19" cy="-74" rx="5" ry="3.2" fill="#ff94b8" opacity="0.6" />
    <ellipse cx="-30" cy="-42" rx="9" ry="19" fill={fur} transform="rotate(14 -30 -42)" />
    <ellipse cx="30" cy="-42" rx="9" ry="19" fill={fur} transform="rotate(-14 30 -42)" />
  </g>
);

const MiniCat = ({ x, y, s = 1, flip = false, fur = '#f3d9b8', stripe = '#e0b98c', tilt = 0, sleepy = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt} 0 -30)`}>
    <path d="M26 -14 C58 -14 62 -52 44 -58" stroke={fur} strokeWidth="9" fill="none" strokeLinecap="round" />
    <ellipse cx="0" cy="-24" rx="32" ry="25" fill={fur} />
    <path d="M-14 -44 v12 M0 -48 v14 M14 -44 v12" stroke={stripe} strokeWidth="3.4" strokeLinecap="round" />
    <polygon points="-24,-62 -22,-92 -4,-72" fill={fur} />
    <polygon points="24,-62 22,-92 4,-72" fill={fur} />
    <polygon points="-21,-68 -20,-85 -9,-72" fill="#ffc2d4" />
    <polygon points="21,-68 20,-85 9,-72" fill="#ffc2d4" />
    <circle cx="0" cy="-56" r="26" fill={fur} />
    {sleepy ? (
      <>
        <path d="M-15 -58 q5 5 10 0" stroke="#4a2a36" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M5 -58 q5 5 10 0" stroke="#4a2a36" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        <circle cx="-10" cy="-58" r="3.6" fill="#4a2a36" />
        <circle cx="10" cy="-58" r="3.6" fill="#4a2a36" />
        <circle cx="-9" cy="-59.2" r="1.2" fill="#fff" />
        <circle cx="11" cy="-59.2" r="1.2" fill="#fff" />
      </>
    )}
    <polygon points="-3,-50 3,-50 0,-46" fill="#ff7fa8" />
    <path d="M0 -46 q-5 5 -9 1 M0 -46 q5 5 9 1" stroke="#4a2a36" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M-30 -50 l-14 -3 M-30 -45 l-14 2 M30 -50 l14 -3 M30 -45 l14 2" stroke="#b9967a" strokeWidth="1.2" strokeLinecap="round" />
    <ellipse cx="-17" cy="-47" rx="5" ry="3" fill="#ff94b8" opacity="0.55" />
    <ellipse cx="17" cy="-47" rx="5" ry="3" fill="#ff94b8" opacity="0.55" />
  </g>
);

const Chibi = ({ x, y, s = 1, skin = '#ffe0cc', hair = '#5a3a3a', dress = '#ff94b8', long = false, flip = false, tilt = 0, sit = false, dark = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt} 0 -30)`}>
    {long && <path d="M-20 -78 C-30 -50 -26 -34 -20 -32 L20 -32 C26 -34 30 -50 20 -78z" fill={hair} />}
    {!sit && <path d="M-9 -26 v22 M9 -26 v22" stroke={skin} strokeWidth="7" strokeLinecap="round" />}
    {sit && <path d="M-9 -22 q-14 10 -26 8 M9 -22 q14 10 26 8" stroke={skin} strokeWidth="7" fill="none" strokeLinecap="round" />}
    <path d="M-15 -52 L15 -52 L24 -18 L-24 -18 Z" fill={dress} />
    <circle cx="0" cy="-70" r="21" fill={skin} />
    <path d="M-22 -72 C-24 -96 24 -96 22 -72 C14 -82 -12 -82 -22 -72z" fill={hair} />
    {!dark && (
      <>
        <circle cx="-8" cy="-69" r="2.6" fill="#4a2a36" />
        <circle cx="8" cy="-69" r="2.6" fill="#4a2a36" />
        <ellipse cx="-14" cy="-62" rx="4" ry="2.6" fill="#ff94b8" opacity="0.6" />
        <ellipse cx="14" cy="-62" rx="4" ry="2.6" fill="#ff94b8" opacity="0.6" />
        <path d="M-4 -61 q4 4 8 0" stroke="#4a2a36" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </>
    )}
  </g>
);

const Rose = ({ x, y, s = 1, color = '#ff6fa0', dark = '#e5457f' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="22" fill={color} />
    <path d="M-20 -4 C-18 -22 18 -22 20 -4 C14 -16 -14 -16 -20 -4z" fill={dark} opacity="0.5" />
    <path d="M0 0 m-4 0 a4 4 0 1 1 8 0 a8 8 0 1 1 -16 0 a12 12 0 1 1 24 0 a16 16 0 1 1 -32 0" stroke={dark} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <ellipse cx="-9" cy="-10" rx="5" ry="3" fill="#fff" opacity="0.35" transform="rotate(-30 -9 -10)" />
  </g>
);

const Butterfly = ({ x, y, s = 1, color = '#cfb8ff', delay = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="flutter" style={{ animationDelay: `${delay}s` }}>
      <ellipse cx="-8" cy="-4" rx="9" ry="12" fill={color} transform="rotate(-25 -8 -4)" />
      <ellipse cx="8" cy="-4" rx="9" ry="12" fill={color} transform="rotate(25 8 -4)" />
      <ellipse cx="-6" cy="8" rx="6" ry="8" fill="#ffbcd3" transform="rotate(20 -6 8)" />
      <ellipse cx="6" cy="8" rx="6" ry="8" fill="#ffbcd3" transform="rotate(-20 6 8)" />
      <rect x="-1.4" y="-10" width="2.8" height="24" rx="1.4" fill="#6b3f4f" />
    </g>
  </g>
);

const Cloud = ({ x, y, s = 1, fill = '#fff', opacity = 0.9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} fill={fill}>
    <circle cx="0" cy="0" r="14" />
    <circle cx="18" cy="-8" r="18" />
    <circle cx="40" cy="0" r="14" />
    <rect x="0" y="0" width="40" height="14" />
  </g>
);

const Scene = ({ id, label, children, stops }) => (
  <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="h-full w-full">
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
        {stops.map((c, i) => (
          <stop key={i} offset={`${(i / (stops.length - 1)) * 100}%`} stopColor={c} />
        ))}
      </linearGradient>
    </defs>
    <rect width="300" height="300" fill={`url(#${id}-bg)`} />
    {children}
  </svg>
);

const Ground = ({ y = 240, c1 = '#c9ecc8', c2 = '#b5e3b5' }) => (
  <>
    <ellipse cx="80" cy={y + 40} rx="190" ry="60" fill={c2} />
    <ellipse cx="240" cy={y + 50} rx="190" ry="60" fill={c1} />
  </>
);

/* ------------------------------ Gallery scenes ------------------------------ */

export const scenes = {
  TeddiesHug: () => (
    <Scene id="s1" label="Two teddy bears hugging" stops={['#ffe4ee', '#ffd0e2']}>
      <Cloud x={30} y={50} s={0.9} />
      <Cloud x={200} y={80} s={0.7} />
      <Ground c1="#ffd9e6" c2="#ffc2d6" />
      <MiniBear x={120} y={262} s={1.55} tilt={6} />
      <MiniBear x={182} y={262} s={1.55} flip tilt={6} fur="#d9a77c" belly="#f5d9bd" />
      <SvgHeart x={150} y={72} s={2.4} />
      <SvgHeart x={104} y={52} s={1.1} fill="#ffbcd3" rot={-15} />
      <SvgHeart x={200} y={48} s={1.3} fill="#cfb8ff" rot={15} />
    </Scene>
  ),
  KittensCuddling: () => (
    <Scene id="s2" label="Two kittens cuddling on a cushion" stops={['#f1e7ff', '#e4d6ff']}>
      <SvgStar x={50} y={60} s={0.9} fill="#fff" />
      <SvgStar x={250} y={90} s={0.7} fill="#fff" delay={1} />
      <SvgStar x={210} y={40} s={0.6} fill="#ffe27a" delay={0.5} />
      <ellipse cx="150" cy="262" rx="125" ry="26" fill="#ff94b8" />
      <ellipse cx="150" cy="252" rx="115" ry="24" fill="#ffbcd3" />
      <MiniCat x={118} y={258} s={1.7} tilt={8} sleepy />
      <MiniCat x={186} y={258} s={1.7} flip tilt={8} fur="#c9c9d9" stripe="#a7a7bf" sleepy />
      <SvgHeart x={152} y={92} s={2} />
      <text x="228" y="122" fontSize="18" fill="#9a74e6" fontWeight="700">z</text>
      <text x="242" y="106" fontSize="14" fill="#9a74e6" fontWeight="700">z</text>
    </Scene>
  ),
  HoldingHands: () => (
    <Scene id="s3" label="Two little cartoon characters holding hands" stops={['#cfeaff', '#ffe4ee']}>
      <Cloud x={30} y={50} />
      <Cloud x={190} y={36} s={0.8} />
      <Ground y={232} />
      <Flower3 />
      <Chibi x={105} y={252} s={1.7} long dress="#ff94b8" hair="#5a3a3a" />
      <Chibi x={195} y={252} s={1.7} flip dress="#8ec5ff" hair="#3d2c2c" />
      <path d="M128 192 L172 192" stroke="#ffe0cc" strokeWidth="8" strokeLinecap="round" />
      <SvgHeart x={150} y={150} s={1.6} />
      <Butterfly x={60} y={130} s={0.9} />
      <Butterfly x={245} y={110} s={0.8} color="#ffbcd3" delay={1.5} />
    </Scene>
  ),
  MoonCouple: () => (
    <Scene id="s4" label="A couple sitting under a big moon" stops={['#4a3b7c', '#8a6bb8', '#f0a6c8']}>
      <circle cx="210" cy="95" r="70" fill="#fff6c9" opacity="0.18" />
      <circle cx="210" cy="95" r="52" fill="#fff6c9" />
      <circle cx="192" cy="84" r="9" fill="#f3e6a6" opacity="0.7" />
      <circle cx="226" cy="110" r="12" fill="#f3e6a6" opacity="0.7" />
      <circle cx="224" cy="72" r="5" fill="#f3e6a6" opacity="0.7" />
      {[[40, 50], [90, 100], [140, 40], [60, 160], [270, 190], [120, 130]].map(([x, y], i) => (
        <SvgStar key={i} x={x} y={y} s={0.5 + (i % 3) * 0.2} delay={i * 0.4} />
      ))}
      <ellipse cx="120" cy="320" rx="240" ry="90" fill="#2f2457" />
      <Chibi x={112} y={238} s={1.45} sit long dark skin="#6b52a8" hair="#4a3786" dress="#6b52a8" />
      <Chibi x={176} y={238} s={1.45} sit flip dark skin="#4a3a82" hair="#2a1f4d" dress="#4a3a82" tilt={-4} />
      <SvgHeart x={144} y={140} s={1.3} fill="#ff94b8" />
    </Scene>
  ),
  PinkRoses: () => (
    <Scene id="s5" label="A bouquet of pink roses" stops={['#fff3e6', '#ffdbe8']}>
      {[[60, 70], [240, 60], [255, 170], [40, 190]].map(([x, y], i) => (
        <SvgHeart key={i} x={x} y={y} s={0.9} fill="#ffbcd3" rot={i * 20 - 20} opacity={0.8} />
      ))}
      <path d="M150 300 L150 190 M150 260 L90 170 M150 260 L210 170" stroke="#8fcf9e" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="108" cy="228" rx="26" ry="11" fill="#8fcf9e" transform="rotate(-30 108 228)" />
      <ellipse cx="195" cy="228" rx="26" ry="11" fill="#a8dfb4" transform="rotate(30 195 228)" />
      <Rose x={90} y={150} s={1.15} color="#ff94b8" dark="#e5457f" />
      <Rose x={212} y={150} s={1.15} color="#ffb0c9" dark="#e5457f" />
      <Rose x={150} y={118} s={1.5} color="#ff6fa0" dark="#d02f6d" />
      <Rose x={120} y={188} s={1} color="#ffc2d4" dark="#e5457f" />
      <Rose x={184} y={190} s={1} color="#ff94b8" dark="#d02f6d" />
      <path d="M118 262 L150 232 L182 262 L168 300 L132 300z" fill="#cfb8ff" />
      <path d="M118 262 L150 242 L182 262" stroke="#fff" strokeWidth="3" fill="none" opacity="0.7" />
      <SvgHeart x={150} y={278} s={0.9} fill="#fff" />
    </Scene>
  ),
  Umbrella: () => (
    <Scene id="s6" label="Two characters sharing an umbrella in the rain" stops={['#d9e4f5', '#e9defa']}>
      {Array.from({ length: 26 }).map((_, i) => (
        <line key={i} x1={(i * 53) % 300} y1={(i * 37) % 200} x2={((i * 53) % 300) - 7} y2={((i * 37) % 200) + 20} stroke="#a9bfe6" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      ))}
      <ellipse cx="150" cy="276" rx="130" ry="18" fill="#c3d3ef" />
      <Chibi x={128} y={270} s={1.55} long dress="#ffb0c9" />
      <Chibi x={176} y={270} s={1.55} flip dress="#b9a2f2" hair="#3d2c2c" />
      <path d="M150 80 L150 200" stroke="#6b3f4f" strokeWidth="4" strokeLinecap="round" />
      <path d="M150 200 q0 12 -10 10" stroke="#6b3f4f" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M52 112 C52 50 248 50 248 112 q-16 -14 -32 0 q-16 -14 -32 0 q-16 -14 -34 0 q-16 -14 -34 0 q-16 -14 -32 0 q-16 -14 -32 0z" fill="#ff94b8" />
      <path d="M150 62 C112 70 100 96 108 112 M150 62 C188 70 200 96 192 112" stroke="#fff" strokeWidth="3" fill="none" opacity="0.6" />
      <SvgHeart x={150} y={86} s={1} fill="#fff" />
    </Scene>
  ),
  BearHeart: () => (
    <Scene id="s7" label="A little bear holding a heart" stops={['#fff0f6', '#ffd0e2']}>
      {[[40, 60, 1], [250, 70, 1.3], [60, 200, 0.8], [250, 190, 0.9]].map(([x, y, s], i) => (
        <SvgHeart key={i} x={x} y={y} s={s} fill={i % 2 ? '#cfb8ff' : '#ffbcd3'} className="bob" style={{ ['--bob-delay']: `${i * 0.6}s` }} />
      ))}
      <g transform="translate(50 42) scale(1.0)">
        <TeddyBody pose="heart" />
      </g>
    </Scene>
  ),
  Sunset: () => (
    <Scene id="s8" label="A romantic sunset by the sea" stops={['#b79cf2', '#ff9fc2', '#ffc98f']}>
      <circle cx="150" cy="170" r="62" fill="#fff0b3" opacity="0.5" />
      <circle cx="150" cy="170" r="46" fill="#fff6c9" />
      <rect y="170" width="300" height="130" fill="#7b8ee0" />
      <rect y="170" width="300" height="130" fill="#ff9fc2" opacity="0.35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={150 - (40 - i * 6)} y={180 + i * 16} width={(40 - i * 6) * 2} height="4" rx="2" fill="#fff6c9" opacity={0.8 - i * 0.13} />
      ))}
      <path d="M60 60 q8 -8 16 0 q8 -8 16 0 M210 90 q6 -6 12 0 q6 -6 12 0" stroke="#6b3f4f" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M0 262 Q150 236 300 262 L300 300 L0 300z" fill="#f6c9a5" />
      <Chibi x={132} y={266} s={1.25} dark long skin="#5a3a5a" hair="#3a243a" dress="#5a3a5a" />
      <Chibi x={170} y={266} s={1.25} flip dark skin="#5a3a5a" hair="#3a243a" dress="#5a3a5a" />
      <SvgHeart x={150} y={178} s={1} fill="#fff" opacity={0.9} />
    </Scene>
  ),
  Stargazing: () => (
    <Scene id="s9" label="A couple looking at the stars" stops={['#2b2260', '#5b3f9a', '#c987c0']}>
      {Array.from({ length: 28 }).map((_, i) => (
        <SvgStar key={i} x={(i * 97) % 300} y={(i * 53) % 190} s={0.25 + (i % 4) * 0.12} delay={(i % 7) * 0.4} fill={i % 5 === 0 ? '#ffd2ea' : '#fff3a8'} />
      ))}
      <path d="M-10 60 L70 30" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <circle cx="70" cy="30" r="3" fill="#fff" />
      <path d="M200 111 C176 94 170 78 182 70 C190 65 198 70 200 77 C202 70 210 65 218 70 C230 78 224 94 200 111z" stroke="#fff3a8" strokeWidth="1.6" strokeDasharray="3 4" fill="none" />
      <ellipse cx="150" cy="330" rx="230" ry="110" fill="#241a4d" />
      <Chibi x={118} y={236} s={1.4} sit long dark skin="#3b2d6b" hair="#2a1f4d" dress="#3b2d6b" tilt={-6} />
      <Chibi x={170} y={236} s={1.4} sit flip dark skin="#3b2d6b" hair="#2a1f4d" dress="#3b2d6b" tilt={-4} />
    </Scene>
  ),
  LoveLetter: () => (
    <Scene id="s10" label="A cute love letter in an envelope" stops={['#ffe9f1', '#f3e6ff']}>
      {[[60, 70, 1.2], [240, 80, 1], [220, 200, 0.8], [70, 220, 0.7]].map(([x, y, s], i) => (
        <SvgHeart key={i} x={x} y={y} s={s} fill={i % 2 ? '#cfb8ff' : '#ff94b8'} className="bob" style={{ ['--bob-delay']: `${i * 0.5}s` }} />
      ))}
      <rect x="62" y="96" width="176" height="124" rx="10" fill="#fff" transform="rotate(-4 150 160)" />
      <path d="M80 120 h120 M80 140 h90" stroke="#ffbcd3" strokeWidth="4" strokeLinecap="round" transform="rotate(-4 150 160)" />
      <rect x="50" y="128" width="200" height="116" rx="12" fill="#ffd0e2" />
      <path d="M50 140 L150 206 L250 140" stroke="#ffb0c9" strokeWidth="3" fill="none" />
      <path d="M50 244 L130 184 M250 244 L170 184" stroke="#ffb0c9" strokeWidth="3" />
      <path d="M50 134 Q150 230 250 134 L250 128 Q150 218 50 128z" fill="#ff94b8" />
      <SvgHeart x={150} y={186} s={2.2} fill="#f04b86" />
    </Scene>
  ),
  CatBalloon: () => (
    <Scene id="s11" label="A kitten holding a heart balloon" stops={['#e6f3ff', '#ffe4ee']}>
      <Cloud x={30} y={190} s={0.8} />
      <Cloud x={210} y={220} s={0.7} />
      <Ground y={250} c1="#ffe0ec" c2="#ffd0e2" />
      <path d="M170 262 C168 220 150 190 160 150" stroke="#6b3f4f" strokeWidth="1.8" fill="none" />
      <g className="bob">
        <SvgHeart x={160} y={96} s={4.6} fill="#ff6fa0" />
        <ellipse cx="146" cy="78" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-35 146 78)" />
      </g>
      <MiniCat x={130} y={268} s={1.7} />
    </Scene>
  ),
  FlowerField: () => (
    <Scene id="s12" label="A field of flowers with butterflies" stops={['#d9f1ff', '#ffe9f1', '#e1f6dc']}>
      <circle cx="240" cy="56" r="26" fill="#fff3a8" />
      <Cloud x={40} y={50} />
      <path d="M0 170 Q100 130 200 170 T300 160 L300 300 L0 300z" fill="#c9ecc8" />
      <path d="M0 220 Q120 190 300 230 L300 300 L0 300z" fill="#b2e2b5" />
      {[[30, 220, '#ff94b8'], [80, 250, '#cfb8ff'], [130, 228, '#ffd86b'], [180, 256, '#ff94b8'], [230, 232, '#cfb8ff'], [272, 258, '#ffbcd3'], [60, 188, '#ffbcd3'], [210, 190, '#ff94b8'], [150, 275, '#ffbcd3']].map(([x, y, c], i) => (
        <g key={i}>
          <path d={`M${x} ${y} v28`} stroke="#7cc08f" strokeWidth="3" strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={x} cy={y - 8} r="6.5" fill={c} transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <circle cx={x} cy={y} r="4.5" fill="#fff6a8" />
        </g>
      ))}
      <Butterfly x={90} y={120} s={1.1} />
      <Butterfly x={200} y={100} s={0.9} color="#ffbcd3" delay={1} />
      <Butterfly x={260} y={150} s={0.8} color="#ffd86b" delay={2} />
    </Scene>
  ),
  BearAndKitty: () => (
    <Scene id="s13" label="A little bear offering a flower to a kitten" stops={['#fff4e0', '#ffe0ec']}>
      <Cloud x={200} y={40} s={0.8} />
      <Ground y={248} c1="#ffe9cf" c2="#ffdcb8" />
      <MiniBear x={86} y={268} s={1.6} />
      <MiniCat x={218} y={268} s={1.6} flip />
      <g transform="translate(134 192) rotate(-12)">
        <path d="M0 0 v46" stroke="#7cc08f" strokeWidth="4" strokeLinecap="round" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx="0" cy="-12" r="9" fill="#ff94b8" transform={`rotate(${a} 0 0)`} />
        ))}
        <circle r="6" fill="#ffe27a" />
      </g>
      <SvgHeart x={150} y={110} s={1.6} className="bob" />
      <SvgHeart x={190} y={80} s={0.9} fill="#cfb8ff" className="bob" style={{ ['--bob-delay']: '1s' }} />
    </Scene>
  ),
  Rainbow: () => (
    <Scene id="s14" label="A rainbow after the rain with floating hearts" stops={['#dff1ff', '#fff0f6']}>
      {['#ff9fb8', '#ffc98f', '#fff3a8', '#b6e8b8', '#a7d8ff', '#cfb8ff'].map((c, i) => (
        <path key={i} d={`M${20 + i * 12} 250 A${130 - i * 12} ${130 - i * 12} 0 0 1 ${280 - i * 12} 250`} stroke={c} strokeWidth="12" fill="none" />
      ))}
      <Cloud x={6} y={226} s={1.5} />
      <Cloud x={196} y={232} s={1.4} />
      {[[80, 90, 0.9], [225, 80, 1.1], [150, 60, 0.7], [270, 140, 0.8], [40, 150, 0.8]].map(([x, y, s], i) => (
        <SvgHeart key={i} x={x} y={y} s={s} fill={i % 2 ? '#cfb8ff' : '#ff94b8'} className="bob" style={{ ['--bob-delay']: `${i * 0.4}s` }} />
      ))}
      <SvgStar x={120} y={40} s={0.7} delay={0.2} />
      <SvgStar x={260} y={40} s={0.6} delay={0.9} />
    </Scene>
  ),
};

// small flower border used inside a scene
function Flower3() {
  return (
    <>
      {[[40, 262, '#ff94b8'], [262, 266, '#cfb8ff'], [20, 238, '#ffd86b']].map(([x, y, c], i) => (
        <g key={i}>
          <path d={`M${x} ${y} v22`} stroke="#7cc08f" strokeWidth="3" strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={x} cy={y - 7} r="5.5" fill={c} transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <circle cx={x} cy={y} r="3.8" fill="#fff6a8" />
        </g>
      ))}
    </>
  );
}

export const CatIllustration = ({ className = '' }) => (
  <svg viewBox="-60 -110 120 120" className={className} role="img" aria-label="A cute kitten">
    <MiniCat x={0} y={0} />
  </svg>
);

export const BearIllustration = ({ className = '' }) => (
  <svg viewBox="-50 -120 100 130" className={className} role="img" aria-label="A little teddy bear">
    <MiniBear x={0} y={0} />
  </svg>
);
