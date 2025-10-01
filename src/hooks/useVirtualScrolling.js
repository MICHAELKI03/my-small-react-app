import { useState, useEffect, useCallback, useMemo } from "react";

const useVirtualScrolling = (
  totalCount,
  visibleData,
  pageSize = 20,
  itemHeight = 50
) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);

  // Calculate total height of all items
  const totalHeight = useMemo(
    () => totalCount * itemHeight,
    [totalCount, itemHeight]
  );

  // Calculate which items should be visible
  const visibleRange = useMemo(() => {
    if (containerHeight === 0) return { start: 0, end: pageSize };

    const start = Math.floor(scrollTop / itemHeight);
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const end = Math.min(start + visibleCount + 5, totalCount); // Add buffer of 5 items

    // Prevent range changes when we're at the bottom to avoid endless loading
    const maxScrollTop = Math.max(0, totalCount * itemHeight - containerHeight);
    const isNearBottom = scrollTop >= maxScrollTop - 10; // 10px threshold

    if (isNearBottom) {
      // When at bottom, ensure consistent end index
      const stableEnd = totalCount;
      const stableStart = Math.max(0, stableEnd - visibleCount - 5);
      return { start: stableStart, end: stableEnd };
    }

    return { start, end };
  }, [scrollTop, containerHeight, itemHeight, totalCount, pageSize]);

  // Get visible items with their positions
  const visibleItems = useMemo(() => {
    if (!visibleData || visibleData.length === 0) return [];

    return visibleData.map((item, index) => ({
      ...item,
      index: visibleRange.start + index,
      offsetY: (visibleRange.start + index) * itemHeight,
    }));
  }, [visibleData, visibleRange.start, itemHeight]);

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
      setContainerHeight(entries[0].contentRect.height);
    }
  }, []);

  // Set up resize observer
  useEffect(() => {
    const resizeObserver = new ResizeObserver(handleResize);
    return () => resizeObserver.disconnect();
  }, [handleResize]);

  // Observe container element
  const observeContainer = useCallback(
    (element) => {
      if (element) {
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(element);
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
    containerHeight,
    visibleRange,
    // Additional properties for server-side data fetching
    startIndex: visibleRange.start,
    endIndex: visibleRange.end,
    itemsNeeded: visibleRange.end - visibleRange.start,
  };
};

export default useVirtualScrolling;
