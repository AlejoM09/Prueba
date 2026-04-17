import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH   = path.join(__dirname, "..", "..", "..", "..", "gamevault.db");

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS games (
    id            TEXT PRIMARY KEY,
    title         TEXT NOT NULL,
    description   TEXT,
    price         REAL NOT NULL,
    original_price REAL,
    category      TEXT,
    platform      TEXT NOT NULL,
    image_url     TEXT,
    rating        REAL DEFAULT 0,
    stock         INTEGER DEFAULT 0,
    release_year  INTEGER,
    is_featured   INTEGER DEFAULT 0
  );
`);

// Seed data if empty
const count = db.prepare("SELECT COUNT(*) as c FROM games").get();
if (count.c === 0) {
  const insert = db.prepare(`
    INSERT INTO games (id, title, description, price, original_price, category, platform, image_url, rating, stock, release_year, is_featured)
    VALUES (@id, @title, @description, @price, @original_price, @category, @platform, @image_url, @rating, @stock, @release_year, @is_featured)
  `);

  const games = [
    { id: "1", title: "Elden Ring",            description: "Un vasto mundo abierto lleno de peligros y secretos épicos. Diseñado junto a George R.R. Martin.", price: 249900, original_price: 329900, category: "RPG",       platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",  rating: 9.5, stock: 120, release_year: 2022, is_featured: 1 },
    { id: "2", title: "God of War Ragnarök",   description: "Kratos y Atreus enfrentan el apocalipsis nórdico en esta épica conclusión de la saga.",           price: 289900, original_price: null,   category: "Acción",    platform: "PS5 / PS4",         image_url: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/header.jpg",  rating: 9.7, stock: 85,  release_year: 2022, is_featured: 1 },
    { id: "3", title: "EA Sports FC 24",       description: "La experiencia de fútbol más realista con HyperMotionV y licencias oficiales.",                    price: 199900, original_price: 279900, category: "Deportes",  platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/2195250/header.jpg",  rating: 7.8, stock: 200, release_year: 2023, is_featured: 0 },
    { id: "4", title: "Baldur's Gate 3",       description: "Un RPG épico basado en D&D con decisiones que cambian el mundo. Ganador del GOTY 2023.",           price: 249900, original_price: null,   category: "RPG",       platform: "PC / PS5",          image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/header.jpg",  rating: 9.8, stock: 95,  release_year: 2023, is_featured: 1 },
    { id: "5", title: "Resident Evil 4",       description: "El clásico de terror reimaginado con gráficos modernos y mecánicas renovadas.",                    price: 159900, original_price: 249900, category: "Terror",    platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg",  rating: 9.3, stock: 60,  release_year: 2023, is_featured: 0 },
    { id: "6", title: "Starfield",             description: "Explora más de 1000 planetas en la nueva IP de Bethesda. La aventura espacial definitiva.",         price: 179900, original_price: 279900, category: "Aventura",  platform: "PC / Xbox",         image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1716740/header.jpg",  rating: 7.4, stock: 110, release_year: 2023, is_featured: 0 },
    { id: "7", title: "Civilization VII",      description: "Construye un imperio que resista la prueba del tiempo en la entrega más ambiciosa de la saga.",     price: 209900, original_price: null,   category: "Estrategia",platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1295660/header.jpg",  rating: 8.6, stock: 75,  release_year: 2025, is_featured: 1 },
    { id: "8", title: "Call of Duty: BO6",     description: "El FPS más esperado con campaña cinematográfica y multijugador Omnimovimiento.",                   price: 289900, original_price: null,   category: "Acción",    platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/2933620/header.jpg",  rating: 8.1, stock: 180, release_year: 2024, is_featured: 0 },
    { id: "9", title: "Hellblade II",          description: "Una odisea oscura y visceral a través de la mitología nórdica con gráficos de nueva generación.",  price: 199900, original_price: null,   category: "Acción",    platform: "PC / Xbox",         image_url: "https://cdn.akamai.steamstatic.com/steam/apps/2461850/header.jpg",  rating: 8.9, stock: 50,  release_year: 2024, is_featured: 0 },
    { id:"10", title: "Red Dead Redemption 2", description: "La historia de Arthur Morgan y la banda Van der Linde en el ocaso del salvaje oeste americano.",    price: 149900, original_price: 249900, category: "Aventura",  platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",  rating: 9.7, stock: 90,  release_year: 2019, is_featured: 1 },
    { id:"11", title: "Cyberpunk 2077",        description: "Sumérgete en Night City, una megalópolis obsesionada con el poder y las modificaciones corporales.", price: 159900, original_price: 279900, category: "Acción",    platform: "PC / PS5 / Xbox",  image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",  rating: 9.0, stock: 130, release_year: 2020, is_featured: 1 },
    { id:"12", title: "Hades II",              description: "La secuela del aclamado roguelike de Supergiant. Melinoe desciende al inframundo griego.",          price: 139900, original_price: null,   category: "Acción",    platform: "PC",                image_url: "https://cdn.akamai.steamstatic.com/steam/apps/1145350/header.jpg",  rating: 9.4, stock: 200, release_year: 2024, is_featured: 0 },
    { id:"13", title: "Hollow Knight: Silksong",description:"Descubre un vasto reino en Hollow Knight: Silksong. Explora, lucha y sobrevive mientras asciendes.",price: 139900, original_price: null,   category: "Aventura",  platform: "PC / Switch",       image_url: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/7983574d464e6559ac7e24275727f73a8bcca1f3/header.jpg?t=1764916587", rating: 9.4, stock: 200, release_year: 2024, is_featured: 0 },
    { id:"13", title: "Marvel's Spider-Man 2",description:"Ser Mejores. Juntos. El gran poder del simbionte lleva a Peter Parker y a Miles Morales hacia una lucha desesperada, mientras equilibran sus vidas, sus amistades y su deber de proteger a quien lo necesita en este capítulo emocionante de Spider-Man, la franquicia aclamada por la crítica, ahora en PC..",price: 139900, original_price: null,   category: "Aventura",  platform: "PS5 / PC",       image_url: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2651280/header.jpg?t=1763569811", rating: 7.4, stock: 200, release_year: 2024, is_featured: 0 },
  ];

  const insertAll = db.transaction((items) => {
    for (const g of items) insert.run(g);
  });
  insertAll(games);
}

export default db;
