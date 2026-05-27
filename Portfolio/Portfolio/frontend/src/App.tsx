import { Routes, Route } from "react-router-dom"
import { Home, About, Skills, Projects, ProjectDetail, Contact } from "@/pages"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:slug" element={<ProjectDetail />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App
