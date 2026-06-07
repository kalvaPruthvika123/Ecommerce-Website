import './App.css'
import ProductData from './pages/ProductsData'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import ProtectedRoute from './pages/protectedRoute'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link className="brand" to="/">ShopDesk</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>
      <main className="app-shell">
        <Routes>
          <Route path="/" element={
            <ProtectedRoute>
              <ProductData />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
