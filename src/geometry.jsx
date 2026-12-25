import { useEffect, useRef, useState } from 'react'

const ORANGE = '#f34300'
const BLUE = '#0048a3'
const GREEN = '#007b35'
const WHITE = '#ffffff'
const INK = '#050505'

function circlePoints(cx, cy, r, n = 28) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
  })
}

function rectPoints(x, y, w, h, n = 28) {
  const pts = []
  const per = n / 4
  for (let i = 0; i < per; i += 1) pts.push([x + (w * i) / per, y])
  for (let i = 0; i < per; i += 1) pts.push([x + w, y + (h * i) / per])
  for (let i = 0; i < per; i += 1) pts.push([x + w - (w * i) / per, y + h])
  for (let i = 0; i < per; i += 1) pts.push([x, y + h - (h * i) / per])
  return pts
}

function sectorPoints() {
  const raw = [
    [453, 267], [448, 297], [444, 327], [443, 357], [446, 387], [452, 417],
    [462, 447], [475, 477], [492, 507], [515, 537], [545, 567], [586, 597],
    [653, 627], [713, 639], [768, 639], [828, 627], [877, 607], [923, 577],
    [956, 547], [988, 507], [1006, 477], [1019, 447], [1025, 427], [978, 407],
    [903, 387], [829, 367], [754, 347], [679, 327], [604, 307], [530, 287],
  ]
  return Array.from({ length: 28 }, (_, i) => raw[Math.round((i * (raw.length - 1)) / 27)])
}

function tri(a, b, c) {
  return [a, b, c]
}

const HOME_BLOB = sectorPoints()

export const SCENES = {
  top: {
    burst: { x: 221, y: 151, s: 1.72, o: 1 },
    block: { pts: rectPoints(20, 221, 417, 417), fill: ORANGE },
    triA: { pts: tri([20, 407], [20, 638], [248, 638]), fill: BLUE },
    triB: { pts: tri([296, 430], [412, 638], [180, 638]), fill: WHITE },
    blob: { pts: HOME_BLOB, fill: BLUE },
    c1: { cx: 77, cy: 580, r: 30, fill: GREEN },
    c2: { cx: 334, cy: 600, r: 29, fill: BLUE },
    c3: { cx: 655, cy: 520, r: 102, fill: ORANGE },
    c4: { cx: 858, cy: 500, r: 102, fill: GREEN },
    d1: { cx: 628, cy: 588, r: 29, fill: WHITE },
    d2: { cx: 858, cy: 572, r: 24, fill: WHITE },
  },
  about: {
    burst: { x: 860, y: 92, s: 0.92, o: 1 },
    block: { pts: circlePoints(860, 250, 118), fill: ORANGE },
    triA: { pts: tri([760, 430], [860, 250], [960, 430]), fill: BLUE },
    triB: { pts: tri([800, 520], [920, 520], [860, 400]), fill: WHITE },
    blob: { pts: circlePoints(900, 470, 150), fill: GREEN },
    c1: { cx: 760, cy: 560, r: 42, fill: BLUE },
    c2: { cx: 980, cy: 210, r: 36, fill: WHITE },
    c3: { cx: 980, cy: 560, r: 54, fill: ORANGE },
    c4: { cx: 760, cy: 180, r: 28, fill: GREEN },
    d1: { cx: 900, cy: 470, r: 22, fill: WHITE },
    d2: { cx: 980, cy: 560, r: 16, fill: WHITE },
  },
  projects: {
    burst: { x: 900, y: 78, s: 0.42, o: 0.9 },
    block: { pts: rectPoints(820, 40, 90, 90), fill: BLUE },
    triA: { pts: tri([820, 130], [910, 130], [865, 188]), fill: ORANGE },
    triB: { pts: tri([930, 70], [1010, 70], [970, 130]), fill: WHITE },
    blob: { pts: circlePoints(960, 175, 34), fill: GREEN },
    c1: { cx: 800, cy: 175, r: 16, fill: ORANGE },
    c2: { cx: 1010, cy: 175, r: 14, fill: BLUE },
    c3: { cx: 865, cy: 85, r: 18, fill: ORANGE },
    c4: { cx: 1000, cy: 48, r: 12, fill: GREEN },
    d1: { cx: 960, cy: 175, r: 8, fill: WHITE },
    d2: { cx: 1000, cy: 48, r: 5, fill: WHITE },
  },
  work: {
    burst: { x: 780, y: 92, s: 0.92, o: 1 },
    block: { pts: rectPoints(80, 390, 420, 180), fill: ORANGE },
    triA: { pts: tri([80, 250], [250, 390], [80, 390]), fill: BLUE },
    triB: { pts: tri([280, 250], [560, 250], [420, 390]), fill: WHITE },
    blob: { pts: rectPoints(520, 120, 420, 250), fill: BLUE },
    c1: { cx: 620, cy: 190, r: 52, fill: ORANGE },
    c2: { cx: 860, cy: 300, r: 52, fill: GREEN },
    c3: { cx: 560, cy: 300, r: 58, fill: GREEN },
    c4: { cx: 900, cy: 170, r: 40, fill: BLUE },
    d1: { cx: 560, cy: 300, r: 16, fill: WHITE },
    d2: { cx: 860, cy: 300, r: 16, fill: WHITE },
  },
  cases: {
    burst: { x: 820, y: 86, s: 0.95, o: 1 },
    block: { pts: circlePoints(280, 230, 130), fill: GREEN },
    triA: { pts: tri([120, 430], [300, 230], [480, 430]), fill: ORANGE },
    triB: { pts: tri([180, 590], [460, 590], [320, 430]), fill: WHITE },
    blob: { pts: circlePoints(720, 430, 170), fill: BLUE },
    c1: { cx: 560, cy: 500, r: 62, fill: ORANGE },
    c2: { cx: 880, cy: 500, r: 62, fill: GREEN },
    c3: { cx: 900, cy: 220, r: 46, fill: ORANGE },
    c4: { cx: 160, cy: 170, r: 38, fill: BLUE },
    d1: { cx: 560, cy: 500, r: 18, fill: WHITE },
    d2: { cx: 880, cy: 500, r: 18, fill: WHITE },
  },
  skills: {
    burst: { x: 800, y: 88, s: 0.82, o: 0.95 },
    block: { pts: circlePoints(240, 230, 120), fill: ORANGE },
    triA: { pts: tri([430, 160], [700, 160], [565, 340]), fill: BLUE },
    triB: { pts: tri([220, 430], [500, 430], [360, 280]), fill: WHITE },
    blob: { pts: circlePoints(700, 430, 160), fill: GREEN },
    c1: { cx: 220, cy: 520, r: 78, fill: BLUE },
    c2: { cx: 900, cy: 530, r: 64, fill: ORANGE },
    c3: { cx: 560, cy: 560, r: 40, fill: WHITE },
    c4: { cx: 900, cy: 280, r: 40, fill: ORANGE },
    d1: { cx: 220, cy: 520, r: 20, fill: WHITE },
    d2: { cx: 900, cy: 530, r: 16, fill: WHITE },
  },
  edu: {
    burst: { x: 870, y: 78, s: 0.7, o: 1 },
    block: { pts: rectPoints(740, 140, 260, 160), fill: GREEN },
    triA: { pts: tri([740, 300], [1000, 300], [870, 430]), fill: BLUE },
    triB: { pts: tri([790, 500], [950, 500], [870, 390]), fill: WHITE },
    blob: { pts: circlePoints(870, 540, 78), fill: ORANGE },
    c1: { cx: 780, cy: 200, r: 28, fill: ORANGE },
    c2: { cx: 960, cy: 200, r: 28, fill: BLUE },
    c3: { cx: 740, cy: 540, r: 28, fill: BLUE },
    c4: { cx: 1000, cy: 540, r: 24, fill: GREEN },
    d1: { cx: 870, cy: 540, r: 16, fill: WHITE },
    d2: { cx: 1000, cy: 540, r: 10, fill: WHITE },
  },
  contact: {
    burst: { x: 800, y: 92, s: 1.05, o: 1 },
    block: { pts: circlePoints(280, 250, 140), fill: ORANGE },
    triA: { pts: tri([140, 460], [280, 250], [420, 460]), fill: BLUE },
    triB: { pts: tri([220, 590], [400, 590], [310, 460]), fill: WHITE },
    blob: { pts: circlePoints(720, 430, 180), fill: BLUE },
    c1: { cx: 540, cy: 500, r: 78, fill: ORANGE },
    c2: { cx: 880, cy: 500, r: 78, fill: GREEN },
    c3: { cx: 280, cy: 250, r: 40, fill: GREEN },
    c4: { cx: 920, cy: 210, r: 44, fill: WHITE },
    d1: { cx: 540, cy: 528, r: 20, fill: WHITE },
    d2: { cx: 880, cy: 528, r: 20, fill: WHITE },
  },
}

function parseColor(color) {
  if (color.startsWith('#')) {
    const n = color.slice(1)
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)]
  }
  const m = color.match(/(\d+)\D+(\d+)\D+(\d+)/)
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [0, 0, 0]
}

function mixColor(a, b, t) {
  if (t <= 0) return a
  if (t >= 1) return b
  const A = parseColor(a)
  const B = parseColor(b)
  const rgb = A.map((v, i) => Math.round(v + (B[i] - v) * t))
  return `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`
}

function mix(a, b, t) {
  if (typeof a === 'number') return a + (b - a) * t
  if (typeof a === 'string') return mixColor(a, b, t)
  if (Array.isArray(a)) return a.map((v, i) => mix(v, b[i], t))
  const out = {}
  for (const key of Object.keys(a)) out[key] = mix(a[key], b[key], t)
  return out
}

function easeInOut(t) {
  // cubic-bezier(0.77, 0, 0.175, 1)
  const cx = 3 * 0.77
  const bx = 3 * (0.175 - 0.77) - cx
  const ax = 1 - cx - bx
  const cy = 3 * 0
  const by = 3 * (1 - 0) - cy
  const ay = 1 - cy - by
  const sampleX = (u) => ((ax * u + bx) * u + cx) * u
  const sampleY = (u) => ((ay * u + by) * u + cy) * u
  let u = t
  for (let i = 0; i < 6; i += 1) {
    const x = sampleX(u) - t
    const dx = (3 * ax * u + 2 * bx) * u + cx
    if (Math.abs(dx) < 1e-5) break
    u -= x / dx
  }
  return sampleY(Math.min(1, Math.max(0, u)))
}

function pointsAttr(pts) {
  return pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
}

const PALETTE = [ORANGE, BLUE, GREEN, WHITE]

function hashKey(key) {
  let h = 2166136261
  for (let i = 0; i < key.length; i += 1) h = Math.imul(h ^ key.charCodeAt(i), 16777619)
  return h >>> 0
}

function shiftPts(pts, dx, dy) {
  return pts.map(([x, y]) => [
    Math.min(1020, Math.max(20, x + dx)),
    Math.min(630, Math.max(20, y + dy)),
  ])
}

function paint(fill, step) {
  const i = Math.max(0, PALETTE.indexOf(fill))
  return PALETTE[(i + step) % PALETTE.length]
}

const PROJECT_OPEN = {
  burst: { x: 800, y: 92, s: 0.9, o: 1 },
  block: { pts: rectPoints(90, 150, 280, 220), fill: ORANGE },
  triA: { pts: tri([90, 390], [250, 560], [90, 560]), fill: BLUE },
  triB: { pts: tri([280, 390], [560, 390], [420, 560]), fill: WHITE },
  blob: { pts: circlePoints(720, 360, 170), fill: GREEN },
  c1: { cx: 560, cy: 180, r: 54, fill: BLUE },
  c2: { cx: 900, cy: 200, r: 48, fill: ORANGE },
  c3: { cx: 620, cy: 520, r: 62, fill: ORANGE },
  c4: { cx: 900, cy: 530, r: 50, fill: BLUE },
  d1: { cx: 720, cy: 360, r: 22, fill: WHITE },
  d2: { cx: 900, cy: 530, r: 14, fill: WHITE },
}

export function sceneFor(slide, openId) {
  const base = slide === 'projects' && openId ? PROJECT_OPEN : (SCENES[slide] || SCENES.top)
  if (!openId) return base
  const h = hashKey(`${slide}:${openId}`)
  const dx = (h % 73) - 36
  const dy = ((h >> 7) % 73) - 36
  const step = 1 + ((h >> 14) % 3)
  const scale = 0.86 + ((h >> 4) % 28) / 100
  return {
    burst: {
      x: Math.min(1000, Math.max(40, base.burst.x + dx)),
      y: Math.min(610, Math.max(40, base.burst.y + dy * 0.7)),
      s: base.burst.s * scale,
      o: base.burst.o,
    },
    block: { pts: shiftPts(base.block.pts, dx, dy), fill: paint(base.block.fill, step) },
    triA: { pts: shiftPts(base.triA.pts, -dy * 0.4, dx * 0.35), fill: paint(base.triA.fill, step) },
    triB: { pts: shiftPts(base.triB.pts, dy * 0.3, -dx * 0.3), fill: paint(base.triB.fill, step + 1) },
    blob: { pts: shiftPts(base.blob.pts, dx * 0.6, -dy * 0.5), fill: paint(base.blob.fill, step) },
    c1: { cx: base.c1.cx + dx * 0.5, cy: base.c1.cy + dy * 0.4, r: Math.max(8, base.c1.r * scale), fill: paint(base.c1.fill, step) },
    c2: { cx: base.c2.cx - dx * 0.4, cy: base.c2.cy + dy * 0.5, r: Math.max(8, base.c2.r * (1.12 - (scale - 0.86))), fill: paint(base.c2.fill, step) },
    c3: { cx: base.c3.cx + dy * 0.35, cy: base.c3.cy - dx * 0.3, r: Math.max(8, base.c3.r * scale), fill: paint(base.c3.fill, step + 1) },
    c4: { cx: base.c4.cx - dy * 0.3, cy: base.c4.cy + dx * 0.25, r: Math.max(8, base.c4.r), fill: paint(base.c4.fill, step) },
    d1: { ...base.d1, cx: base.d1.cx + dx * 0.4, cy: base.d1.cy + dy * 0.3 },
    d2: { ...base.d2, cx: base.d2.cx - dx * 0.3, cy: base.d2.cy - dy * 0.25 },
  }
}

export function useMorph(sceneKey, target, reduce) {
  const [scene, setScene] = useState(target)
  const current = useRef(target)
  const frame = useRef(0)

  useEffect(() => {
    if (reduce) {
      current.current = target
      setScene(target)
      return undefined
    }
    const from = current.current
    const start = performance.now()
    const duration = 560
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const next = mix(from, target, easeInOut(t))
      current.current = next
      setScene(next)
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [sceneKey, reduce])

  return scene
}

function Burst({ x, y, s, o }) {
  const rays = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2
    return (
      <line
        key={i}
        x1={60 + Math.cos(a) * 18}
        y1={60 + Math.sin(a) * 18}
        x2={60 + Math.cos(a) * 56}
        y2={60 + Math.sin(a) * 56}
      />
    )
  })
  return (
    <g transform={`translate(${x - 60 * s} ${y - 60 * s}) scale(${s})`} opacity={o}>
      <g className="burst" stroke="#fff" strokeWidth="1.4">{rays}</g>
    </g>
  )
}

export function Geometry({ scene }) {
  return (
    <svg className="geo" viewBox="0 0 1040 650" aria-hidden="true">
      <Burst {...scene.burst} />
      <polygon points={pointsAttr(scene.block.pts)} fill={scene.block.fill} />
      <polygon points={pointsAttr(scene.blob.pts)} fill={scene.blob.fill} />
      <polygon points={pointsAttr(scene.triA.pts)} fill={scene.triA.fill} />
      <polygon points={pointsAttr(scene.triB.pts)} fill={scene.triB.fill} />
      <circle cx={scene.c1.cx} cy={scene.c1.cy} r={scene.c1.r} fill={scene.c1.fill} />
      <circle cx={scene.c2.cx} cy={scene.c2.cy} r={scene.c2.r} fill={scene.c2.fill} />
      <circle cx={scene.c3.cx} cy={scene.c3.cy} r={scene.c3.r} fill={scene.c3.fill} />
      <circle cx={scene.c4.cx} cy={scene.c4.cy} r={scene.c4.r} fill={scene.c4.fill} />
      <circle cx={scene.d1.cx} cy={scene.d1.cy} r={scene.d1.r} fill={scene.d1.fill} />
      <circle cx={scene.d2.cx} cy={scene.d2.cy} r={scene.d2.r} fill={scene.d2.fill} />
    </svg>
  )
}

export { INK }
