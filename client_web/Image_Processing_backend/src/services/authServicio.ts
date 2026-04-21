import { bd } from "../config/bd";

export class AuthServicio {
  static async registrar(nombre: string, email: string, password: string) {
    const [usuarios]: any = await bd.query(
      "SELECT * FROM usuario WHERE email = ?",
      [email]
    );

    if (usuarios.length > 0) {
      throw new Error("El usuario ya existe");
    }

    await bd.query(
      "INSERT INTO usuario (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?)",
      [nombre, email, password, "USER"]
    );

    return {
      mensaje: "Usuario registrado correctamente",
    };
  }

  static async login(email: string, password: string) {
    const [usuarios]: any = await bd.query(
      "SELECT * FROM usuario WHERE email = ?",
      [email]
    );

    if (usuarios.length === 0) {
      throw new Error("Usuario no encontrado");
    }

    const usuario = usuarios[0];

    if (usuario.password_hash !== password) {
      throw new Error("Contraseña incorrecta");
    }

    return {
      mensaje: "Login exitoso",
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
      auth: {
        tipo: "header",
        usar: {
          "x-id-usuario": usuario.id_usuario,
          "x-rol": usuario.rol,
        },
      },
    };
  }
}