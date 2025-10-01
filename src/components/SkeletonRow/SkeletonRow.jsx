import React from "react";
import "./SkeletonRow.scss";

const SkeletonRow = ({ style }) => {
  return (
    <div className="skeleton-row" style={style}>
      <div className="skeleton-cell skeleton-name">
        <div className="skeleton-text skeleton-name-text"></div>
      </div>
      <div className="skeleton-cell skeleton-email">
        <div className="skeleton-text skeleton-email-text"></div>
      </div>
      <div className="skeleton-cell skeleton-phone">
        <div className="skeleton-text skeleton-phone-text"></div>
      </div>
    </div>
  );
};

export default SkeletonRow;
