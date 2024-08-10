import React from "react";
import "./Help.css";
import { BsClockFill, BsCloudFill, BsQuestionSquareFill } from "react-icons/bs";

const Help = () => {
  return (
    <>
      <div className="help-div">
        <h1>HELP</h1>
        <div className="help-div-content">
          <div className="help-icon-div">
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
            <h3>Each rating is set on a scale of 1-100</h3>
          </div>
        </div>
      </div>
    </>
  );
};

export default Help;
