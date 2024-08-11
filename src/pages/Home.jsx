import React, { useState } from "react";
import Data from "../components/DataCardContainer/DataCardContainer";
import LocationCard from "../components/LocationCard/LocationCard";
import DataCardContainer from "../components/DataCardContainer/DataCardContainer";

const Home = () => {
  const [location, setLocation] = useState();

  const handleLocationChange = (loc) => {
    setLocation(loc);
  };

  return (
    <>
      <p
        style={{
          color: "rgb(71, 67, 79)",
          textAlign: "center",
          width: "80%",
          margin: "1rem auto",
        }}
      >
        Predict better sunsets <br />
        each <span style={{ color: "cadetblue" }}>rating</span> determines the
        degree of beauty (1-100)
      </p>
      <LocationCard onLocationChange={handleLocationChange} />
      <DataCardContainer location={location} />
    </>
  );
};

export default Home;
