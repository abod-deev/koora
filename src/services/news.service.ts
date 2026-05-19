import api from './api';

export const newsService = {
  async createNews(newsData: any) {
    const response = await api.post('/news', newsData);
    return response.data;
  },
  
  async deleteNews(id: string) {
    const response = await api.delete(`/news/${id}`);
    return response.data;
  },
  
  async updateNews(id: string, newsData: any) {
    const response = await api.put(`/news/${id}`, newsData);
    return response.data;
  }
};
