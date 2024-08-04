import DataCard from "../DataCard/DataCard";
import "./DataCardContainer.css";

function DataCardContainer({ location }) {
  return (
    <div className="data-card-container">
      <DataCard dayInc="0" location={location} />
      <DataCard dayInc="1" location={location} />
      <DataCard dayInc="2" location={location} />
    </div>
  );
}

export default DataCardContainer;
