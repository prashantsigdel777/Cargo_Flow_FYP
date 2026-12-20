function Home() {
  return (
    <main id="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">NEPAL'S DIGITAL FREIGHT PLATFORM</span>

          <h1>
            Connecting Businesses.
            <br />
            <span>Moving Nepal.</span>
          </h1>

          <p>
            CargoFlow connects factories and businesses with transport operators
            across Nepal. Find suitable trucks, simplify freight bookings and
            manage your transportation in one place.
          </p>

          <div className="hero-actions">
            <button className="primary-btn" disabled>
              Find a Truck →
            </button>

            <button className="secondary-btn" disabled>
              Become an Operator
            </button>
          </div>

          <small>Early development prototype</small>
        </div>

        <div className="hero-visual">
          <svg
            viewBox="0 0 400 250"
            role="img"
            aria-label="CargoFlow freight truck"
          >
            <path
              d="M0 190L80 70L150 150L230 35L340 160L400 100V250H0Z"
              fill="#cce5d7"
            />
            <rect x="0" y="215" width="400" height="35" fill="#52665d" />
            <rect
              x="45"
              y="110"
              width="220"
              height="95"
              rx="8"
              fill="#176950"
            />
            <path d="M270 135H320L355 175V205H270Z" fill="#176950" />
            <path d="M280 145H315L337 172H280Z" fill="#d9f3eb" />
            <rect
              x="40"
              y="200"
              width="320"
              height="15"
              rx="4"
              fill="#233c32"
            />
            <circle cx="85" cy="218" r="20" fill="#233c32" />
            <circle cx="135" cy="218" r="20" fill="#233c32" />
            <circle cx="320" cy="218" r="20" fill="#233c32" />
            <circle cx="85" cy="218" r="9" fill="#a7c4b5" />
            <circle cx="135" cy="218" r="9" fill="#a7c4b5" />
            <circle cx="320" cy="218" r="9" fill="#a7c4b5" />
            <text
              x="155"
              y="165"
              fill="white"
              fontSize="26"
              fontWeight="bold"
              textAnchor="middle"
            >
              CargoFlow
            </text>
          </svg>
        </div>
      </section>

      <section className="services" id="services">
        <h2>Smarter Freight. Simpler Logistics.</h2>
        <p>Designed for the transportation industry in Nepal.</p>

        <div className="service-grid">
          <article className="service-card">
            <span>🚛</span>
            <h3>Find Suitable Trucks</h3>
            <p>
              Discover vehicles based on cargo weight, route and availability.
            </p>
          </article>

          <article className="service-card">
            <span>📋</span>
            <h3>Freight Booking</h3>
            <p>
              Connect with transport operators and simplify your booking
              process.
            </p>
          </article>

          <article className="service-card">
            <span>📍</span>
            <h3>Delivery Updates</h3>
            <p>Follow shipment progress from pickup to final delivery.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;
