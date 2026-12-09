import { image } from '../../data/assets'
export default function Logo({ light = true }) {
  return <a href="#home" className="logo" aria-label="NUDAKE"><img src={image(light ? 'logo-light.svg' : 'logo-dark.svg')} alt="NUDAKE" width="176" height="31" /></a>
}
