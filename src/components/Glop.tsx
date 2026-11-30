type GlopProps = { mood?: 'happy' | 'thinking' | 'cheering' | 'gentle'; size?: 'small' | 'medium' | 'large'; alt?: string }

export function Glop({ mood = 'happy', size = 'medium', alt = 'Glop, the Resolve mascot' }: GlopProps) {
  return <span className={`glop glop-${size} glop-${mood}`} role="img" aria-label={alt}>
    <img src={`${import.meta.env.BASE_URL}mascot/glop-pixel.png`} alt="" />
  </span>
}
