import { navGroups } from '../../data/sharkPage'
import brandLogo from '../Media/logo2.png'
import './Navbar.css'

function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="BYD home">
        <img src={brandLogo} alt="BYD Mega Motor" />
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {navGroups.map((group) => (
          <a className={group.label === 'Vehicles' ? 'is-active' : ''} href={`#${group.label.toLowerCase().replaceAll(' ', '-')}`} key={group.label}>
            {group.label}
          </a>
        ))}
        <a href="#care">MMC Care</a>
      </nav>
      <div className="header-actions">
        <a href="#dealer">Dealership Application</a>
        <button type="button">Login</button>
      </div>
    </header>
  )
}

export default Navbar
