import express from "express";
import cors from "cors";
import paisesRoutes from "./routes/paises.routes.js";
import { checkDB } from "./config/dataBase.js";


checkDB(); 

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(cors()); 
app.use(express.static("public"));

app.use("/api", paisesRoutes);

// endpoint health
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", server: "running" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});