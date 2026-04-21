import { Request, Response, NextFunction } from "express";

export interface RequestConUsuario extends Request {
  usuario?: {
    id_usuario: number;
    email?: string;
    rol?: string;
  };
}

export const authMiddleware = (
  req: RequestConUsuario,
  res: Response,
  next: NextFunction
) => {
  try {
    const idUsuarioHeader = req.header("x-id-usuario");
    const rolHeader = req.header("x-rol");

    if (!idUsuarioHeader) {
      return res.status(401).json({
        mensaje: "No autorizado. Falta el header x-id-usuario",
      });
    }

    const idUsuario = Number(idUsuarioHeader);

    if (Number.isNaN(idUsuario) || idUsuario <= 0) {
      return res.status(401).json({
        mensaje: "No autorizado. x-id-usuario inválido",
      });
    }

    req.usuario = {
      id_usuario: idUsuario,
      rol: rolHeader || "USER",
    };

    next();
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error validando autenticación",
    });
  }
};