//Site header shown on every page
//Navigation bar linking all six pages
import React from 'react';
import { Link } from 'react-router-dom';
// NEW: tools for signing in / out
import { useNavigate, useLocation } from 'react-router-dom';
import auth from '../lib/auth-helper.js';

export default function Layout() {
    // NEW: used to go to the Home page after signing out
    const navigate = useNavigate();

    // NEW: makes the menu refresh on every page change (so Sign In / Sign Out updates)
    useLocation();

    // NEW: who is signed in (false if nobody)
    const jwt = auth.isAuthenticated();

    // NEW: true if the signed-in user is the Admin
    const isAdmin = jwt?.user?.role === 'Admin';

    return (
        <div>
            <h1>My Portfolio</h1>
            <nav className="site-nav">
                <Link to="/" className="site-logo">
                    <img src="/logo.svg" alt="JM logo" width="44" height="44" />
                </Link>
                {/* Page links */}
                <Link to="/">Home</Link> | <Link to="/about">About</Link> |
                <Link to="/education">Education</Link>| <Link
                    to="/project">Project</Link>| <Link to="/services">Services</Link>| <Link
                        to="/contact">Contact</Link>
                {/* NEW: only the Admin sees the Messages link */}
                {isAdmin && (
                    <>
                        | <Link to="/messages">Messages</Link>
                    </>
                )}
            </nav>

            {/* NEW: sign in / sign out area */}
            <div style={{ textAlign: 'right', marginTop: '8px' }}>
                {/* NEW: shown when nobody is signed in */}
                {!jwt && (
                    <>
                        <Link to="/signup">Sign Up</Link> | <Link to="/signin">Sign In</Link>
                    </>
                )}
                {/* NEW: shown when someone is signed in */}
                {jwt && (
                    <>
                        Signed in as <strong>{jwt.user.name}</strong> ({jwt.user.role}){' '}
                        <button
                            type="button"
                            className="btn"
                            onClick={() => {
                                auth.clearJWT(() => navigate('/'));
                            }}
                        >
                            Sign Out
                        </button>
                    </>
                )}
            </div>
            <hr />
        </div>
    );
}