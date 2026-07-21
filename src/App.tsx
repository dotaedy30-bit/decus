import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { SplashScreen } from './components/SplashScreen'
import { ToastContainer } from './components/ToastContainer'
import { MainLayout } from './layouts/MainLayout'
import { Home } from './pages/Home'
import { Categories } from './pages/Categories'
import { ProductDetail } from './pages/ProductDetail'
import { Cart } from './pages/Cart'
import { Favorites } from './pages/Favorites'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import Orders from './pages/Orders'
import Login from './pages/Login'
import Register from './pages/Register'
import { Search } from './pages/Search'
import { useAuthStore } from './context/authStore'
import { idb } from './services/idb'

function App() {
  const [showSplash, setShowSplash] = useState(true)
  const userEmail = useAuthStore(state => state.user?.email)
  const setProfilePhoto = useAuthStore(state => state.setProfilePhoto)

  useEffect(() => {
    let active = true
    if (!userEmail) {
      setProfilePhoto(null)
      return
    }
    idb.getPhoto(userEmail).then(photo => {
      if (active) setProfilePhoto(photo)
    })
    return () => { active = false }
  }, [userEmail, setProfilePhoto])

  const handleSplashFinish = () => {
    setShowSplash(false)
  }

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />
  }

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<Categories />} />
          <Route path="/categorias/:slug" element={<Categories />} />
          <Route path="/produto/:slug" element={<ProductDetail />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/pedidos" element={<Orders />} />
          <Route path="/entrar" element={<Login />} />
          <Route path="/registrar" element={<Register />} />
          <Route path="/pesquisar" element={<Search />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
