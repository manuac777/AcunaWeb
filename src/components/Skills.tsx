export function Skills() {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-center mb-8">Skills Técnicos</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Lenguajes */}
        <div className="flex flex-col items-center bg-neutral-800 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
          <span className="text-purple-500 text-4xl">💻</span>
          <h3 className="mt-2 font-semibold">Lenguajes</h3>
          <p className="text-gray-400 text-sm text-center">C#, Python, JS/TS, PHP, Java</p>
        </div>

        {/* Frameworks */}
        <div className="flex flex-col items-center bg-neutral-800 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
          <span className="text-blue-500 text-4xl">⚙️</span>
          <h3 className="mt-2 font-semibold">Frameworks</h3>
          <p className="text-gray-400 text-sm text-center">ASP.NET Core, React, .NET MAUI, Laravel</p>
        </div>

        {/* Bases de Datos */}
        <div className="flex flex-col items-center bg-neutral-800 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
          <span className="text-green-500 text-4xl">🗄️</span>
          <h3 className="mt-2 font-semibold">Bases de Datos</h3>
          <p className="text-gray-400 text-sm text-center">SQL Server, PostgreSQL, MySQL</p>
        </div>

        {/* Infraestructura */}
        <div className="flex flex-col items-center bg-neutral-800 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
          <span className="text-yellow-500 text-4xl">🖥️</span>
          <h3 className="mt-2 font-semibold">Infraestructura</h3>
          <p className="text-gray-400 text-sm text-center">Windows Server, Ubuntu, Redes, CCTV</p>
        </div>

        {/* Herramientas */}
        <div className="flex flex-col items-center bg-neutral-800 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
          <span className="text-pink-500 text-4xl">🛠️</span>
          <h3 className="mt-2 font-semibold">Herramientas</h3>
          <p className="text-gray-400 text-sm text-center">GitHub, JIRA, Azure, Postman, Selenium</p>
        </div>

        {/* Metodologías */}
        <div className="flex flex-col items-center bg-neutral-800 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
          <span className="text-indigo-500 text-4xl">📐</span>
          <h3 className="mt-2 font-semibold">Metodologías</h3>
          <p className="text-gray-400 text-sm text-center">SCRUM, Kanban, ITIL v3</p>
        </div>
      </div>
    </section>
  )
}
