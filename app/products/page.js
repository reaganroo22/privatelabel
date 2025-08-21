import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ProductCatalog from '../../components/ProductCatalog'

export const metadata = {
  title: 'Products - McDonough Market',
  description: 'Browse our curated selection of premium home goods, electronics, and everyday essentials.',
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProductCatalog />
      <Footer />
    </main>
  )
}