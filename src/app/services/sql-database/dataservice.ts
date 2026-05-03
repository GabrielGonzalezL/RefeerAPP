import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { LISTA_OPERADORES } from './Operadores';

@Injectable({
  providedIn: 'root'
})
export class Dataservice {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  public isNative: boolean = false;
  private dbName: string = 'reefer_db';
  private nombreBlindaje = 'Reefer_System_Secure_Backup.db'; 

  constructor() {
    this.isNative = Capacitor.isNativePlatform();
  }

  async inicializarBD() {
    try {
      const isConn = await this.sqlite.isConnection(this.dbName, false);
      if (isConn.result) {
        this.db = await this.sqlite.retrieveConnection(this.dbName, false);
      } else {
        this.db = await this.sqlite.createConnection(this.dbName, false, 'no-encryption', 1, false);
      }
      await this.db.open();

      const schemaContenedores = `
        CREATE TABLE IF NOT EXISTS contenedores (
          contenedor TEXT PRIMARY KEY,
          cod_nave TEXT,
          nom_nave TEXT,
          tip_mov TEXT,
          hora_conexion TEXT,
          num_bay TEXT,
          tip_bay TEXT,
          cod_oper TEXT,
          tipo_contenedor TEXT,
          ubicacion TEXT,
          producto TEXT,
          pod TEXT,
          cmb TEXT,
          lamba TEXT,
          c_t TEXT,
          s_p TEXT,
          sum TEXT, 
          ret TEXT,
          vent TEXT,
          hmc TEXT,
          o2 TEXT,
          co2 TEXT,
          usda1 TEXT,
          usda2 TEXT,
          usda3 TEXT,
          sum_act TEXT,
          ret_act TEXT,
          vent_act TEXT,
          hmc_act TEXT,
          o2_act TEXT,
          co2_act TEXT,
          usda1_act TEXT,
          usda2_act TEXT,
          usda3_act TEXT,
          observacion TEXT,  
          alerta_fugas INTEGER DEFAULT 0,
          alerta_sensores INTEGER DEFAULT 0,
          alerta_circuitos INTEGER DEFAULT 0,
          alerta_electricos INTEGER DEFAULT 0,
          est_env TEXT DEFAULT NULL
        );
      `;
      await this.db.execute(schemaContenedores);
      const schemaUsuarios = ` CREATE TABLE IF NOT EXISTS usuarios ( rut TEXT PRIMARY KEY, password TEXT, rol TEXT, fecha_creacion TEXT, activo INTEGER DEFAULT 1, ultima_conexion TEXT DEFAULT NULL); `;
      await this.db.execute(schemaUsuarios);
      const sqlInsertUser = `INSERT OR REPLACE INTO usuarios (rut, password, rol, fecha_creacion, activo) VALUES (?, ?, ?, ?, ?)`;  
      for (const u of LISTA_OPERADORES) { 
        await this.db.run(sqlInsertUser, [
          u.rut, 
          u.password, 
          u.rol, 
          u.fecha_creacion, 
          u.activo
        ]); 
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  async getContenedorById(cont_validos: string) {
    if (!this.db) return null;
    try {
      const res = await this.db.query("SELECT * FROM contenedores WHERE contenedor = ?", [cont_validos]);
      return res.values && res.values.length > 0 ? res.values[0] : null;
    } catch(e) { return null; }
  }

  async insertarNuevo(item: any) {
    if(!this.db) return;
    const sqlInsert = `
      INSERT OR IGNORE INTO contenedores (
        contenedor,
        cod_nave,
        nom_nave,
        tip_mov,
        hora_conexion,
        num_bay,
        tip_bay,
        cod_oper,
        tipo_contenedor,
        ubicacion,
        producto,
        pod ,
        cmb ,
        lamba ,
        c_t ,
        s_p,
        sum, 
        ret,
        vent,
        hmc,
        o2,
        co2,
        usda1,
        usda2,
        usda3,
        sum_act,
        ret_act, 
        vent_act, 
        hmc_act, 
        o2_act, 
        co2_act, 
        usda1_act,
        usda2_act, 
        usda3_act,
        observacion,  
        alerta_fugas, 
        alerta_sensores,
        alerta_circuitos, 
        alerta_electricos, 
        est_env

      ) VALUES (? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,? ,?)
      `;
    const params = [
      item.contenedor, 
      item.cod_nave,
      item.nom_nave,
      item.tip_mov,
      item.hora_conexion,
      item.num_bay,
      item.tip_bay,
      item.cod_oper,
      item.tipo_contenedor, 
      item.ubicacion,
      item.producto,
      item.pod ,
      item.cmb ,
      item.lamba ,
      item.c_t ,
      item.s_p,
      item.sum, 
      item.ret,
      item.vent,
      item.hmc,
      item.o2,
      item.co2,
      item.usda1,
      item.usda2,
      item.usda3,
      item.sum_act,
      item.ret_act,
      item.vent_act,
      item.hmc_act,
      item.o2_act,
      item.co2_act,
      item.usda1_act,
      item.usda2_act,
      item.usda3_act,
      item.observacion, 
      item.alerta_fugas,
      item.alerta_sensores,
      item.alerta_circuitos,
      item.alerta_electricos,
      item.est_env || null
    ];
    await this.db.run(sqlInsert, params);
  }

  
  async updateParcialDesdeServer(item: any) {
    if(!this.db) return;
    const sqlUpdate = `
      UPDATE contenedores SET cod_nave=?,nom_nave=?, tip_mov=?, num_bay=?, tip_bay=?,cod_oper=?,tipo_contenedor=?, 
      ubicacion=?, producto=?,pod=?,cmb=?,lamba=?,c_t=?,s_p=?,sum=?, ret=?,vent=?, hmc=?, o2=?, co2=?,usda1=?,usda2=?,usda3=?,
      est_env=?
      WHERE contenedor = ? AND (est_env IS NOT 'N')
    `;
    const params = [
      item.cod_nave,item.nom_nave,item.tip_mov,item.num_bay,item.tip_bay,item.cod_oper,item.tipo_contenedor, 
      item.ubicacion,item.producto,item.pod ,item.cmb ,item.lamba ,item.c_t ,item.s_p,item.sum, item.ret,item.vent,
      item.hmc,item.o2,item.co2,item.usda1,item.usda2,item.usda3,
      item.est_env || null,item.contenedor
    ];
    await this.db.run(sqlUpdate, params);
  }
  async updateCompletoDesdeServer(item: any) {
    if(!this.db) return;
    const sqlUpdate = `
      UPDATE contenedores SET 
        -- DATOS FIJOS
        cod_nave=?, nom_nave=?, tip_mov=?, num_bay=?, tip_bay=?, cod_oper=?,
        tipo_contenedor=?, ubicacion=?, producto=?, pod=?, cmb=?, lamba=?,
        c_t=?, s_p=?, sum=?, ret=?, vent=?, hmc=?, o2=?, co2=?,
        usda1=?, usda2=?, usda3=?,
        sum_act=?, ret_act=?, vent_act=?, hmc_act=?, 
        o2_act=?, co2_act=?,
        usda1_act=?, usda2_act=?, usda3_act=?,
        observacion=?, hora_conexion=?,
        alerta_fugas=?, alerta_sensores=?, 
        alerta_circuitos=?, alerta_electricos=?,
        est_env=?
      WHERE contenedor = ? AND (est_env IS NOT 'N')
    `;

    const params = [
      item.cod_nave, item.nom_nave, item.tip_mov, item.num_bay, item.tip_bay, item.cod_oper,
      item.tipo_contenedor, item.ubicacion, item.producto, item.pod, item.cmb, item.lamba,
      item.c_t, item.s_p, item.sum, item.ret, item.vent, item.hmc, item.o2, item.co2,
      item.usda1, item.usda2, item.usda3,
      item.sum_act, item.ret_act, item.vent_act, item.hmc_act,
      item.o2_act, item.co2_act,
      item.usda1_act, item.usda2_act, item.usda3_act,
      item.observacion, item.hora_conexion,
      item.alerta_fugas ? 1 : 0, item.alerta_sensores ? 1 : 0,
      item.alerta_circuitos ? 1 : 0, item.alerta_electricos ? 1 : 0,
      item.est_env || null,
      item.contenedor
    ];
    await this.db.run(sqlUpdate, params);
  }

  async eliminarNoListados(contenerdoresvalidos: string[]) {
    if (!this.db || contenerdoresvalidos.length === 0) return;
    const placeholders = contenerdoresvalidos.map(() => '?').join(',');
    await this.db.run(`DELETE FROM contenedores WHERE contenedor NOT IN (${placeholders})`, contenerdoresvalidos);
  }

  async buscarUsuario(rut: string) {
  if (!this.db) return null;
  try {
    const sql = `SELECT * FROM usuarios WHERE rut = ?`;
    const res = await this.db.query(sql, [rut]);
    if (res.values && res.values.length > 0) return res.values[0]; 
    return null;
  } catch (e) { return null; }
}
  
  async verificarYRestaurarSiEstaVacio() {
    try {
      const res = await this.db.query("SELECT COUNT(*) as total FROM contenedores");
      const cantidad = res.values && res.values.length > 0 ? res.values[0].total : 0;
      if (cantidad === 0) {
        try {
          const stat = await Filesystem.stat({
            path: this.nombreBlindaje,
            directory: Directory.Documents
          });

          if (stat) {
            const isConn = await this.sqlite.isConnection(this.dbName, false);
            if (isConn.result) {
                await this.sqlite.closeConnection(this.dbName, false); 
            }

            await new Promise(resolve => setTimeout(resolve, 300)); 
            await Filesystem.copy({
              from: this.nombreBlindaje,
              directory: Directory.Documents,
              to: `../databases/${this.dbName}SQLite.db`, 
              toDirectory: Directory.Data 
            });
            this.db = await this.sqlite.createConnection(this.dbName, false, 'no-encryption', 1, false);
            await this.db.open();
          }
        } catch (errBackup) {
          try {
              const isConn = await this.sqlite.isConnection(this.dbName, false);
              if (!isConn.result) {
                  this.db = await this.sqlite.createConnection(this.dbName, false, 'no-encryption', 1, false);
                  await this.db.open();
              }
          } catch (reOpenError) {
          }
        }
      }
    } catch (e) {
    }
  } 


  async actualizarContenedor(contenedor: string, datos: any) {
    try {
      const sql = `
        UPDATE contenedores SET 
            sum_act = ?, ret_act = ?, vent_act = ?, hmc_act = ?, 
            o2_act = ?, co2_act = ?,
            usda1_act = ?, usda2_act = ?, usda3_act = ?,
            hora_conexion = ?, observacion = ?,
            alerta_fugas = ?, alerta_sensores = ?, 
            alerta_circuitos = ?, alerta_electricos = ?,
            est_env = 'N' 
        WHERE contenedor = ?
      `;
      const params = [
          datos.sum_act, datos.ret_act, datos.vent_act, datos.hmc_act,
          datos.o2_act, datos.co2_act,
          datos.usda1_act, datos.usda2_act, datos.usda3_act,
          datos.hora_conexion, datos.observacion,
          datos.alerta_fugas ? 1 : 0, datos.alerta_sensores ? 1 : 0,
          datos.alerta_circuitos ? 1 : 0, datos.alerta_electricos ? 1 : 0,
          contenedor
      ];
      const resultado = await this.ejecutarSQL(sql, params);
      await this.actualizarBlindaje(); 
      return resultado;
    } catch (e) { return { values: [] }; }
  }

  async obtenerPendientesDeEnvio() {
    if (!this.db) return [];
    try {
      const res = await this.db.query("SELECT * FROM contenedores WHERE est_env = 'N'");
      return res.values || [];
    } catch (e) { return []; }
  }

  async marcarComoEnviados(contenedores_v: string[]) {
    if (!this.db || contenedores_v.length === 0) return;
    try {
      const placeholders = contenedores_v.map(() => '?').join(',');
      await this.db.run(`UPDATE contenedores SET est_env = 'S' WHERE contenedor IN (${placeholders})`, contenedores_v);
      await this.actualizarBlindaje();
    } catch (e) {}
  }

  async actualizarBlindaje() {
    try {
      const nombreInterno = `${this.dbName}SQLite.db`;
      try {
        await Filesystem.deleteFile({ path: this.nombreBlindaje, directory: Directory.Documents });
      } catch(e) {}
      await Filesystem.copy({
        from: `../databases/${nombreInterno}`, 
        directory: Directory.Data,   
        to: this.nombreBlindaje,          
        toDirectory: Directory.Documents
      });
    } catch (e) {
    }
  }

  async ejecutarSQL(sql: string, params: any[] = []) {
    if (!this.db) return { values: [] };
    try { return await this.db.query(sql, params); } catch (e) { return { values: [] }; }
  }
  
  async obtenerTodosLosContenedores() {
    if (!this.db) return [];
    try {
      const res = await this.db.query("SELECT * FROM contenedores");
      return res.values || [];
    } catch (e) {
      return [];
    }
  }
  async registrarUltimaConexion(rut: string) {
    if (!this.db) return;
    const fechaHora = new Date().toISOString();
    const sql = `UPDATE usuarios SET ultima_conexion = ? WHERE rut = ?`;
    
    try {
      await this.db.run(sql, [fechaHora, rut]);
      await this.actualizarBlindaje(); 
    } catch (e) {
      console.error('Error al registrar conexión', e);
    }
  }
}