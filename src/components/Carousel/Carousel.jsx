import { useState } from 'react'
import { capabilitySlides } from '../../data/sharkPage'
import MediaSlot from '../MediaSlot/MediaSlot'
import SectionTitle from '../SectionTitle/SectionTitle'
import './Carousel.css'

function Carousel() {
  const [active, setActive] = useState(0)
  const current = capabilitySlides[active]

  function go(direction) {
    setActive((active + direction + capabilitySlides.length) % capabilitySlides.length)
  }

  return (
    <section className="carousel-section" id="experience">
      <SectionTitle title="Next level capability" />
      <div className="carousel">
        <button className="round-button" type="button" onClick={() => go(-1)} aria-label="Previous capability">
          &lt;
        </button>
        <MediaSlot label={current.label} src={current.mediaSrc} className="carousel__media" />
        <button className="round-button" type="button" onClick={() => go(1)} aria-label="Next capability">
          &gt;
        </button>
      </div>
      <h3 className="carousel__title">{current.title}</h3>
      {current.subtitle && <p className="carousel__subtitle">{current.subtitle}</p>}
      {current.body && <p className="carousel__body">{current.body}</p>}
      <div className="slider-dots" aria-label="Capability slides">
        {capabilitySlides.map((slide, index) => (
          <button className={index === active ? 'is-active' : ''} type="button" key={slide.title} onClick={() => setActive(index)} aria-label={slide.title} />
        ))}
      </div>
    </section>
  )
}

export default Carousel
