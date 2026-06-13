export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-6xl font-black text-primary-500 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
      <p className="text-slate-400 mb-8 max-w-md">The page you are looking for doesn't exist or has been moved.</p>
      <a href="/" className="btn-primary">Return Home</a>
    </div>
  )
}
