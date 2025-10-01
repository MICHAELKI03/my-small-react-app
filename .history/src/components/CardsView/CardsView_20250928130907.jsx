import React, { useRef, useEffect, useState, memo, useMemo } from "react";
import { useSelector } from "react-redux";
import { selectSearchText } from "../../store/searchSlice";
import useGridVirtualScrolling from "../../hooks/useGridVirtualScrolling";
import useServerSideData from "../../hooks/useServerSideData";
import SkeletonCard from "../SkeletonCard/SkeletonCard.jsx";
import { CONTAINER_MAX_HEIGHT } from "../../constants/layout";
import Colors from "../../constants/colors";
import "./CardsView.scss";

const CardsView = memo(({ data }) => {
  const containerRef = useRef(null);
  const searchText = useSelector(selectSearchText);

  // Memoize constants to prevent unnecessary re-renders
  const cardConfig = useMemo(
    () => ({
      ITEM_WIDTH: 300,
      ITEM_HEIGHT: 180,
      GAP: 24,
    }),
    []
  );

  const [hoveredField, setHoveredField] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [currentRange, setCurrentRange] = useState({ start: 0, end: 50 });

  // Use server-side data hook
  const { visibleData, dataStartIndex, totalCount, loading, error } =
    useServerSideData(
      data,
      searchText,
      currentRange.start,
      currentRange.end,
      10, // buffer size
      100 // reduced debounce delay for more responsive skeletons
    );

  const {
    visibleItems,
    totalHeight,
    handleScroll,
    observeContainer,
    startIndex,
    endIndex,
  } = useGridVirtualScrolling(
    totalCount,
    visibleData,
    cardConfig.ITEM_WIDTH,
    cardConfig.ITEM_HEIGHT,
    cardConfig.GAP
  );

  // Update current range when virtual scrolling range changes
  useEffect(() => {
    if (startIndex !== currentRange.start || endIndex !== currentRange.end) {
      setCurrentRange({ start: startIndex, end: endIndex });
    }
  }, [startIndex, endIndex, currentRange]);

  const isTextTruncated = (element) => {
    return element.scrollWidth > element.clientWidth;
  };

  const handleMouseEnter = (fieldId, text, event) => {
    // Only show tooltip if text is actually truncated
    if (!isTextTruncated(event.target)) {
      return;
    }

    const rect = event.target.getBoundingClientRect();
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
    setHoveredField({ id: fieldId, text });
  };

  const handleMouseLeave = () => {
    setHoveredField(null);
  };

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
      const maxHeight = CONTAINER_MAX_HEIGHT; // Match the max-height in CSS
      const needsScrolling = totalHeight > maxHeight;

      if (needsScrolling) {
        container.classList.add("scrollable");
      } else {
        container.classList.remove("scrollable");
      }
    }
  }, [totalHeight]);

  return (
    <>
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
      <div
        className="cards-container virtual-scroll-container"
        ref={containerRef}
        onScroll={handleScroll}
      >
        <div
          className="virtual-scroll-spacer"
          style={{ height: totalHeight, position: "relative" }}
        >
          {(() => {
            const itemsPerRow =
              Math.floor(
                (containerRef.current?.clientWidth || 900) /
                  (cardConfig.ITEM_WIDTH + cardConfig.GAP)
              ) || 1;

            // Create a set of indices that have actual data
            const dataIndices = new Set();
            if (visibleData && visibleData.length > 0) {
              visibleData.forEach((item, dataIndex) => {
                dataIndices.add(dataStartIndex + dataIndex);
              });
            }

            // Show skeletons when loading OR when we don't have data for the current range
            const needsSkeletons = loading || dataIndices.size === 0;
            if (!needsSkeletons) return null;

            // Calculate skeleton count based on the expected visible range
            const expectedItems = endIndex - startIndex;
            const skeletonCount = Math.min(expectedItems, 20);

            return Array.from({ length: skeletonCount })
              .map((_, index) => {
                const globalIndex = startIndex + index;

                // Don't show skeleton if we already have data for this position
                if (dataIndices.has(globalIndex)) return null;

                const row = Math.floor(globalIndex / itemsPerRow);
                const col = globalIndex % itemsPerRow;

                return (
                  <SkeletonCard
                    key={`skeleton-${globalIndex}`}
                    style={{
                      position: "absolute",
                      left: col * (cardConfig.ITEM_WIDTH + cardConfig.GAP),
                      top: row * (cardConfig.ITEM_HEIGHT + cardConfig.GAP),
                      width: cardConfig.ITEM_WIDTH,
                      height: cardConfig.ITEM_HEIGHT,
                      zIndex: 1, // Lower z-index, real data will appear above
                    }}
                  />
                );
              })
              .filter(Boolean);
          })()}
          {(() => {
            // Create a set of indices that have actual data
            const dataIndices = new Set();
            if (visibleData && visibleData.length > 0) {
              visibleData.forEach((item, dataIndex) => {
                dataIndices.add(dataStartIndex + dataIndex);
              });
            }

            // Only show real data items that are within the current expected range
            // and for which we have actual data
            return visibleItems
              .filter((item) => {
                // Check if this item's global index is within our expected range
                const globalIndex = item.index;
                const isInRange =
                  globalIndex >= startIndex && globalIndex < endIndex;
                const hasData = dataIndices.has(globalIndex);

                // Only show if it's in range and we have data for it
                return isInRange && hasData;
              })
              .map((item) => (
                <div
                  key={item.id}
                  className="card"
                  style={{
                    position: "absolute",
                    left: item.offsetX,
                    top: item.offsetY,
                    width: cardConfig.ITEM_WIDTH,
                    height: cardConfig.ITEM_HEIGHT,
                    zIndex: 2, // Ensure real data appears above skeletons
                  }}
                >
                  <div className="card-header">
                    <h3
                      className="truncated-text"
                      onMouseEnter={(e) =>
                        handleMouseEnter(`name-${item.id}`, item.name, e)
                      }
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.name}
                    </h3>
                  </div>
                  <div className="card-content">
                    <div className="contact-info">
                      <div className="contact-field">
                        <strong>Email:</strong>
                        <span
                          className="truncated-text"
                          onMouseEnter={(e) =>
                            handleMouseEnter(`email-${item.id}`, item.email, e)
                          }
                          onMouseLeave={handleMouseLeave}
                        >
                          {item.email}
                        </span>
                      </div>
                      <div className="contact-field">
                        <strong>Phone:</strong>
                        <span className="phone-number">{item.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ));
          })()}
        </div>
      </div>

      {hoveredField && (
        <div
          className="tooltip"
          style={{
            position: "fixed",
            left: tooltipPosition.x,
            top: tooltipPosition.y,
            transform: "translateX(-50%) translateY(-100%)",
            zIndex: 1000,
          }}
        >
          {hoveredField.text}
        </div>
      )}
    </>
  );
});

export default CardsView;
