import Logo from './Logo';

const NAV_LINKS = [
  { label: 'The Edge', href: '#edge' },
  { label: 'Programs', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Tutors', href: '#tutors' },
  { label: 'Reviews', href: '#testimonials' },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-line">
      <div className="px-6 lg:px-7 h-[72px] flex items-center justify-between gap-6">
        <Logo />

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
              className="text-sm text-ink hover:text-muted transition-colors duration-200">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn-outline h-9">Book a call</a>
      </div>
    </header>
  );
}
