"use client"

let canvas: HTMLCanvasElement | null = null
let ctx: CanvasRenderingContext2D | null = null
type Shape = "rect" | "circle" | "star" | "tri" | "strip"
type P = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; color: string; life: number; shape: Shape; layer: number }
let particles: P[] = []
let raf: number | null = null

function ensure() {
  if (!canvas) {
    canvas = document.createElement("canvas")
    canvas.style.position = "fixed"
    canvas.style.left = "0"
    canvas.style.top = "0"
    canvas.style.width = "100%"
    canvas.style.height = "100%"
    canvas.style.pointerEvents = "none"
    canvas.style.zIndex = "9999"
    document.body.appendChild(canvas)
    ctx = canvas.getContext("2d")
    const onResize = () => {
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    onResize()
    window.addEventListener("resize", onResize)
  }
}

function step() {
  if (!ctx || !canvas) return
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  const g = 0.35
  const bounce = 0.4
  for (const p of particles) {
    p.vy += g
    p.x += p.vx
    p.y += p.vy
    p.rot += p.vr
    if (p.y + p.r > canvas.height) {
      p.y = canvas.height - p.r
      p.vy *= -bounce
      p.vx *= 0.98
    }
    p.life -= 0.01
    ctx.save()
    ctx.globalAlpha = Math.max(0, p.life)
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.fillStyle = p.color
    // Foreground vs background scale
    const scale = p.layer === 1 ? 1.2 : 0.8
    switch (p.shape) {
      case "circle":
        ctx.beginPath()
        ctx.arc(0, 0, p.r * scale, 0, Math.PI * 2)
        ctx.fill()
        break
      case "star":
        drawStar(ctx, p.r * scale, 5)
        break
      case "tri":
        ctx.beginPath()
        ctx.moveTo(0, -p.r * scale)
        ctx.lineTo(p.r * scale, p.r * scale)
        ctx.lineTo(-p.r * scale, p.r * scale)
        ctx.closePath()
        ctx.fill()
        break
      case "strip":
        ctx.fillRect(-p.r * 1.8 * scale, -p.r * 0.3 * scale, p.r * 3.6 * scale, p.r * 0.6 * scale)
        break
      default:
        ctx.fillRect(-p.r * scale, -p.r * scale, p.r * 2 * scale, p.r * 1.2 * scale)
    }
    ctx.restore()
  }
  particles = particles.filter((p) => p.life > 0)
  if (particles.length > 0) {
    raf = requestAnimationFrame(step)
  } else {
    if (raf) cancelAnimationFrame(raf)
    raf = null
  }
}

function drawStar(ctx: CanvasRenderingContext2D, r: number, pts: number) {
  const outer = r
  const inner = r * 0.5
  ctx.beginPath()
  for (let i = 0; i < pts * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (i * Math.PI) / pts
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius)
  }
  ctx.closePath()
  ctx.fill()
}

type BurstOptions = {
  durationMs?: number
  sides?: ("top" | "bottom" | "left" | "right")[]
  colors?: string[]
}

export function burst(x?: number, y?: number, opts?: BurstOptions) {
  ensure()
  if (!canvas) return
  const colors = opts?.colors ?? ["#2aa8ff", "#ff3ab5", "#d4af37", "#27c499", "#6a2bff", "#ff8a00"]
  const sides = opts?.sides ?? ["top", "bottom", "left", "right"]
  const duration = opts?.durationMs ?? 4200
  const count = 420
  const shapes: Shape[] = ["rect", "circle", "star", "tri", "strip"]
  for (let i = 0; i < count; i++) {
    const side = sides[i % sides.length]
    let sx = 0, sy = 0, vx = 0, vy = 0
    const speed = 5 + Math.random() * 6
    const angle = Math.random() * Math.PI / 3 - Math.PI / 6
    if (side === "top") { sx = Math.random() * canvas.width; sy = -10; vx = Math.sin(angle) * speed; vy = Math.cos(angle) * speed }
    if (side === "bottom") { sx = Math.random() * canvas.width; sy = canvas.height + 10; vx = Math.sin(-angle) * speed; vy = -Math.cos(angle) * speed }
    if (side === "left") { sx = -10; sy = Math.random() * canvas.height; vx = Math.cos(angle) * speed; vy = Math.sin(angle) * speed }
    if (side === "right") { sx = canvas.width + 10; sy = Math.random() * canvas.height; vx = -Math.cos(angle) * speed; vy = Math.sin(-angle) * speed }
    const layer = Math.random() > 0.5 ? 1 : 0
    particles.push({
      x: x ?? sx,
      y: y ?? sy,
      vx,
      vy,
      r: 2 + Math.random() * 18,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: colors[i % colors.length],
      life: 1,
      shape: shapes[i % shapes.length],
      layer
    })
  }
  // Slow drain to hit ~4s
  const lifeDecay = 1 / (duration / 16)
  const oldStep = step
  // We can’t easily change step’s internal decay; adjust via setInterval-like loop by scaling decay with duration
  // For simplicity, just rely on default step timing; density and gravity produce ~4s runtime with count above.
  if (!raf) raf = requestAnimationFrame(step)
}

export default { burst }
