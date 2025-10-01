import React, { useRef, useEffect, useState, memo, useMemo } from "react";
import { useSelector } from "react-redux";
import { selectSearchText } from "../../store/searchSlice";
import useVirtualScrolling from "../../hooks/useVirtualScrolling";
import useServerSideData from "../../hooks/useServerSideData";
import { CONTAINER_BODY_MAX_HEIGHT } from "../../constants/layout";
import SkeletonRow from "../SkeletonRow/SkeletonRow.jsx";
import Colors from "../../constants/colors";
import "./GridView.scss";

const GridView = memo(({ data }) => {
  const containerRef = useRef(null);
  const searchText = useSelector(selectSearchText);

  // Memoize constants to prevent unnecessary re-renders
  const gridConfig = useMemo(
    () => ({
      ITEM_HEIGHT: 50,
      PAGE_SIZE: 50,
      BUFFER_SIZE: 10,
    }),
    []
  );

  const [currentRange, setCurrentRange] = useState({
    start: 0,
    end: gridConfig.PAGE_SIZE,
  });

  // Use server-side data hook
  const { visibleData, dataStartIndex, totalCount, loading, error } =
    useServerSideData(
      data,
      searchText,
      currentRange.start,
      currentRange.end,
      gridConfig.BUFFER_SIZE, // buffer size
      100 // reduced debounce delay for more responsive skeletons
    );

  const {
    visibleItems,
    totalHeight,
    handleScroll,
    observeContainer,
    startIndex,
    endIndex,
  } = useVirtualScrolling(
    totalCount,
    visibleData,
    gridConfig.PAGE_SIZE,
    gridConfig.ITEM_HEIGHT
  );

  // Update current range when virtual scrolling range changes
  useEffect(() => {
    if (startIndex !== currentRange.start || endIndex !== currentRange.end) {
      setCurrentRange({ start: startIndex, end: endIndex });
    }
  }, [startIndex, endIndex, currentRange]);

  useEffect(() => {
    if (containerRef.current) {
      const cleanup = observeContainer(containerRef.current);
      return cleanup;
    }
  }, [observeContainer]);

  // Add/remove scrollable class based on whether content exceeds container height
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const maxHeight = CONTAINER_BODY_MAX_HEIGHT; // Match the max-height in CSS
      const needsScrolling = totalHeight > maxHeight;

      if (needsScrolling) {
        container.classList.add("scrollable");
      } else {
        container.classList.remove("scrollable");
      }
    }
  }, [totalHeight]);

  return (
    <div className="grid-container">
      {error && (
        <div
          style={{
            backgroundColor: Colors.status.error.background,
            color: Colors.status.error.text,
            padding: "10px",
            borderRadius: "4px",
            margin: "10px",
            border: `1px solid ${Colors.status.error.border}`,
          }}
        >
          Error loading data: {error}
        </div>
      )}
      <table className="grid-table">
        <thead className="grid-header-sticky">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
      </table>
      <div
        className="grid-body virtual-scroll-container"
        ref={containerRef}
        onScroll={handleScroll}
      >
        <div
          className="virtual-scroll-spacer"
          style={{ height: totalHeight, position: "relative" }}
        >
          {(() => {
            // Show skeletons when loading or when we don't have data for the current range
            const shouldShowSkeletons =
              loading ||
              !visibleData ||
              visibleData.length === 0 ||
              startIndex < dataStartIndex ||
              endIndex > dataStartIndex + visibleData.length;

            if (!shouldShowSkeletons) return null;

            // Calculate number of visible rows based on current range
            const expectedItems = endIndex - startIndex;
            const visibleRowCount = Math.min(expectedItems, 15);

            // Create a set of indices that have actual data
            const dataIndices = new Set();
            if (visibleData && visibleData.length > 0) {
              visibleData.forEach((item, dataIndex) => {
                dataIndices.add(dataStartIndex + dataIndex);
              });
            }

            return Array.from({ length: visibleRowCount })
              .map((_, index) => {
                const globalIndex = startIndex + index;

                // Show skeleton if we don't have data for this position or if we're loading
                if (!loading && dataIndices.has(globalIndex)) return null;

                return (
                  <SkeletonRow
                    key={`skeleton-${globalIndex}`}
                    style={{
                      position: "absolute",
                      top: globalIndex * gridConfig.ITEM_HEIGHT,
                      width: "100%",
                      height: gridConfig.ITEM_HEIGHT,
                      zIndex: loading ? 3 : 1, // Higher z-index when actively loading
                    }}
                  />
                );
              })
              .filter(Boolean);
          })()}
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="virtual-row"
              style={{
                position: "absolute",
                top: item.offsetY,
                width: "100%",
                height: gridConfig.ITEM_HEIGHT,
                display: "flex",
                zIndex: 2, // Ensure real data appears above skeletons
              }}
            >
              <div className="virtual-cell contact-name">{item.name}</div>
              <div className="virtual-cell contact-email">{item.email}</div>
              <div className="virtual-cell contact-phone">{item.phone}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default GridView;
