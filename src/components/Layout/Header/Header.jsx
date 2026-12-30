import Logo from "../../../../assets/images/logo.svg";
import "./Header.css";

function Header() {
  return (
    <header>
      <img className="header-img" src={Logo} alt="Weather Now" />
    </header>
  );
}

export default Header;
