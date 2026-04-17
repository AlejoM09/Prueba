export default class Game {
  constructor({ id, title, description, price, original_price, category, platform, image_url, rating, stock, release_year, is_featured }) {
    if (!title)    throw new Error("El título es requerido");
    if (!platform) throw new Error("La plataforma es requerida");
    if (price == null || Number(price) < 0) throw new Error("El precio debe ser >= 0");

    this.id             = id;
    this.title          = title;
    this.description    = description    || null;
    this.price          = Number(price);
    this.original_price = original_price ? Number(original_price) : null;
    this.category       = category       || null;
    this.platform       = platform;
    this.image_url      = image_url      || null;
    this.rating         = Number(rating) || 0;
    this.stock          = Number(stock)  || 0;
    this.release_year   = Number(release_year) || null;
    this.is_featured    = is_featured ? 1 : 0;
  }
}
