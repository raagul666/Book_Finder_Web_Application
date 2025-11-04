import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Category from './pages/Category'
import Library from './pages/Library'
import Download from './pages/Download'
import Favorites from './pages/Favorites'
import Support from './pages/Support'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category" element={<Category />} />
        <Route path="/library" element={<Library />} />
        <Route path="/download" element={<Download />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </Router>
  )
}

export default App
