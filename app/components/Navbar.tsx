"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`
          fixed inset-x-0 top-0 z-50
          transition-all duration-500 ease-out
          ${
            scrolled
              ? "bg-[#1D1F23]/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,.18)]"
              : "bg-transparent shadow-none"
          }
        `}
      >
        <div
          className={`
            layout-container
            flex items-center justify-between
            transition-all duration-500
            ${scrolled ? "py-4" : "py-6"}
          `}
        >
          {/* Logo */}

          <Link href="/" className="flex items-center">
            <Image
              src="/logo-mata-white.png"
              alt="Mata Projection"
              width={scrolled ? 74 : 82}
              height={40}
              priority
              className="transition-all duration-500"
            />
          </Link>

          {/* Desktop */}

          <div className="hidden lg:flex items-center gap-12">

            <ul className="flex items-center gap-10 text-sm uppercase tracking-[0.18em]">

              <NavItem
                href="/"
                label="Home"
                active={pathname === "/"}
              />

              <NavItem
                href="/projects"
                label="Projects"
                active={pathname.startsWith("/projects")}
              />

              <ServicesDropdown pathname={pathname} />

              <NavItem
                href="/about"
                label="About"
                active={pathname.startsWith("/about")}
              />

              <NavItem
                href="/contact"
                label="Contact"
                active={pathname.startsWith("/contact")}
              />

            </ul> 

          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 6h18" />
                  <path d="M3 12h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>

        </div>
      </nav>

      {/* Mobile Menu */}

      <div
        className={`
          fixed
          inset-0
          z-40
          bg-[#1D1F23]
          transition-all
          duration-500
          ${
            open
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0 pointer-events-none"
          }
        `}
      >
        <div className="layout-container pt-32">

          <div className="space-y-8 text-3xl font-semibold">

            <MobileItem
              href="/"
              label="Home"
              setOpen={setOpen}
            />

            <MobileItem
              href="/projects"
              label="Projects"
              setOpen={setOpen}
            />

            <MobileItem
              href="/services/360-virtual-tour"
              label="Services"
              setOpen={setOpen}
            />

            <MobileItem
              href="/about"
              label="About"
              setOpen={setOpen}
            />

            <MobileItem
              href="/contact"
              label="Contact"
              setOpen={setOpen}
            />

          </div>

        </div>
      </div>
    </>
  );
}

/* ------------------------------ */

function NavItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <li className="relative group list-none">

      <Link
        href={href}
        className={`
          transition-colors duration-300
          ${active ? "text-[#9FE870]" : "text-white hover:text-[#9FE870]"}
        `}
      >
        {label}
      </Link>

      <span
        className={`
          absolute
          -bottom-2
          left-0
          h-[2px]
          bg-[#9FE870]
          transition-all
          duration-300
          ${
            active
              ? "w-full"
              : "w-0 group-hover:w-full"
          }
        `}
      />

    </li>
  );
}

/* ------------------------------ */

function ServicesDropdown({
  pathname,
}: {
  pathname: string;
}) {
  return (
    <li className="relative list-none group">

      <button
        className={`
          flex items-center gap-2 uppercase
          transition-colors duration-300
          ${
            pathname.startsWith("/services")
              ? "text-[#9FE870]"
              : "hover:text-[#9FE870]"
          }
        `}
      >
        Services

        <svg
          className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>

      </button>

      <div
        className="
          absolute
          left-0
          top-10
          min-w-[250px]
          rounded-2xl
          border
          border-white/10
          bg-[#26292E]/95
          backdrop-blur-xl
          opacity-0
          invisible
          translate-y-2
          transition-all
          duration-300
          group-hover:visible
          group-hover:opacity-100
          group-hover:translate-y-0
        "
      >

        <Link
          href="/services/360-virtual-tour"
          className="
            block
            rounded-2xl
            px-6
            py-4
            transition-colors
            hover:bg-white/5
            hover:text-[#9FE870]
          "
        >
          360° Virtual Tour
        </Link>

      </div>

    </li>
  );
}

/* ------------------------------ */

function MobileItem({
  href,
  label,
  setOpen,
}: {
  href: string;
  label: string;
  setOpen: (value: boolean) => void;
}) {
  return (
    <Link
      href={href}
      onClick={() => setOpen(false)}
      className="
        block
        border-b
        border-white/10
        pb-5
        transition-colors
        hover:text-[#9FE870]
      "
    >
      {label}
    </Link>
  );
}