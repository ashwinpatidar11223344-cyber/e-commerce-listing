import { useCallback, useEffect, useState } from "react";
import axios, { AxiosError } from "axios";

type ApiFunction<T> = () => Promise<T>;

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useApi<T>(apiFn: ApiFunction<T>): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiFn();
      setData(response);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          (err as AxiosError<{ message?: string }>)?.response?.data?.message ||
            err.message ||
            "Something went wrong"
        );
      } else {
        setError("Unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  }, [apiFn]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
