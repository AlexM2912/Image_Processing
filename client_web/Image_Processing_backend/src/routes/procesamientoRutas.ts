import { Router } from "express";
import { ProcesamientoControlador } from "../controllers/procesamientoControlador";

const router = Router();

router.post("/lote", ProcesamientoControlador.crearLote);
router.get("/estado/:idLote", ProcesamientoControlador.consultarEstado);

export default router;