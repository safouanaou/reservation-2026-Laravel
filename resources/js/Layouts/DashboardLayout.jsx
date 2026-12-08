import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../css/layouts/dashboard.css';

// Mise en page principale partagée par toutes les pages du tableau de bord.
export default function DashboardLayout({ children }) {
    // Récupère l'URL courante et les props partagées par Inertia (dont auth.user)
    const { url, props } = usePage();
    // État d'ouverture du menu latéral sur mobile
    const [menuOpen, setMenuOpen] = useState(false);
    const isArtistsPage = url.startsWith('/artist');
    const user = props.auth?.user;

    return (
        // Conteneur principal : ferme le menu mobile si l'utilisateur appuie sur Échap
        <div className="dashboard" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false); }}>
            {/* Barre latérale de navigation */}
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
                {/* En-tête supérieur : bouton menu mobile, titre de l'application et actions d'authentification */}
                <header className="dashboard-header">
                    <button className="btn dashboard-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="dashboard-sidebar">
                        <i className="bi bi-list" aria-hidden="true" />
                    </button>
                    <span className="dashboard-app-mark">
                        <i className="bi bi-ticket-perforated" aria-hidden="true" />
                    </span>
                    <span>Reservations Management</span>

                    {/* Affiche l'utilisateur connecté + déconnexion, ou les liens Connexion / Inscription */}
                    <div className="dashboard-auth">
                        {user ? (
                            <>
                                <span className="dashboard-auth-user d-none d-sm-inline">
                                    <i className="bi bi-person-circle me-1" aria-hidden="true" />
                                    {user.firstname} {user.lastname}
                                </span>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    type="button"
                                    className="btn dashboard-btn-secondary"
                                >
                                    Log out
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="btn dashboard-btn-secondary">
                                    Log in
                                </Link>
                                <Link href="/register" className="btn dashboard-btn-primary">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </header>

                {/* Zone de contenu principal ou chaque page enfant est rendue */}
                <main className="dashboard-content">
                    <div className="dashboard-panel">{children}</div>
                </main>
            </div>
        </div>
    );
}
