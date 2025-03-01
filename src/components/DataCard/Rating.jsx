import React, { useState, useEffect, useContext } from "react";
import Loader from "../Loader/Loader";
import "./Rating.css";
import { rawDataTodayContext } from "../../pages/Home";

function toPercent(value, max) {
  return Math.round((value / max) * 100);
}

// Collects all needed weather variables into one library
function getNeededData(rawData, AoD, sunsetHr) {
  let AOD = AoD[sunsetHr];
  let cloud_cover_low = rawData.hourly.cloud_cover_low[sunsetHr];
  let cloud_cover_mid = rawData.hourly.cloud_cover_mid[sunsetHr];
  let cloud_cover_high = rawData.hourly.cloud_cover_high[sunsetHr];
  let temp_low = rawData.hourly.temperature_800hPa[sunsetHr];
  let temp_mid = rawData.hourly.temperature_600hPa[sunsetHr];
  let temp_high = rawData.hourly.temperature_400hPa[sunsetHr];
  let humidity_low = rawData.hourly.relative_humidity_800hPa[sunsetHr];
  let humidity_mid = rawData.hourly.relative_humidity_600hPa[sunsetHr];
  let humidity_high = rawData.hourly.relative_humidity_400hPa[sunsetHr];
  let wind_speed_low = rawData.hourly.windspeed_800hPa[sunsetHr];
  let wind_speed_mid = rawData.hourly.windspeed_600hPa[sunsetHr];
  let wind_speed_high = rawData.hourly.windspeed_400hPa[sunsetHr];

  let all_data = {
    AOD: AOD,
    cloudCoverLow: cloud_cover_low,
    cloudCoverMid: cloud_cover_mid,
    cloudCoverHigh: cloud_cover_high,
    tempLow: temp_low,
    tempMid: temp_mid,
    tempHigh: temp_high,
    humidityLow: humidity_low,
    humidityMid: humidity_mid,
    humidityHigh: humidity_high,
    windSpeedLow: wind_speed_low,
    windSpeedMid: wind_speed_mid,
    windSpeedHigh: wind_speed_high,
  };

  return all_data;
}

// Sets data on a scale from 1-100
function normalizeData(rawData, AoD, sunsetHr) {
  let AOD = Math.round((1 - Math.abs(0.2 - AoD[sunsetHr])) * 100);

  let cloud_cover_low = Math.round(
    100 - Math.abs(rawData.hourly.cloud_cover_low[sunsetHr] - 20) ** 1.5
  );
  let cloud_cover_mid = Math.round(
    100 - Math.abs(rawData.hourly.cloud_cover_mid[sunsetHr] - 40) ** 1.5
  );
  let cloud_cover_high = Math.round(
    100 - Math.abs(rawData.hourly.cloud_cover_high[sunsetHr] - 50) ** 1.5
  );

  let visibility = rawData.hourly.visibility[sunsetHr] > 22000 ? 90 : 20;

  let temp_low = toPercent(
    60 - Math.abs(293 - (rawData.hourly.temperature_800hPa[sunsetHr] + 273)),
    60
  );
  let temp_mid = toPercent(
    60 - Math.abs(293 - (rawData.hourly.temperature_600hPa[sunsetHr] + 273)),
    60
  );
  let temp_high = toPercent(
    60 - Math.abs(293 - (rawData.hourly.temperature_400hPa[sunsetHr] + 273)),
    60
  );

  let humidity_low =
    100 - Math.abs(50 - rawData.hourly.relative_humidity_800hPa[sunsetHr]);
  let humidity_mid =
    100 - Math.abs(50 - rawData.hourly.relative_humidity_600hPa[sunsetHr]);
  let humidity_high =
    100 - Math.abs(50 - rawData.hourly.relative_humidity_400hPa[sunsetHr]);

  let wind_speed_low = toPercent(rawData.hourly.windspeed_800hPa[sunsetHr], 50);
  let wind_speed_mid = toPercent(rawData.hourly.windspeed_600hPa[sunsetHr], 50);
  let wind_speed_high = toPercent(
    rawData.hourly.windspeed_400hPa[sunsetHr],
    50
  );

  let normalized_data = [
    AOD,
    cloud_cover_low,
    cloud_cover_mid,
    cloud_cover_high,
    visibility,
    temp_low,
    temp_mid,
    temp_high,
    humidity_low,
    humidity_mid,
    humidity_high,
    wind_speed_low,
    wind_speed_mid,
    wind_speed_high,
  ];

  return normalized_data;
}

function calculateCertainty(normalized_data, rating) {
  let certainty = 0;
  let optimal_values = [1, 2, 3, 11, 12, 13];

  for (let i = 0; i < normalized_data.length; i++) {
    if (optimal_values.includes(i)) {
      let diff = Math.abs(rating - normalized_data[i]);
      if (diff < 30) {
        certainty += 1;
      }
    }
  }

  return Math.round((certainty / 6) * 100);
}

function calculateRating(normalized_data) {
  // max values at 100
  for (let value of normalized_data) {
    normalized_data[normalized_data.indexOf(value)] = value > 100 ? 100 : value;
    normalized_data[normalized_data.indexOf(value)] = value < 0 ? 0 : value;
  }

  let data = {
    AOD: [10, normalized_data[0]],
    cloud_cover_low: [25, normalized_data[1]],
    cloud_cover_mid: [25, normalized_data[2]],
    cloud_cover_high: [25, normalized_data[3]],
    visibility: [4, normalized_data[4]],
    temp_low: [5, normalized_data[5]],
    temp_mid: [5, normalized_data[6]],
    temp_high: [5, normalized_data[7]],
    humidity_low: [15, normalized_data[8]],
    humidity_mid: [15, normalized_data[9]],
    humidity_high: [15, normalized_data[10]],
    wind_speed_low: [40, normalized_data[11]],
    wind_speed_mid: [40, normalized_data[12]],
    wind_speed_high: [40, normalized_data[13]],
  };

  // Add up the total weight
  let total_weight = 0;
  for (let [key, value] of Object.entries(data)) {
    total_weight += value[0];
  }

  // calculate number based on weight percentage and value
  let calculation = 0;
  for (let [key, value] of Object.entries(data)) {
    let w_percentage = value[0] / total_weight;

    calculation += value[1] * w_percentage;
  }
  calculation = Math.round(calculation);

  // exaggerate calculation
  calculation = Math.round(((calculation - 15) / 70) * 100);

  // max and min
  calculation = calculation > 100 ? 100 : calculation;
  calculation = calculation < 0 ? 0 : calculation;

  return calculation;
}

function getDate(day_increase) {
  let date = new Date();
  date.setDate(date.getDate() + parseInt(day_increase)); // increase day with relative to today

  const full_date =
    date.getFullYear() +
    "-" +
    (date.getMonth() + 1).toString().padStart(2, "0") +
    "-" + // str(str(month+1).padstart)
    date.getDate().toString().padStart(2, "0");

  return full_date;
}

const Rating = (props) => {
  const [loading, setLoading] = useState(true);

  const [rawData, setRawData] = useState(null);
  const [AOD, setAOD] = useState(null);
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [sunsetHour, setSunsetHour] = useState(null);

  const [calculated, setCalculated] = useState(false);
  const [calculation, setCalculation] = useState(0);

  const [date, setDate] = useState(getDate(props.dayInc));

  const [certainty, setCertainty] = useState();

  const [rawDataToday, setRawDataToday] = useContext(rawDataTodayContext);

  // ON MOUNT AND CERTAINTY UPDATE
  useEffect(() => {
    props.setCertainty(certainty);
  }, [certainty]);

  // ON MOUNT AND LOCATION UPDATE
  useEffect(() => {
    setLoading(true);

    if (props.location) {
      setLat(props.location.latitude);
      setLon(props.location.longitude);
      setSunsetHour(null);
      setRawData(null);
      setAOD(null);
      setCalculated(null);
    } else {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          setLat(position.coords.latitude);
          setLon(position.coords.longitude);
        });
      } else {
        console.log("couldn't get position");
      }
    }
  }, [props.location]);

  // ON MOUNT AND ON LAT/LON UPDATE
  // fetch all weather variables
  useEffect(() => {
    if (lat && lon) {
      // fetch all weather variables
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,temperature_800hPa,temperature_600hPa,temperature_400hPa,relative_humidity_800hPa,relative_humidity_600hPa,relative_humidity_400hPa,windspeed_800hPa,windspeed_600hPa,windspeed_400hPa&daily=sunset&timezone=auto&start_date=${date}&end_date=${date}`
      )
        .then((res) => res.json())
        .then((json) => {
          setRawData(json);
          setSunsetHour(() => {
            let hour = parseInt(json.daily.sunset[0].slice(11, 13));
            let min = parseInt(json.daily.sunset[0].slice(14, 16));
            return hour + Math.round(min / 60);
          });
        })
        .catch((error) => {
          console.log(error);
        });

      // fetch aerosol_optical_depth
      fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=aerosol_optical_depth&timezone=auto&start_date=${date}&end_date=${date}`
      )
        .then((res) => res.json())
        .then((json) => {
          setAOD(json.hourly.aerosol_optical_depth);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [lat, lon]);

  // ON MOUNT AND RAW DATA, AOD, AND SUNSET HOUR UPDATE
  useEffect(() => {
    if (rawData != null && AOD != null && sunsetHour != null && !calculated) {
      let normalized_data = normalizeData(rawData, AOD, sunsetHour);
      setCalculation(calculateRating(normalized_data));
      setCertainty(calculateCertainty(normalized_data, calculation));
      setCalculated(true);
      let all_data = getNeededData(rawData, AOD, sunsetHour);
      if (props.dayInc == 0) {
        setRawDataToday(all_data);
        console.log(all_data);
      }
      setLoading(false);
    }
  }, [rawData, AOD, sunsetHour]);

  return (
    <div className="rating-div">
      {loading ? (
        <Loader className="rating-loader" color="rgb(186, 186, 200)" />
      ) : (
        <h1>{calculation}</h1>
      )}
    </div>
  );
};

export default Rating;
