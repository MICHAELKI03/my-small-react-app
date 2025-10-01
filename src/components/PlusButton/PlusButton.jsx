import React, { useState } from "react";
import { PlusIcon } from "../icons";
import "./PlusButton.scss";
import "../shared/Popup.scss";

/**
 * Plus Button component with popup functionality
 * This component will be registered as a HEADER_ACTION
 */
const PlusButton = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleAddClick = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <>
      <button className="add-button" onClick={handleAddClick}>
        <PlusIcon className="plus-icon" />
      </button>

      {isPopupOpen && (
        <div className="popup-overlay" onClick={(e) => e.stopPropagation()}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={handleClosePopup}>
              ×
            </button>
            <p>Hi there</p>
          </div>
        </div>
      )}
    </>
  );
};

export default PlusButton;
