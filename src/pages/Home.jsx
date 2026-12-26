import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Caraousel from "../components/Caraousel"
import Caraousel2 from "../components/Caraousel2"
import About from "../components/About"
import CuratedOffers from "../components/CuratedOffers"

const Home = () => {
  return (
    <>
    <Navbar/>
    <Caraousel/>
    <Caraousel2/>
    <About/>
    <CuratedOffers/>
    <Footer/>
    </>
  )
}

export default Home