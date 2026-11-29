export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__mark">S/</div>
      <p>Designed and built with curiosity.<br />© {new Date().getFullYear()} Shaikh Sufiyan Ali.</p>
      <a href="#home" className="footer-top">Back to top <span>↑</span></a>
    </footer>
  )
}
