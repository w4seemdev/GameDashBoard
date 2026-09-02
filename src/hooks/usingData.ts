// this one to publish the data
import { AxiosRequestConfig, CanceledError } from "axios";
import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { getDemoData } from "../services/demoData";


interface fetchResponse<T> {
    count: number;
    results: T[];

}
const useingData = <T>(endpoint: string, deps?: any[], requestConfig?: AxiosRequestConfig, p0?: any[]) => {
  const [dataa, setingData] = useState<T[]>([]); // store data here
  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    apiClient
      .get<fetchResponse<T>>(endpoint, { signal: controller.signal , ...requestConfig})
      .then((res) => {
        setingData(res.data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        // Without a VITE_RAWG_KEY, RAWG replies 401 with no CORS headers, so the
        // browser reports a generic network error and the dashboard has nothing
        // to render. Fall back to the bundled fixtures so the UI stays usable.
        const demo = getDemoData(endpoint, requestConfig?.params);
        if (demo) {
          setingData(demo as T[]);
          setError("");
        } else {
          setError(err.message);
        }
        setLoading(false);
      });
    return () => controller.abort();
  }, deps ? [...deps]: []);
  return { dataa, error, isLoading };};

export default useingData;