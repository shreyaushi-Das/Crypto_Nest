import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="
      flex
      justify-between
      items-center
      px-6
      py-4
      mb-8
      rounded-2xl
      bg-white/5
      border
      border-white/10
      backdrop-blur-md
      text-white
      "
    >
      <Link
        to="/"
        className="
        text-2xl
        font-bold
        bg-gradient-to-r
        from-cyan-400
        to-purple-400
        bg-clip-text
        text-transparent
        "
      >
        CryptoNest
      </Link>

      <div className="flex gap-6">
        <Link
          to="/"
          className="
          hover:text-cyan-400
          transition
          "
        >
          Home
        </Link>

        <Link
          to="/watchlist"
          className="
          hover:text-cyan-400
          transition
          "
        >
          Watchlist
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;