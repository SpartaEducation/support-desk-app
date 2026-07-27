import { Router } from "express";
import { listTickets, getTicketById } from "../services/ticketService.js";

const router = Router();

router.get("/", (req, res) => {
  res.json(listTickets());
});

router.get("/count", (req, res) => {
  const count = listTickets().filter((t) => t.status === "open").length;
  res.json({ count });
});

router.get("/:id", (req, res) => {
  try {
    res.json(getTicketById(req.params.id));
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

export default router;
