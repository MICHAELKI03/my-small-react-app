import React from "react";
import "./SkeletonCard.scss";

const SkeletonCard = ({ style }) => {
  return (
    <div className="skeleton-card" style={style}>
      <div className="skeleton-card-header">
        <div className="skeleton-text skeleton-title"></div>
      </div>
      <div className="skeleton-card-content">
        <div className="skeleton-contact-info">
          <div className="skeleton-contact-field">
            <div className="skeleton-text skeleton-label"></div>
            <div className="skeleton-text skeleton-value"></div>
          </div>
          <div className="skeleton-contact-field">
            <div className="skeleton-text skeleton-label"></div>
            <div className="skeleton-text skeleton-value"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
