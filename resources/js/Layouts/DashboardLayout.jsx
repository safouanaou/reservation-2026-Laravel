import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../css/layouts/dashboard.css';

export default function DashboardLayout({ children }) {
    const { url } = usePage();
    const [menuOpen, setMenuOpen] = useState(false);
    const isArtistsPage = url.startsWith('/artist');

    return (
        <div className="dashboard" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false); }}>
            <aside className={`dashboard-sidebar${menuOpen ? ' is-open' : ''}`} id="dashboard-sidebar">
                <Link href="/artist" className="dashboard-brand" aria-label="Reservations home">
                    <i className="bi bi-ticket-perforated" aria-hidden="true" />
                </Link>

                <nav aria-label="Main navigation">
                    <Link
                        href="/artist"
                        className={`dashboard-nav-item${isArtistsPage ? ' active' : ''}`}
                        aria-current={isArtistsPage ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                    >
                        <i className="bi bi-people" aria-hidden="true" />
                        <span>Artists</span>
                    </Link>
                </nav>
            </aside>

            <div className="dashboard-main">
                <header className="dashboard-header">
                    <button className="btn dashboard-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="dashboard-sidebar">
                        <i className="bi bi-list" aria-hidden="true" />
                    </button>
                    <span className="dashboard-app-mark">
                        <i className="bi bi-ticket-perforated" aria-hidden="true" />
                    </span>
                    <span>Reservations Management</span>
                </header>

                <main className="dashboard-content">
                    <div className="dashboard-panel">{children}</div>
                </main>
            </div>
        </div>
    );
}
