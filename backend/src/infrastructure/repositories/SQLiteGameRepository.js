import GameRepository from "../../domain/repositories/GameRepository.js";
import db from "../database/sqlite.js";

export default class SQLiteGameRepository extends GameRepository {

  async save(game) {
    const existing = db.prepare("SELECT id FROM games WHERE id = ?").get(game.id);
    if (existing) {
      db.prepare(`
        UPDATE games SET title=@title, description=@description, price=@price,
          original_price=@original_price, category=@category, platform=@platform,
          image_url=@image_url, rating=@rating, stock=@stock,
          release_year=@release_year, is_featured=@is_featured
        WHERE id=@id
      `).run(game);
    } else {
      db.prepare(`
        INSERT INTO games (id,title,description,price,original_price,category,platform,image_url,rating,stock,release_year,is_featured)
        VALUES (@id,@title,@description,@price,@original_price,@category,@platform,@image_url,@rating,@stock,@release_year,@is_featured)
      `).run(game);
    }
    return this.findById(game.id);
  }

  async findAll({ search, category, featured, platform } = {}) {
    let query = "SELECT * FROM games WHERE 1=1";
    const params = [];

    if (search) {
      query += " AND (title LIKE ? OR description LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }
    if (category) {
      query += " AND category = ?";
      params.push(category);
    }
    if (featured) {
      query += " AND is_featured = 1";
    }
    if (platform) {
      query += " AND platform LIKE ?";
      params.push(`%${platform}%`);
    }
    query += " ORDER BY rating DESC";

    return db.prepare(query).all(...params);
  }

  async findById(id) {
    return db.prepare("SELECT * FROM games WHERE id = ?").get(id) || null;
  }

  async delete(id) {
    db.prepare("DELETE FROM games WHERE id = ?").run(id);
  }

  async getCategories() {
    return db.prepare("SELECT DISTINCT category FROM games WHERE category IS NOT NULL ORDER BY category").all()
      .map(r => r.category);
  }
}
