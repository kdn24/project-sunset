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
      <LocationCard onLocationChange={handleLocationChange} />
      <DataCardContainer location={location} />
    </>
  );
};

export default Home;
