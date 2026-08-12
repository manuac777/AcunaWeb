import { useState } from "react"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      {/* Navbar solo en desktop */}
      <header className="hidden md:flex justify-between items-center p-6 border-b border-neutral-800 bg-neutral-900 sticky top-0 z-50 animate-fadeIn">
        <h1 className="text-2xl font-bold hover:text-purple-500 transition-colors duration-300">
          RepoWeb
        </h1>
        <nav className="flex space-x-6">
          <a href="/" className="nav-link">Home</a>
          <a href="/projects" className="nav-link">Projects</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>
      </header>

      {/* Botón hamburguesa solo en móvil */}
      <div className="md:hidden p-4 flex justify-between items-center bg-neutral-900 border-b border-neutral-800">
        <h1 className="text-xl font-bold">RepoWeb</h1>
        <button onClick={() => setOpen(!open)} className="text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar animado */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-neutral-900 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <nav className="flex flex-col p-6 space-y-4">
          <a href="/" className="nav-link">Home</a>
          <a href="/projects" className="nav-link">Projects</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>
      </div>
    </div>
  )
}
