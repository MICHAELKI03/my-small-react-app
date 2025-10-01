import { useState, useCallback, useMemo } from "react";

const useGridVirtualScrolling = (
  totalCount,
  visibleData,
  itemWidth = 300,
  itemHeight = 120,
  gap = 24
) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);

  // Calculate how many items fit per row
  const itemsPerRow = useMemo(() => {
    if (containerWidth === 0) return 1;
    return Math.floor((containerWidth + gap) / (itemWidth + gap)) || 1;
  }, [containerWidth, itemWidth, gap]);

  // Calculate total number of rows
  const totalRows = useMemo(() => {
    return Math.ceil(totalCount / itemsPerRow);
  }, [totalCount, itemsPerRow]);

  // Calculate total height of all rows
  const totalHeight = useMemo(() => {
    return totalRows * (itemHeight + gap) - gap; // Subtract last gap
  }, [totalRows, itemHeight, gap]);

  // Calculate which rows should be visible
  const visibleRange = useMemo(() => {
    if (containerHeight === 0) return { startRow: 0, endRow: 1 };

    const rowHeight = itemHeight + gap;
    const startRow = Math.floor(scrollTop / rowHeight);
    const visibleRows = Math.ceil(containerHeight / rowHeight);
    const endRow = Math.min(startRow + visibleRows + 2, totalRows); // Add buffer of 2 rows

    return { startRow, endRow };
  }, [scrollTop, containerHeight, itemHeight, gap, totalRows]);

  // Get visible items with their positions
  const visibleItems = useMemo(() => {
    if (!visibleData || visibleData.length === 0) return [];

    const items = [];
    const { startRow, endRow } = visibleRange;
    const startIndex = startRow * itemsPerRow;

    visibleData.forEach((item, dataIndex) => {
      const globalIndex = startIndex + dataIndex;
      if (globalIndex >= totalCount) return;

      const row = Math.floor(globalIndex / itemsPerRow);
      const col = globalIndex % itemsPerRow;

      if (row >= startRow && row < endRow) {
        const x = col * (itemWidth + gap);
        const y = row * (itemHeight + gap);

        items.push({
          ...item,
          index: globalIndex,
          offsetX: x,
          offsetY: y,
          row,
          col,
        });
      }
    });

    return items;
  }, [
    visibleData,
    visibleRange,
    itemsPerRow,
    itemWidth,
    itemHeight,
    gap,
    totalCount,
  ]);

  // Handle scroll events with requestAnimationFrame for better performance
  const handleScroll = useCallback((event) => {
    const scrollTop = event.target.scrollTop;
    requestAnimationFrame(() => {
      setScrollTop(scrollTop);
    });
  }, []);

  // Handle container resize
  const handleResize = useCallback((entries) => {
    if (entries[0]) {
      const { width, height } = entries[0].contentRect;
      setContainerWidth(width);
      setContainerHeight(height);
    }
  }, []);

  // Observe container element
  const observeContainer = useCallback(
    (element) => {
      if (element) {
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(element);
        setContainerWidth(element.clientWidth);
        setContainerHeight(element.clientHeight);

        return () => resizeObserver.disconnect();
      }
    },
    [handleResize]
  );

  return {
    visibleItems,
    totalHeight,
    handleScroll,
    observeContainer,
    scrollTop,
    containerWidth,
    containerHeight,
    itemsPerRow,
    totalRows,
    visibleRange,
    // Additional properties for server-side data fetching
    startIndex: visibleRange.startRow * itemsPerRow,
    endIndex: Math.min(visibleRange.endRow * itemsPerRow, totalCount),
    itemsNeeded:
      Math.min(visibleRange.endRow * itemsPerRow, totalCount) -
      visibleRange.startRow * itemsPerRow,
  };
};

export default useGridVirtualScrolling;
