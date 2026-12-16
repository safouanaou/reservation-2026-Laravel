import { Link, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import ArtistForm from "../../Components/Artists/ArtistForm";
import DashboardLayout from "../../Layouts/DashboardLayout";
import "../../../css/pages/artists/index.css";


// Affiche la liste des artistes et le formulaire permettant d'en ajouter un.
export default function Index({ artists }) {
    const isAdmin = usePage().props.auth?.user?.role === 'admin';


    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState('');
    const [deletingId, setDeletingId] = useState(null);
    const { delete: remove, processing, errors, clearErrors } = useForm({});

    const deleteArtist = (artist) => {
        if (processing || !window.confirm(`Do you really want to delete ${artist.firstname} ${artist.lastname}?`)) return;

        setMessage('');
        clearErrors();
        remove(`/artist/${artist.id}`, {
            preserveScroll: true,
            onStart: () => setDeletingId(artist.id),
            onSuccess: () => setMessage('Artist deleted successfully.'),
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <DashboardLayout>

            <h1 className="artists-title">Artists</h1>
            <p className="artists-description">Manage the artists in your directory.</p>

            {message && <div className="alert alert-success artists-feedback" role="status">{message}</div>}
            {Object.values(errors).map((error, index) => (
                <div className="alert alert-danger artists-feedback" role="alert" key={index}>{error}</div>
            ))}

            {isAdmin && (
                <div className="artists-toolbar">
                    <button className="btn artist-primary" type="button" onClick={() => { setMessage(''); setShowForm(true); }} disabled={showForm || processing} aria-expanded={showForm} aria-controls="artist-create">
                        + Add artist
                    </button>
                </div>
            )}

            {isAdmin && showForm && <ArtistForm onSaved={() => { setShowForm(false); setMessage('Artist added successfully.'); }} onCancel={() => setShowForm(false)} />}

            <div className="table-responsive artists-table-scroll mb-4" role="region" aria-label="Artist directory" tabIndex={0}>
                <table className="table table-striped table-hover artists-table">
                    <caption className="visually-hidden">Artist directory</caption>
                    <thead>
                        <tr>
                            <th scope="col" className="artist-id">ID</th>
                            <th scope="col">First name</th>
                            <th scope="col">Last name</th>
                            <th scope="col" className="artist-actions">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {artists.map(artist => (
                            <tr key={artist.id}>
                                <td className="artist-id">{artist.id}</td>
                                <td>{artist.firstname}</td>
                                <td>{artist.lastname}</td>
                                <td className="artist-actions">
                                    <div className="d-flex justify-content-center gap-2">
                                        <Link className="btn btn-sm artist-action" href={`/artist/${artist.id}`} aria-label={`View ${artist.firstname} ${artist.lastname}`}>View</Link>
                                        {isAdmin && (
                                            <>
                                                <Link className="btn btn-sm artist-action" href={`/artist/${artist.id}?edit=1`} aria-label={`Edit ${artist.firstname} ${artist.lastname}`}>Edit</Link>
                                                <button className="btn btn-sm artist-action" type="button" onClick={() => deleteArtist(artist)} disabled={processing} aria-label={`Delete ${artist.firstname} ${artist.lastname}`}>
                                                    {deletingId === artist.id ? 'Deleting…' : 'Delete'}
                                                </button>
                                            </>
                                        )}


                                    </div>
                                </td>
                            </tr>
                        ))}
                        {artists.length === 0 && (
                            <tr>
                                <td colSpan="4" className="artists-empty">
                                    {isAdmin ? 'No artists yet. Use Add artist to get started.' : 'No artists yet.'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <p className="artists-total" role="status">
                {artists.length} {artists.length === 1 ? 'artist' : 'artists'} in your directory
            </p>

        </DashboardLayout>
    )
}

