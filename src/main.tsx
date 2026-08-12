import ReactDOM from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Layout } from "./Layout"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import Contact from "./pages/Contact"
import "./index.css"

const router = createBrowserRouter([
  { path: "/", element: <Layout><Home /></Layout> },
  { path: "/projects", element: <Layout><Projects /></Layout> },
  { path: "/contact", element: <Layout><Contact /></Layout> },
])

ReactDOM.createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
)
