import { useState } from "react"

export function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      {/* Botón hamburguesa */}
      <button
        onClick={() => setOpen(!open)}
        className="p-4 text-white focus:outline-none"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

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
