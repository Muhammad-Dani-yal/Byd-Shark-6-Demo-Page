import { dimensions, media } from '../../data/sharkPage'
import MediaSlot from '../MediaSlot/MediaSlot'
import SectionTitle from '../SectionTitle/SectionTitle'
import './MainContent.css'

function MainContent() {
  return (
    <main>
      <section className="intro-section" id="vehicles">
        <SectionTitle title="Pakistan's Biggest pickup truck with PHEV technology" />
        <MediaSlot label="BYD Shark full side profile image" src={media.truckSide} className="intro-section__media" fit="cover" position="center" />
        <div className="dimension-strip">
          {dimensions.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery-lead">
        <MediaSlot label="BYD Shark front exterior image" src={media.whiteFront} className="gallery-lead__wide" fit="cover" position="center bottom" />
        <div>
          <SectionTitle eyebrow="Adventure inside-out!" title="Purpose-built presence for every road" />
          <p>
            Shark 6 combines a confident truck stance with a premium cabin and outdoor-ready utility.
          </p>
        </div>
        <MediaSlot label="BYD Shark cabin image" src={media.truckCabin} fit="cover" position="center" />
        <MediaSlot label="BYD Shark adventure camp image" src={media.truckCamp} fit="cover" position="center" />
      </section>
    </main>
  )
}

export default MainContent
