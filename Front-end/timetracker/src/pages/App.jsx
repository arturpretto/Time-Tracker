import { Routes, Route } from "react-router-dom"
import Landing from "./Landing"
import Login from "./Login"
import Signup from "./Signup"
import Home from "./Home"
import Punch from "./Punch"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<Home />} />
      <Route path="/ponto" element={<Punch />} />
    </Routes>
  )
}