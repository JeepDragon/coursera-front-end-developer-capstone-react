import Nav from './Nav';
import LittleLemonLogoNav from './resources/images/LittleLemonLogoNav.jpg';

function Header() {
    return (
        <header>
            <img src={LittleLemonLogoNav} alt="Little Lemon Logo" />
            <Nav />
        </header>
    );
}

export default Header;