import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";
import AnimatedLettersFast from "../RuberBand/RubberBand";
import { useTypewriter, Cursor } from "react-simple-typewriter";

import "./Introduction.css";

const Introduction = () => {
  const [letterClass, setLetterClass] = useState("text-animate-fast");

  const [typeEffect] = useTypewriter({
    words: ["Cloud Messenger", "4X AWS Certified", "AWS re/Start Instructor", "Senior Trainer & Mentor", "Cloud & DevOps Specialist"],
    loop: {},
    typeSpeed: 100,
    deleteSpeed: 50,
  });

  const introName = "Ulhas Narwade.".split("");
  // const introTitle = "Cloud Messenger.".split("");

  useEffect(() => {
    setTimeout(() => {
      setLetterClass("text-animate-fast-hover");
    }, 30);
  });

  return (
    <section className="intro-center-main">
      <div className="center-container">
        <Fade direction="up" duration={300} cascade>
          <h3 className="intro-intro">Hello, I’m</h3>
          <h1 className="intro-name">
            <AnimatedLettersFast
              letterClass={letterClass}
              strArray={introName}
              idx={15}
            />
          </h1>
          {/* <h1 className="intro-main">
            <AnimatedLettersFast
              letterClass={letterClass}
              strArray={introTitle}
              idx={15}
            />
          </h1> */}
          <h1
            className="intro-main">
            {typeEffect}
            <Cursor />
          </h1>
          <h3 className="intro-sub">
            <Link>Senior Trainer</Link> at Itvedant Education Pvt. Ltd. and Instructor at <Link>☁️ AWS re/Start</Link> — helping people get <Link>Cloud-Ready &amp; Job-Ready 🚀</Link> and making your L’EARN’ing journey simple, practical &amp; career-focused. With over <Link>16 years</Link> of hands-on experience, including <Link>8 years in Cloud</Link> and <Link>5.5 years in DevOps</Link>, I mentor learners and professionals in <Link>Amazon Web Services (AWS)☁️</Link> with DevOps tools — Linux | Git | Docker | Kubernetes (K8S) | Terraform.
          </h3>
          <h3 className="intro-button">
            <a
              target="-blank"
              href="https://drive.google.com/file/d/1nYDiYC3sERCWLEkRuje76Ph8BmPAvHHd/view?usp=sharing"
            >
              Check out my resume !
            </a>
          </h3>
          <h3 className="intro-button">
            <a target="_blank" rel="noopener noreferrer" href="https://tech-info-tainment.vercel.app/">
              ⚡ Tech-Info-tainment — Daily Jobs, News, Shorts &amp; Podcast
            </a>
          </h3>
          <p className="intro-sub">
            <a target="_blank" rel="noopener noreferrer" href="https://builder.aws.com/community/@rasikresearcher">AWS Builder Center</a>
            {"  •  "}
            <a target="_blank" rel="noopener noreferrer" href="https://dev.to/cloudmessagenger">dev.to Articles</a>
          </p>
        </Fade>
      </div>
    </section>
  );
};

export default Introduction;
