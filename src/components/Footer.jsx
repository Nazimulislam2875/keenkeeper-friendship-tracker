import footerLogo from '../../assets/logo-xl.png';
import facebookIcon from '../../assets/facebook.png';
import instagramIcon from '../../assets/instagram.png';
import twitterIcon from '../../assets/twitter.png';

const socialItems = [
  { name: 'Instagram', icon: instagramIcon },
  { name: 'Facebook', icon: facebookIcon },
  { name: 'X', icon: twitterIcon },
];

const footerItems = ['Privacy Policy', 'Terms of Service', 'Cookies'];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <img className="footer-logo" src={footerLogo} alt="KeenKeeper" />
        <p className="footer-tagline">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <div className="footer-social">
          <p className="footer-social__title">Social Links</p>
          <ul className="social-list" aria-label="Social platforms">
            {socialItems.map(({ name, icon }) => (
              <li key={name}>
                <img src={icon} alt={name} width="40" height="40" />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} KeenKeeper. All rights reserved.</p>
        <ul className="footer-links" aria-label="Legal information">
          {footerItems.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </footer>
  );
}
