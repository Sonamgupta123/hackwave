// routes/queryRoutes.js
import express from "express";
//import { addQuery, replyQuery, getUserQueries } from "../controller/queryController.js";

const router = express.Router();
import * as queryController from '../controller/query.controller.js';

// User adds query (speech → text converted)
router.post("/add", queryController.addQuery);

// Admin/assistant replies
router.post("/reply", queryController.replyQuery);

// Get all queries of a user
router.get("/:userId", queryController.getUserQueries);

export default router;