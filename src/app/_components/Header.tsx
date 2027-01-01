import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="site-logo">
          <FontAwesomeIcon icon={faFish} className="logo-icon" />
          <span>MY BLOG</span>
        </Link>

        <nav className="site-nav">
          <Link href="/">HOME</Link>
          <Link href="/categories">CATEGORY</Link>
          <Link href="/about">ABOUT</Link>
          <Link href="/admin">ADMIN</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
