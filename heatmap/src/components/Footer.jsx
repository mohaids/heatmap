// just a simple footer component that says, "Made with ❤️ by Siddiq"

import "./Footer.css";

export default function Footer() {
    return (
        <footer>
            <p>Made with ❤️ by Siddiq</p>

            <ul>
                <li><a href="/terms-of-use">Terms of use</a></li>
                <li><a href="/privacy-policy">Privacy policy</a></li>
                <li><a href="/contact-us">Contact us</a></li>
            </ul>
        </footer>
    );
}