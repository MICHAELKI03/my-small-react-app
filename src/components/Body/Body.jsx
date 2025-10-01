import React, { useState, useEffect, useMemo, memo } from "react";
import { useView } from "../../contexts/ViewContext";
import CardsView from "../CardsView/CardsView.jsx";
import GridView from "../GridView/GridView.jsx";
import userData from "../../appData/data.json";
import Colors from "../../constants/colors";
import "./Body.scss";

const Body = () => {
  const { currentView, isPending } = useView();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fallback data in case API fails - memoized to prevent unnecessary re-renders
  const fallbackData = useMemo(
    () => [
      {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "(555) 123-4567",
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "(555) 234-5678",
      },
      {
        id: 3,
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        phone: "(555) 345-6789",
      },
      {
        id: 4,
        name: "Sarah Wilson",
        email: "sarah.wilson@example.com",
        phone: "(555) 456-7890",
      },
    ],
    []
  );

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Simulate a small delay to show loading state
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Use the imported JSON data directly
        if (Array.isArray(userData) && userData.length > 0) {
          setData(userData);
        } else {
          setData(fallbackData);
        }
      } catch (err) {
        console.error("Error loading data:", err);
        setError(err.message);
        setData(fallbackData); // Use fallback data on error
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [fallbackData]);

  return (
    <main className="body">
      <section className="scrollable-content">
        {error && (
          <div
            className="error-message"
            style={{
              backgroundColor: Colors.status.error.background,
              color: Colors.status.error.text,
              padding: "10px",
              borderRadius: "4px",
              margin: "0 0 20px 0",
              border: `1px solid ${Colors.status.error.border}`,
            }}
          >
            <strong>Error:</strong> {error} (showing fallback data)
          </div>
        )}
        {loading ? (
          <div
            className="loading"
            style={{
              textAlign: "center",
              padding: "40px",
              fontSize: "18px",
              color: Colors.text.secondary,
            }}
          >
            <div
              style={{
                display: "inline-block",
                width: "20px",
                height: "20px",
                border: `3px solid ${Colors.status.loading.background}`,
                borderTop: `3px solid ${Colors.status.loading.spinner}`,
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                marginRight: "10px",
              }}
            ></div>
            Loading data...
          </div>
        ) : (
          <div
            style={{
              opacity: isPending ? 0.7 : 1,
              transition: "opacity 150ms ease",
            }}
          >
            {currentView === "cards" ? (
              <CardsView data={data} />
            ) : (
              <GridView data={data} />
            )}
          </div>
        )}
      </section>
    </main>
  );
};

export default memo(Body);
