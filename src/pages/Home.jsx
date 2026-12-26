import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Caraousel from "../components/Caraousel"
import Caraousel2 from "../components/Caraousel2"
import About from "../components/About"
import CuratedOffers from "../components/CuratedOffers"
import Experiences from "../components/Experiences"
import Loyalty from "../components/Loyalty"
import FAQ from "../components/FAQ"

const Home = () => {
  return (
    <>
    <Navbar/>
    <Caraousel/>
    <Caraousel2/>
    <About/>
    <CuratedOffers/>
    <Experiences/>
    <Loyalty/>
    <FAQ/>
    <Footer/>
    </>
  )
}

export default Home