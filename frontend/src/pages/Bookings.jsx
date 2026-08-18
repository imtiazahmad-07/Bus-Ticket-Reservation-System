import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import buses from "../data/buses";

function Booking() {
  const { id } = useParams();

  const bus = buses.find((item) => item.id === Number(id));

  const [selectedSeats, setSelectedSeats] = useState([]);

  /*
   * Temporary booked seats.
   *
   * Later the backend will provide these seats
   * from the database.
   */
  const bookedSeats = [2, 5, 9, 14, 21, 27];

  if (!bus) {
    return (
      <div className="not-found-page">
        <div className="container">
          <h1>Bus Not Found</h1>

          <p>
            The bus you are trying to book does not exist.
          </p>

          <Link to="/search" className="back-button">
            Back to Buses
          </Link>
        </div>
      </div>
    );
  }

  const seats = Array.from(
    { length: bus.totalSeats },
    (_, index) => index + 1
  );

  const toggleSeat = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) {
      return;
    }

    setSelectedSeats((previousSeats) => {
      if (previousSeats.includes(seatNumber)) {
        return previousSeats.filter(
          (seat) => seat !== seatNumber
        );
      }

      return [...previousSeats, seatNumber];
    });
  };

  const totalPrice = selectedSeats.length * bus.price;
  return (
    <div className="booking-page">
      <div className="container">
        {/* Page Header */}

        <div className="booking-header">
          <div>
            <p>BOOK YOUR JOURNEY</p>

            <h1>Select Your Seats</h1>

            <span>
              Choose your preferred seats for your journey.
            </span>
          </div>

          <Link to={`/bus/${bus.id}`} className="back-to-bus">
            ← Back to Bus Details
          </Link>
        </div>

        <div className="booking-layout">
          {/* Seat Selection */}

          <section className="seat-selection-card">
            <div className="seat-card-header">
              <div>
                <h2>{bus.busName}</h2>

                <p>
                  {bus.from} → {bus.to}
                </p>
              </div>

              <div className="seat-price">
                <strong>
                  PKR {bus.price.toLocaleString()}
                </strong>

                <span>per seat</span>
              </div>
            </div>

            {/* Legend */}

            <div className="seat-legend">
              <div>
                <span className="legend-seat available"></span>
                Available
              </div>

              <div>
                <span className="legend-seat selected"></span>
                Selected
              </div>

              <div>
                <span className="legend-seat booked"></span>
                Booked
              </div>
            </div>

            {/* Bus */}

            <div className="bus-seat-container">
              <div className="driver-area">
                <span>DRIVER</span>
              </div>

              <div className="bus-seats">
                {seats.map((seatNumber) => {
                  const isBooked =
                    bookedSeats.includes(seatNumber);

                  const isSelected =
                    selectedSeats.includes(seatNumber);

                  return (
                    <button
                      key={seatNumber}
                      type="button"
                      className={`seat ${
                        isBooked
                          ? "booked"
                          : isSelected
                          ? "selected"
                          : "available"
                      }`}
                      disabled={isBooked}
                      onClick={() => toggleSeat(seatNumber)}
                    >
                      {seatNumber}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Booking Summary */}

          <aside className="booking-summary">
            <h2>Booking Summary</h2>

            <div className="summary-route">
              <span>Journey</span>

              <strong>
                {bus.from} → {bus.to}
              </strong>
            </div>

            <div className="summary-info">
              <div>
                <span>Bus</span>

                <strong>{bus.busName}</strong>
              </div>

              <div>
                <span>Departure</span>

                <strong>{bus.departure}</strong>
              </div>

              <div>
                <span>Arrival</span>

                <strong>{bus.arrival}</strong>
              </div>
            </div>

            <div className="selected-seats-summary">
              <span>Selected Seats</span>

              {selectedSeats.length > 0 ? (
                <div className="selected-seat-list">
                  {selectedSeats
                    .sort((a, b) => a - b)
                    .map((seat) => (
                      <span key={seat}>
                        {seat}
                      </span>
                    ))}
                </div>
              ) : (
                <p>No seats selected</p>
              )}
            </div>

            <div className="price-summary">
              <div>
                <span>Seats</span>

                <strong>{selectedSeats.length}</strong>
              </div>

              <div>
                <span>Price per seat</span>

                <strong>
                  PKR {bus.price.toLocaleString()}
                </strong>
              </div>

              <div className="total-row">
                <span>Total</span>

                <strong>
                  PKR {totalPrice.toLocaleString()}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="continue-booking-button"
              disabled={selectedSeats.length === 0}
            >
              Continue
            </button>

            {selectedSeats.length === 0 && (
              <p className="select-seat-message">
                Please select at least one seat.
              </p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Booking;