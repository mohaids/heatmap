import { createBrowserRouter } from "react-router-dom"

import App from "./App";
import Signup from "./components/Signup"
import Signin from "./components/Signin"
import Dashboard from "./components/Dashboard"
import TermsOfUse from "./components/TermsOfUse"
import PrivacyPolicy from "./components/PrivacyPolicy"
import ContactUs from "./components/ContactUs"

import Layout from "./components/Layout";

export const router = createBrowserRouter([
    {
        element: <Layout />,  // Layout wraps all routes
        children: [
            { path: "/", element: <App /> },
            { path: "/signup", element: <Signup /> },
            { path: "/signin", element: <Signin /> },
            { path: "/dashboard", element: <Dashboard /> },

            { path: "/terms-of-use", element: <TermsOfUse /> },
            { path: "/privacy-policy", element: <PrivacyPolicy /> },
            { path: "/contact-us", element: <ContactUs /> },
        ]
    }
])