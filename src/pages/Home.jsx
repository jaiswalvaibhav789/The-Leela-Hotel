import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Caraousel from "../components/Caraousel"
import Caraousel2 from "../components/Caraousel2"
import About from "../components/About"
import CuratedOffers from "../components/CuratedOffers"
import Experiences from "../components/Experiences"

const Home = () => {
  return (
    <>
    <Navbar/>
    <Caraousel/>
    <Caraousel2/>
    <About/>
    <CuratedOffers/>
    <Experiences/>
    <Footer/>
    </>
  )
}

export default Home