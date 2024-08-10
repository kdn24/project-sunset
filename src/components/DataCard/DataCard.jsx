import React, { useState } from "react";
import RatingCpt from "./Rating";
import InfoCpt from "./Info";
import "./DataCard.css";

function getDay(day_increase) {
  let ind_to_day = {
    0: "SUNDAY",
    1: "MONDAY",
    2: "TUESDAY",
    3: "WEDNESDAY",
    4: "THURSDAY",
    5: "FRIDAY",
    6: "SATURDAY",
  };
  let day_inc = parseInt(day_increase);

  let date = new Date();
  date.setDate(date.getDate() + day_inc); // increase day relative to today

  let day = null;

  if (day_inc == 0) {
    day = "TODAY";
  } else if (day_inc == 1) {
    day = "TOMORROW";
  } else {
    day = ind_to_day[date.getDay()];
  }

  return day;
}

function DataCard(props) {
  const [certainty, setCertainty] = useState(null);

  return (
    <header className="data-card">
      <h2 className="day-disp">{getDay(props.dayInc)}</h2>
      <div className="data-card-data-div">
        <RatingCpt
          dayInc={props.dayInc}
          location={props.location}
          setCertainty={setCertainty}
        />
        <hr />
        <InfoCpt
          dayInc={props.dayInc}
          location={props.location}
          certainty={certainty}
        />
      </div>
    </header>
  );
}

export default DataCard;
