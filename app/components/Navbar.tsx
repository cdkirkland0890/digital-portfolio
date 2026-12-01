"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Featured Projects", href: "#work" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sliderIndex = hoveredIndex ?? activeIndex;

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);

      const activeSectionIndex = navLinks.reduce((currentIndex, link, index) => {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          return index;
        }
        return currentIndex;
      }, 0);

      setActiveIndex(activeSectionIndex);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className={`floating-navbar ${
        isVisible ? "navbar-visible" : "navbar-hidden"
      }`}
      inert={!isVisible}
      onMouseLeave={() => setHoveredIndex(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHoveredIndex(null);
        }
      }}
    >
      <div className="navbar-container">
        <div
          aria-hidden="true"
          className="nav-slider"
          style={{ transform: `translateX(${sliderIndex * 100}%)` }}
        />
        {navLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={activeIndex === index ? "location" : undefined}
            className={`nav-link ${
              sliderIndex === index ? "nav-link-active" : ""
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onClick={() => {
              setActiveIndex(index);
              setHoveredIndex(null);
            }}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
