import React from "react";
import { Fade } from "react-awesome-reveal";
import "./Footer.css";
const Footer = () => {
  return (
    <footer>
      <Fade>
        <div className="footer-text">
          <a
            className="hover-underline-animation"
            href="https://muse.ai" target="_blank" rel="noopener noreferrer"
          >
            Developed and powered by muse.ai for cloud-messenger
          </a>
        </div>
      </Fade>
    </footer>
  );
};

export default Footer;
