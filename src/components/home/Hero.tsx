"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Server, Shield, Zap, Code, Cloud, Brain, Database } from "lucide-react";
import { useEffect, useId, useRef } from "react";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// ========== SNOWFALL EFFECT (Snow Particles + Crystalline Snowflakes) ==========
const Snowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    type Snowflake = {
      x: number;
      y: number;
      r: number;
      speedY: number;
      speedX: number;
      opacity: number;
      wobble: number;
      wobbleSpeed: number;
      isCrystal: boolean;
      angle: number;
      spin: number;
    };

    const flakes: Snowflake[] = [];
    const isMobile = window.innerWidth < 640;
    const count = isMobile ? 65 : 130;

    for (let i = 0; i < count; i++) {
      const isCrystal = i % 6 === 0;
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: isCrystal ? Math.random() * 5 + 5 : Math.random() * 2.6 + 1.1,
        speedY: isCrystal ? Math.random() * 0.7 + 0.45 : Math.random() * 1.1 + 0.45,
        speedX: Math.random() * 0.6 - 0.3,
        opacity: isCrystal ? Math.random() * 0.4 + 0.5 : Math.random() * 0.5 + 0.45,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        isCrystal,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
      });
    }

    const drawCrystal = (x: number, y: number, radius: number, angle: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = 1.1;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(255, 240, 210, 0.85)";

      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius);
        // Tiny side branches
        ctx.moveTo(0, -radius * 0.55);
        ctx.lineTo(-radius * 0.25, -radius * 0.78);
        ctx.moveTo(0, -radius * 0.55);
        ctx.lineTo(radius * 0.25, -radius * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    };

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of flakes) {
        f.wobble += f.wobbleSpeed;
        f.x += f.speedX + Math.sin(f.wobble) * 0.45;
        f.y += f.speedY;
        f.angle += f.spin;

        if (f.y > canvas.height + 12) {
          f.y = -12;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 12) f.x = -12;
        if (f.x < -12) f.x = canvas.width + 12;

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.angle, f.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "rgba(255, 255, 255, 0.85)";
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 26,
      }}
    />
  );
};

// ========== FESTIVE BOKEH LIGHTS ==========
const FestiveBokeh = () => {
  const orbs = [
    { left: "8%", top: "48%", size: 48, color: "rgba(255, 210, 140, 0.34)", delay: 0 },
    { left: "16%", top: "68%", size: 32, color: "rgba(255, 235, 190, 0.30)", delay: 1.2 },
    { left: "24%", top: "42%", size: 24, color: "rgba(255, 180, 90, 0.34)", delay: 0.6 },
    { left: "38%", top: "32%", size: 40, color: "rgba(255, 200, 130, 0.24)", delay: 1.8 },
    { left: "58%", top: "55%", size: 46, color: "rgba(255, 210, 140, 0.22)", delay: 0.9 },
    { left: "72%", top: "36%", size: 30, color: "rgba(255, 225, 165, 0.30)", delay: 2.1 },
    { left: "84%", top: "64%", size: 52, color: "rgba(255, 195, 110, 0.28)", delay: 0.4 },
    { left: "92%", top: "44%", size: 36, color: "rgba(255, 235, 190, 0.32)", delay: 1.5 },
    { left: "4%", top: "78%", size: 34, color: "rgba(255, 205, 130, 0.26)", delay: 2.4 },
    { left: "66%", top: "80%", size: 38, color: "rgba(255, 215, 145, 0.24)", delay: 1.0 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 5,
      }}
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            borderRadius: "9999px",
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, rgba(255,255,255,0.9) 0%, ${orb.color} 45%, transparent 75%)`,
            filter: "blur(3px)",
          }}
          animate={{
            opacity: [0.4, 0.9, 0.4],
            scale: [0.92, 1.12, 0.92],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4.5 + (i % 3),
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// ========== TOP PINE GARLAND WITH CANDY CANES, BERRIES & FAIRY LIGHTS ==========
const PINE_NEEDLE_ANGLES = [
  [-58, 6, -42, 42], [-50, 4, -36, 48], [-42, 2, -28, 56], [-34, 2, -22, 62],
  [-24, 2, -16, 54], [-14, 0, -10, 44], [-4, 0, 2, 56], [6, 0, 14, 66],
  [16, 2, 26, 60], [26, 2, 36, 54], [36, 2, 46, 48], [46, 4, 58, 42],
  [-46, 10, -56, 36], [-30, 12, -38, 48], [-12, 8, -20, 46], [12, 10, 4, 52],
  [28, 12, 20, 56], [42, 10, 52, 44], [54, 8, 66, 32],
];

const PineBranchCluster = ({ x, scale = 1, flip = false }: { x: number; scale?: number; flip?: boolean }) => (
  <g transform={`translate(${x}, 0) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Dense dark green backing */}
    <path
      d="M-82,-10 Q-60,42 -34,74 Q-14,44 -5,14 Q10,56 30,80 Q44,44 50,12 Q68,48 86,64 Q92,22 80,-10 Z"
      fill="#073114"
    />
    {/* Mid evergreen boughs */}
    <path
      d="M-70,-4 Q-52,34 -30,62 Q-16,30 -6,6 Q8,46 26,68 Q38,36 46,6 Q60,36 74,52 Q78,18 68,-4 Z"
      fill="#105926"
    />
    {/* Feathery individual pine needles */}
    {PINE_NEEDLE_ANGLES.map(([x1, y1, x2, y2], idx) => (
      <line
        key={idx}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={idx % 3 === 0 ? "#2da64d" : idx % 2 === 0 ? "#1f853a" : "#15682c"}
        strokeWidth={idx % 3 === 0 ? "2" : "2.6"}
        strokeLinecap="round"
      />
    ))}
    {/* Candy cane */}
    <g transform="translate(15, 10) rotate(18)">
      <path
        d="M0,28 L0,9 A7.5,7.5 0 0 1 15,9 L15,12"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M0,28 L0,9 A7.5,7.5 0 0 1 15,9 L15,12"
        fill="none"
        stroke="#d91e2a"
        strokeWidth="4.8"
        strokeDasharray="3.5 3.5"
        strokeLinecap="round"
      />
    </g>
    {/* Red berries cluster */}
    <circle cx="-26" cy="26" r="4.3" fill="#dc1c28" />
    <circle cx="-27.2" cy="24.6" r="1.3" fill="#ffadb3" />
    <circle cx="-18" cy="31" r="3.9" fill="#c0131e" />
    <circle cx="-19.2" cy="29.6" r="1.1" fill="#ffadb3" />
    <circle cx="43" cy="24" r="4.1" fill="#dc1c28" />
    <circle cx="41.8" cy="22.6" r="1.2" fill="#ffadb3" />
    <circle cx="49" cy="29" r="3.5" fill="#b8111c" />
    {/* Gold mini bauble */}
    <circle cx="-3" cy="19" r="5.5" fill="#e5b842" />
    <circle cx="-4.6" cy="17.2" r="1.8" fill="#fff6cc" />
    {/* Warm fairy light glow */}
    <circle cx="-45" cy="18" r="6.5" fill="#ffd970" opacity="0.4" />
    <circle cx="-45" cy="18" r="2.5" fill="#fff9e2" />
    <circle cx="29" cy="15" r="6.5" fill="#ffd970" opacity="0.4" />
    <circle cx="29" cy="15" r="2.5" fill="#fff9e2" />
  </g>
);

const ChristmasGarland = () => {
  const clusters = [60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140, 1260, 1380];

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 22,
        pointerEvents: "none",
        userSelect: "none",
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1440 118"
        preserveAspectRatio="xMidYMin slice"
        style={{
          width: "100%",
          height: "clamp(78px, 9.5vw, 130px)",
          display: "block",
          filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.5))",
        }}
      >
        <defs>
          <linearGradient id="garlandBaseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#062810" />
            <stop offset="100%" stopColor="#0d4a20" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1440" height="36" fill="url(#garlandBaseGrad)" />
        {clusters.map((x, idx) => (
          <PineBranchCluster
            key={x}
            x={x}
            scale={idx % 2 === 0 ? 1.06 : 0.96}
            flip={idx % 2 === 1}
          />
        ))}
      </svg>
    </div>
  );
};

// ========== HANGING ORNAMENTS & GLOWING SNOWFLAKES ==========
type BaubleVariant = "red" | "gold" | "silver";

const OrnamentBauble = ({
  variant,
  size = 56,
  lineHeight = 140,
  swayDuration = 4.5,
  delay = 0,
}: {
  variant: BaubleVariant;
  size?: number;
  lineHeight?: number;
  swayDuration?: number;
  delay?: number;
}) => {
  const uniqueId = useId().replace(/:/g, "");
  const gradId = `bauble-${variant}-${uniqueId}`;

  return (
    <motion.div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        userSelect: "none",
        transformOrigin: "top center",
      }}
      animate={{ rotate: [-2.2, 2.2, -2.2] }}
      transition={{
        duration: swayDuration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Gold hanging string */}
      <div
        style={{
          width: "2px",
          height: `${lineHeight}px`,
          background: "linear-gradient(to bottom, #fde68a, #f59e0b)",
          boxShadow: "0 0 6px rgba(253, 230, 138, 0.45)",
        }}
      />
      <svg
        width={size}
        height={size + 14}
        viewBox="0 0 64 78"
        style={{
          display: "block",
          filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.5))",
        }}
      >
        <defs>
          {variant === "red" && (
            <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#ff7880" />
              <stop offset="45%" stopColor="#ce1623" />
              <stop offset="100%" stopColor="#5e050b" />
            </radialGradient>
          )}
          {variant === "gold" && (
            <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#fff7cc" />
              <stop offset="45%" stopColor="#e6b042" />
              <stop offset="100%" stopColor="#7a4e0c" />
            </radialGradient>
          )}
          {variant === "silver" && (
            <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#e2e5ec" />
              <stop offset="100%" stopColor="#767f8e" />
            </radialGradient>
          )}
        </defs>

        {/* Hanging ring & gold cap */}
        <circle cx="32" cy="5" r="3.5" fill="none" stroke="#f0c85a" strokeWidth="1.6" />
        <rect x="26" y="8" width="12" height="7" rx="1.5" fill="#e5b842" />
        {/* Tiny red ribbon bow for red/silver baubles */}
        {variant !== "gold" && (
          <path
            d="M32,14 Q23,9 21,14 Q23,19 32,15 Q41,19 43,14 Q41,9 32,14 Z"
            fill="#d91e2a"
          />
        )}

        {/* Sphere */}
        <circle cx="32" cy="45" r="28" fill={`url(#${gradId})`} />

        {/* Snowflake motifs on red bauble */}
        {variant === "red" && (
          <g stroke="rgba(255,255,255,0.55)" strokeWidth="1.35" strokeLinecap="round">
            <line x1="32" y1="30" x2="32" y2="60" />
            <line x1="19" y1="37.5" x2="45" y2="52.5" />
            <line x1="45" y1="37.5" x2="19" y2="52.5" />
            <circle cx="32" cy="45" r="3.2" fill="none" />
          </g>
        )}

        {/* Specular highlight */}
        <ellipse
          cx="22"
          cy="33"
          rx="7"
          ry="4.5"
          transform="rotate(-28 22 33)"
          fill="rgba(255,255,255,0.52)"
        />
      </svg>
    </motion.div>
  );
};

const GlowingSnowflakeOrnament = ({
  size = 34,
  lineHeight = 180,
  delay = 0,
}: {
  size?: number;
  lineHeight?: number;
  delay?: number;
}) => (
  <motion.div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      pointerEvents: "none",
      userSelect: "none",
      transformOrigin: "top center",
    }}
    animate={{ rotate: [-1.8, 1.8, -1.8], opacity: [0.85, 1, 0.85] }}
    transition={{
      duration: 5.2,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <div
      style={{
        width: "1.5px",
        height: `${lineHeight}px`,
        background: "linear-gradient(to bottom, rgba(253,230,138,0.85), rgba(255,255,255,0.7))",
      }}
    />
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={{
        display: "block",
        filter: "drop-shadow(0 0 10px rgba(255, 245, 220, 0.95))",
      }}
    >
      <g stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" transform="translate(20,20)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <line x1="0" y1="0" x2="0" y2="-16" />
            <line x1="0" y1="-9" x2="-4" y2="-13" />
            <line x1="0" y1="-9" x2="4" y2="-13" />
          </g>
        ))}
        <circle cx="0" cy="0" r="2.2" fill="#fff7e0" />
      </g>
    </svg>
  </motion.div>
);

const HangingOrnaments = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "420px",
      zIndex: 21,
      pointerEvents: "none",
      overflow: "hidden",
    }}
  >
    {/* Left Cluster */}
    <div style={{ position: "absolute", top: 0, left: "2.5%" }}>
      <OrnamentBauble variant="silver" size={56} lineHeight={175} swayDuration={4.6} delay={0} />
    </div>
    <div className="hidden sm:block" style={{ position: "absolute", top: 0, left: "7.5%" }}>
      <OrnamentBauble variant="silver" size={38} lineHeight={120} swayDuration={3.9} delay={0.5} />
    </div>
    <div className="hidden md:block" style={{ position: "absolute", top: 0, left: "8.2%" }}>
      <GlowingSnowflakeOrnament size={32} lineHeight={192} delay={0.8} />
    </div>
    <div className="hidden md:block" style={{ position: "absolute", top: 0, left: "12.5%" }}>
      <OrnamentBauble variant="red" size={64} lineHeight={205} swayDuration={5.1} delay={0.2} />
    </div>
    <div className="hidden lg:block" style={{ position: "absolute", top: 0, left: "19%" }}>
      <OrnamentBauble variant="gold" size={48} lineHeight={155} swayDuration={4.2} delay={0.9} />
    </div>

    {/* Right Cluster */}
    <div className="hidden lg:block" style={{ position: "absolute", top: 0, right: "19%" }}>
      <OrnamentBauble variant="gold" size={48} lineHeight={160} swayDuration={4.4} delay={0.4} />
    </div>
    <div className="hidden lg:block" style={{ position: "absolute", top: 0, right: "18.8%" }}>
      <GlowingSnowflakeOrnament size={34} lineHeight={235} delay={1.1} />
    </div>
    <div className="hidden md:block" style={{ position: "absolute", top: 0, right: "12.5%" }}>
      <OrnamentBauble variant="red" size={64} lineHeight={208} swayDuration={5.0} delay={0.7} />
    </div>
    <div className="hidden sm:block" style={{ position: "absolute", top: 0, right: "7.5%" }}>
      <OrnamentBauble variant="silver" size={38} lineHeight={124} swayDuration={4.0} delay={0.3} />
    </div>
    <div className="hidden md:block" style={{ position: "absolute", top: 0, right: "8.2%" }}>
      <GlowingSnowflakeOrnament size={28} lineHeight={185} delay={0.5} />
    </div>
    <div style={{ position: "absolute", top: 0, right: "2.5%" }}>
      <OrnamentBauble variant="silver" size={56} lineHeight={182} swayDuration={4.7} delay={0.6} />
    </div>
  </div>
);

// Matrix Rain Effect (transparent fade + warm festive tint)
const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const columns = Math.floor(canvas.width / 22);
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const chars = "01".split("");
    const colors = ["#f4c542", "#ffffff", "#ff8a65"];

    const draw = () => {
      // Fade previous characters to transparent instead of black so the crimson backdrop shines through
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";

      ctx.font = "14px monospace";

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * 22;
        const y = drops[i] * 22;
        const color = colors[i % colors.length];

        if (y > 0 && y < canvas.height) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = color;
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.35 + Math.random() * 0.35;
          ctx.fillText(char, x, y);
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 0;
        }

        if (drops[i] * 22 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 55);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-20 pointer-events-none z-[4]" />;
};

// Circuit Board Background (outer edges only so center text stays clean)
const CircuitBoard = () => {
  const paths = [
    { x1: 6, y1: 22, x2: 24, y2: 22, delay: 0 },
    { x1: 76, y1: 22, x2: 94, y2: 22, delay: 0.4 },
    { x1: 6, y1: 74, x2: 24, y2: 74, delay: 0.8 },
    { x1: 76, y1: 74, x2: 94, y2: 74, delay: 1.2 },
    { x1: 14, y1: 12, x2: 14, y2: 84, delay: 1.6 },
    { x1: 86, y1: 12, x2: 86, y2: 84, delay: 2.0 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none opacity-20 z-[4]">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {paths.map((path, i) => (
          <motion.line
            key={i}
            x1={`${path.x1}%`}
            y1={`${path.y1}%`}
            x2={`${path.x2}%`}
            y2={`${path.y2}%`}
            stroke={i % 2 === 0 ? "#f4c542" : "#ff9e7d"}
            strokeWidth="0.22"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 2,
              delay: path.delay,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
        {[
          [14, 22],
          [14, 74],
          [86, 22],
          [86, 74],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={`${x}%`}
            cy={`${y}%`}
            r="0.7"
            fill={i % 2 === 0 ? "#f4c542" : "#ffffff"}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.5,
              delay: i * 0.15,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </svg>
    </div>
  );
};

// Tech Stats Counter (festive glassmorphism with high contrast)
const TechStats = () => {
  const stats = [
    { label: "Uptime", value: "99.9", suffix: "%", icon: Shield },
    { label: "Response Time", value: "<50", suffix: "ms", icon: Zap },
    { label: "Code Coverage", value: "95", suffix: "%", icon: Code },
    { label: "Security Score", value: "A+", suffix: "", icon: Server },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mt-6 max-w-3xl mx-auto px-4 sm:px-0">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + i * 0.1 }}
          style={{
            backgroundColor: "rgba(18, 3, 5, 0.45)",
            borderColor: "rgba(255, 255, 255, 0.18)",
          }}
          className="border rounded-lg p-2.5 sm:p-4 backdrop-blur-md hover:border-amber-300/60 transition-all duration-300 group"
        >
          <div className="flex items-center justify-center gap-1.5 sm:gap-2">
            <stat.icon
              style={{ color: i % 2 === 0 ? "#ffd56b" : "#ff9b73" }}
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 opacity-90 group-hover:opacity-100 transition-opacity"
            />
            <div
              style={{ color: i % 2 === 0 ? "#ffd56b" : "#ffffff" }}
              className="text-base sm:text-2xl font-bold"
            >
              {stat.value}
              <span className="text-xs sm:text-sm">{stat.suffix}</span>
            </div>
          </div>
          <div
            style={{ color: "rgba(255, 255, 255, 0.78)" }}
            className="text-[10px] sm:text-xs mt-1 text-center font-medium"
          >
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// Technology Stack Showcase (festive pills with crisp readability)
const TechStack = () => {
  const techs = [
    { name: "AI/ML", icon: Brain },
    { name: "Cloud Native", icon: Cloud },
    { name: "Microservices", icon: Database },
    { name: "DevOps", icon: Server },
    { name: "Security", icon: Shield },
  ];

  const pillStyles = [
    {
      color: "#fde68a",
      backgroundColor: "rgba(18, 3, 5, 0.48)",
      borderColor: "rgba(253, 230, 138, 0.4)",
    },
    {
      color: "#ffffff",
      backgroundColor: "rgba(18, 3, 5, 0.48)",
      borderColor: "rgba(255, 255, 255, 0.3)",
    },
    {
      color: "#a7f3d0",
      backgroundColor: "rgba(6, 40, 28, 0.55)",
      borderColor: "rgba(110, 231, 183, 0.4)",
    },
  ];

  return (
    <motion.div
      variants={fadeUp}
      className="mt-6 flex flex-wrap items-center justify-center gap-3"
    >
      {techs.map((tech, i) => (
        <span
          key={tech.name}
          style={pillStyles[i % pillStyles.length]}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs border rounded-full font-mono backdrop-blur-sm transition-all duration-300"
        >
          <tech.icon className="h-3 w-3" />
          {tech.name}
        </span>
      ))}
    </motion.div>
  );
};

// Floating Tech Chips (deterministic positions for SSR/lint purity)
const TECH_CHIPS = [
  { label: "React", left: "8%", top: "28%", dx: 40, dy: -30, duration: 24 },
  { label: "Next.js", left: "16%", top: "72%", dx: -30, dy: -45, duration: 28 },
  { label: "TypeScript", left: "26%", top: "22%", dx: 50, dy: 35, duration: 26 },
  { label: "Node.js", left: "78%", top: "24%", dx: -45, dy: 30, duration: 25 },
  { label: "Python", left: "86%", top: "68%", dx: -35, dy: -40, duration: 29 },
  { label: "AWS", left: "68%", top: "78%", dx: 45, dy: -35, duration: 23 },
  { label: "Kubernetes", left: "12%", top: "52%", dx: 35, dy: 40, duration: 30 },
  { label: "Docker", left: "88%", top: "48%", dx: -40, dy: 35, duration: 27 },
];

const TechChips = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-[6]">
    {TECH_CHIPS.map((chip, i) => (
      <motion.div
        key={chip.label}
        style={{
          left: chip.left,
          top: chip.top,
          color: "rgba(255, 255, 255, 0.55)",
          backgroundColor: "rgba(18, 3, 5, 0.35)",
          borderColor: "rgba(255, 255, 255, 0.18)",
        }}
        className="absolute rounded-full px-3 py-1 text-xs font-mono backdrop-blur-sm border"
        animate={{
          x: [0, chip.dx, 0],
          y: [0, chip.dy, 0],
          opacity: [0.15, 0.45, 0.15],
        }}
        transition={{
          duration: chip.duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 1.4,
        }}
      >
        {chip.label}
      </motion.div>
    ))}
  </div>
);

export default function Hero() {
  return (
    <section
      style={{ color: "#ffffff" }}
      className="relative min-h-[90vh] flex items-center justify-center bg-[#3b0408] text-white pt-24 sm:pt-32 pb-16 overflow-hidden"
    >
      {/* Rich Festive Crimson Radial Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, #8f101a 0%, #5c060d 48%, #260104 100%)",
        }}
      />

      {/* Subtle warm vignette for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35 pointer-events-none" />

      <MatrixRain />
      <CircuitBoard />
      <FestiveBokeh />
      <TechChips />

      {/* Christmas Garland & Hanging Ornaments */}
      <ChristmasGarland />
      <HangingOrnaments />

      {/* Snowfall (Crisp snow + rotating snowflakes) */}
      <Snowfall />

      {/* Warm Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] md:w-[780px] h-[350px] md:h-[520px] bg-[#ff6b4a]/[0.12] rounded-full blur-[140px] pointer-events-none" />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ position: "relative", zIndex: 24 }}
        className="relative z-20 text-center max-w-4xl w-full px-4"
      >
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          style={{
            backgroundColor: "rgba(18, 3, 5, 0.45)",
            borderColor: "rgba(255, 255, 255, 0.22)",
          }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 mb-4 rounded-full border backdrop-blur-md"
        >
          <span className="text-base">🎄</span>
          <span style={{ color: "rgba(255, 255, 255, 0.9)" }} className="text-xs sm:text-sm font-medium">
            Next-Generation Technology Platform
          </span>
          <span className="text-base">❄️</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
          style={{ fontFamily: "var(--font-display)", color: "#ffffff" }}
        >
          <span
            className="bg-clip-text text-transparent bg-[length:300%] animate-gradient"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #ffd56b, #F48120, #ffffff, #ffd56b, #F48120)",
            }}
          >
            Technology
          </span>
          <br />
          <span style={{ color: "#ffffff" }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            that powers the future
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          style={{ color: "rgba(255, 255, 255, 0.88)" }}
          className="mt-6 text-xs sm:text-sm md:text-lg max-w-2xl mx-auto leading-relaxed px-4 sm:px-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
        >
          Enterprise-grade solutions built with cutting-edge technology.
          From AI-powered systems to robust cloud infrastructure, we deliver innovation at scale.
          <br className="hidden sm:block" />
          <span style={{ color: "#ffd56b" }} className="inline-block mt-2 font-medium">
            ❄️ TrackePay Achieves OCAC Empanelment: A New Chapter in Driving Digital Transformation Across Odisha ❄️
          </span>
        </motion.p>

        {/* Tech Stats */}
        <TechStats />

        {/* Technology Stack */}
        <TechStack />

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-row gap-3 justify-center items-center px-4 sm:px-0"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 sm:flex-initial">
            <Link
              href="/contact"
              style={{ color: "#ffffff" }}
              className="inline-flex items-center justify-center w-full gap-1.5 sm:gap-2 bg-gradient-to-r from-[#F48120] to-[#e05b16] text-white px-3 sm:px-7 py-2.5 sm:py-3.5 rounded-lg font-semibold text-xs sm:text-[15px] transition-all duration-200 shadow-lg shadow-black/30 hover:shadow-orange-500/40"
            >
              <Server className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Start Building
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 sm:flex-initial">
            <Link
              href="/portfolio"
              style={{
                color: "#ffffff",
                backgroundColor: "rgba(18, 3, 5, 0.45)",
                borderColor: "rgba(255, 255, 255, 0.3)",
              }}
              className="inline-flex items-center justify-center w-full gap-1.5 sm:gap-2 backdrop-blur-md border px-3 sm:px-7 py-2.5 sm:py-3.5 rounded-lg font-semibold text-xs sm:text-[15px] transition-all duration-200 hover:bg-black/60 shadow-lg shadow-black/20"
            >
              <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              View Our Work
            </Link>
          </motion.div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          variants={fadeUp}
          style={{ color: "rgba(255, 255, 255, 0.72)" }}
          className="mt-8 flex flex-nowrap items-center justify-center gap-x-3.5 sm:gap-x-6 text-xs sm:text-[13px] whitespace-nowrap"
        >
          <span className="flex items-center gap-1 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            99.9% Uptime
          </span>
          <span style={{ color: "rgba(255, 255, 255, 0.25)" }} className="hidden sm:inline">|</span>
          <span className="hidden sm:flex items-center gap-1 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            SOC2 Compliant
          </span>
          <span style={{ color: "rgba(255, 255, 255, 0.25)" }} className="hidden sm:inline">|</span>
          <span className="flex items-center gap-1 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            24/7 Support
          </span>
          <span style={{ color: "rgba(255, 255, 255, 0.25)" }} className="hidden sm:inline">|</span>
          <span className="flex items-center gap-1 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffd56b]"></span>
            Enterprise Ready
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}