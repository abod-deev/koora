import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { standingsFull } from '@/lib/mock-data';
import axios from 'axios';

const fetcher = (url: string) => axios.get(url).then(res => res.data);

// Using SWR for caching and auto-revalidation
export function useMatches(status?: string) {
  const url = status ? `/api/matches?status=${status}` : '/api/matches';
  
  const { data: matches, error, isLoading } = useSWR(url, fetcher, {
    // Refresh live matches frequently if status is live, otherwise less frequently
    refreshInterval: typeof status === 'string' && status === 'live' ? 30000 : 60000, 
    revalidateOnFocus: true,
  });

  return { 
    matches: matches || [], 
    isLoading,
    isError: error
  };
}

export function useStandings(league: string) {
  const [standings, setStandings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setStandings((standingsFull as any)[league] || standingsFull['الدوري الإنجليزي']);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [league]);

  return { standings, isLoading };
}
