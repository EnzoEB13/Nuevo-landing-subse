import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "#inicio", label: "Inicio" },
  { href: "#reclamos", label: "Reclamos" },
  { href: "#denuncias", label: "Denuncias" },
  { href: "#videos", label: "Consejos" },
  { href: "#facebook", label: "Facebook" },
  { href: "#contacto", label: "Contacto" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`siteHeader ${scrolled ? "siteHeader--scrolled" : ""}`}>
      <div className="container headerWrap">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <img
            src={scrolled ? "/assets/logos/sub-negro.png" : "/assets/logos/subse-blanco.png"}
            alt="Subsecretaría de Defensa al Consumidor"
            className="brand__logo"
          />
        </a>

        <nav className={`nav ${open ? "nav--open" : ""}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav__button" href="#contacto" onClick={closeMenu}>
            Hacer denuncia
          </a>
        </nav>

        <button
          className="menuButton"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
