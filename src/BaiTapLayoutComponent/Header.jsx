import React from "react";

export default function Header() {
  return (
    <nav className="bg-gray-800">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-4 py-3">
        <a href="#" className="text-lg text-white">
          Start Bootstrap
        </a>

        {/* Nút 3 gạch hiện trên màn hình nhỏ (cần initFlowbite() để bấm được) */}
        <button
          data-collapse-toggle="navbar-menu"
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-700 focus:ring-2 focus:ring-gray-600 focus:outline-none md:hidden"
          aria-controls="navbar-menu"
          aria-expanded="false"
        >
          <span className="sr-only">Mở menu</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 17 14">
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        <div className="hidden w-full md:block md:w-auto" id="navbar-menu">
          <ul className="mt-3 flex flex-col gap-2 md:mt-0 md:flex-row md:gap-6">
            <li>
              <a href="#" className="text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
