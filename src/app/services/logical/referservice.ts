import { Injectable } from '@angular/core';
import { Dataservice } from '../sql-database/dataservice'; 
import { SyncService } from '../sync/sync.service';
import { LoadingController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class Referservice {
  constructor(
    private db: Dataservice,
    private sync: SyncService,
    private loadingCtrl: LoadingController
  ) { }

  async iniciarSesion(rut: string, pass: string): Promise<{success: boolean, msg: string, user?: any}> {
    try {
      const usuarioEncontrado = await this.db.buscarUsuario(rut);
      if (!usuarioEncontrado) return { success: false, msg: 'Operador no encontrado' };
      if (usuarioEncontrado.activo === 0) {return { success: false, msg: 'Usuario inhabilitado. Contacte a soporte.' };}
      if (usuarioEncontrado.password === pass) {
        await this.db.registrarUltimaConexion(rut);
        const loading = await this.loadingCtrl.create({
          message: 'Verificando respaldo de seguridad...',
          spinner: 'crescent',
          duration: 5000
        });
        await loading.present();
        try {
          await this.db.verificarYRestaurarSiEstaVacio();
        } catch (e) {
        } finally {
          await loading.dismiss();
        }
        this.sync.iniciarVigilancia();


        return { success: true, msg: 'Bienvenido', user: usuarioEncontrado };
      }
      else return { success: false, msg: 'Contraseña incorrecta' };
    } catch (error) {
      return { success: false, msg: 'Error de conexión' };
    }
  }

  async forzarSincronizacion() {
    return await this.sync.ejecutarManual();
  }

  async obtenerNavesResumen() {
    const sql = `
      SELECT cod_nave, nom_nave,
        SUM(CASE WHEN tip_mov = 'E' THEN 1 ELSE 0 END) as count_E,
        SUM(CASE WHEN tip_mov = 'D' THEN 1 ELSE 0 END) as count_D,
        SUM(CASE WHEN tip_mov = 'R' THEN 1 ELSE 0 END) as count_R,
        SUM(CASE WHEN tip_mov = 'C' THEN 1 ELSE 0 END) as count_C,
        SUM(CASE WHEN tip_mov = 'F' THEN 1 ELSE 0 END) as count_F,
        COUNT(*) as total
      FROM contenedores
      GROUP BY cod_nave
    `;
    const res = await this.db.ejecutarSQL(sql);
    return res.values || [];
  }

  async obtenerBaysPorNave(codNave: string, filtroTipo: string | null) {
    let sql = `SELECT tip_bay, COUNT(*) as count FROM contenedores WHERE cod_nave = ? `;
    const params: any[] = [codNave];
    if (filtroTipo) {
      sql += ` AND tip_mov = ? `;
      params.push(filtroTipo);
    } else {
      sql += ` AND tip_mov IN ('E', 'D', 'R') `;
    }
    sql += ` GROUP BY tip_bay `;
    const res = await this.db.ejecutarSQL(sql, params);
    return res.values || [];
  }
  
  async obtenerContenedores(codNave: string, tipBay: string, filtroMov: string | null) {
    let sql = `SELECT * FROM contenedores WHERE cod_nave = ? AND tip_bay = ?`;
    const params: any[] = [codNave, tipBay];
    if (filtroMov) {
      sql += ` AND tip_mov = ?`;
      params.push(filtroMov);
    } else {
      sql += ` AND tip_mov IN ('E', 'D', 'R')`;
    }
    sql += ` ORDER BY ubicacion ASC`;
    const res = await this.db.ejecutarSQL(sql, params);
    return res.values || [];
  }
}
