import { useState } from "react";

export function useIdempotencyKey() {
  const [key, setKey] = useState(() => crypto.randomUUID());
  const renew = () => {
    setKey(crypto.randomUUID());
  };
  return { key, renew };
}
