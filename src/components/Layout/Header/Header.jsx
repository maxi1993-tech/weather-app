import Logo from "../../../../assets/images/logo.svg";

function Header() {
  return (
    <header>
      <img src={Logo} alt="Weather Now" />
    </header>
  );
}

export default Header;
