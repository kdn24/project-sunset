import React from "react";
import "./About.css";
import { BsClockFill, BsCloudFill, BsQuestionSquareFill } from "react-icons/bs";

const About = () => {
  return (
    <>
      <div className="about-div">
        <h1>ABOUT</h1>
        <div className="about-div-content">
          <div>
            <BsClockFill className="clock-icon" />
            <p>Time of sunset</p>
          </div>
          <div>
            <BsCloudFill className="cloud-icon" />
            <p>Cloud cover percentage during sunset</p>
          </div>
          <div>
            <BsQuestionSquareFill className="question-icon" />
            <p>Certainty of the rating</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
