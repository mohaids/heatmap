import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY);

export default function ContactUs() {
    const [session, setSession] = useState(null);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        // Check for existing session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            if (session?.user?.email) {
                setEmail(session.user.email);
            }
        });

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            if (session?.user?.email) {
                setEmail(session.user.email);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        // TODO: Replace with actual email sending service/API
        // This would typically call a backend API endpoint that sends:
        // 1. Confirmation email to the user
        // 2. Notification email to the developer with the message
        
        // Placeholder: Simulate API call
        try {
            // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify({ email, message }) })
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
            
            setSubmitted(true);
            setMessage("");
        } catch (error) {
            alert("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // If not logged in, show Bluesky contact message
    if (!session) { 
        return (
            <div>
                <h1>Contact Us</h1>
                <p>Fill up the form below for feedback, bug fixes, feature requests, or anything under the sun really. Alternatively, you could reach out to me on Bluesky: <a href="https://bsky.app/profile/siddiqmohaideen.com" target="_blank" rel="noopener noreferrer">@siddiqmohaideen.com</a></p>
                <p>To prevent spam, you need to be logged in to fill up the contact form.</p>
            </div>
        );
    }

    // If logged in, show form
    if (submitted) {
        return (
            <div>
                <h1>Contact Us</h1>
                <p>Thank you for your message! We've sent a confirmation email to {email}.</p>
                <button onClick={() => setSubmitted(false)}>Send Another Message</button>
            </div>
        );
    }

    return (
        <div>
            <h1>Contact Us</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled
                    />
                </div>
                <div>
                    <label htmlFor="message">Message:</label>
                    <textarea
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={6}
                        placeholder="Enter your feedback, bug reports, feature requests, or any other message..."
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Submit"}
                </button>
            </form>
        </div>
    );
}
