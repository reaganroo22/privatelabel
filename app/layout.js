import './globals.css'

export const metadata = {
  title: 'McDonough Market - Your Neighborhood, Elevated',
  description: 'Premium neighborhood market offering curated home goods, electronics, and everyday essentials with same-day delivery and personal shopping services.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}