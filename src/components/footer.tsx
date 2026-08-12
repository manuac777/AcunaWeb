export function Footer() {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center p-6 border-t border-neutral-800 text-gray-500">
      <p>© 2026 Juan Manuel Acuña Martínez</p>
      <div className="flex space-x-4 mt-4 md:mt-0">
        <a href="https://www.linkedin.com/in/juan-manuel-acu%C3%B1a-mart%C3%ADnez-ba73502a7/"
           target="_blank"
           className="hover:text-blue-500 transition">
          <i className="fab fa-linkedin text-xl"></i>
        </a>
        <a href="https://github.com/manuac777"
           target="_blank"
           className="hover:text-white transition">
          <i className="fab fa-github text-xl"></i>
        </a>
      </div>
    </footer>
  )
}
