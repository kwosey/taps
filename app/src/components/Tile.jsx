import { useRef, useCallback } from 'react'

function hexToHSL(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255
  let g = parseInt(hex.slice(3, 5), 16) / 255
  let b = parseInt(hex.slice(5, 7), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2

  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

function getColor(color) {
  if (color.startsWith('hsl')) return color
  if (color.startsWith('#')) {
    const { h, s, l } = hexToHSL(color)
    return `hsl(${h}, ${s}%, ${l}%)`
  }
  return color
}

export default function Tile({ category, value, onTap, onLongPress }) {
  const timerRef = useRef(null)

  const handlePointerDown = useCallback(() => {
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      onLongPress(category.id)
    }, 500)
  }, [category.id, onLongPress])

  const handlePointerUp = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
      onTap(category.id)
    }
  }, [category.id, onTap])

  const handlePointerLeave = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const baseColor = getColor(category.color)

  // Extract HSL values for manipulation
  const hslMatch = baseColor.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/)
  const h = hslMatch ? parseInt(hslMatch[1]) : 0
  const s = hslMatch ? parseInt(hslMatch[2]) : 50
  const l = hslMatch ? parseInt(hslMatch[3]) : 50

  const intensityMap = {
    0: { sat: 10, light: 88, scale: 1, shadow: 'none', opacity: 0.4 },
    1: { sat: s * 0.5, light: 75, scale: 1, shadow: `0 2px 8px hsla(${h}, ${s}%, ${l}%, 0.2)`, opacity: 0.7 },
    2: { sat: s * 0.7, light: 62, scale: 1.02, shadow: `0 4px 14px hsla(${h}, ${s}%, ${l}%, 0.3)`, opacity: 0.85 },
    3: { sat: s * 0.9, light: 52, scale: 1.04, shadow: `0 6px 20px hsla(${h}, ${s}%, ${l}%, 0.4)`, opacity: 1 },
    4: { sat: s, light: 45, scale: 1.06, shadow: `0 8px 28px hsla(${h}, ${s}%, ${l}%, 0.5), 0 0 20px hsla(${h}, ${s}%, ${l}%, 0.2)`, opacity: 1 },
  }

  const intensity = intensityMap[value] || intensityMap[0]
  const bgColor = `hsl(${h}, ${intensity.sat}%, ${intensity.light}%)`
  const textColor = value >= 2 ? 'rgba(255,255,255,0.95)' : `hsl(${h}, ${s * 0.5}%, 35%)`

  const style = {
    backgroundColor: bgColor,
    transform: `scale(${intensity.scale})`,
    boxShadow: intensity.shadow,
    color: textColor,
  }

  return (
    <button
      className={`tile ${value > 0 ? 'tile--active' : ''}`}
      style={style}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span className="tile__name">{category.name}</span>
      <div className="tile__dots">
        {[1, 2, 3, 4].map(i => (
          <span
            key={i}
            className={`tile__dot ${i <= value ? 'tile__dot--filled' : ''}`}
            style={{
              backgroundColor: i <= value ? textColor : 'transparent',
              borderColor: i <= value ? textColor : (value >= 2 ? 'rgba(255,255,255,0.3)' : `hsl(${h}, ${s * 0.3}%, 70%)`),
            }}
          />
        ))}
      </div>
    </button>
  )
}
