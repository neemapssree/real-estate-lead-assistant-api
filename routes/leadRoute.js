import express from "express";
import { fetchLead, fetchAll, createLead, deleteLead, updateLead } from "../controller/leadController.js";

const route = express.Router();

route.get("/", fetchAll);
route.get("/:id", fetchLead);
route.delete("/:id", deleteLead);
route.post("/createLead", createLead);
route.put("/updateLead/:id", updateLead);

export default route;