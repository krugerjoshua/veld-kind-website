import React from 'react';

const Navbar = () => {
  const navItems = ['Work', 'Services', 'Contact'];

  return (
    <nav 
      className="flex items-center justify-between px-6 py-4"
      style={{ backgroundColor: 'rgba(40, 41, 90, 1)' }}
    >
      {/* Company logo/image */}
      <div className="flex items-center">
        <img 
          src="/logo.png"
          alt="Veld Kind"
          className="h-10 w-auto"
          onError={(e) => {
            // Fallback text if image fails to load
            e.target.style.display = 'none';
            const parent = e.target.parentElement;
            const fallback = document.createElement('div');
            fallback.className = 'text-white text-xl font-medium';
            fallback.textContent = 'Veld · Kind';
            parent.appendChild(fallback);
          }}
        />
      </div>

      {/* Navigation items */}
      <div className="flex items-center space-x-8">
        {navItems.map((item) => (
          <button
            key={item}
            className="text-white font-medium text-lg hover:opacity-80 transition-opacity duration-200 focus:outline-none"
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;