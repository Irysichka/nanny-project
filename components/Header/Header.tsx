"use client";

import { HeaderProps } from "@/types/header";
import Link from "next/link";
import { useState } from "react";
import BurgerMenu from "../BurgerMenu/BurgerMenu";
import css from "./Header.module.css";

export default function Header({ options = "other" }: HeaderProps) {
  const isHome = options === "home";

  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <header className={css.section}>
      <div className="container">
        <div className={css.header}>
        <Link href="/" aria-label="Nanny logo" className={css.logo}>
          <svg width="164" height="28" aria-hidden="true">
            <use href="/sprite.svg#icon-Logo" />
          </svg>
        </Link>
        <button onClick={toggleMenu} className={css.button}>
          <svg width="24" height="24">
            <use href={`/sprite.svg#${isOpen ? "icon-cross" : "icon-menu"}`} />
          </svg>
          </button>
                     </div>
        {isHome ? (
          <div>
            {/* <nav>
              <Link href="/"> Home </Link>
              <Link href="/nannies"> Nannies </Link>
            </nav> */}
          </div>
        ) : (
          <div>
            {/* <nav>
              <button>Log out</button>
            </nav> */}
              </div>
             
          )}

        <BurgerMenu isOpen={isOpen} onClose={closeMenu} />
      </div>
    </header>
  );
}
