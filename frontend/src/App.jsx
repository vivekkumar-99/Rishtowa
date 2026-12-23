import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./components/HomePage"
import RegisterPage from "./components/RegisterPage"
import LoginPage from "./components/LoginPage"
import FindMatches from "./components/FindMatches"

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/register" element={<RegisterPage/>} />
      <Route path="/login" element={<LoginPage/>} />
      <Route path="/find-matches" element={<FindMatches/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
