import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import Logo from "../components/Logo";
import "../styles/Auth.css";

const dashboards = {
  customer: {
    title: "Factory Dashboard",
    features: ["Find Trucks", "My Bookings", "Payments", "Reports"],
  },

  operator: {
    title: "Transport Operator Dashboard",
    features: [
      "Manage Trucks",
      "Manage Drivers",
      "Booking Requests",
      "Reports",
    ],
  },

  driver: {
    title: "Driver Dashboard",
    features: ["Assigned Trips", "Delivery Updates", "Trip History"],
  },

  admin: {
    title: "Admin Dashboard",
    features: [
      "Manage Users",
      "Approve Operators",
      "Manage Tariffs",
      "Reports",
    ],
  },
};

function Dashboard() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setUser(null);
    setError("");

    api
      .get(`/api/dashboard/${role}`)
      .then((response) => {
        if (active) {
          setUser(response.data.user);
        }
      })
      .catch((err) => {
        if (!active) return;

        if (err.response?.status === 401) {
          navigate("/login", { replace: true });
        } else {
          setError(err.response?.data?.message || "Access denied.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [role, navigate]);

  const handleLogout = async () => {
    setLoggingOut(true);
    setError("");

    try {
      await api.get("/sanctum/csrf-cookie");

      await api.post("/api/logout");

      window.location.replace("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Logout failed (${err.response?.status || "network error"}).`,
      );

      setLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <main className="auth-page">
        <p>Loading dashboard...</p>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-card" style={{ maxWidth: "800px" }}>
        <Logo />

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        {user && dashboards[role] && (
          <>
            <h1>{dashboards[role].title}</h1>

            <p>Welcome, {user.name}.</p>

            <h3>Planned features</h3>

            <ul style={{ padding: "24px" }}>
              {dashboards[role].features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        )}

        <button type="button" onClick={handleLogout} disabled={loggingOut}>
          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </div>
    </main>
  );
}

export default Dashboard;
