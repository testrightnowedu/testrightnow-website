/**
 * StoryCharacter — reusable, code-drawn SVG CAT aspirant.
 *
 * Coordinates: origin (0,0) is the point between the feet on the floor, character faces right.
 * Every limb is drawn from its joint at local (0,0) so CSS keyframes can rotate it naturally.
 *
 * Props
 *  look        { skin, hair, hairStyle, shirt, shirtShade, pants, shoes, glasses, beard,
 *                lanyard, backpack, earphones, sleeves:"long"|"short" }
 *  pose        "stand" | "walk" | "sit"
 *  arms        "down" | "type" | "phone" | "write" | "cheer" | "reach" | "hold"
 *  expression  "neutral" | "smile" | "happy" | "focused" | "tired" | "worried"
 */

const ARM_POSES = {
  //            near arm [upper, fore]   far arm [upper, fore]
  down: { near: [6, -8], far: [-4, -6] },
  walk: { near: [0, -14], far: [0, -14] },
  type: { near: [-52, -44], far: [-46, -48] },
  write: { near: [-50, -52], far: [-28, -70] },
  phone: { near: [-22, -128], far: [-12, -120] },
  cheer: { near: [-160, -18], far: [-150, -26] },
  reach: { near: [-74, -18], far: [-40, -40] },
  hold: { near: [-14, -82], far: [-8, -76] },
};

function shade(hex, amt = -0.18) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + c * amt)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function Leg({ thigh, shin, color, shoe, swingClass }) {
  return (
    <g transform={`rotate(${thigh})`}>
      <g className={swingClass}>
        <rect x="-7.5" y="-2" width="15" height="44" rx="7.5" fill={color} />
        <g transform={`translate(0 40) rotate(${shin})`}>
          <g className="tsa-shin">
            <rect x="-7" y="-2" width="14" height="41" rx="7" fill={color} />
            <path d="M-7 36 h15 a8 8 0 0 1 8 8 v1 h-23 z" fill={shoe} />
            <rect x="-7" y="43.5" width="23" height="2.5" rx="1.2" fill="#ffffff" opacity="0.55" />
          </g>
        </g>
      </g>
    </g>
  );
}

function Arm({ upper, fore, sleeve, skin, swingClass, foreClass, phone }) {
  return (
    <g transform={`rotate(${upper})`}>
      <g className={swingClass}>
        <rect x="-6" y="-3" width="12" height="36" rx="6" fill={sleeve} />
        <g transform={`translate(0 32) rotate(${fore})`}>
          <g className={foreClass}>
            <rect x="-5.5" y="-2" width="11" height="30" rx="5.5" fill={sleeve} />
            <rect x="-5.5" y="20" width="11" height="8" rx="4" fill={skin} />
            <circle cx="0" cy="31" r="6" fill={skin} />
            {phone && (
              <g transform="translate(-2 30) rotate(90)">
                <rect x="-12" y="-7" width="24" height="15" rx="3" fill="#111827" />
                <rect x="-10" y="-5" width="20" height="11" rx="2" fill="#a78bfa" className="tsa-glow" />
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

function Hair({ style, color }) {
  const dark = shade(color, -0.25);
  switch (style) {
    case "ponytail":
      return (
        <g>
          <g transform="translate(-20 -6)">
            <g className="tsa-ponytail">
              <path d="M0 0 C-14 4 -18 22 -10 34 C-6 24 -2 14 4 6 Z" fill={dark} />
            </g>
          </g>
          <path d="M-23 4 C-26 -18 -8 -27 5 -26 C19 -25 25 -13 23 -3 C16 -13 4 -15 -6 -12 C-13 -9 -18 -3 -23 4 Z" fill={color} />
          <path d="M-23 4 C-24 10 -21 15 -17 17 L-15 -2 Z" fill={color} />
          <circle cx="-20" cy="-6" r="4" fill="#7542E8" />
        </g>
      );
    case "bob":
      return (
        <g>
          <path d="M-24 -2 C-25 -20 -8 -28 6 -27 C20 -26 26 -14 24 -2 C22 -10 14 -16 2 -15 C-6 -14 -12 -10 -13 -4 L-11 18 C-17 20 -23 18 -25 14 Z" fill={color} />
          <path d="M-2 -15 C6 -16 16 -12 21 -6 C14 -9 6 -10 -2 -9 Z" fill={dark} opacity="0.6" />
        </g>
      );
    case "curly":
      return (
        <g fill={color}>
          {[[-18, -10], [-12, -19], [-2, -24], [9, -23], [18, -16], [-21, 0], [-16, 8], [22, -7]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i > 4 ? 6 : 8.5} />
          ))}
          <path d="M-20 -8 C-14 -18 10 -20 20 -10 L12 -10 C4 -12 -8 -10 -14 -4 Z" />
        </g>
      );
    case "side":
      return (
        <g>
          <path d="M-23 3 C-25 -19 -9 -28 5 -27 C19 -26 26 -15 23 -2 C21 -9 16 -13 10 -14 C4 -18 -10 -12 -16 -6 C-19 -3 -21 0 -23 3 Z" fill={color} />
          <path d="M-23 3 C-23 9 -21 13 -18 15 L-16 0 Z" fill={color} />
          <path d="M4 -24 C12 -22 18 -17 20 -12" stroke={dark} strokeWidth="2" fill="none" opacity="0.6" />
        </g>
      );
    case "long":
      return (
        <g>
          <path d="M-24 -4 C-26 -21 -9 -28 5 -27 C20 -26 26 -14 24 -2 C17 -12 5 -15 -6 -12 C-11 -10 -14 -6 -14 0 L-12 34 C-18 36 -26 32 -27 26 Z" fill={color} />
        </g>
      );
    case "short":
    default:
      return (
        <g>
          <path d="M-23 3 C-25 -20 -8 -28 5 -27 C19 -26 26 -14 23 -2 C18 -12 7 -16 -5 -14 C-13 -12 -18 -5 -23 3 Z" fill={color} />
          <path d="M-23 3 C-24 9 -21 13 -18 15 L-16 0 Z" fill={color} />
        </g>
      );
  }
}

function Face({ expression, look }) {
  const ink = "#1b1626";
  const brows = {
    worried: ["M3 -11 L10 -9", "M13 -9 L20 -11"],
    tired: ["M3 -9 L10 -9", "M13 -9 L20 -9"],
    focused: ["M3 -9 L10 -10.5", "M13 -10.5 L20 -9"],
  }[expression] || ["M3 -10 Q6.5 -12 10 -10.5", "M13 -10.5 Q16.5 -12 20 -10"];

  const mouth = {
    smile: <path d="M9 9 Q14 13.5 19 9" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />,
    happy: <path d="M8 8 Q14 17 20 8 Z" fill="#7a2d38" stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />,
    worried: <path d="M10 12 Q14.5 8.5 19 12" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />,
    tired: <path d="M10 11 L18 10" stroke={ink} strokeWidth="2" strokeLinecap="round" />,
    focused: <path d="M11 10.5 L18 10.5" stroke={ink} strokeWidth="2" strokeLinecap="round" />,
  }[expression] || <path d="M10 10 Q14 12 18 10" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />;

  const lidY = expression === "tired" ? -1 : -3;

  return (
    <g>
      {/* eyes */}
      <g className="tsa-blink tsa-fill">
        <ellipse cx="6.5" cy="-2" rx="2.3" ry="3" fill={ink} />
        <ellipse cx="16.5" cy="-2" rx="2.3" ry="3" fill={ink} />
        <circle cx="7.3" cy="-3" r="0.8" fill="#fff" />
        <circle cx="17.3" cy="-3" r="0.8" fill="#fff" />
      </g>
      {expression === "tired" && (
        <g fill={look.skin}>
          <rect x="3.5" y={lidY - 4} width="6.5" height="4" />
          <rect x="13.5" y={lidY - 4} width="6.5" height="4" />
        </g>
      )}
      <path d={brows[0]} stroke={look.hair} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d={brows[1]} stroke={look.hair} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* nose */}
      <path d="M21 1 Q24 4 21 6" stroke={shade(look.skin, -0.25)} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {mouth}
      {(expression === "happy" || expression === "smile") && (
        <ellipse cx="18" cy="5" rx="3.5" ry="2" fill="#f87171" opacity="0.35" />
      )}
      {look.glasses && (
        <g stroke="#1f2937" strokeWidth="1.6" fill="rgba(255,255,255,0.12)">
          <circle cx="6.5" cy="-2" r="5.4" />
          <circle cx="17" cy="-2" r="5.4" />
          <path d="M11.9 -2.4 H11.6" />
          <path d="M1 -3 L-6 -4" fill="none" />
        </g>
      )}
      {look.beard && (
        <path d="M-6 6 C-4 18 6 22 14 21 C20 20 23 15 23 10 C20 14 16 15 13 14 C8 13 4 12 0 8 Z" fill={look.hair} opacity="0.9" />
      )}
    </g>
  );
}

export default function StoryCharacter({
  look,
  pose = "stand",
  arms = "down",
  expression = "neutral",
}) {
  const walking = pose === "walk";
  const sitting = pose === "sit";
  const armKey = walking && arms === "down" ? "walk" : arms;
  const a = ARM_POSES[armKey] || ARM_POSES.down;

  const shirt = look.shirt;
  const shirtFar = shade(shirt, -0.22);
  const pants = look.pants;
  const pantsFar = shade(pants, -0.25);
  const shoes = look.shoes || "#1f2937";
  const skin = look.skin;
  const skinFar = shade(skin, -0.12);

  const thigh = sitting ? -90 : 0;
  const shin = sitting ? 90 : 0;

  const foreType = arms === "type" ? ["tsa-type-a", "tsa-type-b"] : arms === "write" ? ["tsa-write", ""] : arms === "phone" ? ["tsa-scroll-thumb", ""] : arms === "cheer" ? ["tsa-cheer", "tsa-cheer"] : ["", ""];
  const headTilt = arms === "phone" ? 12 : arms === "type" || arms === "write" ? 6 : 0;

  return (
    <g className={`tsa-root ${walking ? "tsa-walk" : ""}`} transform={sitting ? "translate(0 37)" : undefined}>
      {/* soft floor shadow */}
      {!sitting && <ellipse cx="4" cy="2" rx="30" ry="5" fill="#0f172a" opacity="0.16" />}

      {/* far leg */}
      <g transform="translate(-3 -80)">
        <Leg thigh={thigh} shin={shin} color={pantsFar} shoe={shade(shoes, -0.2)} swingClass="tsa-leg-b" />
      </g>

      <g className={walking ? "tsa-bob" : "tsa-breathe"}>
        {/* backpack (behind torso) */}
        {look.backpack && (
          <g>
            <rect x="-34" y="-142" width="22" height="50" rx="9" fill={look.backpack} />
            <rect x="-31" y="-118" width="16" height="16" rx="4" fill={shade(look.backpack, -0.2)} />
          </g>
        )}

        {/* far arm */}
        <g transform="translate(-4 -140)">
          <Arm upper={a.far[0]} fore={a.far[1]} sleeve={shirtFar} skin={skinFar} swingClass="tsa-arm-b" foreClass={foreType[1]} />
        </g>

        {/* torso */}
        <path d="M-17 -148 Q0 -154 17 -148 L20 -84 Q0 -78 -20 -84 Z" fill={shirt} />
        <path d="M-20 -84 Q0 -78 20 -84 L20 -76 Q0 -70 -20 -76 Z" fill={pants} />
        <path d="M-5 -150 L0 -140 L5 -150" fill="none" stroke={shade(shirt, -0.3)} strokeWidth="2" strokeLinejoin="round" />
        {look.lanyard && (
          <g>
            <path d="M-6 -150 L2 -118 L8 -150" fill="none" stroke="#7542E8" strokeWidth="2" />
            <rect x="-4" y="-120" width="12" height="15" rx="2" fill="#fff" stroke="#cbd5e1" />
            <rect x="-1.5" y="-116" width="7" height="2" fill="#7542E8" />
          </g>
        )}
        {look.backpack && <path d="M-12 -148 C-6 -130 -6 -110 -10 -94" stroke={shade(look.backpack, -0.25)} strokeWidth="4" fill="none" strokeLinecap="round" />}

        {/* neck + head */}
        <rect x="-5" y="-160" width="11" height="14" rx="4" fill={skinFar} />
        <g transform={`translate(2 -178) rotate(${headTilt})`}>
          <g className={walking ? "" : "tsa-nod"}>
            <circle cx="-4" cy="2" r="4.5" fill={skinFar} />
            <ellipse cx="0" cy="0" rx="23" ry="24" fill={skin} />
            <Hair style={look.hairStyle} color={look.hair} />
            <Face expression={expression} look={look} />
            {look.earphones && (
              <g>
                <circle cx="-4" cy="3" r="3.4" fill="#f8fafc" stroke="#94a3b8" />
                <path d="M-4 6 C-6 18 -2 26 2 30" stroke="#f8fafc" strokeWidth="1.5" fill="none" />
              </g>
            )}
          </g>
        </g>

        {/* near arm */}
        <g transform="translate(4 -140)">
          <Arm upper={a.near[0]} fore={a.near[1]} sleeve={shirt} skin={skin} swingClass="tsa-arm-a" foreClass={foreType[0]} phone={arms === "phone"} />
        </g>
      </g>

      {/* near leg */}
      <g transform="translate(4 -80)">
        <Leg thigh={thigh} shin={shin} color={pants} shoe={shoes} swingClass="tsa-leg-a" />
      </g>
    </g>
  );
}
