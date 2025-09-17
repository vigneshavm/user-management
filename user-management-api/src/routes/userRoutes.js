import express from "express";
import { getUsers, getUser, addUser } from "../controllers/userController.js";
import { validateUser, validateId } from "../middlewares/validate.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", validateId, getUser);
router.post("/", validateUser, addUser);

export default router;
