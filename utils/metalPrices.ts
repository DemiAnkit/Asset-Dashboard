"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type MetalPrices = {
  gold: number;
  silver: number;
  platinum: number;
  goldChange: number;
  silverChange: number;
  platinumChange: number;
};

type UseMetalPricesOptions = {
  refreshInterval?: number;
  autoRefresh?: boolean;
};

const CURRENT_MARKET_PRICES = {
  gold: 5142.70,
  silver: 88.00,
  platinum: 2154.00,
  goldChange: 0.15,
  silverChange: 0.28,
  platinumChange: 0.35,
};

export function useMetalPrices({ 
  refreshInterval = 30,
  autoRefresh = true 
}: UseMetalPricesOptions) {
  const [prices, setPrices] = useState<MetalPrices>(CURRENT_MARKET_PRICES);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isUsingRealData, setIsUsingRealData] = useState(false);
  const previousPrices = useRef<MetalPrices>(CURRENT_MARKET_PRICES);

  const fetchPrices = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/metals', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (data.success && data.rates) {
        const goldRate = data.rates.XAU || data.rates.USDXAU;
        const silverRate = data.rates.XAG || data.rates.USDXAG;
        const platinumRate = data.rates.XPT || data.rates.USDXPT;

        const newGold = goldRate ? 1 / goldRate : CURRENT_MARKET_PRICES.gold;
        const newSilver = silverRate ? 1 / silverRate : CURRENT_MARKET_PRICES.silver;
        const newPlatinum = platinumRate ? 1 / platinumRate : CURRENT_MARKET_PRICES.platinum;

        if (newGold > 0 && newSilver > 0 && newPlatinum > 0) {
          const goldChange = previousPrices.current.gold 
            ? ((newGold - previousPrices.current.gold) / previousPrices.current.gold) * 100 
            : 0;
          const silverChange = previousPrices.current.silver 
            ? ((newSilver - previousPrices.current.silver) / previousPrices.current.silver) * 100 
            : 0;
          const platinumChange = previousPrices.current.platinum 
            ? ((newPlatinum - previousPrices.current.platinum) / previousPrices.current.platinum) * 100 
            : 0;

          previousPrices.current = {
            gold: newGold,
            silver: newSilver,
            platinum: newPlatinum,
            goldChange,
            silverChange,
            platinumChange
          };

          setPrices({
            gold: newGold,
            silver: newSilver,
            platinum: newPlatinum,
            goldChange,
            silverChange,
            platinumChange
          });
          setIsUsingRealData(true);
          setLastUpdated(new Date());
          setIsLoading(false);
          return;
        }
      }

      setIsUsingRealData(false);

      const goldVariation = (Math.random() - 0.5) * 10;
      const silverVariation = (Math.random() - 0.5) * 0.5;
      const platinumVariation = (Math.random() - 0.5) * 8;
      
      const newGold = Math.max(5000, Math.min(5300, CURRENT_MARKET_PRICES.gold + goldVariation));
      const newSilver = Math.max(85, Math.min(92, CURRENT_MARKET_PRICES.silver + silverVariation));
      const newPlatinum = Math.max(2100, Math.min(2200, CURRENT_MARKET_PRICES.platinum + platinumVariation));

      const goldChange = ((newGold - CURRENT_MARKET_PRICES.gold) / CURRENT_MARKET_PRICES.gold) * 100;
      const silverChange = ((newSilver - CURRENT_MARKET_PRICES.silver) / CURRENT_MARKET_PRICES.silver) * 100;
      const platinumChange = ((newPlatinum - CURRENT_MARKET_PRICES.platinum) / CURRENT_MARKET_PRICES.platinum) * 100;

      previousPrices.current = {
        gold: newGold,
        silver: newSilver,
        platinum: newPlatinum,
        goldChange,
        silverChange,
        platinumChange
      };

      setPrices({
        gold: newGold,
        silver: newSilver,
        platinum: newPlatinum,
        goldChange,
        silverChange,
        platinumChange
      });
      setLastUpdated(new Date());

    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch prices");
      setIsUsingRealData(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(fetchPrices, refreshInterval * 1000);
    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, fetchPrices]);

  return {
    prices,
    isLoading,
    error,
    lastUpdated,
    isUsingRealData,
    refetch: fetchPrices
  };
}
