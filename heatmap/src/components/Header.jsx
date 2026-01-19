// Header component

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY);

export default function Header() {
    const [session, setSession] = useState(null);

    useEffect(() => {
        // Check for existing session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <header>
            <nav>
                {session ? (
                    // Logged in: show dashboard, profile, and settings links
                    <>
                        <Link to="/dashboard">My Habits</Link>
                        <Link to="/profile">Profile</Link>
                        <Link to="/settings">Settings</Link>
                    </>
                ) : (
                    // Not logged in: show root and sign in links
                    <>
                        <Link to="/">Home</Link>
                        <Link to="/signin">Sign In</Link>
                    </>
                )}
            </nav>
        </header>
    );
}
