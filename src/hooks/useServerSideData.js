import { useState, useEffect, useCallback, useMemo } from "react";
import { useDebounce } from "../utils/debounce";

/**
 * Custom hook to simulate server-side data fetching for virtual scrolling
 * @param {Array} allData - The complete dataset (in real app, this would be replaced with API calls)
 * @param {string} searchText - Search filter text
 * @param {number} startIndex - Start index of visible range
 * @param {number} endIndex - End index of visible range
 * @param {number} bufferSize - Additional buffer size for smoother scrolling
 * @param {number} debounceDelay - Delay in milliseconds to debounce range changes (default: 300ms)
 */
const useServerSideData = (
  allData,
  searchText,
  startIndex,
  endIndex,
  bufferSize = 10,
  debounceDelay = 300
) => {
  const [visibleData, setVisibleData] = useState([]);
  const [dataStartIndex, setDataStartIndex] = useState(0); // Track where the data actually starts
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Debounce the range changes to prevent intermediate loading calls during scroll
  const debouncedStartIndex = useDebounce(startIndex, debounceDelay);
  const debouncedEndIndex = useDebounce(endIndex, debounceDelay);

  // Track if we're in a pending state (waiting for debounced values)
  const isPending = useMemo(() => {
    return startIndex !== debouncedStartIndex || endIndex !== debouncedEndIndex;
  }, [startIndex, debouncedStartIndex, endIndex, debouncedEndIndex]);

  // Filter data based on search text and get total count
  const { filteredData, totalCount } = useMemo(() => {
    if (!searchText || searchText.trim() === "") {
      return { filteredData: allData, totalCount: allData.length };
    }

    const searchLower = searchText.toLowerCase();
    const filtered = allData.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower) ||
        item.phone.toLowerCase().includes(searchLower)
    );
    return { filteredData: filtered, totalCount: filtered.length };
  }, [allData, searchText]);

  // Simulate server-side data fetching
  const fetchVisibleData = useCallback(
    async (start, end) => {
      setLoading(true);
      setError(null);

      try {
        // Simulate network delay - shorter for better UX during scrolling
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Calculate actual range with buffer
        const bufferedStart = Math.max(0, start - bufferSize);
        const bufferedEnd = Math.min(totalCount, end + bufferSize);

        // In a real application, this would be an API call like:
        // const response = await fetch(`/api/data?start=${bufferedStart}&end=${bufferedEnd}&search=${searchText}`);
        // const data = await response.json();

        // For now, simulate by slicing the filtered data
        const data = filteredData.slice(bufferedStart, bufferedEnd);

        setVisibleData(data);
        setDataStartIndex(bufferedStart); // Track where this data starts
      } catch (err) {
        setError(err.message);
        setVisibleData([]);
      } finally {
        setLoading(false);
      }
    },
    [filteredData, totalCount, bufferSize]
  );

  // Fetch data when debounced range changes
  useEffect(() => {
    if (
      typeof debouncedStartIndex === "number" &&
      typeof debouncedEndIndex === "number"
    ) {
      fetchVisibleData(debouncedStartIndex, debouncedEndIndex);
    }
  }, [debouncedStartIndex, debouncedEndIndex, fetchVisibleData]);

  // Initial data fetch
  useEffect(() => {
    fetchVisibleData(0, 50); // Initial load
  }, [filteredData, fetchVisibleData]); // Refetch when filtered data changes (e.g., search)

  return {
    visibleData,
    dataStartIndex, // Where the data actually starts (with buffer)
    totalCount,
    loading: loading || isPending, // Show loading state when either fetching or pending debounce
    error,
    refetch: () => fetchVisibleData(debouncedStartIndex, debouncedEndIndex),
  };
};

export default useServerSideData;
