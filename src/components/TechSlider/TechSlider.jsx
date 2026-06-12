import { techSlides } from '../../data/sharkPage'
import MediaSlot from '../MediaSlot/MediaSlot'
import SectionTitle from '../SectionTitle/SectionTitle'
import './TechSlider.css'

function TechSlider() {
  return (
    <section className="tech-slider">
      <SectionTitle title="Advanced technical assembly" />
      <div className="tech-track">
        {techSlides.map((slide) => (
          <article className="tech-card" key={slide.title}>
            <MediaSlot label={slide.label} src={slide.mediaSrc} />
            <h3>{slide.title}</h3>
            <p>{slide.body}</p>
          </article>
        ))}
      </div>
      <a className="brochure-link" href="#brochure">
        Download Brochure
      </a>
    </section>
  )
}

export default TechSlider
