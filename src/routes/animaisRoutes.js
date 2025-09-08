import express from "express";
import { animaisId, getAllAnimais } from "../controllers/animaisControllers.js";

const router = express.Router();

router.get("/", getAllAnimais);
router.get("/:id", animaisId)

export default router;