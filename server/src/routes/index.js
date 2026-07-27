import { Router } from "express";
import healthRouter from "./health.js";
import ticketsRouter from "./tickets.js";

const router = Router();

router.use("/", healthRouter);
router.use("/tickets", ticketsRouter);

export default router;
