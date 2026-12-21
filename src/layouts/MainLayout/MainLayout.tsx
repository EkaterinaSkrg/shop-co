import { Header } from '../Header/Header.tsx'
import { Footer } from '../Footer/Footer.tsx'
import { Newsletter } from '../../sections/Newsletter/Newsletter.tsx'
import { Outlet } from 'react-router'
import { useProducts } from '../../hooks/useProducts.ts'

export const MainLayout = () => {
  const products = useProducts()

  return (
    <>
      <Header />
      <main>
        <Outlet context={products} />
      </main>
      <Newsletter />
      <Footer />
    </>
  )
}
