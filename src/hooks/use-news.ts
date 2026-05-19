import useSWR from 'swr';
import api from '@/services/api';
import { allNews } from '@/lib/mock-data';

const fetcher = (url: string) => api.get(url).then(res => res.data);

export function useNews(params?: { keyword?: string; pageNumber?: number; pageSize?: number }) {
  const queryString = params ? new URLSearchParams(params as any).toString() : '';
  const { data, error, isLoading, mutate } = useSWR(`/news?${queryString}`, fetcher, {
    shouldRetryOnError: false
  });

  // Fallback to mock data if API fails (e.g. no DB connected)
  const isUsingMock = !!error || (!data && !isLoading);
  
  const news = isUsingMock ? allNews : (data?.news || []);
  const total = isUsingMock ? allNews.length : (data?.total || 0);

  return {
    news,
    total,
    isLoading: isLoading && !error,
    isError: error,
    isUsingMock,
    mutate
  };
}

export function useNewsDetail(id: string | undefined) {
  const { data, error, isLoading } = useSWR(id ? `/news/${id}` : null, fetcher, {
    shouldRetryOnError: false
  });
  
  const mockItem = allNews.find(n => n.id === Number(id));
  const isUsingMock = !!error || (!data && !isLoading);

  return {
    newsItem: isUsingMock ? mockItem : data,
    isLoading: isLoading && !error,
    isError: error && !mockItem,
    isUsingMock
  };
}
