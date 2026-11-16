import logo from '../assets/logo.svg'

export default function Footer() {
 return (
    <footer className="footer">
      <div className="site-container footer-content">
        <img src={logo} alt="" className="footer-logo" />
        <p>© 2026 Monica Giglio. Tutti i diritti riservati.</p>
      </div>
    </footer>
 );
}
