import Link from "next/link";
import css from "./BurgerMenu.module.css";
import { useAuthStore } from "@/lib/store/authStore";

type BurgerMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function BurgerMenu({ isOpen, onClose }: BurgerMenuProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated
  );

  return (
    <div className={`${css.burgerMenu} ${isOpen ? css.active : ""}`}>
      <nav aria-label="Mobile navigation" onClick={onClose}>
        <ul className={css.list}>
          <li>
            <Link href="/" className={css.item}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/nannies" className={css.item}>
              Nannies
            </Link>
          </li>
        </ul>
        {!isAuthenticated ? (
          <div className={css.list}>
            <Link href="/sign-in" className={css.logIn}>
              Log In
            </Link>

            <Link href="/sign-up" className={css.register}>
              Registration
            </Link>
          </div>
        ) : (
          <div className={css.list}>
            <div className={css.svgCont}>
              <svg width="24" height="24" aria-hidden="true" className={css.svg}>
                <use href="/sprite.svg#icon-user" />
              </svg>
              <span>{user?.name} Irina</span>
            </div>

            <button
              type="button"
              className={css.logIn}
              onClick={() => {
                clearIsAuthenticated();
                onClose();
              }}
            >
              Log out
            </button>
          </div>
        )}
      </nav>
    </div>
  );
}
