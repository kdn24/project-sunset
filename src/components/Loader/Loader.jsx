import React from "react";
import "./Loader.css";
import { BsCircleHalf } from "react-icons/bs";

const Loader = (props) => {
  return <BsCircleHalf className="circle" color={props.color} />;
};

export default Loader;
