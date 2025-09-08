import express from "express";
import { bruxosId, getAllBruxos } from "../controllers/bruxosControllers.js";

const router = express.Router();

router.get("/", getAllBruxos);
router.get("/:id", bruxosId);

export default router;