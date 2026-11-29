import type { ReactNode } from 'react'

// Fanned hand of cards for the sign-in hero: one neighbour per card, each busy with a favour.
const INK = '#2F4858'
const GROUND = 186

type Pt = [number, number]

function Arm({ from, to, sleeve, skin }: { from: Pt; to: Pt; sleeve: string; skin: string }) {
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={sleeve} strokeWidth="8" strokeLinecap="round" />
      <circle cx={to[0]} cy={to[1]} r="4.5" fill={skin} />
    </g>
  )
}

/** Feet sit at (x, y); `children` (arms, props) draw over the body, `hair` over the head. */
function Person({ x, y = GROUND, scale = 1, facing = 1, walk, skin, top, bottom, torso, hair, hairBack, children }: {
  x: number; y?: number; scale?: number; facing?: 1 | -1; walk?: boolean
  skin: string; top: string; bottom: string
  torso?: ReactNode; hair?: ReactNode; hairBack?: ReactNode; children?: ReactNode
}) {
  const legs: [Pt, Pt][] = walk ? [[[-5, -40], [-13, -3]], [[5, -40], [12, -3]]] : [[[-6, -40], [-7, -3]], [[6, -40], [7, -3]]]
  const eye = 1.5 * facing
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {legs.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={bottom} strokeWidth="9" strokeLinecap="round" />)}
      {legs.map(([, b], i) => <ellipse key={i} cx={b[0] + 2 * facing} cy={-1} rx="7" ry="4" fill={INK} />)}
      {torso ?? <rect x="-15" y="-86" width="30" height="50" rx="13" fill={top} />}
      {children}
      {hairBack}
      <circle cx="0" cy="-101" r="15" fill={skin} />
      <circle cx={-5 + eye} cy="-102" r="1.9" fill={INK} />
      <circle cx={5 + eye} cy="-102" r="1.9" fill={INK} />
      <circle cx={-9 + eye} cy="-95" r="2.8" fill="#FF8A8A" opacity=".45" />
      <circle cx={9 + eye} cy="-95" r="2.8" fill="#FF8A8A" opacity=".45" />
      <path d={`M${-5 + eye} -95 Q${eye} -90 ${5 + eye} -95`} stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      {hair}
    </g>
  )
}

const Cap = ({ color, brim, facing }: { color: string; brim: string; facing: 1 | -1 }) => (
  <g transform={`scale(${facing} 1)`}>
    <path d="M-15 -103 Q-15 -121 0 -121 Q15 -121 15 -103 Z" fill={color} />
    <path d="M9 -105 H27 Q29 -101 25 -100 H9 Z" fill={brim} />
  </g>
)
const SHORT_HAIR = 'M-15 -101 Q-16 -119 0 -118 Q16 -119 15 -101 Q9 -111 0 -110 Q-9 -111 -15 -101Z'

const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 3C0-2-7-3-7 2C-7 6 0 10 0 12C0 10 7 6 7 2C7-3 0-2 0 3Z" fill="#FF6F7D" />
)

/** Card backdrop: tinted sky, a soft hill and a strip of ground. */
function Backdrop({ sky, hill, children }: { sky: string; hill: string; children?: ReactNode }) {
  return (
    <>
      <rect width="200" height="210" fill={sky} />
      <path d="M0 150Q60 118 120 140T200 130V210H0Z" fill={hill} />
      {children}
      <rect y={GROUND - 6} width="200" height="40" fill="#8FD07A" />
    </>
  )
}

function Courier() {
  return (
    <>
      <Backdrop sky="#FFF1C4" hill="#FFE08A">
        <rect x="140" y="58" width="60" height="128" fill="#FFF8E6" />
        <rect x="150" y="84" width="40" height="102" rx="5" fill="#6B4A35" />
      </Backdrop>
      <Person x={170} y={GROUND - 4} scale={0.8} skin="#C98E63" top="#FF8FA8" bottom={INK}
        hair={<g fill="#3A2418"><circle cx="0" cy="-120" r="7" /><path d={SHORT_HAIR} /></g>}>
        <Arm from={[12, -78]} to={[22, -104]} sleeve="#FF8FA8" skin="#C98E63" />
        <Arm from={[-12, -78]} to={[-26, -78]} sleeve="#FF8FA8" skin="#C98E63" />
      </Person>
      <Person x={92} skin="#F1D0B5" top="#F5A623" bottom="#7A5230"
        hair={<Cap color="#F5A623" brim="#D98A12" facing={1} />}>
        <Arm from={[12, -78]} to={[20, -70]} sleeve="#F5A623" skin="#F1D0B5" />
        <Arm from={[-12, -78]} to={[18, -62]} sleeve="#F5A623" skin="#F1D0B5" />
        <rect x="18" y="-86" width="31" height="28" rx="3" fill="#D49A5B" />
        <rect x="31" y="-86" width="5" height="28" fill="#F1D3A6" />
      </Person>
      <Heart x={128} y={60} />
    </>
  )
}

function DogWalker() {
  return (
    <>
      <Backdrop sky="#DDF3E8" hill="#B5E3C9">
        <rect x="26" y="96" width="8" height="84" rx="3" fill="#9A6A45" />
        <circle cx="30" cy="84" r="24" fill="#4FB37F" />
        <circle cx="16" cy="100" r="14" fill="#4FB37F" />
        <circle cx="44" cy="100" r="14" fill="#4FB37F" />
      </Backdrop>
      <Person x={66} walk skin="#8D5B3E" top="#FF8A6B" bottom={INK}
        hair={<g fill="#2B1B12"><circle cx="-10" cy="-112" r="7" /><circle cx="0" cy="-117" r="8" /><circle cx="10" cy="-112" r="7" /><circle cx="-14" cy="-104" r="5" /><circle cx="14" cy="-104" r="5" /></g>}>
        <Arm from={[-12, -78]} to={[-22, -56]} sleeve="#FF8A6B" skin="#8D5B3E" />
        <Arm from={[12, -78]} to={[28, -62]} sleeve="#FF8A6B" skin="#8D5B3E" />
      </Person>
      <text x="38" y="70" fontSize="16" fill={INK}>♪</text>
      {/* dog drawn in street coordinates, shifted so it trots ahead of the walker */}
      <g transform="translate(-234 -136)">
        <path d="M328 260Q352 290 382 294" stroke={INK} strokeWidth="2" fill="none" />
        <path className="scene-tail" d="M341 296Q328 284 334 271" stroke="#E3A869" strokeWidth="5" fill="none" strokeLinecap="round" />
        <g stroke="#E3A869" strokeWidth="5" strokeLinecap="round">
          <line x1="348" y1="304" x2="345" y2="318" /><line x1="356" y1="306" x2="356" y2="318" />
          <line x1="372" y1="306" x2="372" y2="318" /><line x1="380" y1="304" x2="383" y2="318" />
        </g>
        <ellipse cx="362" cy="298" rx="24" ry="12" fill="#E3A869" />
        <ellipse cx="355" cy="294" rx="7" ry="5" fill="#B97A44" />
        <circle cx="388" cy="285" r="11" fill="#E3A869" />
        <ellipse cx="397" cy="289" rx="6" ry="5" fill="#F1C79A" />
        <circle cx="402" cy="287" r="2.3" fill={INK} />
        <circle cx="390" cy="281" r="1.7" fill={INK} />
        <path d="M398 293Q399 298 396 298" stroke="#FF6F7D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M381 277Q375 289 382 293Q386 285 385 276Z" fill="#B97A44" />
        <path d="M378 289Q381 297 389 296" stroke="#E5533D" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </>
  )
}

function Plumber() {
  return (
    <>
      <Backdrop sky="#D9EEFA" hill="#B9DDF2">
        <rect width="70" height="186" fill="#FFF4DE" />
        <rect x="14" y="40" width="34" height="30" rx="4" fill="#BFE6F7" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M31 40V70M14 55H48" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="62" y="80" width="18" height="8" rx="2" fill="#A7B4BF" />
        <rect x="72" y="80" width="8" height="106" fill="#A7B4BF" />
        <rect x="68" y="123" width="16" height="11" rx="2" fill="#7E8B97" />
      </Backdrop>
      <path d="M90 130Q94 136 90 139Q86 136 90 130ZM96 144Q100 150 96 153Q92 150 96 144Z" fill="#4FA9E0" />
      <path d="M62 112l-6-6M60 128h-8M62 144l-6 6" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" />
      <Person x={112} facing={-1} skin="#F4C7A1" top="#FFD45C" bottom="#3E7CC9"
        torso={<g>
          <rect x="-15" y="-86" width="30" height="50" rx="13" fill="#FFD45C" />
          <rect x="-11" y="-72" width="22" height="34" rx="4" fill="#3E7CC9" />
          <path d="M-9 -72L-12 -86M9 -72L12 -86" stroke="#3E7CC9" strokeWidth="4" strokeLinecap="round" />
          <rect x="-4" y="-66" width="8" height="6" rx="1" fill="#2C5E9E" />
        </g>}
        hair={<Cap color="#E5533D" brim="#C23F2C" facing={-1} />}>
        <Arm from={[12, -78]} to={[17, -52]} sleeve="#FFD45C" skin="#F4C7A1" />
        <line x1="-30" y1="-49" x2="-40" y2="-62" stroke="#8C99A6" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-42" cy="-65" r="5" fill="none" stroke="#8C99A6" strokeWidth="4" />
        <Arm from={[-12, -78]} to={[-33, -54]} sleeve="#FFD45C" skin="#F4C7A1" />
      </Person>
      <rect x="140" y={GROUND - 16} width="32" height="18" rx="3" fill="#E5533D" />
      <path d={`M148 ${GROUND - 16}V${GROUND - 22}H164V${GROUND - 16}`} stroke="#C23F2C" strokeWidth="3" fill="none" />
      <rect x="153" y={GROUND - 10} width="6" height="4" rx="1" fill="#FFD45C" />
    </>
  )
}

function Baby({ x, skin }: { x: number; skin: string }) {
  return (
    <g>
      <circle cx={x} cy="266" r="9" fill={skin} />
      <circle cx={x - 3} cy="265" r="1.3" fill={INK} />
      <circle cx={x + 3} cy="265" r="1.3" fill={INK} />
      <path d={`M${x - 3} 269 Q${x} 272 ${x + 3} 269`} stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d={`M${x - 2} 257 Q${x} 252 ${x + 3} 256`} stroke="#6B4A35" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x={x - 13} y="274" width="26" height="8" rx="4" fill="#FFFFFF" />
    </g>
  )
}

function Babysitter() {
  return (
    <>
      <Backdrop sky="#FFE3EA" hill="#FFC7D4" />
      {/* stroller drawn in street coordinates, shifted to sit in front of the sitter */}
      <g transform="translate(-558 -136)">
        <g stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M650 278L634 252" />
          <path d="M662 294L664 312M720 294L718 312" />
        </g>
        <rect x="646" y="268" width="88" height="28" rx="12" fill="#4FB37F" />
        <path d="M650 280Q648 238 688 240L684 252Q662 254 662 280Z" fill="#FF8FA8" />
        <path d="M692 280Q690 238 730 240L726 252Q704 254 704 280Z" fill="#6FB7E9" />
        <Baby x={676} skin="#F1D0B5" />
        <Baby x={718} skin="#F1D0B5" />
        <circle cx="664" cy="312" r="10" fill={INK} /><circle cx="664" cy="312" r="3" fill="#FFE3EA" />
        <circle cx="718" cy="312" r="10" fill={INK} /><circle cx="718" cy="312" r="3" fill="#FFE3EA" />
        <Heart x={697} y={222} s={0.8} />
      </g>
      <Person x={48} walk skin="#E0A57F" top="#B79CF2" bottom="#E0A57F"
        torso={<path d="M-13 -86Q0 -90 13 -86L21 -36Q0 -31 -21 -36Z" fill="#B79CF2" />}
        hairBack={<ellipse cx="-18" cy="-98" rx="7" ry="13" fill="#7A3E1D" transform="rotate(20 -18 -98)" />}
        hair={<path d={SHORT_HAIR} fill="#7A3E1D" />}>
        <Arm from={[-10, -78]} to={[26, -66]} sleeve="#B79CF2" skin="#E0A57F" />
        <Arm from={[12, -78]} to={[28, -70]} sleeve="#B79CF2" skin="#E0A57F" />
      </Person>
    </>
  )
}

const SCENES = [Courier, DogWalker, Plumber, Babysitter]

export default function HelperCards({ captions, label }: { captions: readonly string[]; label: string }) {
  return (
    <div className="helper-cards" role="img" aria-label={label}>
      {SCENES.map((Scene, i) => (
        <figure key={i} className="helper-card">
          <svg viewBox="0 0 200 210" aria-hidden="true"><Scene /></svg>
          <figcaption>{captions[i]}</figcaption>
        </figure>
      ))}
    </div>
  )
}
