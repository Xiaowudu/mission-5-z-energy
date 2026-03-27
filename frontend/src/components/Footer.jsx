import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGasPump,
  FaMapMarkerAlt,
  FaGift,
  FaBriefcase,
  FaInfoCircle,
  FaTiktok,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import googlePlayImg from "../assets/google-store-download.png";
import appStoreImg from "../assets/store-download.png";

import "./Footer.css";

const NAV_LINKS = [
  {
    label: "Find a Z station",
    icon: <FaGasPump />,
    path: "/search",
    functional: true,
  },
  {
    label: "Locations",
    icon: <FaMapMarkerAlt />,
    path: "#",
    functional: false,
  },
  {
    label: "Rewards & Promotions",
    icon: <FaGift />,
    path: "#",
    functional: false,
  },
  {
    label: "For Businesses",
    icon: <FaBriefcase />,
    path: "#",
    functional: false,
  },
  { label: "About Z", icon: <FaInfoCircle />, path: "#", functional: false },
];

const SOCIAL_LINKS = [
  {
    label: "TikTok",
    icon: <FaTiktok />,
    href: "https://www.tiktok.com/@zenergynz",
  },
  {
    label: "Facebook",
    icon: <FaFacebookF />,
    href: "https://www.facebook.com/ZEnergyNZ",
  },
  {
    label: "Instagram",
    icon: <FaInstagram />,
    href: "https://www.instagram.com/zenergynz",
  },
  {
    label: "LinkedIn",
    icon: <FaLinkedinIn />,
    href: "https://www.linkedin.com/company/z-energy",
  },
];

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-nav">
        {NAV_LINKS.map((link) => (
          <button
            key={link.label}
            className="footer-nav-btn"
            onClick={() => link.functional && navigate(link.path)}
          >
            <span className="footer-nav-icon">{link.icon}</span>
            {link.label}
          </button>
        ))}
      </div>

      <div className="footer-social">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-btn"
          >
            {link.icon}
          </a>
        ))}
      </div>

      <div className="footer-apps">
        <img src={googlePlayImg} alt="Google Play" className="app-badge" />
        <img src={appStoreImg} alt="App Store" className="app-badge" />
      </div>

      <div className="footer-legal">
        {[
          "Privacy",
          "Terms of Use",
          "Fuel Safety Data Sheets",
          "Investor Relations",
        ].map((text) => (
          <a key={text} href="#" className="footer-legal-link">
            {text}
          </a>
        ))}
      </div>

      <p className="footer-copyright">
        © Z Energy Limited. All trademarks are used under licence.
      </p>
    </footer>
  );
}

export default Footer;
