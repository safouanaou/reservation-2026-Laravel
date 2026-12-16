import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '../../Layouts/DashboardLayout';
import '../../../css/pages/artists/show.css';

export default function Show({ artist }) {
    const { data, setData, put, delete: remove, processing, errors, reset, setDefaults, clearErrors, recentlySuccessful } = useForm({
        firstname: artist.firstname,
        lastname: artist.lastname,
    });

    const { url, props } = usePage();
    const isAdmin = props.auth?.user?.role === 'admin';
    const [isEditing, setIsEditing] = useState(() => isAdmin && new URLSearchParams(url.split('?')[1]).get('edit') === '1');

    const submit = (event) => {
        event.preventDefault();
        put(`/artist/${artist.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setDefaults(data);
                setIsEditing(false);
            },
        });
    };

    const deleteArtist = () => {
        if (window.confirm('Do you really want to delete this artist?')) {
            remove(`/artist/${artist.id}`);
        }
    };

    const cancel = () => {
        reset();
        clearErrors();
        setIsEditing(false);
    };

    return (
        <DashboardLayout>
            <Head title={`${artist.firstname} ${artist.lastname} | Artists`} />
            <div className="artist-details">
                <Link className="artist-back" href="/artist">
                    <i className="bi bi-arrow-left" aria-hidden="true" /> Back to artists
                </Link>

                <header className="artist-details-heading">
                    <h1>{artist.firstname} {artist.lastname}</h1>
                    <p>Artist #{artist.id}</p>
                </header>

                {recentlySuccessful && !isEditing && <div className="alert alert-success" role="status">Artist updated successfully.</div>}

                {isAdmin && isEditing ? (
                    <form onSubmit={submit} aria-busy={processing}>
                        <h2>Edit artist</h2>
                        <fieldset disabled={processing}>
                            <div className="row g-3">
                                <div className="col-sm-6">
                                    <label className="form-label" htmlFor="firstname">First name</label>
                                    <input
                                        className={`form-control${errors.firstname ? ' is-invalid' : ''}`}
                                        id="firstname" name="firstname" type="text" autoComplete="given-name"
                                        value={data.firstname} required maxLength={60}
                                        onChange={(event) => setData('firstname', event.target.value)}
                                        aria-invalid={Boolean(errors.firstname)}
                                        aria-describedby={errors.firstname ? 'firstname-error' : undefined}
                                    />
                                    {errors.firstname && <div className="invalid-feedback" id="firstname-error" role="alert">{errors.firstname}</div>}
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label" htmlFor="lastname">Last name</label>
                                    <input
                                        className={`form-control${errors.lastname ? ' is-invalid' : ''}`}
                                        id="lastname" name="lastname" type="text" autoComplete="family-name"
                                        value={data.lastname} required maxLength={60}
                                        onChange={(event) => setData('lastname', event.target.value)}
                                        aria-invalid={Boolean(errors.lastname)}
                                        aria-describedby={errors.lastname ? 'lastname-error' : undefined}
                                    />
                                    {errors.lastname && <div className="invalid-feedback" id="lastname-error" role="alert">{errors.lastname}</div>}
                                </div>
                            </div>
                            <div className="d-flex flex-wrap gap-2 mt-4">
                                <button className="btn artist-save" type="submit" disabled={processing}>{processing ? 'Saving…' : 'Save changes'}</button>
                                <button className="btn btn-outline-secondary" type="button" onClick={cancel} disabled={processing}>Cancel</button>
                            </div>
                        </fieldset>
                    </form>
                ) : (
                    <dl className="row g-3 artist-info">
                        <div className="col-sm-6"><dt>First name</dt><dd>{artist.firstname}</dd></div>
                        <div className="col-sm-6"><dt>Last name</dt><dd>{artist.lastname}</dd></div>
                    </dl>
                )}

                {isAdmin && (
                    <div className="artist-details-actions">
                        {!isEditing && <button className="btn artist-save" type="button" onClick={() => setIsEditing(true)} disabled={processing}>Edit artist</button>}
                        <button className="btn artist-delete" type="button" onClick={deleteArtist} disabled={processing}>Delete artist</button>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
