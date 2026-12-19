import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_LINKS, SITE } from "../../../data/site";
import BrandMark from "../../ui/BrandMark";
import Button from "../../ui/Button";
import Icon from "../../ui/Icon";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuRef = useRef(null);
  const sheetId = useId();

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape or a click outside.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => !menuRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const linkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link);

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.brand} to="/" aria-label={`${SITE.name}, home`}>
          <BrandMark />
          <span className={styles.name}>
            <b>{SITE.shortName}</b>
            <small>{SITE.subtitle}</small>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>{l.label}</NavLink>
          ))}
          <Button to="/admissions" size="sm">Admissions</Button>
        </nav>

        <div className={styles.menu} ref={menuRef}>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={sheetId}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
            Menu
          </button>
          <nav
            id={sheetId}
            className={styles.sheet}
            aria-label="Main"
            hidden={!open}
            onClick={(e) => e.target.closest("a") && setOpen(false)}
          >
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkClass}>{l.label}</NavLink>
            ))}
            <Button to="/admissions">Admissions</Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
