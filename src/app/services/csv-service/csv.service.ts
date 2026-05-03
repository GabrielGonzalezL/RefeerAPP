import { Injectable } from '@angular/core';
import { Dataservice } from '../sql-database/dataservice';
import { IntSyncService } from '../sync/int-sync';
import { Filesystem, Directory } from '@capacitor/filesystem';

@Injectable({
  providedIn: 'root'
})

export class CsvService {

  private readonly NOMBRE_BACKUP = 'Reefer_System_Secure_Backup.db';

  constructor(
    private db: Dataservice,
    private intSync: IntSyncService 
    
  ) { }

async procesarArchivoCSV(file: File): Promise<number> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e: any) => {
        try {
          const texto = e.target.result as string;
          if (!texto) { resolve(0); return; }
          const lineas = texto.split(/\r\n|\n/);
          const primeraLinea = lineas[0] || '';
          const separador = primeraLinea.includes(';') ? ';' : ',';
          const listaParaSync: any[] = [];

          for (let i = 1; i < lineas.length; i++) {
            const linea = lineas[i].trim();
            if (!linea) continue;
            const d = linea.split(separador).map(celda => this.limpiarCelda(celda));
            const contenedorID = d[7] ? d[7].trim().toUpperCase() : '';
            if (!contenedorID || contenedorID.length < 4) continue;

            const objetoJson = {
              contenedor:         contenedorID,
              cod_nave:           d[0] || '',
              nom_nave:           d[1] || '',
              tip_mov:            d[2] || '',
              hora_conexion:      d[3] ? d[3].trim() : null,
              num_bay:            d[4] || '',
              tip_bay:            d[5] || '',
              cod_oper:           d[6] || '',
              tipo_contenedor:    d[8] || '',
              ubicacion:          d[9] || '',
              producto:           d[10] || '',
              pod:                d[11] || '',
              cmb:                d[12] || '',
              lamba:              d[13] || '',
              c_t:                d[14] || '',
              s_p:                d[15] || '',
              sum:                d[16] || '',
              ret:                d[17] || '', 
              vent:               d[18] || '', 
              hmc:                d[19] || '', 
              o2:                 d[20] || '', 
              co2:                d[21] || '', 
              usda1:              d[22] || '',
              usda2:              d[23] || '',
              usda3:              d[24] || '',
              sum_act:            d[25] ? d[25].trim() : null,
              ret_act:            d[26] ? d[26].trim() : null,
              vent_act:           d[27] ? d[27].trim() : null, 
              hmc_act:            d[28] ? d[28].trim() : null,
              o2_act:             d[29] ? d[29].trim() : null,
              co2_act:            d[30] ? d[30].trim() : null,
              usda1_act:          d[31] ? d[31].trim() : null,
              usda2_act:          d[32] ? d[32].trim() : null,
              usda3_act:          d[33] ? d[33].trim() : null,
              observacion:        d[34] ? d[34].trim() : null, 
              alerta_fugas:       d[35] ? d[35].trim() : 0,
              alerta_sensores:    d[36] ? d[36].trim() : 0,
              alerta_circuitos:   d[37] ? d[37].trim() : 0,
              alerta_electricos:  d[38] ? d[38].trim() : 0,
              est_env:            d[39] ? d[39].trim() : null
            };
            listaParaSync.push(objetoJson);
          }
          if (listaParaSync.length > 0) {
            const exito = await this.intSync.procesarDatos(listaParaSync);
            
            if (exito) {
              resolve(listaParaSync.length); 
            } else {
              resolve(0);
            }
          } else {
            resolve(0);
          }

        } catch (error) {
          reject(error);
        }
      };
      reader.readAsText(file, 'ISO-8859-1');
    });
  }
  private limpiarCelda(valor: string): string {
    if (!valor) return '';
    return valor.replace(/^"|"$/g, '').trim();
  }

  private obtenerFechaActual(): string {
    const now = new Date();
    const YYYY = now.getFullYear();
    const MM = String(now.getMonth() + 1).padStart(2, '0');
    const DD = String(now.getDate()).padStart(2, '0');
    const HH = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${YYYY}${MM}${DD}${HH}${mm}${ss}`;
  }

  async exportarSalidaRbordo(): Promise<{ success: boolean, filename: string }> {
    try {
      await this.db.actualizarBlindaje();
      const timestamp = this.obtenerFechaActual();
      const nombreArchivoSalida = `SalidaRbordo${timestamp}.db`;
      await Filesystem.copy({
        from: this.NOMBRE_BACKUP,
        directory: Directory.Documents,
        to: nombreArchivoSalida,
        toDirectory: Directory.Documents
      });
      return { success: true, filename: nombreArchivoSalida };

    } catch (e) {
      return { success: false, filename: '' };
    }
  }
}