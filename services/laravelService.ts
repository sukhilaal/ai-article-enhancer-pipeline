
import { Article } from "../types";

/**
 * In a real-world scenario, you would use axios/fetch to your Laravel backend.
 * We simulate these calls here for the demonstration.
 */
export class LaravelService {
  private mockDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

  async fetchLatestArticle(): Promise<Article> {
    await this.mockDelay(1500);
    // This represents the "GET /api/articles/latest" endpoint
    return {
      id: "art_123",
      title: "The Future of Sustainable Energy in Urban Planning",
      content: "Cities are growing fast. We need solar panels and wind turbines. Energy efficiency is important for the future of our planet and reducing carbon footprints. Many cities are trying new things like smart grids.",
      status: 'published',
      createdAt: new Date().toISOString()
    };
  }

  async publishRefinedArticle(articleData: Partial<Article>): Promise<Article> {
    await this.mockDelay(2000);
    // This represents the "POST /api/articles" or "PUT /api/articles/{id}" endpoint
    console.log("Publishing to Laravel API:", articleData);
    return {
      id: "art_456",
      title: articleData.title || "Untitled",
      content: articleData.content || "",
      status: 'published',
      createdAt: new Date().toISOString()
    };
  }
}

export const laravelService = new LaravelService();
