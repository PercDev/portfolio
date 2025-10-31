import "./Footer.css";
export default function Footer() {
  return (
    <div className="footer__container">
      <div>{new Date().getFullYear()} &copy; Maila. All rights reserved.</div>
    </div>
  );
}
