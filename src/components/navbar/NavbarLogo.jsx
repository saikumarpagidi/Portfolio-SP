const NavbarLogo = ({ scrollToSection }) => {
  return (
    <div>
      <h1 
        className="text-white text-2xl sm:hidden md:block cursor-pointer hover:text-cyan transition-colors duration-300"
        onClick={() => scrollToSection('hero')}
      >
        Saikumar Pagidi
      </h1>
      <h1 
        className="text-white font-special font-extrabold text-4xl md:hidden sm:block cursor-pointer hover:text-cyan transition-colors duration-300"
        onClick={() => scrollToSection('hero')}
      >
        SP
      </h1>
    </div>
  );
};

export default NavbarLogo;
