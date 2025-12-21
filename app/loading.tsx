export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-undp-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-text-dark font-semibold">Loading...</p>
      </div>
    </div>
  )
}

