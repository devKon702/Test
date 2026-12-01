import { useEffect, useRef } from "react";

function useInterval(fn: () => void, delay: number | null) {
  const fnRef = useRef(fn);
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  useEffect(() => {
    if (delay == null) return;
    const id = setInterval(fnRef.current, delay);
    return () => clearInterval(id);
  }, [delay]);
}

export default useInterval;
