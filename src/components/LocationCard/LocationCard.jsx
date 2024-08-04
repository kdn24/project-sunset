import "./LocationCard.css";
import React, { useState, useEffect } from "react";
import { BsFillGeoAltFill } from "react-icons/bs";
import { FaSearch } from "react-icons/fa";
import Autosuggest from "react-autosuggest";
import Searchbar from "./SearchBarAuto";

const LocationCard = ({ onLocationChange }) => {
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState();
  const [value, setValue] = useState();

  const handleValueChange = (e) => {
    onLocationChange(e.target.value);
  };

  return (
    <header className="location-card">
      <Searchbar onValueChange={onLocationChange} />
    </header>
  );
};

export default LocationCard;
