import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` GameVault API running on http://localhost:${PORT}`);
  console.log(` Endpoints:`);
  console.log(`   GET    /api/games`);
  console.log(`   GET    /api/games/:id`);
  console.log(`   POST   /api/games`);
  console.log(`   PUT    /api/games/:id`);
  console.log(`   DELETE /api/games/:id`);
  console.log(`   GET    /api/categories`);
});
