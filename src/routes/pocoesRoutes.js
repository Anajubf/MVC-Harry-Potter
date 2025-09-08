import express from "express";
import { getAllPocoes, pocoesId } from "../controllers/pocoesControllers.js";

const router = express.Router();

router.get("/", getAllPocoes);
router.get("/:id", pocoesId);

export default router;