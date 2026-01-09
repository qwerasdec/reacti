import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Search from './pages/Search.jsx'

// 纯JSX路由组件
const App = () => (
  <BrowserRouter>
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '10px' }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </div>
  </BrowserRouter>
)

export default App