import { Request, Response } from "express";
import { ProcesamientoServicio } from "../services/procesamientoServicio";
import { RequestConUsuario } from "../middlewares/authMiddleware";

export class ProcesamientoControlador {
  static async crearLote(req: RequestConUsuario, res: Response) {
    try {
      const idUsuario = req.usuario?.id_usuario;
      const { imagenes } = req.body;

      if (!idUsuario) {
        return res.status(401).json({
          mensaje: "Usuario no autenticado",
        });
      }

      if (!imagenes || !Array.isArray(imagenes) || imagenes.length === 0) {
        return res.status(400).json({
          mensaje: "Debe enviar una lista válida de imágenes",
        });
      }

      const resultado = await ProcesamientoServicio.crearSolicitudLote(
        idUsuario,
        {
          idUsuario,
          imagenes,
        }
      );

      return res.status(201).json({
        mensaje: "Lote enviado correctamente",
        data: resultado,
      });
    } catch (error: any) {
      console.error("Error en crearLote:", error);
      return res.status(500).json({
        mensaje: "Error al crear la solicitud de lote",
        error: error.message,
      });
    }
  }

  static async consultarEstado(req: RequestConUsuario, res: Response) {
    try {
      const { idLote } = req.params;

      const resultado = await ProcesamientoServicio.consultarEstadoSolicitud(
        Number(idLote)
      );

      return res.status(200).json({
        data: resultado,
      });
    } catch (error: any) {
      console.error("Error en consultarEstado:", error);
      return res.status(500).json({
        mensaje: "Error al consultar el estado del lote",
        error: error.message,
      });
    }
  }
}