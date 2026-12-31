import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  GithubIcon,
  MenuIcon,
} from './Icons';
import styles from './Header.module.css';

const DESKTOP_QUERY = '(min-width: 901px)';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(site.sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    desktop.addEventListener('change', onBreakpointChange);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      desktop.removeEventListener('change', onBreakpointChange);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  // Close the panel first, then move focus to the destination section so
  // keyboard users continue from the section they jumped to (not a hidden panel).
  const handleMobileNav = (href: string) => {
    setOpen(false);
    if (!href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
  };

  const headerClassName = [
    styles.header,
    scrolled ? styles.scrolled : '',
    open ? styles.menuOpen : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={headerClassName} data-intro-hide>
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          aria-label={`${site.name}，返回页面顶部`}
          onClick={closeMenu}
        >
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandName}>{site.name}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="主导航">
          <ul className={styles.list}>
            {site.nav.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className={styles.divider} aria-hidden="true" />
            <li>
              <a
                href={site.github}
                className={styles.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={13} />
                <span className="sr-only">（{site.work.externalHint}）</span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? '关闭导航菜单' : '打开导航菜单'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={styles.panel}
        hidden={!open}
      >
        <nav aria-label="移动端导航">
          <ul className={styles.mobileList}>
            {site.nav.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleMobileNav(item.href)}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon size={17} />
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={site.github}
                className={`${styles.mobileLink} ${styles.mobileGithub}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                <span className={styles.mobileGithubLabel}>
                  <GithubIcon size={18} />
                  GitHub
                </span>
                <ArrowUpRightIcon size={17} />
                <span className="sr-only">（{site.work.externalHint}）</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
