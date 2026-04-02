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
import googlePlay from "../assets/google-store-download.png";
import appStore from "../assets/store-download.png";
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
        <a
          href="https://play.google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={googlePlay}
            alt="Get it on Google Play"
            className="app-badge"
          />
        </a>
        <a
          href="https://apps.apple.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={appStore}
            alt="Download on App Store"
            className="app-badge"
          />
        </a>
      </div>
      <div className="footer-legal">
        {[
          "Privacy",
          "Terms of use",
          "Fuel Safety Data Sheets",
          "Investor relations",
        ].map((link) => (
          <a key={link} href="#" className="footer-legal-link">
            {link}
          </a>
        ))}
      </div>
      <p className="footer-copyright">
        © Z Energy Limited. All trademarks are used under license.
      </p>
    </footer>
  );
}

export default Footer;
