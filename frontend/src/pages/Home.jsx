import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import company from "../data/company";
import routes from "../data/routes";

function Home() {
    const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    date: "",
    passengers: 1,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSearchData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSearch = (event) => {
  event.preventDefault();

  navigate("/search");
};

  return (
    <div className="home-page">
      {/* Hero Section */}

      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <p className="hero-label">WELCOME TO {company.name.toUpperCase()}</p>

            <h1>
              Book Your Bus Journey
              <span> With Ease</span>
            </h1>

            <p className="hero-description">
              Find comfortable and reliable bus journeys across Pakistan.
              Choose your route, select your seat, and reserve your ticket
              with ease.
            </p>
          </div>

          {/* Search Card */}

          <div className="search-card">
            <h2>Search Buses</h2>

            <form onSubmit={handleSearch}>
              <div className="search-grid">
                <div className="form-group">
                  <label htmlFor="from">From</label>

                  <input
                    id="from"
                    name="from"
                    type="text"
                    placeholder="Departure city"
                    value={searchData.from}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="to">To</label>

                  <input
                    id="to"
                    name="to"
                    type="text"
                    placeholder="Destination city"
                    value={searchData.to}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="date">Travel Date</label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={searchData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="passengers">Passengers</label>

                  <select
                    id="passengers"
                    name="passengers"
                    value={searchData.passengers}
                    onChange={handleChange}
                  >
                    <option value="1">1 Passenger</option>
                    <option value="2">2 Passengers</option>
                    <option value="3">3 Passengers</option>
                    <option value="4">4 Passengers</option>
                    <option value="5">5 Passengers</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="search-button">
                Search Buses
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Popular Routes */}

      <section className="popular-routes-section">
        <div className="container">
          <div className="section-heading">
            <p>EXPLORE OUR ROUTES</p>

            <h2>Popular Routes</h2>

            <span>
              Discover some of the most popular destinations served by Sada
              Bahar.
            </span>
          </div>

          <div className="routes-grid">
            {routes.map((route) => (
              <div className="route-card" key={route.id}>
                <div className="route-cities">
                  <strong>{route.from}</strong>

                  <span>→</span>

                  <strong>{route.to}</strong>
                </div>

                <div className="route-details">
                  <p>
                    Starting from{" "}
                    <strong>
                      PKR {route.startingPrice.toLocaleString()}
                    </strong>
                  </p>

                  <p>Duration: {route.duration}</p>
                </div>

                <Link to="/search" className="route-button">
                  View Buses
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}

      <section className="features-section">
        <div className="container">
          <div className="section-heading">
            <p>WHY CHOOSE US</p>

            <h2>Travel With Confidence</h2>

            <span>
              We make your bus booking experience simple and convenient.
            </span>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✓</div>

              <h3>Easy Booking</h3>

              <p>
                Search for your desired route and reserve your bus ticket in
                just a few simple steps.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">★</div>

              <h3>Comfortable Travel</h3>

              <p>
                Choose from comfortable buses and select the seat that suits
                you best.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔒</div>

              <h3>Secure Reservation</h3>

              <p>
                Your booking information is organized and securely managed
                throughout the reservation process.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">24</div>

              <h3>Customer Support</h3>

              <p>
                Get assistance whenever you need help with your bus
                reservation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;