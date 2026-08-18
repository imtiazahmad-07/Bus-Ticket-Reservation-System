import { Link } from "react-router-dom";

function BusCard({ bus }) {
  return (
    <article className="bus-card">
      <div className="bus-card-header">
        <div>
          <p className="bus-operator">{bus.operator}</p>

          <h3>{bus.busName}</h3>

          <span className="bus-type">{bus.busType}</span>
        </div>

        <div className="bus-rating">
          ★ {bus.rating}
        </div>
      </div>

      <div className="bus-route">
        <div>
          <strong>{bus.departure}</strong>
          <span>{bus.from}</span>
        </div>

        <div className="route-duration">
          <span>{bus.duration}</span>
          <div className="route-line"></div>
        </div>

        <div className="arrival">
          <strong>{bus.arrival}</strong>
          <span>{bus.to}</span>
        </div>
      </div>

      <div className="bus-amenities">
        {bus.amenities.map((amenity) => (
          <span key={amenity}>{amenity}</span>
        ))}
      </div>

      <div className="bus-card-footer">
        <div>
          <span className="available-seats">
            {bus.availableSeats} seats available
          </span>

          <strong className="bus-price">
            PKR {bus.price.toLocaleString()}
          </strong>

          <small>per passenger</small>
        </div>

        <Link to={`/bus/${bus.id}`} className="view-bus-button">
          View Bus
        </Link>
      </div>
    </article>
  );
}

export default BusCard;