export default function Navbar() {
  const links = [
    { name: "Home", href: "#home" },
    { name: "Gallery", href: "#gallery" },
    { name: "Getaway", href: "#getaway" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Site Name (Nicepage style) */}
        <a
          href="#home"
          className="font-serif text-lg"
        >
          Outdoor Recreation
        </a>

        {/* Navigation */}
        <nav className="flex gap-8 text-sm">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-palette2 transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
}
