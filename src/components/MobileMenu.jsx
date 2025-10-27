

export const MobileMenu = ({menuOpen, setMenuOpen}) => {
  return (
    <div className={`fixed top-0 left-0 w-full bg-[rgba(10, 10, 10, 0.5)] z-40 flex flex-col 
    justify-center items-center transition-all duration-300 ease-in-out
            ${
              menuOpen 
              ? "h-screen opacity-100 pointer-events-auto" 
              : "h-0 opacity-0 pointer-events-none"
            }
          `}
      >
        <button onClick={() => setMenuOpen(false)} 
        className="absolute top-4 right-7 text-white text-3xl cursor-pointer 
        focus:outline-none"
        aria-label="Close Menu"
        >
          &times;
        </button>

        <a 
        onClick={() => setMenuOpen(false)}
        href="#home"
        className="text-2xl font-bold mb-6"
        >
          Home
        </a>
        <a 
        onClick={() => setMenuOpen(false)}
        href="#home"
        className="text-2xl font-bold mb-6"
        >
          About
        </a>
        <a 
        onClick={() => setMenuOpen(false)}
        href="#home"
        className="text-2xl font-bold mb-6"
        >
          Projects
        </a>
        <a 
        onClick={() => setMenuOpen(false)}
        href="#home"
        className="text-2xl font-bold mb-6"
        >
          Contact
        </a>
      </div>
  )
}

export default MobileMenu
