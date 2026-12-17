import type { MouseEvent } from 'react';
import { profile } from '../data/profile';
import { useTheme } from './useTheme';

const links = ['Projects', 'Experience', 'Skills', 'Contact'];

/** Scrolls to the top and drops any #section from the address, without reloading. */
function goToTop(event: MouseEvent) {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return; // let "open in new tab" work
  event.preventDefault();
  if (window.location.hash) history.pushState(null, '', '/');
  window.scrollTo({ top: 0 });
}

export function Nav() {
  const { toggle } = useTheme();

  return (
    <header className="nav">
      <nav className="wrap" aria-label="Main">
        <a className="brand" href="/" onClick={goToTop}>
          {profile.name}
        </a>
        <ul>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </li>
          ))}
        </ul>
        <button className="theme" type="button" aria-label="Switch between light and dark" onClick={toggle}>
          <svg
            className="sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
          </svg>
          <svg
            className="moon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
