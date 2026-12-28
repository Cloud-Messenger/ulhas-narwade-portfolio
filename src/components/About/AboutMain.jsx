import React from "react";
import { Fade } from "react-awesome-reveal";
import profile from "../../assets/images/profileData";
import { Link } from "react-router-dom";

const AboutMain = () => {
  return (
    <div>
      <div className="about-main">
        <div className="about-main-left">
          <div className="about-main-left-top">
            <Fade direction="up" damping={0.2} duration="400" cascade>
              <p>
                👋 Hi, I’m Ulhas Narwade — <Link>4X AWS Certified</Link>, Senior Trainer at <Link>Itvedant Education Pvt. Ltd.</Link> and Instructor at <Link>☁️ AWS re/Start</Link>, with over <Link>16 years</Link> of hands-on experience, including <Link>8 years in Cloud</Link> and <Link>5.5 years in DevOps</Link>. I help people get Cloud-Ready &amp; Job-Ready 🚀 by making the L’EARN’ing journey simple, practical &amp; career-focused — mentoring and applying cutting-edge cloud technologies on <Link>Amazon Web Services (AWS)☁️</Link> with DevOps tools: Linux | Git | Docker | Kubernetes (K8S) | Terraform. Explore my daily learning portal <a target="_blank" rel="noopener noreferrer" href="https://tech-info-tainment.vercel.app/">Tech-Info-tainment</a>, my articles on <a target="_blank" rel="noopener noreferrer" href="https://builder.aws.com/community/@rasikresearcher">AWS Builder Center</a> and <a target="_blank" rel="noopener noreferrer" href="https://dev.to/cloudmessagenger">dev.to</a>. I’m open to <Link>mentoring, partnering</Link> on side projects and brainstorming.
              </p>
              <p>
                Here are a few <Link>technologies</Link> I’m proficient in :
              </p>
            </Fade>
          </div>
          <Fade direction="up" damping={0.2} duration="400" cascade>
            <div className="about-main-left-buttom">
              <ul>
                <li>AWS Solutions Architect</li>
                <li>AWS SysOps Administrator</li>
                <li>EC2</li>
                <li>S3</li>
                <li>CloudWatch</li>
                <li>VPC</li>
                <li>SNS</li>
                <li>Docker</li>
                <li>Redshift</li>
                <li>Devops</li>
                <li>Kubernetes</li>
                <li>Terraform</li>
                <li>Jenkins</li>
                <li>CI/CD</li>
              </ul>
            </div>
          </Fade>
        </div>
        <div className="about-main-right">
          <Fade>
            <div className="about-image-cover">
              <img className="about-main-right-image" src={profile} alt="Ulhas Narwade" />
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default AboutMain;
