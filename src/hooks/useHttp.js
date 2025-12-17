import { useState, useCallback } from "react";

export function useHttp() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendRequest = useCallback(async (url, options) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error("Request failed");
      }

      return await response.json();
    } catch (err) {
      setError(err.message || "Something went wrong");
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isLoading, error, sendRequest };
}
