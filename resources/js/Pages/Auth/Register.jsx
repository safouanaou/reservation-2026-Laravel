import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '../../Layouts/DashboardLayout';
import '../../../css/pages/auth.css';

export default function RegistrationForm() {
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        firstname: '',
        lastname: '',
        email: '',
        langue: 'fr',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post('/register', {
            preserveScroll: true,
            onFinish: () => {
                reset('password', 'password_confirmation');
            },
        });
    };

    return (
        <DashboardLayout>
            <Head title="Register" />

            <section className="mx-auto auth-section" aria-labelledby="register-title">
                <h1 className="h3 mb-3" id="register-title">Create an account</h1>

                <form onSubmit={submit} aria-busy={processing}>
                    <fieldset disabled={processing}>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label" htmlFor="login">Login</label>
                                <input
                                    className={`form-control${errors.login ? ' is-invalid' : ''}`}
                                    id="login"
                                    name="login"
                                    type="text"
                                    autoComplete="username"
                                    value={data.login}
                                    required
                                    maxLength={30}
                                    onChange={(event) => setData('login', event.target.value)}
                                />
                                {errors.login && (
                                    <div className="invalid-feedback" id="login-error" role="alert">
                                        {errors.login}
                                    </div>
                                )}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label" htmlFor="firstname">First name</label>
                                <input
                                    className={`form-control${errors.firstname ? ' is-invalid' : ''}`}
                                    id="firstname"
                                    name="firstname"
                                    type="text"
                                    autoComplete="given-name"
                                    value={data.firstname}
                                    required
                                    maxLength={60}
                                    onChange={(event) => setData('firstname', event.target.value)}
                                />
                                {errors.firstname && (
                                    <div className="invalid-feedback" id="firstname-error" role="alert">
                                        {errors.firstname}
                                    </div>
                                )}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label" htmlFor="lastname">Last name</label>
                                <input
                                    className={`form-control${errors.lastname ? ' is-invalid' : ''}`}
                                    id="lastname"
                                    name="lastname"
                                    type="text"
                                    autoComplete="family-name"
                                    value={data.lastname}
                                    required
                                    maxLength={60}
                                    onChange={(event) => setData('lastname', event.target.value)}
                                />
                                {errors.lastname && (
                                    <div className="invalid-feedback" id="lastname-error" role="alert">
                                        {errors.lastname}
                                    </div>
                                )}
                            </div>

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
                                <label className="form-label" htmlFor="langue">Language</label>
                                <select
                                    className={`form-select${errors.langue ? ' is-invalid' : ''}`}
                                    id="langue"
                                    name="langue"
                                    value={data.langue}
                                    required
                                    onChange={(event) => setData('langue', event.target.value)}
                                >
                                    <option value="fr">Français (fr)</option>
                                    <option value="en">English (en)</option>
                                    <option value="nl">Nederlands (nl)</option>
                                </select>
                                {errors.langue && (
                                    <div className="invalid-feedback" id="langue-error" role="alert">
                                        {errors.langue}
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
                                    autoComplete="new-password"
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
                                {processing ? 'Registering…' : 'Register'}
                            </button>
                            <Link href="/login" className="auth-switch-link">
                                Already have an account? Log in
                            </Link>
                        </div>
                    </fieldset>
                </form>
            </section>
        </DashboardLayout>
    );
}
