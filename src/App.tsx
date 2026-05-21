import { useEffect, useRef } from "react";

/* ── Social link data ── */
interface SocialLink {
  id: string;
  label: string;
  username: string;
  href: string;
  icon: React.ReactNode;
  style: string;
}

const socials: SocialLink[] = [
  {
    id: "tiktok",
    label: "TikTok",
    username: "@cyber_gaming",
    href: "https://tiktok.com/@cyber_gaming",
    style: "tiktok",
    icon: (
      <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    id: "telegram",
    label: "Telegram",
    username: "@cyber_gaming",
    href: "https://t.me/cyber_gaming",
    style: "telegram",
    icon: (
      <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    id: "discord",
    label: "Discord",
    username: "cyber_gaming",
    href: "https://discord.gg/cybergaming",
    style: "discord",
    icon: (
      <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.994a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    username: "+62 812-3456-7890",
    href: "https://wa.me/6281234567890",
    style: "whatsapp",
    icon: (
      <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

/* ── Particle Canvas Component ── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }[] = [];

    const colors = [
      "rgba(0, 212, 255,",
      "rgba(168, 85, 247,",
      "rgba(255, 45, 149,",
    ];

    const createParticle = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 3 + 1,
      alpha: Math.random() * 0.5 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    });

    const count = Math.min(80, Math.floor((w * h) / 12000));
    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w;
      canvas!.height = h;
    };
    window.addEventListener("resize", resize);
    resize();

    const draw = () => {
      ctx!.clearRect(0, 0, w, h);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.12;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = `${p.color}${p.alpha})`;
        ctx!.fill();

        // Glow
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx!.fillStyle = `${p.color}${p.alpha * 0.15})`;
        ctx!.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particles-canvas"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

/* ── Main App ── */
export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-[#0a0a0f] z-[-2]" />

      {/* Gradient orbs */}
      <div
        className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.03] pointer-events-none z-[-1]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.4) 0%, transparent 70%)",
        }}
      />
      <div
        className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.03] pointer-events-none z-[-1]"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)",
        }}
      />

      {/* Particles */}
      <ParticleCanvas />

      {/* Scanlines */}
      <div className="scanlines" />

      {/* Main Content */}
      <main className="content-layer relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6">
          {/* ── Profile Section ── */}
          <div className="flex flex-col items-center gap-4">
            {/* Avatar */}
            <div className="avatar-glow w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden bg-gradient-to-br from-[#00d4ff] to-[#a855f7] p-[3px]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a0f] flex items-center justify-center">
                <svg
                  className="w-14 h-14 md:w-16 md:h-16 text-[#00d4ff]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7z" />
                  <path d="M14 2v6h6" />
                  <path d="M9 13h6" />
                  <path d="M12 10v6" />
                </svg>
              </div>
            </div>

            {/* Name */}
            <div className="text-center">
              <h1 className="font-gaming text-xl md:text-2xl font-bold text-gradient tracking-wider">
                CYBER_GAMING
              </h1>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="status-dot" />
                <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">
                  Online — Siap Bertempur
                </span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-gray-400 text-sm md:text-base text-center max-w-xs leading-relaxed">
              Professional Valorant & CS2 Player 🎮<br />
              Streaming & Content Creator 🚀<br />
              <span className="text-[#00d4ff]/70">#CyberGang</span>
            </p>
          </div>

          {/* ── Social Buttons ── */}
          <div className="w-full flex flex-col gap-3 mt-2">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`neon-btn ${s.style}`}
              >
                {s.icon}
                <span className="btn-label flex flex-col items-center leading-tight">
                  <span>{s.label}</span>
                  <span className="text-xs opacity-50 font-normal">
                    {s.username}
                  </span>
                </span>
                <svg
                  className="btn-arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17l9.2-9.2M17 17V7H7" />
                </svg>
              </a>
            ))}
          </div>

          {/* ── Divider ── */}
          <div className="w-full flex items-center gap-3 my-1">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/20 to-transparent" />
            <svg
              className="w-4 h-4 text-[#00d4ff]/40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent" />
          </div>

          {/* ── Gaming Stats ── */}
          <div className="w-full glass-card p-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="font-gaming text-[#00d4ff] text-lg font-bold">2.5K</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Followers
                </p>
              </div>
              <div>
                <p className="font-gaming text-[#a855f7] text-lg font-bold">8.1K</p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Subscribers
                </p>
              </div>
              <div>
                <p className="font-gaming text-[#ff2d95] text-lg font-bold">
                  4.7K
                </p>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Win Rate
                </p>
              </div>
            </div>
          </div>

          {/* ── Footer ── */}
          <p className="text-[10px] text-gray-600 text-center mt-2 tracking-wider uppercase">
            <span className="text-[#00d4ff]/40">✦</span> Powered by CyberGang{" "}
            <span className="text-[#a855f7]/40">✦</span>
          </p>
        </div>
      </main>
    </div>
  );
}
