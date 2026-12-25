import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '../../Layouts/DashboardLayout';
import '../../../css/pages/auth.css';

// Affiche le formulaire de demande de lien de réinitialisation du mot de passe (Auth/ForgotPassword).
export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    // Soumet l'adresse email vers POST /forgot-password pour envoyer le lien de réinitialisation
    const submit = (event) => {
        event.preventDefault();
        post('/forgot-password', {
            preserveScroll: true,
        });
    };

    return (
        <DashboardLayout>
            <Head title="Forgot password" />

            <section className="mx-auto auth-section" aria-labelledby="forgot-password-title">
                <h1 className="h3 mb-2" id="forgot-password-title">Forgot password</h1>
                <p className="text-body-secondary small mb-3">
                    Enter your email address and we will send you a link to reset your password.
                </p>

                {status && (
                    <div className="alert alert-success" role="status">
                        {status}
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
                        </div>

                        <div className="d-flex align-items-center justify-content-between gap-2 mt-4">
                            <button className="btn dashboard-btn-primary" type="submit" disabled={processing}>
                                {processing ? 'Sending…' : 'Send reset link'}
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
