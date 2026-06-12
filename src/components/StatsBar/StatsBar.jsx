import { stats } from '../../data/sharkPage'
import './StatsBar.css'

function StatsBar() {
  return (
    <section className="stats-bar" aria-label="Shark 6 key statistics">
      {stats.map((item) => (
        <article className="stat" key={item.label}>
          <span>{item.eyebrow}</span>
          <strong>{item.value}</strong>
          <p>{item.label}</p>
        </article>
      ))}
    </section>
  )
}

export default StatsBar
