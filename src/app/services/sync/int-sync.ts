import { Injectable } from '@angular/core';
import { Dataservice } from '../sql-database/dataservice';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class IntSyncService {
  constructor(
    private dbService: Dataservice,
    private toastCtrl: ToastController 
  ) { }

  private parsearFecha(fechaStr: string | null | undefined): number {
    if (!fechaStr) return 0;
    try {
      const partes = fechaStr.split(' ');
      const fechaParte = partes[0];
      const horaParte = partes[1] || '00:00:00';
      const [dia, mes, ano] = fechaParte.split('/').map(Number);
      const [hora, min, seg] = horaParte.split(':').map(Number);
      const fechaObj = new Date(ano, mes - 1, dia, hora || 0, min || 0, seg || 0);
      return fechaObj.getTime();
    } catch (e) {
      console.warn('Error parseando fecha:', fechaStr);
      return 0;
    }
  }

  async procesarDatos(datosServer: any[]): Promise<boolean> {
    try {
      const contenedoresProcesados: string[] = [];
      let nuevos = 0;
      let actualizados = 0;

      for (const itemServer of datosServer) {
        contenedoresProcesados.push(itemServer.contenedor);
        const itemLocal = await this.dbService.getContenedorById(itemServer.contenedor);
        
        if (!itemLocal) {
          await this.dbService.insertarNuevo(itemServer);
          nuevos++; 
        }
        else if (!itemServer.est_env || itemServer.est_env === 'null') {
           await this.dbService.updateParcialDesdeServer(itemServer);
           actualizados++;
        }
        else if (itemServer.est_env === 'S') {
            const tServer = this.parsearFecha(itemServer.hora_conexion);
            const tLocal = this.parsearFecha(itemLocal.hora_conexion);
            if (tServer > tLocal) {
                await this.dbService.updateCompletoDesdeServer(itemServer);
                actualizados++;
            } 
            else if (tLocal == tServer) {
                await this.dbService.updateParcialDesdeServer(itemServer);
            }
            else {
                await this.dbService.updateParcialDesdeServer(itemServer)
            }
        }
      }

      if (contenedoresProcesados.length > 0) {
        await this.dbService.eliminarNoListados(contenedoresProcesados);
      }
      await this.dbService.actualizarBlindaje();
      if (nuevos > 0) {
        this.mostrarNotificacion(`Se cargaron ${nuevos} nuevos contenedores.`);
      }
      if (actualizados > 0 && nuevos === 0) {
        this.mostrarNotificacion(`Se actualizaron ${actualizados} contenedores.`);
      } else if (actualizados > 0 && nuevos > 0) {
        this.mostrarNotificacion(`Además, se actualizaron ${actualizados} registros.`);
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  async mostrarNotificacion(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 3000,
      position: 'bottom',
      color: 'dark',
    });
    toast.present();
  }
}