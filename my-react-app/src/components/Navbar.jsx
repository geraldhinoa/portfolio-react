// src/components/Navbar.jsx
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">MyPortfolio</h1>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          ☰
        </button>
        <ul className="hidden md:flex gap-6 font-medium">
          <li>
            <a href="#home" className="hover:text-yellow-300">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-yellow-300">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-yellow-300">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-yellow-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
      {open && (
        <ul className="flex flex-col gap-4 mt-4 md:hidden">
          <li>
            <a href="#home" className="hover:text-yellow-300">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-yellow-300">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-yellow-300">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-yellow-300">
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
