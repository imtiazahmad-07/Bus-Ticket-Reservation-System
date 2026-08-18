import { useMemo, useState } from "react";
import BusCard from "../components/BusCard";
import buses from "../data/buses";

function SearchBuses() {
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    busType: "",
    maxPrice: "",
    sort: "recommended",
  });

  const handleFilterChange = (event) => {
    const { name, value } = event.target;

    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  };

  const filteredBuses = useMemo(() => {
    let results = [...buses];

    if (filters.from.trim()) {
      results = results.filter((bus) =>
        bus.from.toLowerCase().includes(filters.from.toLowerCase())
      );
    }

    if (filters.to.trim()) {
      results = results.filter((bus) =>
        bus.to.toLowerCase().includes(filters.to.toLowerCase())
      );
    }

    if (filters.busType) {
      results = results.filter(
        (bus) => bus.busType === filters.busType
      );
    }

    if (filters.maxPrice) {
      results = results.filter(
        (bus) => bus.price <= Number(filters.maxPrice)
      );
    }

    if (filters.sort === "cheapest") {
      results.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "rating") {
      results.sort((a, b) => b.rating - a.rating);
    }

    return results;
  }, [filters]);

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-page-header">
          <p>FIND YOUR JOURNEY</p>
          <h1>Available Buses</h1>
          <span>
            Search and compare available Sada Bahar buses.
          </span>
        </div>

        <div className="search-layout">
          <aside className="filter-sidebar">
            <h2>Filters</h2>

            <div className="filter-group">
              <label htmlFor="from">From</label>

              <input
                id="from"
                name="from"
                type="text"
                placeholder="e.g. Quetta"
                value={filters.from}
                onChange={handleFilterChange}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="to">To</label>

              <input
                id="to"
                name="to"
                type="text"
                placeholder="e.g. Karachi"
                value={filters.to}
                onChange={handleFilterChange}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="busType">Bus Type</label>

              <select
                id="busType"
                name="busType"
                value={filters.busType}
                onChange={handleFilterChange}
              >
                <option value="">All Bus Types</option>
                <option value="AC Seater">AC Seater</option>
                <option value="AC Sleeper">AC Sleeper</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="maxPrice">Maximum Price</label>

              <select
                id="maxPrice"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
              >
                <option value="">Any Price</option>
                <option value="3000">PKR 3,000</option>
                <option value="4000">PKR 4,000</option>
                <option value="5000">PKR 5,000</option>
                <option value="6000">PKR 6,000</option>
              </select>
            </div>
          </aside>

          <section className="results-section">
            <div className="results-toolbar">
              <div>
                <strong>{filteredBuses.length}</strong>{" "}
                buses found
              </div>

              <select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
              >
                <option value="recommended">
                  Recommended
                </option>

                <option value="cheapest">
                  Cheapest
                </option>

                <option value="rating">
                  Highest Rated
                </option>
              </select>
            </div>

            {filteredBuses.length > 0 ? (
              <div className="bus-results">
                {filteredBuses.map((bus) => (
                  <BusCard key={bus.id} bus={bus} />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <h2>No buses found</h2>

                <p>
                  Try changing your search or filter options.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default SearchBuses;