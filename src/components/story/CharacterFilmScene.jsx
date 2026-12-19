import StoryCharacter from "./StoryCharacter";
import { CHARACTER_PROFILES } from "./characterProfiles";
import "./story-animations.css";

/**
 * CharacterFilmScene
 *
 * Renders an animated SVG scene with characters and environments for the 10 film scenes
 * of the Direction story ("The Problem Isn't a Lack of Resources. It's a Lack of Direction").
 *
 * Scene indices (0 - 9):
 *  0: "The dream"               - Aspirant looking out towards IIM ambition, campus vision
 *  1: "Everything looks useful"  - Swamped by floating videos, PDFs, Telegram, AI tabs
 *  2: "Saved for later"          - Laptop open with infinite "Watch Later" & unopened books
 *  3: "Time slips away"          - Desk clock spinning rapidly, sunlight fading to night
 *  4: "Too many questions"       - Puzzled student staring at endless diverging pathways
 *  5: "The broken rhythm"        - Exhausted student facing erratic burst/gap study rhythm
 *  6: "Effort without direction" - Hustling hard, books piled high, no compass/map
 *  7: "Motivation fades"         - Head in hands, empty progress meter, zero feedback
 *  8: "No real feedback loop"    - Recurring red error marks on test sheets without review
 *  9: "A clearer way forward"    - Clarity revealed: structured steps, confidence, green checks
 */

export default function CharacterFilmScene({
  sceneIndex,
  isPaused = false,
  className = "",
}) {
  const profile = CHARACTER_PROFILES.college_rahul;

  return (
    <div
      className={`film-animated-scene relative w-full h-full bg-[#070912] overflow-hidden select-none ${className} ${
        isPaused ? "tsa-paused" : ""
      }`}
    >
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070913" />
            <stop offset="60%" stopColor="#11162a" />
            <stop offset="100%" stopColor="#1e183a" />
          </linearGradient>
          <linearGradient id="claritySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c1024" />
            <stop offset="60%" stopColor="#1c1642" />
            <stop offset="100%" stopColor="#432874" />
          </linearGradient>
          <linearGradient id="trnGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7542E8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>

        {sceneIndex === 0 && <Scene0TheDream profile={profile} />}
        {sceneIndex === 1 && <Scene1TooManyResources profile={profile} />}
        {sceneIndex === 2 && <Scene2SavedForLater profile={profile} />}
        {sceneIndex === 3 && <Scene3TimeSlipsAway profile={profile} />}
        {sceneIndex === 4 && <Scene4TooManyQuestions profile={profile} />}
        {sceneIndex === 5 && <Scene5BrokenRhythm profile={profile} />}
        {sceneIndex === 6 && <Scene6EffortWithoutDirection profile={profile} />}
        {sceneIndex === 7 && <Scene7MotivationFades profile={profile} />}
        {sceneIndex === 8 && <Scene8NoFeedbackLoop profile={profile} />}
        {sceneIndex === 9 && <Scene9ClearerWayForward profile={profile} />}
      </svg>
    </div>
  );
}

/* 0. The Dream: Aspirant standing on terrace, looking at the distant illuminated IIM campus */
function Scene0TheDream({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      {/* Distant IIM Iconic Red Brick Campus Silhouette */}
      <g opacity="0.45" transform="translate(380 200)">
        {/* Tower & Pillars */}
        <rect x="180" y="20" width="30" height="90" fill="#312e81" />
        <polygon points="180,20 195,5 210,20" fill="#4338ca" />
        <rect x="60" y="45" width="220" height="65" fill="#1e1b4b" />
        <rect x="20" y="65" width="280" height="45" fill="#1e293b" />
        {/* Glowing windows */}
        {[80, 100, 120, 140, 190, 230, 250].map((x, i) => (
          <rect key={i} x={x} y="75" width="6" height="8" fill="#fef08a" className="tsa-twinkle" />
        ))}
      </g>

      {/* Modern Balcony/Terrace Railing */}
      <rect x="0" y="360" width="800" height="140" fill="#090d16" />
      <line x1="0" y1="360" x2="800" y2="360" stroke="#334155" strokeWidth="4" />
      {[60, 180, 300, 420, 540, 660, 780].map((x, i) => (
        <line key={i} x1={x} y1="360" x2={x} y2="400" stroke="#475569" strokeWidth="3" />
      ))}
      <rect x="0" y="400" width="800" height="12" fill="#1e293b" />

      {/* Aspirant Standing tall looking out towards the future */}
      <g transform="translate(240 360)">
        <StoryCharacter look={profile.look} pose="stand" arms="down" expression="smile" />
      </g>

      {/* Floating Dream Target Pill */}
      <g transform="translate(420 120)" className="tsa-float">
        <rect x="0" y="0" width="160" height="42" rx="21" fill="#1e1b4b" stroke="#7542E8" strokeWidth="2" opacity="0.9" />
        <circle cx="21" cy="21" r="12" fill="#7542E8" />
        <text x="21" y="25" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">★</text>
        <text x="42" y="24" fill="#e0e7ff" fontSize="11" fontWeight="bold">IIM Dream Target</text>
      </g>
    </g>
  );
}

/* 1. Everything Looks Useful: Overwhelmed by floating resource icons & tabs */
function Scene1TooManyResources({ profile }) {
  const chips = [
    { name: "▶ YouTube Playlist", x: 140, y: 120, color: "#ef4444" },
    { name: "💬 12 Telegram Groups", x: 480, y: 100, color: "#0ea5e9" },
    { name: "📄 480+ PDFs Downloaded", x: 100, y: 220, color: "#f59e0b" },
    { name: "🤖 AI Question Prompts", x: 500, y: 200, color: "#10b981" },
    { name: "📚 8 Coaching Books", x: 160, y: 310, color: "#8b5cf6" },
    { name: "📝 5 Test Series", x: 460, y: 300, color: "#ec4899" },
  ];

  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="380" width="800" height="120" fill="#090d16" />

      {/* Central Confused Student */}
      <g transform="translate(380 380)">
        <StoryCharacter look={profile.look} pose="stand" arms="hold" expression="worried" />
      </g>

      {/* Floating Resource Badges swirling around */}
      {chips.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y})`} className={i % 2 === 0 ? "tsa-float" : "tsa-float-2"}>
          <rect x="0" y="0" width="165" height="38" rx="10" fill="#0f172a" stroke={c.color} strokeWidth="1.5" opacity="0.95" />
          <text x="14" y="24" fill="#f8fafc" fontSize="10.5" fontWeight="bold">
            {c.name}
          </text>
        </g>
      ))}
    </g>
  );
}

/* 2. Saved for Later: Desk piled with unopened books and glowing laptop screen */
function Scene2SavedForLater({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="350" width="800" height="150" fill="#090d16" />

      {/* Piles of unopened books on floor */}
      <g transform="translate(140 350)">
        <rect x="0" y="-12" width="80" height="12" rx="2" fill="#ef4444" />
        <rect x="6" y="-24" width="70" height="12" rx="2" fill="#3b82f6" />
        <rect x="2" y="-36" width="76" height="12" rx="2" fill="#10b981" />
        <rect x="10" y="-48" width="60" height="12" rx="2" fill="#f59e0b" />
        <rect x="4" y="-60" width="72" height="12" rx="2" fill="#8b5cf6" />
      </g>

      {/* Desk with laptop */}
      <g transform="translate(300 230)">
        <rect x="0" y="80" width="240" height="14" rx="3" fill="#334155" />
        <rect x="20" y="94" width="8" height="60" fill="#1e293b" />
        <rect x="210" y="94" width="8" height="60" fill="#1e293b" />

        {/* Laptop with "Watch Later: 342 Videos" */}
        <g transform="translate(60 30)">
          <rect x="-8" y="44" width="76" height="4" rx="2" fill="#64748b" />
          <rect x="0" y="0" width="60" height="44" rx="3" fill="#090d16" stroke="#ef4444" strokeWidth="1.5" />
          <rect x="3" y="3" width="54" height="38" fill="#1e1b4b" />
          <text x="6" y="16" fill="#fca5a5" fontSize="6.5" fontWeight="bold">Watch Later</text>
          <text x="6" y="28" fill="#ffffff" fontSize="9" fontWeight="bold">342 Videos</text>
        </g>
      </g>

      {/* Student slumping in chair, browsing without starting */}
      <g transform="translate(430 320)">
        <StoryCharacter look={profile.look} pose="sit" arms="phone" expression="tired" />
      </g>

      {/* Floating alert */}
      <g transform="translate(480 140)" className="tsa-pop">
        <rect x="0" y="0" width="180" height="48" rx="10" fill="#090d16" stroke="#ef4444" strokeWidth="1.5" />
        <text x="14" y="20" fill="#fca5a5" fontSize="10" fontWeight="bold">Saved to Watch Later</text>
        <text x="14" y="34" fill="#94a3b8" fontSize="8.5">Preparation stands still</text>
      </g>
    </g>
  );
}

/* 3. Time Slips Away: Rapidly spinning clock and fading daytime */
function Scene3TimeSlipsAway({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="370" width="800" height="130" fill="#090d16" />

      {/* Large Glowing Wall Clock */}
      <g transform="translate(400 160)">
        <circle cx="0" cy="0" r="65" fill="#1e293b" stroke="#7542E8" strokeWidth="4" className="tsa-glow" />
        <circle cx="0" cy="0" r="5" fill="#ffffff" />
        <line x1="0" y1="0" x2="0" y2="-40" stroke="#f8fafc" strokeWidth="3" className="tsa-clock-hr" />
        <line x1="0" y1="0" x2="35" y2="0" stroke="#ef4444" strokeWidth="2.5" className="tsa-clock-min" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
          <line
            key={i}
            x1={48 * Math.cos((deg * Math.PI) / 180)}
            y1={48 * Math.sin((deg * Math.PI) / 180)}
            x2={56 * Math.cos((deg * Math.PI) / 180)}
            y2={56 * Math.sin((deg * Math.PI) / 180)}
            stroke="#94a3b8"
            strokeWidth="2"
          />
        ))}
      </g>

      {/* Student with watch in hand, worried about time */}
      <g transform="translate(260 370)">
        <StoryCharacter look={profile.look} pose="stand" arms="reach" expression="worried" />
      </g>

      <g transform="translate(100 120)" className="tsa-float">
        <rect x="0" y="0" width="160" height="46" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="14" y="20" fill="#fcd34d" fontSize="10" fontWeight="bold">Day Turns to Night</text>
        <text x="14" y="34" fill="#cbd5e1" fontSize="8.5">Consuming replaces study</text>
      </g>
    </g>
  );
}

/* 4. Too Many Questions: Student at crossroad / diverging signs */
function Scene4TooManyQuestions({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="360" width="800" height="140" fill="#090d16" />

      {/* Crossroad Signpost */}
      <g transform="translate(480 200)">
        <rect x="0" y="0" width="10" height="160" fill="#64748b" />
        {/* Sign 1 */}
        <polygon points="10,20 120,20 135,35 120,50 10,50" fill="#1e293b" stroke="#7542E8" strokeWidth="1.5" />
        <text x="25" y="38" fill="#c7b8ff" fontSize="10" fontWeight="bold">What to Study?</text>
        {/* Sign 2 */}
        <polygon points="0,65 -110,65 -125,80 -110,95 0,95" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="-95" y="83" fill="#fcd34d" fontSize="10" fontWeight="bold">What to Skip?</text>
        {/* Sign 3 */}
        <polygon points="10,110 120,110 135,125 120,140 10,140" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
        <text x="25" y="128" fill="#fca5a5" fontSize="10" fontWeight="bold">Where to Start?</text>
      </g>

      {/* Puzzled student scratching head */}
      <g transform="translate(260 360)">
        <StoryCharacter look={profile.look} pose="stand" arms="hold" expression="worried" />
      </g>
    </g>
  );
}

/* 5. The Broken Rhythm: Burst & Gap wave chart */
function Scene5BrokenRhythm({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="370" width="800" height="130" fill="#090d16" />

      {/* Broken Rhythm Graphic Chart */}
      <g transform="translate(100 120)">
        <rect x="0" y="0" width="340" height="160" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <text x="20" y="30" fill="#f8fafc" fontSize="12" fontWeight="bold">Study Rhythm: 1 Day On · 2 Days Off</text>
        {/* Graph axis */}
        <line x1="30" y1="130" x2="310" y2="130" stroke="#475569" strokeWidth="2" />
        {/* Erratic Spike Line */}
        <path
          d="M30 130 L60 50 L90 50 L120 130 L180 130 L210 60 L240 130 L300 130"
          stroke="#ef4444"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="60" y="42" fill="#ef4444" fontSize="9" fontWeight="bold">6-Hour Burst</text>
        <text x="135" y="145" fill="#64748b" fontSize="9">Exhaustion Gap</text>
      </g>

      {/* Exhausted Student Sitting Down */}
      <g transform="translate(560 340)">
        <StoryCharacter look={profile.look} pose="sit" arms="down" expression="tired" />
      </g>
    </g>
  );
}

/* 6. Effort Without Direction: Running hard on treadmill without moving forward */
function Scene6EffortWithoutDirection({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="370" width="800" height="130" fill="#090d16" />

      {/* Student running in place with books */}
      <g transform="translate(340 370)" className="tsa-walk">
        <StoryCharacter look={profile.look} pose="walk" arms="hold" expression="focused" />
      </g>

      <g transform="translate(480 160)" className="tsa-float">
        <rect x="0" y="0" width="200" height="60" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="16" y="24" fill="#fcd34d" fontSize="11" fontWeight="bold">Busy ≠ Progress</text>
        <text x="16" y="42" fill="#cbd5e1" fontSize="9">Effort without clear direction</text>
      </g>
    </g>
  );
}

/* 7. Motivation Fades: Dropping meter, empty desk */
function Scene7MotivationFades({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="360" width="800" height="140" fill="#090d16" />

      {/* Low Motivation Meter */}
      <g transform="translate(120 140)">
        <rect x="0" y="0" width="280" height="110" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
        <text x="20" y="30" fill="#f8fafc" fontSize="12" fontWeight="bold">Motivation Meter</text>
        <rect x="20" y="50" width="240" height="16" rx="8" fill="#1e293b" />
        <rect x="20" y="50" width="45" height="16" rx="8" fill="#ef4444" />
        <text x="20" y="88" fill="#94a3b8" fontSize="9.5">The intention is there. The energy drops.</text>
      </g>

      {/* Head-down student at desk */}
      <g transform="translate(520 330)">
        <StoryCharacter look={profile.look} pose="sit" arms="hold" expression="tired" />
      </g>
    </g>
  );
}

/* 8. No Real Feedback Loop: Recurring red marks and confusion */
function Scene8NoFeedbackLoop({ profile }) {
  return (
    <g>
      <rect width="800" height="500" fill="url(#nightSky)" />
      <rect x="0" y="360" width="800" height="140" fill="#090d16" />

      {/* Unanalysed Test Paper */}
      <g transform="translate(140 100)" className="tsa-sway">
        <rect x="0" y="0" width="160" height="210" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        <text x="20" y="35" fill="#0f172a" fontSize="12" fontWeight="bold">CAT Mock 03</text>
        <text x="110" y="45" fill="#ef4444" fontSize="24" fontWeight="bold">✗</text>
        <text x="40" y="90" fill="#ef4444" fontSize="16" fontWeight="bold">Q.14 ✗</text>
        <text x="40" y="130" fill="#ef4444" fontSize="16" fontWeight="bold">Q.22 ✗</text>
        <text x="40" y="170" fill="#ef4444" fontSize="16" fontWeight="bold">Q.31 ✗</text>
        <text x="20" y="195" fill="#64748b" fontSize="8.5">No error diagnosis log</text>
      </g>

      {/* Student staring at paper wondering what went wrong */}
      <g transform="translate(440 360)">
        <StoryCharacter look={profile.look} pose="stand" arms="reach" expression="worried" />
      </g>
    </g>
  );
}

/* 9. A Clearer Way Forward: Structured milestones, green checks, smiling confident student */
function Scene9ClearerWayForward({ profile }) {
  const steps = [
    { title: "Daily Target", desc: "Know what to study today", icon: "🎯" },
    { title: "Targeted Practice", desc: "Gradual difficulty ladder", icon: "📈" },
    { title: "Smart Review", desc: "Diagnose and fix weak areas", icon: "🔍" },
    { title: "Consistency", desc: "Celebrate milestones & progress", icon: "🏆" },
  ];

  return (
    <g>
      <rect width="800" height="500" fill="url(#claritySky)" />
      <rect x="0" y="370" width="800" height="130" fill="#090d16" />

      {/* 4 Step Ladder to Progress */}
      <g transform="translate(60 100)">
        {steps.map((st, i) => (
          <g key={i} transform={`translate(${i * 125} ${120 - i * 35})`} className="tsa-pop">
            <rect x="0" y="0" width="115" height="75" rx="8" fill="#0f172a" stroke="#7542E8" strokeWidth="1.5" />
            <text x="12" y="22" fill="#fff" fontSize="14">{st.icon}</text>
            <text x="12" y="42" fill="#c7b8ff" fontSize="9.5" fontWeight="bold">{st.title}</text>
            <text x="12" y="58" fill="#94a3b8" fontSize="7.5">{st.desc}</text>
          </g>
        ))}
      </g>

      {/* Confident Student Smiling with Backpack & Laptop Ready */}
      <g transform="translate(620 370)">
        <StoryCharacter look={profile.look} pose="stand" arms="cheer" expression="happy" />
      </g>

      {/* Floating Brand Mission Statement */}
      <g transform="translate(240 40)" className="tsa-glow">
        <rect x="0" y="0" width="320" height="42" rx="21" fill="#7542E8" opacity="0.9" />
        <text x="160" y="26" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          KNOW WHAT TO STUDY. EVERY SINGLE DAY.
        </text>
      </g>
    </g>
  );
}
