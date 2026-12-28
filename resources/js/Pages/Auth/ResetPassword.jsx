import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '../../Layouts/DashboardLayout';
import '../../../css/pages/auth.css';

// Affiche le formulaire permettant de définir un nouveau mot de passe (Auth/ResetPassword).
export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email: email ?? '',
        password: '',
        password_confirmation: '',
    });

    // Soumet le jeton, l'email et le nouveau mot de passe vers POST /reset-password
    const submit = (event) => {
        event.preventDefault();
        post('/reset-password', {
            preserveScroll: true,
            onFinish: () => {
                reset('password', 'password_confirmation');
            },
        });
    };

    return (
        <DashboardLayout>
            <Head title="Reset password" />

            <section className="mx-auto auth-section" aria-labelledby="reset-password-title">
                <h1 className="h3 mb-3" id="reset-password-title">Reset password</h1>

                {errors.token && (
                    <div className="alert alert-danger" role="alert">
                        {errors.token}
                    </div>
                )}

                <form onSubmit={submit} aria-busy={processing}>
                    <fieldset disabled={processing}>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label" htmlFor="email">Email</label>
                                <input
                                    className={`form-control${errors.email ? ' is-invalid' : ''}`}
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={data.email}
                                    required
                                    maxLength={255}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                    onChange={(event) => setData('email', event.target.value)}
                                />
                                {errors.email && (
                                    <div className="invalid-feedback" id="email-error" role="alert">
                                        {errors.email}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label" htmlFor="password">New password</label>
                                <input
                                    className={`form-control${errors.password ? ' is-invalid' : ''}`}
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    value={data.password}
                                    required
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'password-error' : undefined}
                                    onChange={(event) => setData('password', event.target.value)}
                                />
                                {errors.password && (
                                    <div className="invalid-feedback" id="password-error" role="alert">
                                        {errors.password}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label" htmlFor="password_confirmation">Confirm password</label>
                                <input
                                    className={`form-control${errors.password_confirmation ? ' is-invalid' : ''}`}
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    type="password"
                                    autoComplete="new-password"
                                    value={data.password_confirmation}
                                    required
                                    aria-invalid={Boolean(errors.password_confirmation)}
                                    aria-describedby={errors.password_confirmation ? 'password-confirmation-error' : undefined}
                                    onChange={(event) => setData('password_confirmation', event.target.value)}
                                />
                                {errors.password_confirmation && (
                                    <div className="invalid-feedback" id="password-confirmation-error" role="alert">
                                        {errors.password_confirmation}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="d-flex align-items-center justify-content-between gap-2 mt-4">
                            <button className="btn dashboard-btn-primary" type="submit" disabled={processing}>
                                {processing ? 'Resetting…' : 'Reset password'}
                            </button>
                            <Link href="/login" className="auth-switch-link">
                                Back to log in
                            </Link>
                        </div>
                    </fieldset>
                </form>
            </section>
        </DashboardLayout>
    );
}
