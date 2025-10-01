import React, { memo, useCallback } from "react";
import { CardsIcon, GridIcon } from "../icons";
import "./ViewToggle.scss";

const ViewToggle = memo(({ currentView, onViewChange }) => {
  const handleToggle = useCallback(() => {
    const newView = currentView === "cards" ? "grid" : "cards";
    onViewChange(newView);
  }, [currentView, onViewChange]);

  return (
    <button className="view-toggle" onClick={handleToggle} title="Switch View">
      <div className="toggle-icons">
        <div
          className={`icon-cards ${currentView === "cards" ? "active" : ""}`}
        >
          <CardsIcon width="20" height="20" />
        </div>
        <div className={`icon-grid ${currentView === "grid" ? "active" : ""}`}>
          <GridIcon width="20" height="20" />
        </div>
      </div>
      <span className="toggle-text">
        {currentView === "cards" ? "Grid View" : "Card View"}
      </span>
    </button>
  );
};

});

export default ViewToggle;
