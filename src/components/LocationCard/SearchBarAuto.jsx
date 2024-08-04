import "./SearchBarAuto.css";
import React, { useState, useRef, useEffect } from "react";
import Loader from "../Loader/Loader";

const Searchbar = ({ onValueChange }) => {
  const [cityData, setCityData] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [prefix, setPrefix] = useState("");
  const timeoutRef = useRef(null);
  const autocompleteRef = useRef(null);

  const fetchCities = (query) => {
    setLoading(true);
    console.log(query);

    // Return if nothing in searchbar
    if (query != "") {
      fetch(
        `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?countryIds=US&namePrefix=${query}&limit=10`,
        {
          method: "GET",
          headers: {
            "X-RapidAPI-Key":
              "0514c876ccmsha94c8c9279e4ffap13fc21jsn778ded8412a2",
            "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
          },
        }
      )
        .then((res) => res.json())
        .then((json) => {
          // If loading too fast return
          if (json.data) {
            setCityData(json.data);
          } else {
            return;
          }
          setLoading(false);
        })
        .catch((error) => {
          setLoading(false);
          console.log(error);
        });
    }
  };

  const handleChange = (e) => {
    // Wait for api to load in without overloading it
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => fetchCities(e.target.value), 800);
  };

  // Handles outside clicks
  const handleClickOutside = (e) => {
    if (
      autocompleteRef.current &&
      !autocompleteRef.current.contains(e.target) &&
      e.target.id !== "input"
    ) {
      autocompleteRef.current.style.display = "none";
    }
  };

  // ON MOUNT
  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true);

    document.getElementById("input").value = "Your location";
  }, []);

  return (
    <div className="searchbar-container">
      <input
        id="input"
        type="text"
        onChange={(ev) => handleChange(ev)}
        onBlur={() => {}}
        onFocus={(e) => {
          document.getElementById("autocomplete-div").style.display = "block";
          document.getElementById("autocomplete-div").style.display = "flex";
          document.getElementById("autocomplete-div").style.flexDirection =
            "column";
          e.target.value = "";
        }}
      />
      <div
        className="autocomplete-div"
        id="autocomplete-div"
        ref={autocompleteRef}
      >
        {loading ? (
          <>
            <Loader className="searchbar-loader" color="rgb(71, 67, 79)" />
          </>
        ) : (
          cityData.map((city_item) => (
            <button
              key={city_item.id}
              onClick={() => {
                setSelectedCity(city_item);
                onValueChange(city_item);
                console.log(city_item);
                document.getElementById("input").value = city_item.city;
                autocompleteRef.current.style.display = "none";
              }}
            >
              {city_item.city}, {city_item.region}
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default Searchbar;
