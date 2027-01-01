import { useCallback, useEffect, useState } from "react";
import { listItems } from "../services/itemService.js";

export default function useItems(filters) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await listItems(filters));
    } catch (requestError) {
      setError(requestError.message || "We couldn't load the item board.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { items, loading, error, refresh };
}
