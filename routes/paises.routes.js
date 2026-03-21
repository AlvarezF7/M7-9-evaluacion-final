import { Router } from "express";
import {
  getPaises,
  createPais,
  deletePais
} from "../controllers/paises.controller.js";

const router = Router();

router.get("/paises", getPaises);
router.post("/paises", createPais);
router.delete("/paises/:nombre", deletePais);

export default router;