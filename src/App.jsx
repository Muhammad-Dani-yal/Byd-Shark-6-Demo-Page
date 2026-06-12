import Carousel from './components/Carousel/Carousel'
import FeatureBand from './components/FeatureBand/FeatureBand'
import Footer from './components/Footer/Footer'
import HeroSplash from './components/HeroSplash/HeroSplash'
import MainContent from './components/MainContent/MainContent'
import Navbar from './components/Navbar/Navbar'
import StatsBar from './components/StatsBar/StatsBar'
import TechSlider from './components/TechSlider/TechSlider'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <HeroSplash />
      <StatsBar />
      <MainContent />
      <FeatureBand />
      <Carousel />
      <TechSlider />
      <Footer />
    </>
  )
}

export default App
