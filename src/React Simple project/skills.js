
import { Container, Row, Col, } from "react-bootstrap";
import "./index.css";
import avatar from "../image/img.jpg"; 
import { FaHtml5, FaCss3Alt, FaJs, FaReact,FaGitAlt, FaBootstrap } from "react-icons/fa"; 


function Skills() {
  return (
    <div className="about-section" id="skills">
      <Container >
        <Row className="align-items-center">
          <Col lg={6} className="text-center mb-4 mb-lg-0">
            <div className="avatar">
              <img src={avatar} alt="Designer Avatar" className="avater-img" />
            </div>
          </Col>
          <Col lg={6}>
            <h2>About me</h2>
            <p>
              Welcome to my portfolio ! I'm Adan Shoubaki, a Front-End Developer passionate about building clean, responsive, and user-friendly web interfaces. I have hands-on experience creating multiple websites and projects, turning designs into interactive and visually appealing web experiences.
            </p>
            <p>
              I specialize in HTML, CSS, JavaScript, and React, and I also work with Git, Bootstrap, and VS Code to streamline development and maintain code quality. I love creating interfaces that make users’ lives easier and continuously enjoy learning new technologies to enhance my skills.
            </p>
            <div className="commitment">
              <span className="commit-icon">✨</span>
              My goal is to craft websites that combine aesthetics with functionality. I’m detail-oriented, a fast learner, and committed to delivering high-quality projects that meet users’ needs and expectations.
            </div>
              <h3 className="mt-4">Skills:</h3>
            <div className="skills-icons">
              <FaHtml5 className="skill-icon html" />
              <FaCss3Alt className="skill-icon css" />
              <FaJs className="skill-icon js" />
              <FaReact className="skill-icon react" />
                <FaGitAlt className="skill-icon git" />
              <FaBootstrap className="skill-icon bootstrap" />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Skills;
