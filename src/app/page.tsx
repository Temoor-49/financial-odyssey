export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-emerald-50">
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🏆 Financial Odyssey
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your journey to financial literacy starts here
          </p>
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            <span>Hackonomics 2026 Submission</span>
          </div>
        </header>

        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              📖 Life Simulation
            </h2>
            <p className="text-gray-600 mb-6">
              Experience how financial decisions impact your life from age 22 to retirement.
              Make choices, see consequences, learn real financial principles.
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Start Your Journey →
            </button>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              📈 Inflation Explorer
            </h2>
            <p className="text-gray-600 mb-6">
              See how prices change over time. Compare costs, understand purchasing power,
              and learn about economic trends with real data.
            </p>
            <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition">
              Explore Data →
            </button>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Project Progress
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-medium">Day 1: Project Setup</span>
                <span className="font-bold text-green-600">✓ Complete</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-full bg-green-500"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-medium">Core Simulation Engine</span>
                <span className="text-gray-500">Starting tomorrow</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full w-1/4 bg-blue-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500">
          <p>Built for Hackonomics 2026 • 70 Days to Impact</p>
          <p className="text-sm mt-2">
            Next.js • TypeScript • Supabase • Tailwind CSS
          </p>
        </footer>
      </main>
    </div>
  )
}