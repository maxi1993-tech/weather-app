import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="container-layout">
      <Header />
      <main className="main">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
