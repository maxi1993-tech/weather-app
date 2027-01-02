import Logo from "../../../../assets/images/logo.svg";
import "./Header.css";
import UnitsMenu from "./UnitsMenu/UnitsMenu";

function Header() {
  return (
    <header className="header">
      <img className="header-img" src={Logo} alt="Weather Now" />
      <UnitsMenu />
    </header>
  );
}

export default Header;
