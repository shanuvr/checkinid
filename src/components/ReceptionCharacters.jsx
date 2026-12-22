/* Clean, warm flat-editorial SVG illustrations for the Check-InID hotel reception scene.
   All standing guests share a 110x156 viewBox with feet planted at y=148 so everyone
   aligns naturally on the same lobby floor line. */

function Shadow({ cx = 56, rx = 30 }) {
  return <ellipse cx={cx} cy="148.5" rx={rx} ry="4.5" fill="#041c2c" fillOpacity="0.09" />;
}

function Suitcase({ x, y, w = 24, h = 34, color = "#041c2c", stripe = "#10b981", handleX }) {
  const hx = handleX ?? x + w / 2;
  return (
    <g>
      {/* Telescopic handle */}
      <line x1={hx - 3.5} y1={y} x2={hx - 3.5} y2={y - 16} stroke="#335c73" strokeWidth="2.2" strokeLinecap="round" />
      <line x1={hx + 3.5} y1={y} x2={hx + 3.5} y2={y - 16} stroke="#335c73" strokeWidth="2.2" strokeLinecap="round" />
      <rect x={hx - 6} y={y - 18} width="12" height="3.2" rx="1.6" fill="#041c2c" />
      {/* Wheels */}
      <circle cx={x + 5} cy={y + h + 1.5} r="2.6" fill="#041c2c" />
      <circle cx={x + w - 5} cy={y + h + 1.5} r="2.6" fill="#041c2c" />
      {/* Body */}
      <rect x={x} y={y} width={w} height={h} rx="5" fill={color} />
      <rect x={x + 3.5} y={y + 4} width="2.2" height={h - 8} rx="1.1" fill="#ffffff" fillOpacity="0.16" />
      <rect x={x + w - 5.7} y={y + 4} width="2.2" height={h - 8} rx="1.1" fill="#000000" fillOpacity="0.12" />
      {/* Accent strap / tag */}
      <rect x={x} y={y + h * 0.44} width={w} height="3" fill={stripe} fillOpacity="0.88" />
    </g>
  );
}

function Phone({ x, y, rot = -18, glow = true }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`}>
      {glow && <circle cx="4" cy="4" r="7" fill="#10b981" fillOpacity="0.18" />}
      <rect x="0" y="0" width="7.5" height="13" rx="2" fill="#041c2c" />
      <rect x="1.2" y="1.6" width="5.1" height="8.8" rx="1" fill="#a7f3d0" />
    </g>
  );
}

/* Shared friendly face facing slightly right (toward reception desk) */
function FriendlyFace({ cx = 56, cy = 36, skin = "#e6b898", hair = "short", hairColor = "#1f2937" }) {
  return (
    <g>
      {/* Back hair for long/bun styles */}
      {hair === "long" && (
        <path
          d={`M${cx - 12} ${cy - 2} C${cx - 14} ${cy + 14}, ${cx - 12} ${cy + 20}, ${cx - 5} ${cy + 20} L${cx + 5} ${cy + 20} C${cx + 12} ${cy + 16}, ${cx + 12} ${cy + 6}, ${cx + 10} ${cy - 4} Z`}
          fill={hairColor}
        />
      )}
      {hair === "bun" && <circle cx={cx - 10} cy={cy - 8} r="6.5" fill={hairColor} />}
      {/* Neck */}
      <rect x={cx - 3.8} y={cy + 9} width="7.6" height="9" rx="3" fill={skin} />
      {/* Head */}
      <circle cx={cx} cy={cy} r="11.5" fill={skin} />
      {/* Warm cheek tint */}
      <ellipse cx={cx + 5.5} cy={cy + 2.5} rx="2.3" ry="1.3" fill="#e07a5f" fillOpacity="0.22" />
      {/* Hair cap */}
      {(hair === "short" || hair === "wave") && (
        <path
          d={`M${cx - 11.8} ${cy - 1} C${cx - 12.2} ${cy - 12.5}, ${cx + 12.2} ${cy - 13.5}, ${cx + 11.6} ${cy - 2.5} C${cx + 8} ${cy - 7}, ${cx - 4} ${cy - 7.5}, ${cx - 9.2} ${cy - 1} Z`}
          fill={hairColor}
        />
      )}
      {hair === "long" && (
        <path
          d={`M${cx - 11.8} ${cy - 1} C${cx - 12.5} ${cy - 13}, ${cx + 12} ${cy - 13.5}, ${cx + 11.6} ${cy - 1} C${cx + 6} ${cy - 8.5}, ${cx - 4} ${cy - 8}, ${cx - 9.8} ${cy + 2} Z`}
          fill={hairColor}
        />
      )}
      {hair === "bun" && (
        <path
          d={`M${cx - 11.8} ${cy} C${cx - 12.5} ${cy - 12.5}, ${cx + 12} ${cy - 13}, ${cx + 11.6} ${cy - 2} C${cx + 7} ${cy - 8}, ${cx - 4} ${cy - 7.5}, ${cx - 10} ${cy} Z`}
          fill={hairColor}
        />
      )}
      {hair === "curly" && (
        <g fill={hairColor}>
          <circle cx={cx - 8} cy={cy - 8} r="5.5" />
          <circle cx={cx - 1} cy={cy - 11} r="6" />
          <circle cx={cx + 6} cy={cy - 9} r="5.2" />
          <circle cx={cx - 11} cy={cy - 2} r="4.5" />
        </g>
      )}
      {/* Friendly eyes (looking right toward desk) */}
      <circle cx={cx + 2.5} cy={cy - 0.5} r="1.35" fill="#041c2c" />
      <circle cx={cx + 8.2} cy={cy - 0.5} r="1.3" fill="#041c2c" />
      {/* Gentle smile */}
      <path
        d={`M${cx + 2.5} ${cy + 4.3} Q${cx + 5.6} ${cy + 6.9} ${cx + 8.4} ${cy + 4.1}`}
        fill="none"
        stroke="#041c2c"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
    </g>
  );
}

/* 1. Business traveler with rolling navy carry-on and phone */
function GuestBusiness() {
  return (
    <svg viewBox="0 0 110 156" width="100%" height="100%" aria-hidden="true">
      <Shadow cx={52} rx={34} />
      <Suitcase x={12} y={110} w={25} h={35} color="#041c2c" stripe="#10b981" />
      {/* Legs */}
      <path d="M51 98 L49 143" stroke="#1e3a4c" strokeWidth="10.5" strokeLinecap="round" />
      <path d="M64 98 L68 143" stroke="#132c3d" strokeWidth="10.5" strokeLinecap="round" />
      {/* Shoes */}
      <ellipse cx="52" cy="145.5" rx="7" ry="3.2" fill="#041c2c" />
      <ellipse cx="71" cy="145.5" rx="7" ry="3.2" fill="#041c2c" />
      {/* Left arm reaching back to suitcase handle */}
      <path d="M47 58 L30 92" stroke="#0d3b4f" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="29" cy="94" r="4" fill="#d8a684" />
      {/* Blazer torso */}
      <path d="M43 56 C43 50, 72 50, 72 56 L70 100 L46 100 Z" fill="#0d3b4f" />
      {/* Crisp white shirt V */}
      <path d="M54 52 L63 52 L59 72 Z" fill="#f8fffe" />
      {/* Emerald pocket accent */}
      <rect x="61.5" y="69" width="5.5" height="2" rx="1" fill="#10b981" />
      {/* Right arm holding phone forward */}
      <path d="M67 58 L77 77 L84 70" fill="none" stroke="#15495f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="85" cy="69" r="3.8" fill="#d8a684" />
      <Phone x={83} y={55} rot={-10} />
      <FriendlyFace cx={58} cy={36} skin="#d8a684" hair="short" hairColor="#1c252c" />
    </svg>
  );
}

/* 2. Woman traveler in teal coat with rolling sand suitcase */
function GuestWomanSuitcase() {
  return (
    <svg viewBox="0 0 110 156" width="100%" height="100%" aria-hidden="true">
      <Shadow cx={52} rx={34} />
      <Suitcase x={11} y={111} w={25} h={34} color="#c8b49a" stripe="#059669" />
      {/* Legs */}
      <path d="M51 102 L50 143" stroke="#334e5c" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M63 102 L66 143" stroke="#223843" strokeWidth="9.5" strokeLinecap="round" />
      {/* Loafers */}
      <ellipse cx="53" cy="145.5" rx="6.5" ry="3" fill="#041c2c" />
      <ellipse cx="69" cy="145.5" rx="6.5" ry="3" fill="#041c2c" />
      {/* Left arm on handle */}
      <path d="M47 59 L29 93" stroke="#0d9488" strokeWidth="8" strokeLinecap="round" />
      <circle cx="28" cy="95" r="3.7" fill="#ecc4a5" />
      {/* Long teal coat */}
      <path d="M44 55 C44 49, 71 49, 71 55 L74 108 L42 108 Z" fill="#0d9488" />
      {/* Soft cream scarf */}
      <path d="M49 50 Q58 59 67 50 Q65 59 58 63 Q51 59 49 50 Z" fill="#f5efe6" />
      {/* Tote strap & bag */}
      <rect x="44" y="76" width="18" height="19" rx="3" fill="#041c2c" />
      <path d="M48 76 C48 68, 58 68, 58 76" fill="none" stroke="#041c2c" strokeWidth="2" />
      {/* Right arm holding phone */}
      <path d="M67 59 L78 75 L85 68" fill="none" stroke="#14b8a6" strokeWidth="7.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="86" cy="67" r="3.6" fill="#ecc4a5" />
      <Phone x={84} y={53} rot={-12} />
      <FriendlyFace cx={58} cy={36} skin="#ecc4a5" hair="long" hairColor="#2b211a" />
    </svg>
  );
}

/* 3. Parent & child family check-in (highlights Family USP) */
function GuestFamily() {
  return (
    <svg viewBox="0 0 110 156" width="100%" height="100%" aria-hidden="true">
      <Shadow cx={56} rx={39} />
      {/* Parent */}
      <Suitcase x={6} y={113} w={21} h={32} color="#059669" stripe="#e8dfd3" />
      <path d="M43 99 L42 143" stroke="#1e3a4c" strokeWidth="10" strokeLinecap="round" />
      <path d="M55 99 L57 143" stroke="#132c3d" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="45" cy="145.5" rx="6.5" ry="3" fill="#041c2c" />
      <ellipse cx="60" cy="145.5" rx="6.5" ry="3" fill="#041c2c" />
      {/* Arm holding suitcase */}
      <path d="M38 58 L22 95" stroke="#1e3a4c" strokeWidth="7.5" strokeLinecap="round" />
      <circle cx="21" cy="96" r="3.5" fill="#d19e77" />
      {/* Parent sweater */}
      <path d="M35 55 C35 49, 62 49, 62 55 L61 101 L36 101 Z" fill="#1e3a4c" />
      <path d="M44 51 Q49 58 54 51" fill="none" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" />
      {/* Hand holding child's hand */}
      <path d="M59 60 L69 89" stroke="#284c63" strokeWidth="7" strokeLinecap="round" />
      <FriendlyFace cx={49} cy={35} skin="#d19e77" hair="curly" hairColor="#1d1815" />

      {/* Smiling child holding parent's hand */}
      <path d="M80 116 L79 143" stroke="#335c73" strokeWidth="7" strokeLinecap="round" />
      <path d="M89 116 L91 143" stroke="#223e4f" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="81" cy="145.5" rx="5" ry="2.6" fill="#041c2c" />
      <ellipse cx="93" cy="145.5" rx="5" ry="2.6" fill="#041c2c" />
      {/* Child emerald hoodie */}
      <path d="M74 87 C74 82, 95 82, 95 87 L94 118 L75 118 Z" fill="#10b981" />
      {/* Connecting arm */}
      <path d="M76 92 L69 91" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
      <circle cx="69" cy="91" r="3.2" fill="#d8a882" />
      {/* Small child head */}
      <circle cx="85" cy="72" r="9.2" fill="#d8a882" />
      <path d="M76 70 C76 61, 94 61, 94 70 C90 66, 80 66, 76 70 Z" fill="#231c18" />
      <circle cx="87.5" cy="72" r="1.15" fill="#041c2c" />
      <circle cx="91.5" cy="72" r="1.1" fill="#041c2c" />
      <path d="M87.5 75.8 Q89.8 77.8 92 75.5" fill="none" stroke="#041c2c" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.72" />
    </svg>
  );
}

/* 4. Young traveler with backpack checking WhatsApp link */
function GuestBackpack() {
  return (
    <svg viewBox="0 0 110 156" width="100%" height="100%" aria-hidden="true">
      <Shadow cx={56} rx={28} />
      {/* Travel backpack behind back */}
      <rect x="29" y="54" width="21" height="36" rx="8" fill="#d97757" />
      <rect x="31" y="70" width="14" height="12" rx="4" fill="#c06143" />
      {/* Legs */}
      <path d="M51 98 L49 143" stroke="#0f2d3f" strokeWidth="10" strokeLinecap="round" />
      <path d="M64 98 L67 143" stroke="#183f56" strokeWidth="10" strokeLinecap="round" />
      {/* White sneakers */}
      <ellipse cx="52" cy="145.5" rx="7" ry="3.2" fill="#e6f0f5" />
      <ellipse cx="70" cy="145.5" rx="7" ry="3.2" fill="#e6f0f5" />
      {/* Clean crisp shirt */}
      <path d="M44 55 C44 49, 72 49, 72 55 L70 100 L45 100 Z" fill="#f1f5f9" />
      {/* Backpack strap */}
      <path d="M48 53 L49 82" stroke="#b3583c" strokeWidth="4.2" strokeLinecap="round" />
      {/* Emerald accent collar */}
      <path d="M52 51 Q58 57 64 51" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
      {/* Arm holding phone */}
      <path d="M67 59 L77 77 L84 68" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="85" cy="67" r="3.8" fill="#e4b795" />
      <Phone x={83} y={53} rot={-8} />
      <FriendlyFace cx={58} cy={36} skin="#e4b795" hair="wave" hairColor="#2c221b" />
    </svg>
  );
}

/* 5. Returning guest with weekender duffel bag */
function GuestReturning() {
  return (
    <svg viewBox="0 0 110 156" width="100%" height="100%" aria-hidden="true">
      <Shadow cx={55} rx={31} />
      {/* Legs */}
      <path d="M51 98 L49 143" stroke="#2c3e50" strokeWidth="10" strokeLinecap="round" />
      <path d="M64 98 L67 143" stroke="#1e2d3b" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="52" cy="145.5" rx="7" ry="3.2" fill="#4b382a" />
      <ellipse cx="70" cy="145.5" rx="7" ry="3.2" fill="#4b382a" />
      {/* Warm sand knit sweater */}
      <path d="M43 56 C43 50, 72 50, 72 56 L70 100 L45 100 Z" fill="#c9a87c" />
      <rect x="45" y="96" width="25" height="4" rx="2" fill="#b08f65" />
      {/* Left arm carrying weekender bag */}
      <path d="M47 59 L40 94" stroke="#b59469" strokeWidth="8" strokeLinecap="round" />
      <rect x="20" y="96" width="32" height="20" rx="8" fill="#041c2c" />
      <rect x="33" y="96" width="4" height="20" fill="#10b981" fillOpacity="0.8" />
      <path d="M29 96 C29 88, 43 88, 43 96" fill="none" stroke="#8b5e3c" strokeWidth="2.6" />
      <circle cx="40" cy="95" r="3.8" fill="#d9a67f" />
      {/* Right arm relaxed / waving phone */}
      <path d="M68 59 L79 77 L86 70" fill="none" stroke="#d4b58b" strokeWidth="7.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="87" cy="69" r="3.7" fill="#d9a67f" />
      <Phone x={85} y={55} rot={-12} />
      <FriendlyFace cx={58} cy={36} skin="#d9a67f" hair="bun" hairColor="#241c17" />
    </svg>
  );
}

/* 6. Resort guest with teal tunic & compact trolley */
function GuestResort() {
  return (
    <svg viewBox="0 0 110 156" width="100%" height="100%" aria-hidden="true">
      <Shadow cx={52} rx={34} />
      <Suitcase x={13} y={114} w={23} h={31} color="#0d9488" stripe="#041c2c" />
      {/* Legs */}
      <path d="M51 99 L49 143" stroke="#1f3b4d" strokeWidth="9.8" strokeLinecap="round" />
      <path d="M64 99 L67 143" stroke="#142b3a" strokeWidth="9.8" strokeLinecap="round" />
      <ellipse cx="52" cy="145.5" rx="6.8" ry="3.1" fill="#041c2c" />
      <ellipse cx="70" cy="145.5" rx="6.8" ry="3.1" fill="#041c2c" />
      {/* Back arm pulling trolley */}
      <path d="M47 59 L30 95" stroke="#059669" strokeWidth="8" strokeLinecap="round" />
      <circle cx="29" cy="96" r="3.7" fill="#cc9670" />
      {/* Crisp emerald-green kurta/polo */}
      <path d="M43 56 C43 50, 72 50, 72 56 L71 104 L44 104 Z" fill="#059669" />
      <rect x="56" y="51" width="3.2" height="16" rx="1.6" fill="#d1fae5" fillOpacity="0.6" />
      {/* Forward arm holding phone */}
      <path d="M68 59 L78 76 L85 69" fill="none" stroke="#10b981" strokeWidth="7.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="86" cy="68" r="3.6" fill="#cc9670" />
      <Phone x={84} y={54} rot={-10} />
      <FriendlyFace cx={58} cy={36} skin="#cc9670" hair="short" hairColor="#1b1b1b" />
    </svg>
  );
}

const GUEST_COMPONENTS = [
  GuestBusiness,
  GuestWomanSuitcase,
  GuestFamily,
  GuestBackpack,
  GuestReturning,
  GuestResort,
];

export function GuestCharacter({ index = 0 }) {
  const Comp = GUEST_COMPONENTS[index % GUEST_COMPONENTS.length];
  return <Comp />;
}

/* Distant minimal lobby silhouette for subtle occasional background passersby */
export function BackgroundWalkerSVG() {
  return (
    <svg viewBox="0 0 80 120" width="100%" height="100%" aria-hidden="true">
      <rect x="6" y="88" width="15" height="22" rx="3.5" fill="#476070" fillOpacity="0.45" />
      <line x1="16" y1="88" x2="25" y2="70" stroke="#476070" strokeWidth="2" strokeOpacity="0.4" />
      <circle cx="42" cy="24" r="9.5" fill="#476070" fillOpacity="0.45" />
      <path d="M31 44 C31 37, 53 37, 53 44 L51 84 L33 84 Z" fill="#476070" fillOpacity="0.42" />
      <path d="M37 83 L33 114" stroke="#476070" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.38" />
      <path d="M47 83 L52 114" stroke="#476070" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.38" />
    </svg>
  );
}

/* Boutique hotel reception desk + smiling concierge + Check-InID QR standee + plants */
export function ReceptionDeskScene({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 156"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      {/* Subtle desk floor shadow */}
      <ellipse cx="180" cy="149" rx="164" ry="6" fill="#041c2c" fillOpacity="0.09" />

      {/* Left potted plant */}
      <g>
        <path d="M38 118 C24 102, 16 86, 26 70 C36 82, 42 98, 42 118 Z" fill="#0d9488" />
        <path d="M44 118 C46 95, 58 78, 66 64 C68 83, 60 102, 48 118 Z" fill="#059669" />
        <path d="M41 118 C36 96, 40 76, 44 62 C50 78, 49 98, 45 118 Z" fill="#10b981" />
        <path d="M29 118 L57 118 L53 147 L33 147 Z" fill="#e7dccd" />
        <rect x="27" y="114" width="32" height="6" rx="3" fill="#d9cbb7" />
      </g>

      {/* Right potted plant */}
      <g>
        <path d="M316 118 C306 100, 300 84, 306 68 C316 81, 322 98, 320 118 Z" fill="#059669" />
        <path d="M322 118 C326 96, 336 82, 344 72 C344 90, 336 104, 325 118 Z" fill="#0d9488" />
        <path d="M306 118 L334 118 L330 147 L310 147 Z" fill="#e7dccd" />
        <rect x="304" y="114" width="32" height="6" rx="3" fill="#d9cbb7" />
      </g>

      {/* Friendly Hotel Concierge standing behind the desk (waves & greets guests) */}
      <g>
        {/* Articulated greeting arm pivoted cleanly at left shoulder (181, 65) */}
        <g data-concierge-arm="true">
          <path
            d="M181 65 L168 54"
            stroke="#083344"
            strokeWidth="7.2"
            strokeLinecap="round"
          />
          <circle cx="166.5" cy="52.5" r="4" fill="#e2b492" />
        </g>
        {/* Matching shoulder joint cap so the arm never separates when waving */}
        <circle cx="181" cy="65" r="4" fill="#083344" />
        {/* Torso & uniform */}
        <path d="M180 62 C180 54, 214 54, 214 62 L214 96 L180 96 Z" fill="#083344" />
        <path d="M192 56 L202 56 L197 74 Z" fill="#f8fffe" />
        {/* Tiny emerald lanyard/badge */}
        <path d="M194 56 L197 76 L200 56" fill="none" stroke="#10b981" strokeWidth="1.6" />
        {/* Head group for gentle friendly nod */}
        <g data-concierge-head="true">
          <rect x="193" y="47" width="8" height="9" rx="3" fill="#e2b492" />
          <circle cx="197" cy="37" r="11.5" fill="#e2b492" />
          <path d="M185.5 36 C185 24, 209 23.5, 208.5 35 C204 29, 191 29, 185.5 36 Z" fill="#1e242b" />
          <circle cx="191.2" cy="36.5" r="1.35" fill="#041c2c" />
          <circle cx="196.8" cy="36.5" r="1.3" fill="#041c2c" />
          <path d="M190.5 41 Q193.5 43.8 196.8 41.2" fill="none" stroke="#041c2c" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.72" />
        </g>
      </g>

      {/* Monitor facing staff */}
      <g>
        <rect x="220" y="75" width="38" height="22" rx="3" fill="#0d3b4f" />
        <rect x="223" y="78" width="32" height="15" rx="1.5" fill="#134e5e" />
        <rect x="236" y="96" width="6" height="6" fill="#041c2c" />
      </g>

      {/* Check-InID QR Standee on left side of desk */}
      <g>
        <rect x="108" y="92" width="28" height="8" rx="2" fill="#041c2c" />
        <rect x="111" y="64" width="22" height="30" rx="3.5" fill="#ffffff" stroke="#059669" strokeWidth="1.8" />
        <rect x="111" y="64" width="22" height="7" rx="2.5" fill="#041c2c" />
        <circle cx="122" cy="67.5" r="1.8" fill="#10b981" />
        {/* Crisp QR code squares */}
        <rect x="115.5" y="75" width="4.5" height="4.5" rx="0.8" fill="#041c2c" />
        <rect x="124" y="75" width="4.5" height="4.5" rx="0.8" fill="#041c2c" />
        <rect x="115.5" y="83" width="4.5" height="4.5" rx="0.8" fill="#041c2c" />
        <rect x="122" y="81.5" width="3" height="3" rx="0.5" fill="#059669" />
        <rect x="126" y="84.5" width="2.5" height="2.5" rx="0.4" fill="#041c2c" />
      </g>

      {/* Classic subtle reception bell */}
      <g>
        <path d="M150 96 C150 88, 166 88, 166 96 Z" fill="#d4b483" />
        <rect x="148" y="95.5" width="20" height="2.5" rx="1.2" fill="#041c2c" />
        <circle cx="158" cy="88.5" r="1.8" fill="#b8925a" />
      </g>

      {/* Sleek Boutique Reception Desk Counter */}
      {/* Fluted deep navy front panel */}
      <rect x="78" y="102" width="204" height="46" rx="4" fill="#041c2c" />
      {/* Vertical architectural slats */}
      {Array.from({ length: 16 }).map((_, i) => (
        <rect
          key={i}
          x={89 + i * 11.7}
          y={109}
          width="3"
          height="32"
          rx="1.5"
          fill="#0d3b4f"
        />
      ))}
      {/* Warm minimal emerald accent strip */}
      <rect x="150" y="121" width="60" height="3" rx="1.5" fill="#10b981" fillOpacity="0.85" />
      {/* Marble / warm oak countertop */}
      <rect x="70" y="97" width="220" height="9" rx="4.5" fill="#f5efe6" stroke="#e4d8c8" strokeWidth="1" />
      {/* Subtle plinth base */}
      <rect x="82" y="144" width="196" height="4" rx="2" fill="#02121d" />
    </svg>
  );
}

/* Boutique hotel elevator / lift — split into Back (warm lit cab) and Front
   (sliding doors + outer frame + floor indicator) so verified guests literally
   walk inside the cab BEHIND the closing doors. */
export function HotelElevatorBack() {
  return (
    <svg viewBox="0 0 148 214" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="cid-cab-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf8ee" />
          <stop offset="70%" stopColor="#f3e9d6" />
          <stop offset="100%" stopColor="#e5d7be" />
        </linearGradient>
        <radialGradient id="cid-cab-light" cx="50%" cy="10%" r="72%">
          <stop offset="0%" stopColor="#fffef5" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fffef5" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Subtle floor shadow */}
      <ellipse cx="74" cy="209" rx="68" ry="5" fill="#041c2c" fillOpacity="0.1" />
      {/* Outer wall surround */}
      <rect x="10" y="14" width="128" height="193" rx="6" fill="#041c2c" />
      {/* Warm lit interior cab opening */}
      <rect x="24" y="48" width="100" height="159" rx="2" fill="url(#cid-cab-bg)" />
      {/* Soft recessed ceiling downlight */}
      <rect x="24" y="48" width="100" height="159" rx="2" fill="url(#cid-cab-light)" />
      <rect x="52" y="51" width="44" height="4" rx="2" fill="#fffef5" fillOpacity="0.9" />
      {/* Subtle inner wall vertical panel line & brushed handrail */}
      <line x1="74" y1="56" x2="74" y2="205" stroke="#d8cab2" strokeWidth="1" />
      <rect x="36" y="142" width="76" height="4.5" rx="2.2" fill="#c9b698" />
      {/* Cab floor threshold */}
      <rect x="24" y="201" width="100" height="6" fill="#cbbca2" />
    </svg>
  );
}

export function HotelElevatorFront({ className = "" }) {
  return (
    <div className={`cid-lift-jambs relative w-full h-full ${className}`} aria-hidden="true">
      {/* Top architectural bezel + digital floor display */}
      <div className="absolute inset-x-[6.8%] top-[6.5%] h-[16.2%] rounded-t-[6px] bg-cid-navy flex items-center justify-center gap-1.5 border-b-[1.5px] border-cid-emerald-bright/28">
        <span className="lift-arrow text-[clamp(10px,1.5vh,12px)] text-slate-500 transition-all duration-300" data-lift-arrow>
          ↑
        </span>
        <span
          className="lift-floor min-w-[clamp(18px,2.8vh,24px)] h-[clamp(16px,2.4vh,21px)] px-[5px] rounded-[4px] bg-cid-navy-deep border border-cid-emerald-bright/25 text-[#a7f3d0] font-mono text-[clamp(9.5px,1.35vh,11.5px)] font-semibold leading-[clamp(14px,2.2vh,19px)] text-center tracking-[0.02em] transition-[color,box-shadow] duration-300"
          data-lift-floor
        >
          G
        </span>
      </div>

      {/* Sliding doorway viewport (clips doors neatly) */}
      <div className="absolute inset-x-[16.2%] top-[22.4%] bottom-[3.3%] overflow-hidden shadow-[inset_0_2px_6px_rgba(4,28,44,.22)]">
        <div
          className="lift-door left absolute inset-y-0 left-0 w-[50.2%] border-r border-cid-navy/65 will-change-transform transition-transform duration-[620ms] ease-[cubic-bezier(.4,0,.2,1)]"
          style={{ background: "linear-gradient(180deg,#1a3a4c 0%,#0f2938 55%,#0b202d 100%)" }}
          data-lift-door-l
        >
          <span className="absolute inset-y-[12%] right-[5px] w-[1.5px] bg-[#a7f3d0]/22" />
        </div>
        <div
          className="lift-door right absolute inset-y-0 right-0 w-[50.2%] border-l border-cid-navy/65 will-change-transform transition-transform duration-[620ms] ease-[cubic-bezier(.4,0,.2,1)]"
          style={{ background: "linear-gradient(180deg,#1a3a4c 0%,#0f2938 55%,#0b202d 100%)" }}
          data-lift-door-r
        >
          <span className="absolute inset-y-[12%] left-[5px] w-[1.5px] bg-[#a7f3d0]/22" />
        </div>
      </div>

      {/* Subtle emerald call panel on right jamb */}
      <div className="absolute right-[9.2%] top-[58%] w-[clamp(6px,1vh,8px)] h-[clamp(14px,2.2vh,18px)] rounded-[3px] bg-[#0d3b4f] grid place-items-center z-[2]">
        <span className="lift-btn w-[clamp(3.5px,0.6vh,5px)] h-[clamp(3.5px,0.6vh,5px)] rounded-full bg-slate-500 transition-[background,box-shadow] duration-250" data-lift-btn />
      </div>
    </div>
  );
}

/* Cute mini hotel reception concierge who glides along the Features tab bar
   and playfully taps tabs (Guest Memory, White-Label, Front Desk, Stay & Checkout). */
export function FeaturesConciergeSVG({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 66"
      width="100%"
      height="100%"
      fill="none"
      aria-hidden="true"
    >
      {/* Soft grounded shadow right on the tab track */}
      <ellipse cx="30" cy="63.5" rx="14" ry="2.6" fill="#041c2c" fillOpacity="0.13" />

      {/* Cute little shoes */}
      <ellipse cx="25" cy="61.5" rx="4.5" ry="2.2" fill="#041c2c" />
      <ellipse cx="35" cy="61.5" rx="4.5" ry="2.2" fill="#041c2c" />

      {/* Legs */}
      <rect x="22.2" y="51" width="5.2" height="10" rx="2.5" fill="#133447" />
      <rect x="32.6" y="51" width="5.2" height="10" rx="2.5" fill="#0c2635" />

      {/* Left relaxed arm */}
      <path
        d="M19 37 L15 47"
        stroke="#083344"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <circle cx="14.5" cy="48" r="2.6" fill="#e8bc9a" />

      {/* Navy blazer torso */}
      <path d="M18 35 C18 30.5, 42 30.5, 42 35 L40 53 L20 53 Z" fill="#041c2c" />
      {/* Crisp white collar shirt V */}
      <path d="M25.5 31.5 L34.5 31.5 L30 43.5 Z" fill="#f8fffe" />
      {/* Emerald Check-InID lanyard */}
      <path d="M27.5 31.5 L30 44.5 L32.5 31.5" stroke="#10b981" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="28.3" y="44" width="3.4" height="4.4" rx="1" fill="#10b981" />

      {/* Tapping right arm (animated around exact shoulder pivot via svgOrigin) */}
      <g data-staff-arm>
        <circle cx="41" cy="36.5" r="2.6" fill="#083344" />
        <path
          d="M41 36.5 L49.5 46"
          stroke="#083344"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <circle cx="50.5" cy="47.2" r="2.8" fill="#e8bc9a" />
      </g>

      {/* Neck & cute friendly head */}
      <rect x="27" y="25.5" width="6" height="6.5" rx="2.5" fill="#e8bc9a" />
      <circle cx="30" cy="18" r="11" fill="#e8bc9a" />

      {/* Soft rosy cheeks */}
      <ellipse cx="23.5" cy="20.2" rx="2" ry="1.2" fill="#e07a5f" fillOpacity="0.26" />
      <ellipse cx="36.5" cy="20.2" rx="2" ry="1.2" fill="#e07a5f" fillOpacity="0.26" />

      {/* Neat dark hair cap */}
      <path
        d="M18.8 17 C18.5 5.5, 41.5 5, 41.2 16.5 C36.5 11, 23.5 11, 18.8 17 Z"
        fill="#1e242b"
      />
      {/* Cute tiny sparkle highlight */}
      <circle cx="25.2" cy="10.2" r="1.2" fill="#ffffff" fillOpacity="0.28" />

      {/* Happy eyes */}
      <circle cx="26" cy="17.8" r="1.45" fill="#041c2c" />
      <circle cx="34" cy="17.8" r="1.45" fill="#041c2c" />
      {/* Tiny eye catchlights */}
      <circle cx="26.5" cy="17.3" r="0.45" fill="#ffffff" />
      <circle cx="34.5" cy="17.3" r="0.45" fill="#ffffff" />

      {/* Warm friendly smile */}
      <path
        d="M26.2 21.8 Q30 24.8 33.8 21.8"
        stroke="#041c2c"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
    </svg>
  );
}
