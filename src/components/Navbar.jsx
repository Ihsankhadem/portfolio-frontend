import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white/70 backdrop-blur-md border-b border-slate-100 px-6 py-4 sticky top-0 z-50">

      <div className="max-w-6xl mx-auto flex items-center justify-between">

        <Link
          to="/"
          className="text-2xl font-bold text-slate-800 hover:text-rose-400 transition"
        >
          WebPortfolio
        </Link>

        <div className="flex items-center gap-6 text-slate-600 font-medium">

          <Link
            to="/"
            className="hover:text-sky-500 transition"
          >
            Home
          </Link>

          <Link
            to="/projects"
            className="hover:text-sky-500 transition"
          >
            Projects
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/admin"
                className="hover:text-rose-400 transition"
              >
                Admin
              </Link>

              <button
                onClick={handleLogout}
                className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl transition shadow-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-sky-400 hover:bg-sky-500 text-white px-4 py-2 rounded-xl transition shadow-sm"
            >
              Login
            </Link>
          )}

        </div>

      </div>
    </nav>
  );
};

export default Navbar;