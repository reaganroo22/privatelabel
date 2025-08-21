export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-900 mb-4">404</h1>
        <p className="text-xl text-primary-600 mb-8">
          Oops! This page seems to have wandered off from our neighborhood.
        </p>
        <a 
          href="/" 
          className="bg-sage text-white px-8 py-3 rounded-sm font-medium hover:bg-sage/90 transition-colors"
        >
          Return Home
        </a>
      </div>
    </div>
  );
}