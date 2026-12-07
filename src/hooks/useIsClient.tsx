import { useEffect, useState } from "react";

function useIsClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const hasBrowser = typeof window !== "undefined" && typeof document !== "undefined";
    setIsClient(hasBrowser);
  }, []);

  return isClient;
}

export default useIsClient;
