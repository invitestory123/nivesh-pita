import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import hero from "@/assets/palace-hero.jpg";
import foil from "@/assets/gold-foil.jpg";
import chandelierImg from "@/assets/chandelier.png";
import floralImg from "@/assets/roses-corner.png";
import coupleHeroImg from "@/assets/couple-hero.jpg";
import groomSoloImg from "@/assets/groom-solo-gold.jpg";
import brideSoloImg from "@/assets/bride-solo-gold.jpg";
import coupleForeheadImg from "@/assets/couple-forehead.jpg";
import coupleSofaImg from "@/assets/couple-sofa.jpg";
import groomHallwayImg from "@/assets/groom-hallway.jpg";
import brideTwirlImg from "@/assets/bride-twirl.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Nivesh & Dr. Tanushree · Wedding Invitation" },
      {
        name: "description",
        content:
          "With the blessings of Smt. Charan Kaur & Late Shri. Nathi Lal and Late Smt. Premwati & Late Shri. Gordhan Ram, join us on 24th & 25th January 2027 at Shubharambh Garden, Jaipur.",
      },
      { property: "og:title", content: "Dr. Nivesh & Dr. Tanushree · Wedding Invitation" },
      {
        property: "og:description",
        content: "24th & 25th January 2027 · Shubharambh Garden, Jaipur.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invite,
});

const WEDDING = new Date("2027-01-24T11:30:00+05:30").getTime();
const MAPS =
  "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x396dc9382f8f866b:0x942427c6ef3bd506?entry=s&sa=X&ved=2ahUKEwji9aKc-dmYAxVLkOEIHbyTC1UQ4kB6BAgEEAA&hl=en";
const CAL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Dr.+Nivesh+%26+Dr.+Tanushree+Wedding&dates=20270124T060000Z/20270125T173000Z&location=Shubharambh+Garden,+Mahal+Road,+Sitapura+Industrial+Area,+Sitapura,+Jaipur,+Rajasthan+302022&details=With+the+blessings+of+both+grandparents,+we+cordially+invite+you+to+celebrate+the+wedding+of+Dr.+Nivesh+and+Dr.+Tanushree.";

const YOUTUBE_VIDEO_ID = "A4ZOi997IwU";
const YOUTUBE_START_SECONDS = 78; // 1:18 mins

/* ---------------- YouTube IFrame API types ---------------- */

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/* ---------------- event & family data ---------------- */

const DAY_ONE_EVENTS = [
  {
    n: "I",
    t: "The Haldi Affair",
    s: "11:30 AM onwards",
    note: "A sun-drenched morning of marigold hues & blessings",
  },
  {
    n: "II",
    t: "Lunch",
    s: "1:00 PM onwards",
    note: "Festive afternoon feast with family & friends",
  },
  {
    n: "III",
    t: "Jashn-e-Ishq (Sangeet)",
    s: "6:30 PM onwards",
    note: "An evening of melody, laughter & celebration",
  },
] as const;

const DAY_TWO_EVENTS = [
  {
    n: "IV",
    t: "Baraat Procession",
    s: "11:30 AM onwards",
    note: "Traditional welcome & joyful procession",
  },
  {
    n: "V",
    t: "Varmala",
    s: "4:00 PM",
    note: "Exchange of garlands under golden light",
  },
  {
    n: "VI",
    t: "Phere",
    s: "5:00 PM",
    note: "The sacred seven vows around the holy fire",
  },
  {
    n: "VII",
    t: "Reception (Dinner)",
    s: "7:30 PM onwards",
    note: "An evening banquet celebrating the newlyweds",
  },
] as const;

const GALLERY_ITEMS = [
  {
    src: coupleForeheadImg,
    alt: "Dr. Nivesh and Dr. Tanushree standing forehead to forehead",
    caption: "A quiet promise",
    pos: "object-[50%_46%]",
  },
  {
    src: coupleSofaImg,
    alt: "Dr. Nivesh and Dr. Tanushree smiling together on a blue velvet sofa",
    caption: "Always smiling together",
    pos: "object-[50%_48%]",
  },
  {
    src: groomHallwayImg,
    alt: "Portrait of Dr. Nivesh in an embroidered blush-ivory sherwani",
    caption: "Dr. Nivesh",
    pos: "object-[50%_58%]",
  },
  {
    src: brideTwirlImg,
    alt: "Portrait of Dr. Tanushree in a teal and maroon embroidered lehenga",
    caption: "Dr. Tanushree",
    pos: "object-[50%_45%]",
  },
] as const;

const GROOM_RSVP = {
  side: "Groom's Side",
  subtitle: "Dr. Nivesh's Family",
  groups: [
    {
      label: "Pita Paksh",
      names: [
        "Mrs. Mahima (Bhabhi) & Mr. Neelesh (Bhaiya)",
        "Rani – Mukesh",
        "Babita – Suresh",
        "Reena – Umesh",
        "Ritesh, Vishal, Rahul, Vineet, Krish, Yash (Special Request)",
        "Rajjo – Badri Prasad",
        "Sharda – Ishwari Prasad",
        "Kanta – Surjeet Singh",
        "Vijay – Mohan Singh",
        "Sunita – Dharampal",
      ],
    },
    {
      label: "Mata Paksh",
      names: [
        "Sunita – Kamal Nagar",
        "Krishna – Ashok Nagar",
        "Nikita – Sunny Pareek",
        "Harsh, Kartik (Special Request)",
        "Sushila – Late Ajay Jain",
        "Radha – Ashok",
        "Guddi – Sanjay Pareek",
        "Ritu – Akshay Pareek",
        "Baby – Meenu Pareek",
      ],
    },
  ],
} as const;

const BRIDE_RSVP = {
  side: "Bride's Side",
  subtitle: "Dr. Tanushree's Family",
  groups: [
    {
      label: "Pita Paksh",
      names: ["Puneet (Bhai)", "Amrit – Gopal Parewa", "Aditya"],
    },
    {
      label: "Mata Paksh",
      names: ["Smt. Geeta Devi", "Seema – KK Chetiwal", "Kavita – Lalit Mohan", "Aman, Rajeev"],
    },
  ],
} as const;

/* ---------------- quiet ornament ---------------- */

function Floral({ className, flip = "" }: { className?: string; flip?: string }) {
  return (
    <img
      src={floralImg}
      alt=""
      aria-hidden
      width={1024}
      height={1024}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none ${className ?? ""}`}
      style={{
        transform: flip,
        objectFit: "contain",
        objectPosition: "left top",
        filter: "saturate(0.8) brightness(0.85) drop-shadow(0 10px 20px rgba(0,0,0,.45))",
      }}
    />
  );
}

function Chandelier({ className = "" }: { className?: string }) {
  return (
    <img
      src={chandelierImg}
      alt=""
      aria-hidden
      width={1024}
      height={1024}
      loading="lazy"
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${className}`}
      style={{
        filter:
          "sepia(.25) saturate(.8) drop-shadow(0 0 28px color-mix(in oklab, var(--gold) 45%, transparent))",
      }}
    />
  );
}

/** Hairline rule with a tiny lozenge — the only flourish used. */
function Rule({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`draw-rule flex items-center justify-center gap-3 text-gold ${className}`}
    >
      <span className="h-[0.5px] w-14 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="h-1.5 w-1.5 rotate-45 border-[0.5px] border-gold" />
      <span className="h-[0.5px] w-14 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  );
}

/** Embossed hairline frame with notched corners. */
function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`premium-card relative ${className}`}>
      <span aria-hidden className="draw-frame pointer-events-none absolute inset-0 hairline" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[5px] border-[0.5px] border-gold/20"
      />
      {[
        "left-0 top-0",
        "right-0 top-0 rotate-90",
        "right-0 bottom-0 rotate-180",
        "left-0 bottom-0 -rotate-90",
      ].map((p) => (
        <span
          key={p}
          aria-hidden
          className={`pointer-events-none absolute h-3 w-3 border-l-[0.5px] border-t-[0.5px] border-gold ${p}`}
          style={{ margin: -3 }}
        />
      ))}
      {children}
    </div>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <p data-reveal className="smallcaps mx-auto max-w-md leading-relaxed text-gold/80">
        {kicker}
      </p>
      <h3
        data-reveal
        className="mt-4 font-display text-5xl font-light italic foil-text sm:text-6xl"
      >
        {title}
      </h3>
      <div data-reveal>
        <Rule className="mt-6" />
      </div>
    </>
  );
}

/* ---------------- countdown ---------------- */

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const d = Math.max(0, WEDDING - (now ?? WEDDING));
  const parts = [
    ["Days", Math.floor(d / 864e5)],
    ["Hours", Math.floor(d / 36e5) % 24],
    ["Minutes", Math.floor(d / 6e4) % 60],
    ["Seconds", Math.floor(d / 1e3) % 60],
  ] as const;
  return (
    <Frame className="glass px-2 py-8 sm:px-6">
      <div className="grid grid-cols-4">
        {parts.map(([l, v], i) => (
          <div
            key={l}
            className={`flex flex-col items-center ${i ? "border-l-[0.5px] border-gold/30" : ""}`}
          >
            <span className="inline-flex h-[1em] items-center overflow-hidden font-display text-5xl font-light tabular-nums text-gold-soft sm:text-7xl">
              <span key={now === null ? l : v} className="count-roll block">
                {now === null ? "––" : String(v).padStart(2, "0")}
              </span>
            </span>
            <span className="mt-3 h-[0.5px] w-6 bg-gold/60" />
            <span className="smallcaps mt-3 !text-[0.58rem] !tracking-[0.32em] text-gold/80 sm:!text-[0.68rem]">
              {l}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------- scratch-to-reveal keepsake ---------------- */

const HEART =
  "M0.5,0.94 C0.2,0.72 0.03,0.53 0.03,0.31 C0.03,0.14 0.16,0.04 0.3,0.04 C0.4,0.04 0.46,0.1 0.5,0.18 C0.54,0.1 0.6,0.04 0.7,0.04 C0.84,0.04 0.97,0.14 0.97,0.31 C0.97,0.53 0.8,0.72 0.5,0.94 Z";
const SCRATCH_BURST = [
  [-88, -54],
  [-34, -96],
  [35, -94],
  [90, -48],
  [94, 34],
  [38, 92],
  [-42, 90],
  [-96, 30],
] as const;

function ScratchHeart() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d", { willReadFrequently: true });
    if (!c || !ctx) return;
    let cancelled = false;
    const paint = async () => {
      const img = new Image();
      img.src = foil;
      await Promise.all([
        img.decode().catch(() => {}),
        document.fonts?.load("48px 'Pinyon Script'").catch(() => {}),
      ]);
      if (cancelled) return;
      const W = (c.width = c.offsetWidth * 2);
      const H = (c.height = c.offsetHeight * 2);
      ctx.drawImage(img, 0, 0, W, H);
      ctx.globalCompositeOperation = "saturation";
      ctx.fillStyle = "hsl(40, 38%, 50%)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "multiply";
      ctx.fillStyle = "#e6cf9f";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "soft-light";
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#f3e5c8");
      g.addColorStop(0.5, "#9e7b3b");
      g.addColorStop(1, "#f3e5c8");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      ctx.save();
      ctx.translate(W * 0.1, H * 0.1);
      ctx.scale(W * 0.8, H * 0.8);
      ctx.lineWidth = 1.5 / W;
      ctx.strokeStyle = "rgba(60,30,8,.45)";
      ctx.stroke(new Path2D(HEART));
      ctx.restore();
      ctx.fillStyle = "rgba(58,8,14,.82)";
      ctx.textAlign = "center";
      ctx.font = `${W * 0.1}px 'Pinyon Script', cursive`;
      ctx.fillText("Gently scratch", W / 2, H * 0.43);
      ctx.fillText("to reveal", W / 2, H * 0.55);
      ctx.font = `500 ${W * 0.028}px 'Cormorant Garamond', serif`;
      ctx.letterSpacing = `${W * 0.012}px`;
      ctx.fillText("THE DATES", W / 2, H * 0.65);
    };
    paint();

    let last: { x: number; y: number } | null = null;
    let moves = 0;
    const pt = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * c.width,
        y: ((e.clientY - r.top) / r.height) * c.height,
      };
    };
    const stroke = (e: PointerEvent) => {
      if (!last) return;
      const p = pt(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = c.width * 0.13;
      ctx.shadowColor = "black";
      ctx.shadowBlur = c.width * 0.03;
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      if (++moves % 10 === 0) {
        const data = ctx.getImageData(0, 0, c.width, c.height).data;
        let clear = 0;
        for (let i = 3; i < data.length; i += 80) if (data[i]! < 40) clear++;
        if (clear / (data.length / 80) > 0.42) setDone(true);
      }
    };
    const down = (e: PointerEvent) => {
      c.setPointerCapture(e.pointerId);
      last = pt(e);
      last.x += 0.1;
      stroke(e);
    };
    const up = () => {
      last = null;
    };
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", stroke);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    return () => {
      cancelled = true;
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", stroke);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      className={`relative aspect-square ${done ? "scratch-complete" : ""}`}
      style={{
        filter:
          "drop-shadow(0 24px 30px rgba(0,0,0,.55)) drop-shadow(0 0 40px color-mix(in oklab, var(--gold) 22%, transparent))",
      }}
    >
      <svg width="0" height="0" className="absolute">
        <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
          <path d={HEART} />
        </clipPath>
      </svg>
      <span aria-hidden className="scratch-halo absolute inset-[8%] rounded-full" />
      <div aria-hidden className="scratch-burst absolute inset-1/2 z-20">
        {done &&
          SCRATCH_BURST.map(([x, y], i) => (
            <span
              key={i}
              className="scratch-fragment"
              style={
                {
                  "--burst-x": `${x}px`,
                  "--burst-y": `${y}px`,
                  "--burst-delay": `${i * 45}ms`,
                } as CSSProperties
              }
            />
          ))}
      </div>
      <div className="absolute inset-0 foil-fill" style={{ clipPath: "url(#heart-clip)" }}>
        <div
          className="absolute inset-[3.5%] flex flex-col items-center justify-center bg-wine-deep text-center"
          style={{ clipPath: "url(#heart-clip)" }}
        >
          <div className="absolute inset-0 vignette" />
          <div
            className={`relative -mt-[6%] transition-all duration-[1400ms] ${done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-90"}`}
          >
            <p className="smallcaps !text-[0.55rem] text-gold/80">Sun & Mon</p>
            <p className="mt-1 font-display text-5xl font-light leading-none foil-text sm:text-6xl">
              24–25
            </p>
            <p className="mt-1 font-display text-2xl italic text-gold-soft">January</p>
            <p className="smallcaps mt-2 !text-[0.58rem] text-gold/70">MMXXVII</p>
          </div>
        </div>
        <canvas
          ref={canvas}
          aria-label="Gently scratch the gold heart to reveal the wedding dates"
          className={`absolute inset-0 h-full w-full cursor-grab touch-none transition-opacity duration-1000 active:cursor-grabbing ${done ? "pointer-events-none opacity-0" : ""}`}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {done ? "The wedding dates are 24th and 25th January 2027." : ""}
      </p>
    </div>
  );
}

/* ---------------- drifting gold flecks ---------------- */

const FLECKS = Array.from({ length: 9 }, (_, i) => ({
  left: (i * 11.3 + 4) % 100,
  size: 4 + (i % 3) * 2,
  delay: (i % 6) * 2,
  dur: 16 + (i % 4) * 5,
  drift: (i % 2 === 0 ? 1 : -1) * (30 + (i % 3) * 20),
}));

function Flecks() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      if (cancelled || !ref.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".fleck").forEach((el, i) => {
          const p = FLECKS[i];
          if (!p) return;
          gsap.to(el, {
            y: () => window.innerHeight + 120,
            x: p.drift,
            rotation: 180,
            duration: p.dur,
            ease: "none",
            repeat: -1,
            delay: p.delay,
          });
        });
      }, ref);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLECKS.map((p, i) => (
        <span
          key={i}
          className="fleck absolute -top-10 block rotate-45 bg-gold"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: 0.35,
            boxShadow: "0 0 8px var(--gold)",
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- event card ---------------- */

function EventCard({
  numeral,
  title,
  time,
  note,
}: {
  numeral: string;
  title: string;
  time: string;
  note: string;
}) {
  return (
    <div data-reveal>
      <Frame className="glass flex items-center gap-5 px-5 py-6 text-left sm:gap-6 sm:px-8 sm:py-7">
        <span className="w-11 shrink-0 border-r-[0.5px] border-gold/40 pr-3 text-center font-display text-2xl font-light italic text-gold sm:w-12 sm:pr-4">
          {numeral}
        </span>
        <div>
          <p className="font-display text-2xl font-light italic text-gold-soft sm:text-3xl">
            {title}
          </p>
          <p className="smallcaps mt-1.5 !text-[0.62rem] !tracking-[0.28em] text-gold/85">{time}</p>
          <p className="mt-1 text-sm text-gold-soft/65">{note}</p>
        </div>
      </Frame>
    </div>
  );
}

/* ---------------- RSVP side block ---------------- */

function RsvpSide({
  side,
  subtitle,
  groups,
}: {
  side: string;
  subtitle: string;
  groups: readonly { readonly label: string; readonly names: readonly string[] }[];
}) {
  return (
    <div className="space-y-6 text-center">
      <div>
        <p className="smallcaps text-gold">{side}</p>
        <p className="mt-1 font-display text-lg italic text-gold-soft/75">{subtitle}</p>
        <span className="mx-auto mt-3 block h-[0.5px] w-12 bg-gold/45" />
      </div>
      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="font-display text-xl font-medium italic text-gold-soft">{group.label}</p>
            <ul className="mt-2.5 space-y-1.5 font-display text-[1.05rem] leading-snug text-gold-soft/85">
              {group.names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- page ---------------- */

function Invite() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fading, setFading] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const [activePhoto, setActivePhoto] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  const openingVideo = useRef<HTMLVideoElement>(null);
  const ytContainerRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyRef = useRef(false);
  const wantsMusicRef = useRef(false);

  /* Initialize YouTube IFrame Player API for "Tuu" (from 1:18 / 78s) */
  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !ytContainerRef.current || !window.YT?.Player || ytPlayerRef.current) return;
      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        height: "160",
        width: "160",
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          start: YOUTUBE_START_SECONDS,
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            if (wantsMusicRef.current) {
              try {
                event.target.seekTo(YOUTUBE_START_SECONDS, true);
                event.target.unMute();
                event.target.setVolume(100);
                event.target.playVideo();
              } catch {
                setMusicPlaying(false);
              }
            }
          },
          onStateChange: (event) => {
            if (cancelled || !window.YT) return;
            const { PLAYING, PAUSED, ENDED } = window.YT.PlayerState;
            if (event.data === PLAYING) {
              setMusicPlaying(true);
            } else if (event.data === PAUSED) {
              setMusicPlaying(false);
            } else if (event.data === ENDED) {
              try {
                event.target.seekTo(YOUTUBE_START_SECONDS, true);
                event.target.playVideo();
              } catch {
                setMusicPlaying(false);
              }
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      try {
        ytPlayerRef.current?.destroy();
      } catch {
        // ignore teardown errors
      }
      ytPlayerRef.current = null;
    };
  }, []);

  /* Close gallery lightbox on Escape */
  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePhoto]);

  /* Scroll-triggered GSAP animations */
  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;
        gsap.to("[data-scroll-progress]", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            filter: "blur(4px)",
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset["parallax"]) || 8;
          gsap.fromTo(
            el,
            { yPercent: -amt },
            {
              yPercent: amt,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>(".foil-text:not([data-hero-name])").forEach((el) => {
          gsap.fromTo(
            el,
            { backgroundPosition: "0% 50%" },
            {
              backgroundPosition: "220% 50%",
              duration: 1.45,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>(".draw-rule, .draw-frame").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 50% 0 50%)", opacity: 0.25 },
            {
              clipPath: "inset(0 0% 0 0%)",
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top 90%", once: true },
            },
          );
        });
      });
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const startMusicFromTimestamp = () => {
    wantsMusicRef.current = true;
    const player = ytPlayerRef.current;
    if (player && ytReadyRef.current) {
      try {
        player.seekTo(YOUTUBE_START_SECONDS, true);
        player.unMute();
        player.setVolume(100);
        player.playVideo();
      } catch {
        setMusicPlaying(false);
      }
    }
  };

  const markOpeningTap = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setRipple({ x: event.clientX - rect.left, y: event.clientY - rect.top, id: Date.now() });
  };

  const playOpening = async () => {
    if (open || busy) return;
    const video = openingVideo.current;
    setBusy(true);
    setFading(false);
    startMusicFromTimestamp();
    if (!video) {
      setFading(true);
      setOpen(true);
      setBusy(false);
      return;
    }
    video.currentTime = 0;
    try {
      await video.play();
    } catch {
      // Fall back to smoothly revealing the invitation if autoplay video is blocked
      setFading(true);
      setTimeout(() => {
        setOpen(true);
        setBusy(false);
      }, 600);
    }
  };

  const toggleMusic = () => {
    const player = ytPlayerRef.current;
    if (!player || !ytReadyRef.current) {
      wantsMusicRef.current = !wantsMusicRef.current;
      return;
    }
    try {
      if (musicPlaying) {
        wantsMusicRef.current = false;
        player.pauseVideo();
      } else {
        wantsMusicRef.current = true;
        player.unMute();
        player.setVolume(100);
        player.playVideo();
      }
    } catch {
      setMusicPlaying(false);
    }
  };

  const updateOpening = () => {
    const video = openingVideo.current;
    if (!video || !Number.isFinite(video.duration)) return;
    if (video.duration - video.currentTime <= 1.05) setFading(true);
  };

  const finishOpening = () => {
    setOpen(true);
    setBusy(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Flecks />

      {/* Off-screen non-zero YouTube player container so browsers allow playback */}
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-0 left-0 -z-10 h-40 w-40 overflow-hidden opacity-[0.001]"
      >
        <div ref={ytContainerRef} />
      </div>

      <button
        type="button"
        onClick={toggleMusic}
        title="Tuu — Harrdy Sandhu (from 1:18)"
        aria-label={musicPlaying ? "Pause background music: Tuu" : "Play background music: Tuu"}
        aria-pressed={musicPlaying}
        className={`music-control ${fading || open ? "is-visible" : ""} ${musicPlaying ? "is-playing" : ""}`}
      >
        <span aria-hidden className="music-control-ring" />
        <span aria-hidden className="music-control-note">
          ♫
        </span>
        <span className="sr-only">{musicPlaying ? "Pause music" : "Play music"}</span>
      </button>

      <div aria-hidden className="scroll-ornament">
        <span className="scroll-ornament-cap scroll-ornament-cap-top" />
        <span className="scroll-ornament-track">
          <span data-scroll-progress className="scroll-progress" />
        </span>
        <span className="scroll-ornament-cap scroll-ornament-cap-bottom" />
      </div>

      {/* ---------- Curtain opening ---------- */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden bg-[#1b0308] transition-opacity duration-1000 ease-out ${fading || open ? "opacity-0" : "opacity-100"} ${open ? "invisible pointer-events-none" : ""}`}
      >
        <img
          src="/media/curtain-opening-poster.webp"
          alt="Closed burgundy velvet curtains with a Tap to Reveal invitation"
          className="absolute inset-0 h-full w-full object-contain"
        />
        <video
          ref={openingVideo}
          src="/media/curtain-opening-h3-max.mp4"
          poster="/media/curtain-opening-poster.webp"
          preload="auto"
          playsInline
          muted
          aria-hidden
          onTimeUpdate={updateOpening}
          onEnded={finishOpening}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {ripple && (
          <span
            key={ripple.id}
            aria-hidden
            className="opening-ripple"
            style={{ left: ripple.x, top: ripple.y }}
          />
        )}
        {!busy && !open && (
          <button
            type="button"
            onPointerDown={markOpeningTap}
            onClick={playOpening}
            aria-label="Reveal the wedding invitation"
            className="absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
          />
        )}
      </div>

      {/* ---------- Hero ---------- */}
      <section className="grain relative flex min-h-dvh flex-col items-center justify-between overflow-hidden text-center">
        <img
          src={hero}
          alt="Palace at golden hour framed by velvet drapes"
          width={1536}
          height={1024}
          data-parallax="8"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          style={{ filter: "saturate(.7) brightness(.58) sepia(.15)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/30 to-background" />
        <div className="absolute inset-0 vignette" />
        <div
          data-hero-bloom
          aria-hidden
          className={`chandelier-glow pointer-events-none absolute inset-0 z-[5] ${fading || open ? "is-lit" : ""}`}
        />
        <Chandelier
          className={`-top-8 z-10 w-28 sm:w-40 ${fading || open ? "chandelier-illuminate" : ""}`}
        />
        <Floral className="absolute left-0 top-0 z-20 h-28 w-28 sm:h-44 sm:w-44" />
        <Floral
          flip="scale(-1,-1)"
          className="absolute bottom-0 right-0 z-20 h-32 w-32 sm:h-52 sm:w-52"
        />

        <div className="relative z-10 shrink-0 px-6 pt-24 sm:pt-28">
          <p data-hero-kicker className="smallcaps !text-[0.6rem] text-gold/90 sm:!text-[0.68rem]">
            || Shree Ganeshay Namah ||
          </p>
          <p
            data-hero-kicker
            className="mx-auto mt-2.5 max-w-md font-display text-base italic text-gold-soft/85 sm:text-lg"
          >
            With the love &amp; blessings of our beloved grandparents
          </p>
          <h1
            data-hero-name
            className={`mt-4 font-display text-5xl font-light italic leading-[1.08] foil-text sm:text-7xl lg:text-8xl ${fading || open ? "hero-gold-sweep" : ""}`}
          >
            Dr. Nivesh{" "}
            <span className="font-script not-italic text-4xl sm:text-6xl lg:text-7xl">&amp;</span>{" "}
            <br className="sm:hidden" />
            Dr. Tanushree
          </h1>
          <p
            data-hero-kicker
            className="mt-3 font-display text-base italic text-gold-soft/85 sm:text-lg"
          >
            cordially invite you to bless their union
          </p>
        </div>

        {/* Arched Royal Portrait Frame */}
        <div
          data-hero-couple
          data-parallax="-4"
          className="relative z-10 my-6 flex min-h-0 w-full flex-1 items-center justify-center px-6"
        >
          <div className="relative h-[42vh] max-h-[26rem] min-h-[16rem] w-auto aspect-[3/4] sm:h-[46vh] sm:max-h-[30rem]">
            <div className="absolute -inset-2 rounded-t-full rounded-b-lg border-[0.5px] border-gold/45" />
            <div
              className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-md border border-gold/75 bg-wine-deep"
              style={{
                boxShadow:
                  "0 28px 60px -18px rgba(0,0,0,0.85), 0 0 40px -10px color-mix(in oklab, var(--gold) 28%, transparent)",
              }}
            >
              <img
                src={coupleHeroImg}
                alt="Dr. Nivesh and Dr. Tanushree smiling at each other"
                className="h-full w-full object-cover object-[50%_18%]"
                style={{ filter: "saturate(0.95) contrast(1.02)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="relative z-10 shrink-0 px-6 pb-10 sm:pb-12">
          <div data-hero-meta>
            <Rule />
          </div>
          <p
            data-hero-meta
            className="mt-4 font-display text-xl font-light tracking-[0.18em] text-gold-soft sm:text-3xl sm:tracking-[0.24em]"
          >
            24th &amp; 25th Jan 2027
          </p>
          <p
            data-hero-meta
            className="smallcaps mt-2.5 !text-[0.6rem] text-gold/75 sm:!text-[0.68rem]"
          >
            Shubharambh Garden · Jaipur
          </p>
        </div>
      </section>

      {/* ---------- Grandparents' Blessings ---------- */}
      <section className="grain relative overflow-hidden bg-wine-deep px-6 py-24 text-center sm:py-28">
        <div className="absolute inset-0 vignette" />
        <Floral
          flip="scaleX(-1)"
          className="absolute right-0 top-0 h-32 w-32 opacity-75 sm:h-48 sm:w-48"
        />
        <div className="relative mx-auto max-w-3xl">
          <Heading kicker="From Blessings of Our Grandparents" title="A Warm Invitation" />
          <div data-reveal className="mt-12">
            <Frame className="glass px-6 py-10 sm:px-12 sm:py-14">
              <p className="mx-auto max-w-xl font-display text-xl italic leading-relaxed text-gold-soft/90 sm:text-2xl">
                &ldquo;With hearts overflowing with gratitude and joy, we warmly invite you and your
                family to shower your love and blessings upon our beloved grandchildren as they
                begin a sacred new chapter together.&rdquo;
              </p>

              <div className="mx-auto my-8 h-[0.5px] w-24 bg-gold/45" />

              <div className="grid gap-8 sm:grid-cols-2 sm:gap-0">
                <div className="px-4 sm:border-r-[0.5px] sm:border-gold/30 sm:pr-8">
                  <p className="smallcaps !text-[0.58rem] text-gold/75">
                    Blessings of the Groom&apos;s Grandparents
                  </p>
                  <p className="mt-3 font-display text-2xl font-light text-gold-soft sm:text-[1.7rem]">
                    Smt. Charan Kaur
                  </p>
                  <p className="font-script text-2xl text-gold/80">&amp;</p>
                  <p className="font-display text-2xl font-light text-gold-soft sm:text-[1.7rem]">
                    Late Shri. Nathi Lal
                  </p>
                </div>

                <div className="px-4 sm:pl-8">
                  <p className="smallcaps !text-[0.58rem] text-gold/75">
                    Blessings of the Bride&apos;s Grandparents
                  </p>
                  <p className="mt-3 font-display text-2xl font-light text-gold-soft sm:text-[1.7rem]">
                    Late Smt. Premwati
                  </p>
                  <p className="font-script text-2xl text-gold/80">&amp;</p>
                  <p className="font-display text-2xl font-light text-gold-soft sm:text-[1.7rem]">
                    Late Shri. Gordhan Ram
                  </p>
                </div>
              </div>

              <p className="mt-9 font-display text-base italic text-gold-soft/70 sm:text-lg">
                Your gracious presence will be the greatest blessing our families could receive.
              </p>
            </Frame>
          </div>
        </div>
      </section>

      {/* ---------- The Couple ---------- */}
      <section className="grain relative overflow-hidden px-6 py-24 text-center sm:py-28">
        <div className="absolute inset-0 vignette" />
        <div className="relative mx-auto max-w-5xl">
          <Heading kicker="The Couple" title="Two hearts, one thread" />
          <p
            data-reveal
            className="mx-auto mt-6 max-w-md font-display text-lg italic text-gold-soft/75"
          >
            Seven vows, seven steps, and a lifetime of grace, laughter, and shared dreams.
          </p>
          <div className="mt-14 grid items-center gap-10 md:grid-cols-[1fr_auto_1fr]">
            {[
              {
                numeral: "I",
                role: "The Groom",
                name: "Dr. Nivesh",
                img: groomSoloImg,
                alt: "Dr. Nivesh portrait",
                pos: "object-[50%_62%]",
                grandparents: "Grandson of Smt. Charan Kaur & Late Shri. Nathi Lal",
                parents: "Son of Dr. Pushpa Nagar & Dr. Rakesh Lal",
              },
              null,
              {
                numeral: "II",
                role: "The Bride",
                name: "Dr. Tanushree",
                img: brideSoloImg,
                alt: "Dr. Tanushree portrait",
                pos: "object-[50%_55%]",
                grandparents: "Granddaughter of Late Smt. Premwati & Late Shri. Gordhan Ram",
                parents: "Daughter of Smt. Kamlesh & Shri. Ram Kumar",
              },
            ].map((c, i) =>
              c ? (
                <div key={c.name} data-reveal>
                  <Frame className="glass px-6 py-8 text-center sm:px-8 sm:py-10">
                    <p className="smallcaps text-gold/75">
                      {c.numeral} — {c.role}
                    </p>
                    <div className="mx-auto mt-6 aspect-[3/4] max-w-[15rem] overflow-hidden rounded-t-full rounded-b-sm border border-gold/55 bg-wine-deep p-1">
                      <img
                        src={c.img}
                        alt={c.alt}
                        loading="lazy"
                        className={`h-full w-full rounded-t-full rounded-b-sm object-cover ${c.pos}`}
                      />
                    </div>
                    <h4 className="mt-6 font-display text-4xl font-light text-gold-soft">
                      {c.name}
                    </h4>
                    <span className="mx-auto mt-4 block h-[0.5px] w-10 bg-gold/60" />
                    <p className="mt-4 font-display text-base italic leading-relaxed text-gold/85">
                      {c.grandparents}
                    </p>
                    <p className="mt-1.5 font-display text-base italic leading-relaxed text-gold-soft/75">
                      {c.parents}
                    </p>
                  </Frame>
                </div>
              ) : (
                <span key={`amp-${i}`} className="font-script text-6xl text-gold/80">
                  &amp;
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ---------- Save the date ---------- */}
      <section className="grain relative overflow-hidden bg-wine-deep px-6 py-24 text-center sm:py-28">
        <div className="absolute inset-0 vignette" />
        <Floral
          flip="scaleY(-1)"
          className="absolute bottom-0 left-0 h-36 w-36 opacity-80 sm:h-52 sm:w-52"
        />
        <div className="relative">
          <Heading kicker="A keepsake for you" title="Save the Date" />
          <div data-reveal className="mx-auto mt-12 w-72 sm:w-80">
            <ScratchHeart />
          </div>
          <p data-reveal className="mt-8 font-display text-base italic text-gold-soft/60">
            Use your fingertip, as you would with gold leaf.
          </p>
        </div>
      </section>

      {/* ---------- Countdown ---------- */}
      <section className="grain relative overflow-hidden pt-24 text-center sm:pt-28">
        <div className="absolute inset-0 vignette" />
        <Chandelier className="-top-6 w-28 opacity-90" />
        <div className="relative px-6 pt-10">
          <Heading kicker="Until forever" title="The Countdown Begins" />
          <div data-reveal className="mx-auto mt-12 max-w-2xl">
            <Countdown />
          </div>
        </div>
        <div className="relative mt-16 h-64 sm:h-[24rem]">
          <img
            src={hero}
            alt="Palace glowing at dusk over a reflecting pool"
            width={1536}
            height={1024}
            loading="lazy"
            data-parallax="6"
            className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
            style={{ filter: "saturate(.65) brightness(.6) sepia(.2)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
      </section>

      {/* ---------- Precious Moments Gallery ---------- */}
      <section className="grain relative overflow-hidden bg-wine-deep px-6 py-24 text-center sm:py-28">
        <div className="absolute inset-0 vignette" />
        <Floral className="absolute left-0 top-0 h-32 w-32 opacity-70 sm:h-48 sm:w-48" />
        <div className="relative mx-auto max-w-4xl">
          <Heading kicker="Precious Moments" title="A Glimpse of Us" />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6">
            {GALLERY_ITEMS.map((item) => (
              <div key={item.src} data-reveal>
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  aria-label={`View photo: ${item.alt}`}
                  className="group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <Frame className="glass overflow-hidden p-1.5 sm:p-2">
                    <div className="relative aspect-[3/4] overflow-hidden bg-wine-deep">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className={`h-full w-full object-cover ${item.pos} transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/70 via-transparent to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-90" />
                      <p className="absolute bottom-3 left-3 right-3 font-display text-sm italic text-gold-soft sm:bottom-4 sm:left-4 sm:text-lg">
                        {item.caption}
                      </p>
                    </div>
                  </Frame>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Events ---------- */}
      <section className="grain relative overflow-hidden px-6 py-24 text-center sm:py-28">
        <div className="absolute inset-0 vignette" />
        <Floral
          flip="scaleX(-1)"
          className="absolute right-0 top-0 h-32 w-32 opacity-80 sm:h-48 sm:w-48"
        />
        <div className="relative mx-auto max-w-2xl">
          <Heading kicker="The Programme" title="Wedding Events" />

          {/* Day 1 */}
          <div className="mt-14">
            <div data-reveal className="mb-6">
              <p className="smallcaps text-gold">Day One</p>
              <p className="mt-1 font-display text-3xl font-light italic text-gold-soft">
                Sunday, 24th January 2027
              </p>
            </div>
            <div className="space-y-5">
              {DAY_ONE_EVENTS.map((e) => (
                <EventCard key={e.t} numeral={e.n} title={e.t} time={e.s} note={e.note} />
              ))}
            </div>
          </div>

          {/* Day 2 */}
          <div className="mt-16">
            <div data-reveal className="mb-6">
              <p className="smallcaps text-gold">Day Two</p>
              <p className="mt-1 font-display text-3xl font-light italic text-gold-soft">
                Monday, 25th January 2027
              </p>
            </div>
            <div className="space-y-5">
              {DAY_TWO_EVENTS.map((e) => (
                <EventCard key={e.t} numeral={e.n} title={e.t} time={e.s} note={e.note} />
              ))}
            </div>
          </div>

          {/* Venue */}
          <div data-reveal className="mt-16">
            <Frame className="glass px-6 py-9 text-center sm:px-10">
              <p className="smallcaps text-gold/80">The Venue</p>
              <h4 className="mt-3 font-display text-3xl font-light italic text-gold-soft sm:text-4xl">
                Shubharambh Garden
              </h4>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gold-soft/75 sm:text-base">
                Mahal Road, Sitapura Industrial Area, Sitapura,
                <br />
                Jaipur, Rajasthan 302022
              </p>
              <a
                href={MAPS}
                target="_blank"
                rel="noreferrer"
                className="premium-link smallcaps mt-6 inline-block text-gold/85 transition-colors hover:text-gold-soft"
              >
                Open in Google Maps →
              </a>
            </Frame>
          </div>
        </div>
      </section>

      {/* ---------- RSVP & Family Blessings ---------- */}
      <section className="grain relative overflow-hidden text-center">
        <img
          src={hero}
          alt=""
          aria-hidden
          width={1536}
          height={1024}
          loading="lazy"
          data-parallax="8"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          style={{ filter: "saturate(.65) brightness(.48) sepia(.2)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background/90" />
        <div className="absolute inset-0 vignette" />
        <Chandelier className="-top-6 w-28" />
        <Floral
          flip="scale(-1,-1)"
          className="absolute bottom-0 right-0 h-36 w-36 opacity-85 sm:h-52 sm:w-52"
        />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-36 sm:pb-28">
          <p data-reveal className="smallcaps text-gold/80">
            RSVP · With Best Compliments
          </p>
          <h3
            data-reveal
            className="mt-4 font-display text-5xl font-light italic leading-tight foil-text sm:text-6xl"
          >
            Awaiting Your
            <br />
            Gracious Presence
          </h3>
          <div data-reveal>
            <Rule className="mt-6" />
          </div>
          <p data-reveal className="mt-5 max-w-lg font-display text-lg italic text-gold-soft/80">
            With the warmth of both families, we look forward to welcoming you with love and
            celebrating together.
          </p>

          <div data-reveal className="mt-12 w-full">
            <Frame className="glass px-6 py-10 sm:px-10 sm:py-12">
              <div className="grid gap-12 md:grid-cols-2 md:gap-10">
                <div className="md:border-r-[0.5px] md:border-gold/25 md:pr-8">
                  <RsvpSide {...GROOM_RSVP} />
                </div>
                <div className="border-t-[0.5px] border-gold/25 pt-10 md:border-t-0 md:pl-2 md:pt-0">
                  <RsvpSide {...BRIDE_RSVP} />
                </div>
              </div>
            </Frame>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4">
            <a
              data-reveal
              href={MAPS}
              target="_blank"
              rel="noreferrer"
              className="premium-action foil-fill smallcaps inline-flex items-center gap-3 rounded-full px-10 py-4 !text-[0.72rem] text-primary"
            >
              Directions{" "}
              <span aria-hidden className="font-display text-base normal-case tracking-normal">
                →
              </span>
            </a>
            <a
              data-reveal
              href={CAL}
              target="_blank"
              rel="noreferrer"
              className="premium-link smallcaps mt-2 text-gold/75 transition-colors hover:text-gold"
            >
              Add to calendar
            </a>
          </div>

          <div data-reveal className="mt-16 max-w-xl">
            <p className="smallcaps !text-[0.58rem] text-gold/70">With blessings &amp; love</p>
            <p className="mt-2 font-display text-lg italic leading-relaxed text-gold-soft/80">
              Smt. Charan Kaur &amp; Late Shri. Nathi Lal
              <br />
              Late Smt. Premwati &amp; Late Shri. Gordhan Ram
            </p>
            <p className="mt-5 font-script text-4xl text-gold/90 sm:text-5xl">
              Dr. Nivesh &amp; Dr. Tanushree
            </p>
            <p className="mt-6 text-xs tracking-wider text-gold/55">
              ♪ Tuu — Harrdy Sandhu (starts at 1:18)
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Gallery Lightbox ---------- */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-sm border border-gold/50 bg-wine-deep p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-wine-deep/85 text-gold-soft transition-colors hover:border-gold hover:bg-wine-deep"
            >
              ✕
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[80vh] w-auto max-w-full object-contain"
            />
            <p className="py-3 text-center font-display text-lg italic text-gold-soft">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
