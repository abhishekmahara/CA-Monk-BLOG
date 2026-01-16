import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import CreateBlog from "./components/CreateBlog";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* App title (clickable) */}
          <NavLink
            to="/"
            className="text-xl font-semibold text-gray-900"
          >
            CA Monk Blog
          </NavLink>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-sm ${
                  isActive
                    ? "font-medium text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`
              }
            >
              Blogs
            </NavLink>

            <NavLink
              to="/create"
              className={({ isActive }) =>
                `text-sm px-4 py-2 rounded ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-gray-900 text-white hover:bg-black"
                }`
              }
            >
              Create Blog
            </NavLink>
          </div>
        </nav>
      </header>

      {/* Page content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateBlog />} />
        </Routes>
      </main>
    </div>
  );
}
