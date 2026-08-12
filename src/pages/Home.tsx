import { Skills } from '../components/Skills'

export default function Home() {
  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-center h-screen text-center md:text-left p-10 space-y-6 md:space-y-0 md:space-x-10">
        {/* Foto o avatar */}
        <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 animate-pulse flex items-center justify-center">
          <img
            src="./public/img/YoXD.jpeg"
            alt="Foto de Manuel"
            className="w-full h-full rounded-full object-cover border-4 border-neutral-900"
          />
        </div>
        <div className="space-y-4 max-w-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Juan Manuel Acuña Martínez
          </h1>
          <p className="text-gray-400">
            Full Stack Developer especializado en .NET, React, SQL Server y Python.
            Apasionado por crear soluciones eficientes y visualmente atractivas.
          </p>
          <div className="flex space-x-4 justify-center md:justify-start">
            <a
              href="https://www.linkedin.com/in/juan-manuel-acu%C3%B1a-mart%C3%ADnez-ba73502a7/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition text-white font-medium"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-.9 1.7-2.2 3.6-2.2 3.8 0 4.5 2.5 4.5 5.8V24h-4v-8.2c0-2-0.1-4.5-2.7-4.5-2.7 0-3.1 2.1-3.1 4.3V24h-4V8z"/>
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/manuac777"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 px-5 py-3 bg-gray-800 hover:bg-gray-900 rounded-lg transition text-white font-medium"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.5-3.9-1.5-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 2.1-.7 2.5-1.1.1-.7.4-1.1.7-1.4-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.2a11.7 11.7 0 0 1 6.2 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.7.2 3 .1 3.3.7.9 1.2 2 1.2 3.3 0 4.6-2.7 5.6-5.3 5.9.4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.6 4.6-1.5 7.9-5.9 7.9-10.9C23.5 5.65 18.35.5 12 .5z"/>
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      <Skills />
    </>
  )
}
