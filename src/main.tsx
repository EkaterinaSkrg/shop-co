import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import 'normalize.css'
import './styles/fonts.scss'
import './styles/variables.scss'
import './styles/utils.scss'
import './styles/globals.scss'
import { HomePage } from './pages/HomePage.tsx'
import { ProductPage } from './pages/ProductPage/ProductPage.tsx'
import { CatalogPage } from './pages/CatalogPage/CatalogPage.tsx'
import { MainLayout } from './layouts/MainLayout/MainLayout.tsx'
import { CartProvider } from './context/CartContext/CartProvider.tsx'
import { CartPage } from './pages/CartPage/CartPage.tsx'
import { ProfilePage } from './pages/ProfilePage/ProfilePage.tsx'
import { UserProvider } from './context/UserContext/UserProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="catalog" element={<CatalogPage />} />
              <Route path="productPage/:productId" element={<ProductPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Routes>
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
)
