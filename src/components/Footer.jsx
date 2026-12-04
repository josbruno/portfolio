import { profile } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>{profile.name}. Produção musical e desenvolvimento front-end, {new Date().getFullYear()}.</p>
      </div>
    </footer>
  );
}
