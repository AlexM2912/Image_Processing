import { Request, Response } from "express";
import { AuthServicio } from "../services/authServicio";

export class AuthControlador {
  static async register(req: Request, res: Response) {
    try {
      const { nombre, email, password } = req.body;

      if (!nombre || !email || !password) {
        return res.status(400).json({
          mensaje: "Faltan campos obligatorios",
        });
      }

      const resultado = await AuthServicio.registrar(nombre, email, password);

      return res.status(201).json(resultado);
    } catch (error: any) {
      if (error.message === "El usuario ya existe") {
        return res.status(400).json({
          mensaje: error.message,
        });
      }

      console.error("Error en register:", error);
      return res.status(500).json({
        mensaje: "Error del servidor",
      });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          mensaje: "Faltan campos obligatorios",
        });
      }

      const resultado = await AuthServicio.login(email, password);
      return res.json(resultado);
    } catch (error: any) {
      if (
        error.message === "Usuario no encontrado" ||
        error.message === "Contraseña incorrecta"
      ) {
        return res.status(401).json({
          mensaje: error.message,
        });
      }

      console.error("Error en login:", error);
      return res.status(500).json({
        mensaje: "Error del servidor",
      });
    }
  }
}