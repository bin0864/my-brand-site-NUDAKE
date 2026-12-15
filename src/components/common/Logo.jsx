import { image } from '../../data/assets'

export default function Logo({ light = true }) {
  const logoImage = light
    ? 'logo-light.svg'
    : 'logo-dark.svg'

  return (
    <a
      href="#home"
      className="logo"
      aria-label="NUDAKE"
    >
      <img
        src={image(logoImage)}
        alt="NUDAKE"
        width="176"
        height="31"
      />
    </a>
  )
}