import { supabase } from "@/lib/supabase";
import { getCash } from "@/services/cash";
import { useEffect, useState } from "react";
import useAuth from "./useAuth";

export const useCash = () => {
  const [cash, setCash] = useState(0);
  const { user } = useAuth();

  // Initial cash fetch - always call useEffect, but conditionally execute logic
  useEffect(() => {
    if (!user) return;

    const fetchCash = async () => {
      try {
        const data = await getCash();
        setCash(data.cash || 0);
      } catch (error) {
        console.error("Error fetching cash:", error);
        setCash(0);
      }
    };
    fetchCash();
  }, [user]);

  // Subscribe to cash updates - always call useEffect, but conditionally execute logic
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel("cash")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "cash" },
        (payload: any) => {
          setCash(payload.new.cash);
        }
      );
    channel.subscribe();
    return () => {
      channel.unsubscribe();
    };
  }, [user]);

  return cash;
};
