export function DeveloperCredit() {
  const profiles = [
    ["Instagram", "https://www.instagram.com/umarmahtab18/", <g key="ig" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/></g>],
    ["LinkedIn", "https://www.linkedin.com/in/umar-mahtab-607861325", <path key="li" d="M3 8h4v13H3zM5 2a2.3 2.3 0 1 0 0 4.6A2.3 2.3 0 0 0 5 2zm5 6h3.8v1.8c.7-1.3 2-2.1 3.8-2.1 3.3 0 4.4 2.1 4.4 5.5V21h-4v-7.4c0-1.8-.4-2.8-1.9-2.8-1.6 0-2.1 1.1-2.1 2.8V21h-4z"/>],
    ["GitHub", "https://github.com/umarmahtab", <path key="gh" d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.7.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15 1 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.71-1.48-2.48-.28-5.08-1.24-5.08-5.5 0-1.21.43-2.2 1.14-2.98-.12-.28-.49-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.23 2.66.11 2.94.72.78 1.14 1.77 1.14 2.98 0 4.27-2.61 5.22-5.1 5.5.4.34.76 1.02.76 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9z"/>],
  ] as const;
  return <div className="developer-credit"><span>Developed by Umar Mahtab</span>
    <nav aria-label="Developer profiles">{profiles.map(([name, href, icon]) =>
      <a key={name} href={href} aria-label={"Umar Mahtab on " + name} title={name}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg></a>)}</nav>
  </div>;
}
