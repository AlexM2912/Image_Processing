import soap from "soap";
import { env } from "../config/env";
import { SolicitudLoteDTO } from "../types/procesamiento";

export class ProcesamientoServicio {
  static async crearSolicitudLote(
    idUsuario: number,
    solicitud: SolicitudLoteDTO
  ) {
    const client = await soap.createClientAsync(env.SOAP_WSDL_URL);

    const args = {
      idUsuario,
      solicitudLoteDTO: solicitud,
    };

    const [result] = await client.crearSolicitudLoteAsync(args);
    return result;
  }

  static async consultarEstadoSolicitud(idLote: number) {
    const client = await soap.createClientAsync(env.SOAP_WSDL_URL);

    const args = { idLote };

    const [result] = await client.consultarEstadoSolicitudAsync(args);
    return result;
  }
}