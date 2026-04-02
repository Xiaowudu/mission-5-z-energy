import React from "react";
import { useNavigate } from "react-router-dom";
import { FaGasPump, FaMapMarkerAlt, FaGift, FaBriefcase, FaInfoCircle, FaTiktok, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import googlePlay from "../assets/google-store-download.png";
import appStore from "../assets/store-download.png";
import styles from "./Footer.module.css";

const NAV_LINKS = [
  { label: "Find a Z station", icon: <FaGasPump />, path: "/search", functional: true },
  { label: "Locations", icon: <FaMapMarkerAlt />, path: "#", functional: false },
  { label: "Rewards & Promotions", icon: <FaGift />, path: "#", functional: false },
  { label: "For Businesses", icon: <FaBriefcase />, path: "#", functional: false },
  { label: "About Z", icon: <FaInfoCircle />, path: "#", functional: false },
];

const SOCIAL_LINKS = [
  { label: "TikTok", icon: <FaTiktok />, href: "https://www.tiktok.com/@zenergynz" },
  { label: "Facebook", icon: <FaFacebookF />, href: "https://www.facebook.com/ZEnergyNZ" },
  { label: "Instagram", icon: <FaInstagram />, href: "https://www.instagram.com/zenergynz" },
  { label: "LinkedIn", icon: <FaLinkedinIn />, href: "https://www.linkedin.com/company/z-energy" },
];

const LEGAL_LINKS = ["Privacy", "Terms of use", "Fuel Safety Data Sheets", "Investor relations"];

function Footer() {
  const navigate = useNavigate();
  return (
    <footer className={styles.footer}>
      <div className={styles.footerNav}>
        {NAV_LINKS.map((link) => (
          <button key={link.label} className={styles.footerNavBtn} onClick={() => link.functional && navigate(link.path)}>
            <span className={styles.footerNavIcon}>{link.icon}</span>
            {link.label}
          </button>
        ))}
      </div>
      <div className={styles.footerSocial}>
        {SOCIAL_LINKS.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={styles.footerSocialBtn}>
            {link.icon}
          </a>
        ))}
      </div>
      <div className={styles.footerApps}>
        <a href="https://play.google.com" target="_blank" rel="noopener noreferrer">
          <img src={googlePlay} alt="Get it on Google Play" className={styles.appBadge} />
        </a>
        <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer">
          <img src={appStore} alt="Download on App Store" className={styles.appBadge} />
        </a>
      </div>
      <div className={styles.footerLegal}>
        {LEGAL_LINKS.map((link) => (
          <a key={link} href="#" className={styles.footerLegalLink}>{link}</a>
        ))}
      </div>
      <p className={styles.footerCopyright}>© Z Energy Limited. All trademarks are used under license.</p>
    </footer>
  );
}

export default Footer;
