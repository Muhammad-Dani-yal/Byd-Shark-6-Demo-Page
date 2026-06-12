import { heroActions, media } from '../../data/sharkPage'
import MediaSlot from '../MediaSlot/MediaSlot'
import './HeroSplash.css'

function HeroSplash() {
  return (
    <section className="hero" id="top">
      <MediaSlot kind="video" src={media.heroVideo} label="shark hero splash video" className="hero__media" />
      <div className="hero__overlay" />
      <div className="hero__content">
        <h1>World's no.1 PHEV brand*</h1>
        <p className="hero__note">*Based on publicly available sources</p>
        <div className="hero__actions">
          {heroActions.map((action) => (
            <a href="#contact" key={action}>
              {action}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSplash
