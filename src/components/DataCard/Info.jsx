import React, { useState, useEffect, useInsertionEffect } from "react";
import { BsClockFill, BsCloudFill, BsQuestionSquareFill } from "react-icons/bs";
import Loader from "../Loader/Loader";
import "./Info.css";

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

const InfoCpt = (props) => {
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState();
  const [sunsetTime, setSunsetTime] = useState("");
  const [sunsetHour, setSunsetHour] = useState();
  const [cloudCover, setCloudCover] = useState("");

  const [date, setDate] = useState(getDate(props.dayInc));

  const [certainty, setCertainty] = useState(props.certainty);

  // ON MOUNT AND LOCATION UPDATE
  useEffect(() => {
    setLoading(true);

    if (props.location) {
      setLat(props.location.latitude);
      setLon(props.location.longitude);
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

  // ON MOUNT AND LAT/LON UPDATE
  useEffect(() => {
    setLoading(true);

    // Fetch data needed
    if (lat && lon) {
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=precipitation_probability,cloud_cover&daily=sunset&timezone=auto&start_date=${date}&end_date=${date}`
      )
        .then((res) => res.json())
        .then((json) => {
          setLoading(false);
          setData(json);
          setSunsetTime(() => {
            let mins = parseInt(json.daily.sunset[0].slice(14, 16));
            let hr = parseInt(json.daily.sunset[0].slice(11, 13));
            hr -= hr > 12 ? 12 : 0;
            hr = hr.toString();
            mins = mins.toString().padStart(2, "0");
            return hr + ":" + mins;
          });
          setSunsetHour(() => {
            let hr = parseInt(json.daily.sunset[0].slice(11, 13));
            let mins = parseInt(json.daily.sunset[0].slice(14, 16));
            hr += Math.round(mins / 60);
            return hr;
          });
          setCloudCover(json.hourly.cloud_cover);
        })
        .catch((error) => {
          setLoading(false);
          console.log(error);
        });
    }
  }, [lat, lon]);

  // ON MOUNT AND CERTAINTY UPDATE
  useEffect(() => {
    setCertainty(props.certainty);
  }, [props.certainty]);
  return (
    <div className="info-div">
      <div>
        <BsClockFill className="info-icon-clock" />
        {loading ? (
          <Loader className="info-loader" color="rgb(186, 186, 200)" />
        ) : (
          <h2>{sunsetTime}</h2>
        )}
      </div>
      <div>
        <BsCloudFill className="info-icon-cloud" />
        {loading ? (
          <Loader className="info-loader" color="rgb(186, 186, 200)" />
        ) : (
          <h2>{cloudCover[sunsetHour]}</h2>
        )}
      </div>
      <div>
        <BsQuestionSquareFill className="info-icon-question" width="1rem" />
        {loading ? (
          <Loader className="info-loader" color="rgb(186, 186, 200)" />
        ) : (
          <h2>{`${certainty}%`}</h2>
        )}
      </div>
    </div>
  );
};

export default InfoCpt;
