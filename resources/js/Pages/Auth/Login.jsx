import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '../../Layouts/DashboardLayout';
import '../../../css/pages/auth.css';

// Affiche le formulaire de connexion utilisateur (Auth/Login).
export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    // Soumet les identifiants vers POST /login et réinitialise le mot de passe après la requête
    const submit = (event) => {
        event.preventDefault();
        post('/login', {
            preserveScroll: true,
            onFinish: () => {
                reset('password');
            },
        });
    };

    return (
        <DashboardLayout>
            <Head title="Log in" />

            <section className="mx-auto auth-section" aria-labelledby="login-title">
                <h1 className="h3 mb-3" id="login-title">Log in</h1>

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
                                    onChange={(event) => setData('email', event.target.value)}
                                />
                                {errors.email && (
                                    <div className="invalid-feedback" id="email-error" role="alert">
                                        {errors.email}
                                    </div>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label" htmlFor="password">Password</label>
                                <input
                                    className={`form-control${errors.password ? ' is-invalid' : ''}`}
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    value={data.password}
                                    required
                                    onChange={(event) => setData('password', event.target.value)}
                                />
                                {errors.password && (
                                    <div className="invalid-feedback" id="password-error" role="alert">
                                        {errors.password}
                                    </div>
                                )}
                            </div>

                            <div className="col-12 d-flex align-items-center justify-content-between gap-2 flex-wrap">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(event) => setData('remember', event.target.checked)}
                                    />
                                    <label className="form-check-label" htmlFor="remember">
                                        Remember me
                                    </label>
                                </div>

                                <Link href="/forgot-password" className="auth-switch-link">
                                    Forgot your password?
                                </Link>
                            </div>
                        </div>

                        <div className="d-flex align-items-center justify-content-between gap-2 mt-4">
                            <button className="btn dashboard-btn-primary" type="submit" disabled={processing}>
                                {processing ? 'Logging in…' : 'Log in'}
                            </button>
                            <Link href="/register" className="auth-switch-link">
                                Need an account? Register
                            </Link>
                        </div>
                    </fieldset>
                </form>
            </section>
        </DashboardLayout>
    );
}
