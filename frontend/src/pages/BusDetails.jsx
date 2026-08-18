import { Link, useParams } from "react-router-dom";
import buses from "../data/buses";

function BusDetails() {
  const { id } = useParams();

  const bus = buses.find((item) => item.id === Number(id));

  if (!bus) {
    return (
      <div className="not-found-page">
        <div className="container">
          <h1>Bus Not Found</h1>

          <p>
            The bus you are looking for does not exist.
          </p>

          <Link to="/search" className="back-button">
            Back to Buses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bus-details-page">
      <div className="container">
        {/* Breadcrumb */}

        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/search">Search Buses</Link>
          <span>›</span>
          <span>{bus.busName}</span>
        </div>

        {/* Main Header */}

        <section className="bus-details-header">
          <div>
            <p className="details-operator">
              {bus.operator}
            </p>

            <h1>{bus.busName}</h1>

            <span className="details-bus-type">
              {bus.busType}
            </span>
          </div>

          <div className="details-rating">
            <strong>★ {bus.rating}</strong>
            <span>Excellent</span>
          </div>
        </section>

        {/* Journey */}

        <section className="journey-card">
          <h2>Journey Details</h2>

          <div className="journey-info">
            <div className="journey-location">
              <span>Departure</span>

              <strong>{bus.departure}</strong>

              <p>{bus.from}</p>
            </div>

            <div className="journey-middle">
              <span>{bus.duration}</span>

              <div className="journey-line">
                <span>●</span>
                <div></div>
                <span>●</span>
              </div>
            </div>

            <div className="journey-location arrival-location">
              <span>Arrival</span>

              <strong>{bus.arrival}</strong>

              <p>{bus.to}</p>
            </div>
          </div>
        </section>

        {/* Details Grid */}

        <div className="details-grid">
          {/* Amenities */}

          <section className="details-card">
            <h2>Bus Amenities</h2>

            <div className="amenities-list">
              {bus.amenities.map((amenity) => (
                <div className="amenity-item" key={amenity}>
                  <span className="amenity-icon">✓</span>

                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Ticket Information */}

          <section className="details-card">
            <h2>Ticket Information</h2>

            <div className="ticket-info-list">
              <div>
                <span>Ticket Price</span>

                <strong>
                  PKR {bus.price.toLocaleString()}
                </strong>
              </div>

              <div>
                <span>Total Seats</span>

                <strong>{bus.totalSeats}</strong>
              </div>

              <div>
                <span>Available Seats</span>

                <strong className="available-text">
                  {bus.availableSeats}
                </strong>
              </div>

              <div>
                <span>Bus Type</span>

                <strong>{bus.busType}</strong>
              </div>
            </div>
          </section>
        </div>

        {/* Policies */}

        <section className="details-card policy-card">
          <h2>Booking Information</h2>

          <div className="policy-grid">
            <div>
              <strong>Cancellation</strong>

              <p>
                Cancellation policies may vary depending on
                the booking date and ticket conditions.
              </p>
            </div>

            <div>
              <strong>Reporting Time</strong>

              <p>
                Please arrive at the departure terminal at
                least 30 minutes before departure.
              </p>
            </div>

            <div>
              <strong>Identification</strong>

              <p>
                Passengers may be required to present valid
                identification during boarding.
              </p>
            </div>
          </div>
        </section>

        {/* Booking Action */}

        <section className="booking-action">
          <div>
            <span>Ticket Price</span>

            <strong>
              PKR {bus.price.toLocaleString()}
            </strong>

            <small>per passenger</small>
          </div>

          <Link
            to={`/booking/${bus.id}`}
            className="continue-button"
          >
            Select Seats
          </Link>
        </section>
      </div>
    </div>
  );
}

export default BusDetails;