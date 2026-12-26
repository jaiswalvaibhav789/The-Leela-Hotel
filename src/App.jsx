import { BrowserRouter,Routes,Route } from "react-router"
import Book from "./pages/Book"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Offer from "./pages/Offer"

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      <Route path="/book" element={<Book/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/offer" element={<Offer/>}></Route>
      
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App