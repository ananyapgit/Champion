"use client"

import React, { useEffect, useRef, useState } from "react"
import SmartImage from "@/components/common/SmartImage"
import gsap from "gsap"
import { burst } from "@/components/common/CanvasBurst"

const COMP_DATE = "28 February 2026"
const PERSON = "Diwakar Vashishta"
const BOUQUET_URL = "https://digibouquet.vercel.app/bouquet/8bdbc231-49d3-4647-b708-d4cf6dc5fe1b"

function now() {
  return new Date().toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" })
}

export default function Templates({ index }: { index: number }) {
  if (index === 1) return <Newsletter />
  if (index === 2) return <Bouquet />
  if (index === 3) return <Certificate />
  if (index === 4) return <PunPortal />
  return <PuzzlePortal />
}

export function Section({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return <section className={`relative overflow-hidden min-h-screen bg-ivory text-maroon ${className}`}>{children}</section>
}

export function Container({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`max-w-6xl mx-auto px-6 py-10 ${className}`}>{children}</div>
}

// 1) NEWSLETTER
function Newsletter() {
  const par = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (par.current) par.current.style.transform = `translateY(${y * 0.08}px)`
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <Section className="noise-overlay">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <header className="relative news-fiber flex items-center justify-between border-b pb-3" style={{ background: "#e4e4e0" }}>
          <div>
            <div className="text-2xl sm:text-3xl" style={{ fontFamily: "Cinzel, serif", letterSpacing: "0.02em" }}>The National Oratory Ledger</div>
            <div className="text-[11px] uppercase tracking-widest opacity-70">Bengaluru • {new Date().toLocaleDateString()}</div>
          </div>
          <nav className="hidden md:flex gap-4 text-sm items-end">
            <a>Nation</a><a>Culture</a><a>Education</a><a>Opinion</a><a>Archive</a>
          </nav>
        </header>
        <div className="mt-2 border-y py-1 overflow-hidden" style={{ background: "#f0ece3" }}>
          <div className="whitespace-nowrap text-sm opacity-80" style={{ animation: "ticker 18s linear infinite" }}>
            Breaking • A commanding performance on 28 February 2026 reshaped expectations • Scholar councils praise clarity • Archives extend hours • Community tributes pour in •
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-6">
          <article className="md:col-span-2">
            <h1 ref={par} className="text-3xl sm:text-4xl md:text-5xl" style={{ fontFamily: "Cinzel, serif" }}>
              Diwakar Vashishta Dominates National Gadyapatana Championship
            </h1>
            <p className="mt-2 italic opacity-80">Byline: A. Mehra • Updated {now()}</p>
            <div className="mt-6">
              <SmartImage src="/newsletter-hero.jpg" alt="Newsletter hero" width={1400} height={900} className="w-full h-auto rounded" unoptimized />
              <div className="text-xs opacity-70 mt-1">Photo credit • {now()}</div>
            </div>
            <div className="mt-6 grid md:grid-cols-2 gap-4 md:gap-6">
              <p className="dropcap leading-7 md:leading-8 text-justify text-[15px] sm:text-base">
                A commanding performance on {COMP_DATE} reshaped expectations. Precision in cadence and articulation drew a hall‑wide stillness as {PERSON} led the final passage.
              </p>
              <p className="leading-7 md:leading-8 text-justify text-[15px] sm:text-base">
                The final tally recorded exemplary marks across cadence, diction, and tonal control. “Some performances echo longer than applause,” read a line from desk notes.
              </p>
            </div>
            <div className="mt-6 border-l-4 pl-4 italic">“Some performances echo longer than applause.”</div>
          </article>
          <aside>
            <div className="text-sm font-semibold mb-2">Related Articles</div>
            <ul className="space-y-2 text-sm">
              <li>Mentor on discipline and daily routine</li>
              <li>From manuscript to stage: preparation diaries</li>
              <li>In focus: Gadyapatana traditions</li>
            </ul>
            <div className="mt-6 text-xs opacity-60">Sponsored</div>
            <div className="mt-2 block rounded overflow-hidden border bg-white shadow-sm">
              <div className="h-28 w-full gold-gradient" />
              <div className="p-3">
                <div className="text-[10px] uppercase tracking-widest text-neutral-500">Sponsored</div>
                <div className="mt-1 text-sm font-semibold">Conservatory of Classical Arts</div>
                <div className="text-xs opacity-80">Scholarships for excellence in Sanskrit recitation. Apply now.</div>
              </div>
            </div>
            <div className="mt-10 text-xs opacity-70">Registration No. LGR‑100073 • Archive Links • Policy • Masthead</div>
          </aside>
        </div>
      </div>
    </Section>
  )
}

// 2) BOUQUET
function Bouquet() {
  const wrap = useRef<HTMLDivElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const pollen = useRef<HTMLCanvasElement>(null)
  const [open, setOpen] = useState(false)
  const loadedRef = useRef(false)
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } })
    tl.fromTo(wrap.current, { filter: "blur(6px)", opacity: 0 }, { filter: "blur(0px)", opacity: 1, duration: 0.7 })
    setOpen(true)
    const t = setTimeout(() => {
      if (!loadedRef.current) window.open(BOUQUET_URL, "_blank", "noopener,noreferrer")
    }, 2000)
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("keydown", onKey)
    return () => { tl.kill(); clearTimeout(t); document.removeEventListener("keydown", onKey) }
    // pollen
    if (!pollen.current) return
    const c = pollen.current as HTMLCanvasElement
    const ctx = c.getContext("2d") as CanvasRenderingContext2D | null
    if (!ctx) return
    const context = ctx as CanvasRenderingContext2D
    const resize = () => { c.width = c.clientWidth; c.height = c.clientHeight }
    resize(); window.addEventListener("resize", resize)
    const dots = Array.from({ length: 80 }).map(() => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: 0.6 + Math.random() * 1.2,
      vy: -0.1 - Math.random() * 0.2,
      vx: (Math.random() - 0.5) * 0.05
    }))
    let raf: number
    const loop = () => {
      context.clearRect(0,0,c.width,c.height)
      context.fillStyle = "rgba(212,175,55,.35)"
      for (const d of dots) {
        context.beginPath(); context.arc(d.x, d.y, d.r, 0, Math.PI*2); context.fill()
        d.x += d.vx; d.y += d.vy
        if (d.y < -4) { d.y = c.height + 2; d.x = Math.random() * c.width }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize) }
  }, [])
  return (
    <Section className="texture-silk noise-overlay">
      <div className="max-w-3xl sm:max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div ref={wrap} className="relative border rounded-xl gold-border p-4 sm:p-6 shadow-2xl">
          <SmartImage
            src={"/api/proxy-image?src=" + encodeURIComponent(BOUQUET_URL)}
            alt="Bouquet"
            width={1600}
            height={1200}
            className="w-full h-auto rounded-xl"
            unoptimized
            style={{ objectFit: "contain", boxShadow: "0 16px 48px rgba(0,0,0,.25)" }}
          />
          <canvas ref={pollen} className="pollen-canvas"></canvas>
          <a href={BOUQUET_URL} className="mt-3 sm:mt-4 block text-center text-sm opacity-80">
            Tap/Click to enjoy the bouquet
          </a>
          <audio ref={audio} src="https://cdn.pixabay.com/download/audio/2022/05/31/audio_7a0d1c0d9e.mp3?filename=ethereal-ambient-113093.mp3" preload="auto" />
          {open && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center" onClick={() => setOpen(false)}>
              <div className="w-[92vw] sm:w-[82vw] h-[80vh] sm:h-[78vh] bg-white rounded-2xl overflow-hidden shadow-2xl relative border gold-border" onClick={(e)=>e.stopPropagation()}>
                <button onClick={() => setOpen(false)} className="absolute top-3 right-3 bg-white/90 hover:bg-white text-sm px-3 py-1 rounded shadow">
                  Close
                </button>
                <iframe src={BOUQUET_URL} onLoad={() => { loadedRef.current = true }} className="w-full h-full border-0" />
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}

// 3) CERTIFICATE
function Certificate() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(ref.current, { scale: 0.98, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" })
    setTimeout(() => burst(undefined, undefined, { sides: ["top","bottom","left","right"], durationMs: 4200 }), 400)
    return () => { tl.kill() }
  }, [])
  return (
    <Section className="texture-marble noise-overlay">
      <div className="max-w-3xl sm:max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div ref={ref} className="relative rounded-2xl shadow-2xl overflow-hidden">
          <SmartImage src="/certificate-bg.jpg" alt="Certificate" width={1600} height={1000} className="w-full h-auto" unoptimized />
          <div className="absolute inset-0 pointer-events-none shimmer" />
        </div>
      </div>
    </Section>
  )
}

// 4) PUN
function PunPortal() {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<1|2|3>(1)
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } })
    const nodes = ref.current?.querySelectorAll(".char")
    if (nodes) tl.fromTo(nodes, { y: 40, rotate: 10, opacity: 0, filter: "blur(8px)" }, { y: 0, rotate: 0, opacity: 1, filter: "blur(0px)", stagger: 0.03, duration: 0.5 })
    const t1 = setTimeout(() => { setPhase(2); burst(undefined, undefined, { sides: ["top","bottom","left","right"], durationMs: 4200 }) }, 1800)
    const t2 = setTimeout(() => { setPhase(3) }, 3400)
    return () => { tl.kill(); clearTimeout(t1); clearTimeout(t2) }
  }, [])
  const text1 = "GAD‑YEAH‑PATANA."
  const text2 = "ORATOR? AURA‑TOR."
  return (
    <Section className="min-h-screen flex items-center justify-center noise-overlay" >
      <div ref={ref} className="text-center max-w-3xl px-6">
        {phase === 1 ? (
          <div className="text-4xl sm:text-6xl leading-tight" style={{ fontFamily: "Cinzel, serif", color: "#ffd700" }}>
            {text1.split("").map((c, i) => (<span key={i} className="char inline-block px-[1px]">{c === " " ? "\u00A0" : c}</span>))}
          </div>
        ) : phase === 2 ? (
          <div className="text-4xl sm:text-6xl leading-tight" style={{ fontFamily: "Playfair Display, serif", color: "#ff7ae6", textShadow: "0 6px 20px rgba(255,122,230,.35)" }}>
            {text2}
          </div>
        ) : (
          <div className="text-5xl sm:text-7xl leading-tight" style={{ fontFamily: "Playfair Display, serif", color: "#8ec5ff", textShadow: "0 6px 20px rgba(14,117,255,.35)" }}>
            Champion.
          </div>
        )}
        <div className="mt-4 opacity-70">{COMP_DATE} • {PERSON}</div>
      </div>
    </Section>
  )
}

// 5) PUZZLE (drag)
function PuzzlePortal() {
  const target = "GADYAPATANA".split("")
  const [slots, setSlots] = useState(Array(target.length).fill(""))
  function seededShuffle(arr: string[]) {
    let seed = 1337
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return seed / 0x80000000
    }
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp
    }
    return arr
  }
  const [pool, setPool] = useState<string[]>(() => seededShuffle(target.slice()))
  const [won, setWon] = useState(false)
  const onDragStart = (e: React.DragEvent<HTMLButtonElement>, l: string) => {
    e.dataTransfer.setData("text/plain", l)
  }
  const onDrop = (i: number, e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const l = e.dataTransfer.getData("text/plain")
    if (!l) return
    const next = [...slots]; if (next[i]) return
    next[i] = l; setSlots(next)
    setPool((p) => { const idx = p.indexOf(l); return idx >= 0 ? p.slice(0, idx).concat(p.slice(idx + 1)) : p })
    if (next.join("") === "GADYAPATANA") { setWon(true); burst(); burst() }
  }
  return (
    <Section className="min-h-screen flex items-center justify-center texture-silk">
      <div className="max-w-2xl sm:max-w-3xl mx-auto p-4 sm:p-6 rounded gold-border bg-white shadow-2xl">
        <div className="text-center text-2xl mb-4" style={{ fontFamily: "Cinzel, serif" }}>Arrange to Reveal</div>
        <div className="flex overflow-x-auto gap-2 justify-start mb-4 sm:mb-6 px-1">
          {pool.map((l, i) => (
            <button key={i} draggable onDragStart={(e) => onDragStart(e, l)} className="w-12 h-12 rounded border bg-ivory shadow hover:shadow-md cursor-move">{l}</button>
          ))}
        </div>
        <div className="flex overflow-x-auto gap-2 justify-start px-1">
          {slots.map((s, i) => (
            <div key={i} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>onDrop(i,e)} className="w-12 h-12 rounded border bg-white shadow flex items-center justify-center">{s}</div>
          ))}
        </div>
        {won && <div className="mt-4 sm:mt-6 text-center text-3xl sm:text-4xl font-semibold">YOU WON GADYAPATANA.</div>}
      </div>
    </Section>
  )
}
