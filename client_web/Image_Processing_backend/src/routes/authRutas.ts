import { Router } from "express";
import { AuthControlador } from "../controllers/authControlador";

const router = Router();

router.post("/register", AuthControlador.register);
router.post("/login", AuthControlador.login);

export default router;