import { Injectable } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { Dataservice } from '../sql-database/dataservice';
import { IntSyncService } from './int-sync';
import { CloudService } from '../connect_serviceAPI/API_connect';
import { SERVIDORES } from '../connect_serviceAPI/keys-control';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})

export class SyncService {
  private suscripcion: Subscription | null = null;
  private isSyncing: boolean = false;
  private ultimaHuellaMap = new Map<string, string>();
  constructor(
    private db: Dataservice, 
    private intSync: IntSyncService,
    private nube: CloudService,
    private toastCtrl: ToastController
  ) {}

  iniciarVigilancia() {
    this.ejecutarCicloMultiverso();
    this.suscripcion = interval(30000).subscribe(() => this.ejecutarCicloMultiverso());
  }

  detenerVigilancia() {
    if (this.suscripcion) this.suscripcion.unsubscribe();
  }

  async ejecutarManual() { 
    this.ultimaHuellaMap.clear();
    await this.ejecutarCicloMultiverso(); 
  }

  private async ejecutarCicloMultiverso() {
    if (!navigator.onLine || this.isSyncing) return;
    this.isSyncing = true;

    try {
      for (const server of SERVIDORES) {
        try {
          const datosNube = await this.nube.descargarArchivo(server);
          
          if (datosNube.length > 0) {
            const huellaActual = JSON.stringify(datosNube);
            const huellaAnterior = this.ultimaHuellaMap.get(server.nombre);

            if (huellaActual === huellaAnterior) {
              continue; 
            }
            this.ultimaHuellaMap.set(server.nombre, huellaActual);
            const datosProcesados = datosNube.map((item: any) => ({...item, 
              contenedor: item.contenedor ? item.contenedor.trim().toUpperCase() : 'SN'
            }));
            
            await this.intSync.procesarDatos(datosProcesados);
          }
        } catch (e) {
        }
      }
      const pendientes = await this.db.obtenerPendientesDeEnvio();
      if (pendientes.length > 0) {
        let exitoTotal = true;
        for (const server of SERVIDORES) {
          try {
            const snapshotServer = await this.nube.descargarArchivo(server);
            const mapaFusion = new Map(snapshotServer.map((d:any) => [d.contenedor, d]));
            const subidaClean = pendientes.map(d => ({ ...d, est_env: 'S', contenedor: d.contenedor }));
            subidaClean.forEach(local => { mapaFusion.set(local.contenedor, { ...mapaFusion.get(local.contenedor), ...local });});
            const archivoFinal = Array.from(mapaFusion.values());
            await this.nube.subirArchivo(archivoFinal, server);
            this.ultimaHuellaMap.delete(server.nombre);
            
          } catch (e) {
            exitoTotal = false;
          }
        }

        if (exitoTotal) {
          const ids = pendientes.map((p: any) => p.contenedor);
          await this.db.marcarComoEnviados(ids);
          const cantidad = pendientes.length;
          this.mostrarToast(`Se subieron ${cantidad} cambios al servidor exitosamente.`);
        }
      }

    } catch (err) {
    } finally {
      this.isSyncing = false;
    }
  }

  async mostrarToast(mensaje: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 3000,
      position: 'bottom',
      color: 'success'
    });
    toast.present();
  }
}