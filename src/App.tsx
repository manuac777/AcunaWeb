import { Navbar } from "./components/Navbar"
import { Sidebar } from "./components/Sidebar"
import { Card } from "./components/Card"

function App() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1">
        <Navbar />
        <section className="grid grid-cols-3 gap-6 p-10">
          <Card title="Card 1" description="Contenido minimalista." />
          <Card title="Card 2" description="Diseño elegante." />
          <Card title="Card 3" description="Fondo negro + morado." />
        </section>
      </main>
    </div>
  )
}

export default App
