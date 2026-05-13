export default function M2KGameZoon() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950 sticky top-0 z-50">
        <h1 className="text-3xl font-bold tracking-wide text-red-500">
          M2KGameZoon
        </h1>
        <nav className="flex gap-6 text-sm md:text-base">
          <a href="#home" className="hover:text-red-400">Home</a>
          <a href="#games" className="hover:text-red-400">Games</a>
          <a href="#downloads" className="hover:text-red-400">Downloads</a>
          <a href="#about" className="hover:text-red-400">About</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-zinc-900 to-black"
      >
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_red,_transparent_70%)]"></div>
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 z-10">
          Welcome to <span className="text-red-500">M2KGameZoon</span>
        </h2>
        <p className="max-w-2xl text-zinc-300 text-lg md:text-xl z-10">
          Download trending Android games, APKs, and gaming updates in one place.
        </p>
        <button className="mt-8 px-8 py-3 rounded-2xl bg-red-600 hover:bg-red-700 transition text-lg font-semibold shadow-lg shadow-red-900/50 z-10">
          Explore Games
        </button>
      </section>

      {/* Trending Games */}
      <section id="games" className="px-6 py-16">
        <h3 className="text-4xl font-bold mb-10 text-center">Trending Games</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Free Fire MAX',
              img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'BGMI',
              img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'Call of Duty Mobile',
              img: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop',
            },
          ].map((game, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-red-500 transition shadow-xl"
            >
              <img
                src={game.img}
                alt={game.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h4 className="text-2xl font-semibold mb-3">{game.title}</h4>
                <button className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 transition font-semibold">
                  Download APK
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Download Section */}
      <section
        id="downloads"
        className="px-6 py-20 bg-zinc-950 border-y border-zinc-800"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Fast APK Downloads</h3>
          <p className="text-zinc-400 text-lg mb-8">
            Get secure APK download links with quick updates and latest gaming mods.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="text"
              placeholder="Search game..."
              className="px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-700 outline-none w-full md:w-96"
            />
            <button className="px-8 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition font-semibold">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-16 text-center">
        <h3 className="text-4xl font-bold mb-6">About M2KGameZoon</h3>
        <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-8">
          M2KGameZoon is your ultimate destination for gaming APK downloads,
          gaming news, and trending mobile games. Enjoy a premium gaming vibe
          with fast access to your favorite Android games.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-6 text-center text-zinc-500 text-sm">
        © 2026 M2KGameZoon • All Rights Reserved
      </footer>
    </div>
  )
}

// -----------------------------
// Simple Admin Panel Component
// -----------------------------

export function AdminPanel() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-red-500 mb-8">
          M2KGameZoon Admin Panel
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg">
            <h2 className="text-lg text-zinc-400">Total Games</h2>
            <p className="text-4xl font-bold mt-2">12</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg">
            <h2 className="text-lg text-zinc-400">Downloads</h2>
            <p className="text-4xl font-bold mt-2">24K</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg">
            <h2 className="text-lg text-zinc-400">Visitors</h2>
            <p className="text-4xl font-bold mt-2">8.4K</p>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 shadow-xl">
          <h2 className="text-2xl font-semibold mb-6">Upload New APK</h2>

          <div className="grid gap-5">
            <input
              type="text"
              placeholder="Game Name"
              className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 outline-none"
            />

            <input
              type="text"
              placeholder="APK Download Link"
              className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 outline-none"
            />

            <input
              type="text"
              placeholder="Thumbnail Image URL"
              className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 outline-none"
            />

            <textarea
              placeholder="Manage Game Description"
              rows="5"
              className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 outline-none"
            ></textarea>

            <button className="bg-red-600 hover:bg-red-700 transition py-3 rounded-xl font-semibold text-lg">
              Upload / Update Game
            </button>

            <div className="mt-8 bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xl font-semibold mb-4">Manage Existing Games</h3>

              <div className="space-y-4">
                <div className="bg-zinc-900 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-zinc-800">
                  <div>
                    <h4 className="text-lg font-bold">Free Fire MAX</h4>
                    <p className="text-zinc-400 text-sm">
                      Battle royale action game with ultra graphics.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition">
                      Edit
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

