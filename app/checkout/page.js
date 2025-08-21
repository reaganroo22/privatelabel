import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CheckoutFlow from '../../components/CheckoutFlow'

export const metadata = {
  title: 'Checkout - McDonough Market',
  description: 'Complete your premium shopping experience with secure checkout.',
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <CheckoutFlow />
      <Footer />
    </main>
  )
}