import { featureBands } from '../../data/sharkPage'
import MediaSlot from '../MediaSlot/MediaSlot'
import './FeatureBand.css'

function FeatureBand() {
  return (
    <section className="feature-bands" id="technology">
      {featureBands.map((feature, index) => (
        <article className={`feature-band ${index % 2 ? 'feature-band--reverse' : ''}`} key={feature.title}>
          <MediaSlot label={feature.mediaLabel} src={feature.mediaSrc} fit={feature.mediaFit || 'cover'} position={feature.mediaPosition || 'center'} />
          <div className="feature-band__copy">
            {feature.kicker && <span className="eyebrow">{feature.kicker}</span>}
            <h2>{feature.title}</h2>
            {feature.bullets.length > 0 && (
              <ul>
                {feature.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            <p>{feature.body}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

export default FeatureBand
