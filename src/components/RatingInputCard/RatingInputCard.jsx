import { useEffect, useState, useContext } from "react";
import "./RatingInputCard.css";
import { rawDataTodayContext } from "../../pages/Home";
import { useNavigate } from "react-router-dom";

function getCurrentDate() {
  let date = new Date();
  date.setDate(date.getDate());

  const full_date =
    date.getFullYear() +
    "-" +
    (date.getMonth() + 1).toString().padStart(2, "0") +
    "-" + // str(str(month+1).padstart)
    date.getDate().toString().padStart(2, "0");

  return full_date;
}

const RatingInputCard = () => {
  const [value, setValue] = useState();
  const [error, setError] = useState();
  const [submitted, setSubmitted] = useState(
    localStorage.getItem("submitted")
      ? localStorage.getItem("submitted")
      : false
  );
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [rawDataToday, setRawDataToday] = useContext(rawDataTodayContext);

  function onInputChange(e) {
    const num = e.target.value;
    if (num < 0) {
      setError("No negative numbers");
    } else if (num > 100) {
      setError("Rating is too good");
    } else {
      setError("");
      setValue(num);
    }
  }

  function onSubmit() {
    const data = {
      rating: value,
      date: getCurrentDate(),
      ...rawDataToday,
    };
    console.log(data);
    setSubmitted(true);
    fetch(`http://localhost:5555/sunsets`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((error) => {
        setLoading(false);
        alert("An error occured. Check console");
        console.log(error);
      });
  }

  useEffect(() => {
    setSubmitted(false);
  }, []);

  useEffect(() => {
    localStorage.setItem("submitted", submitted);
  }, [submitted]);

  return (
    <div id="input-div">
      <header id="input-card">
        <h2 id="rating-input-label">
          Rate today's sunset to help get even better predictions
        </h2>
        <div id="rating-error-label">{error}</div>
        <div id="rating-input-total-div">
          {submitted ? (
            <h3 id="rating-value-label">{value}</h3>
          ) : (
            <input id="rating-input" type="number" onChange={onInputChange} />
          )}
          <h3 id="rating-total-label">/ 100</h3>
        </div>

        <button
          id="rating-input-button"
          onClick={onSubmit}
          disabled={submitted}
        >
          SUBMIT
        </button>
      </header>
    </div>
  );
};

export default RatingInputCard;
