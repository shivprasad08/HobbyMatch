const topRightPath =
  'M193.7 17.4C214.8 34.6 224.8 64.4 217.5 89.9C210.2 115.5 185.6 136.7 157.9 148.8C130.3 160.8 99.6 163.8 74.6 152.9C49.5 141.9 30.1 117 20.7 89.3C11.3 61.7 11.9 31.4 28.8 14.7C45.6 -2 78.7 -5.1 109.3 3.3C140 11.8 172.6 0.1 193.7 17.4Z'

const bottomLeftPath =
  'M16.2 39.1C33.5 17.5 63 8.9 90.6 10.6C118.1 12.3 143.8 24.2 164.7 41.6C185.6 59.1 201.9 82.2 203.8 108.2C205.7 134.2 193.2 163.1 170.2 179C147.2 194.9 113.8 197.8 85.5 190.4C57.1 183 33.8 165.2 20.1 141.9C6.3 118.7 2.1 90 5.9 66.6C9.7 43.2 -1 60.8 16.2 39.1Z'

function BlobDecoration({ position, color = '#7CB518' }) {
  const baseStyle = {
    position: 'absolute',
    pointerEvents: 'none',
    zIndex: 1,
  }

  const positionStyles = {
    'top-right': {
      top: '-42px',
      right: '-44px',
      width: 'clamp(140px, 22vw, 220px)',
      height: 'clamp(120px, 18vw, 180px)',
    },
    'bottom-left': {
      bottom: '-50px',
      left: '-44px',
      width: 'clamp(140px, 22vw, 220px)',
      height: 'clamp(130px, 20vw, 200px)',
    },
  }

  if (!positionStyles[position]) {
    return null
  }

  const isTopRight = position === 'top-right'

  return (
    <svg
      viewBox={isTopRight ? '0 0 220 180' : '0 0 220 200'}
      aria-hidden="true"
      focusable="false"
      style={{ ...baseStyle, ...positionStyles[position] }}
      preserveAspectRatio="xMidYMid meet"
    >
      <path d={isTopRight ? topRightPath : bottomLeftPath} fill={color} />
    </svg>
  )
}

export default BlobDecoration
