import LittleLemonLogoFooter from './resources/images/LittleLemonLogoFooter.png';

function Footer() {
    return (
        <footer>
            <img src={LittleLemonLogoFooter} width="5%" height="5%" alt="Little Lemon Logo" />
            <section>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Menu</li>
                    <li>Reservations</li>
                    <li>Order Online</li>
                    <li>Login</li>
                </ul>
            </section>
            <section>
                <ul>
                    <li>Address</li>
                    <li>Phone number</li>
                    <li>Email</li>
                </ul>
            </section>
            <section>
                <ul>
                    <li>LinkedIn</li>
                    <li>Instagram</li>
                    <li>X</li>
                </ul>
            </section>
        </footer>
    );
}

export default Footer;