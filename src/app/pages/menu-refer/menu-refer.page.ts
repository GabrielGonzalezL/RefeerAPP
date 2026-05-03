import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import { CsvService } from '../../services/csv-service/csv.service';

@Component({
  selector: 'app-menu-refer',
  templateUrl: './menu-refer.page.html',
  styleUrls: ['./menu-refer.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class MenuReferPage {

  constructor(
    private router: Router,
    private csvService: CsvService,
    private toastController: ToastController
  ) {}

  navegar(opcion: string) {
    switch(opcion) {
      case 'load':
        this.router.navigate(['/cargar-torpedo']);
        break;
      case 'control':
        this.router.navigate(['../control-abordo']);
        break;
      case 'export':
        this.ejecutarExportacion();
        break;
      case 'salir':
        this.cerrarApp(); 
        break;
    }
  }

  async ejecutarExportacion() {
    const loading = await this.toastController.create({
      message: 'Generando archivo de salida...',
      duration: 1000,
      position: 'bottom'
    });
    loading.present();
    const resultado = await this.csvService.exportarSalidaRbordo();
    if (resultado.success) {
      const toast = await this.toastController.create({
        message: `Se ha generado el archivo ${resultado.filename}`,
        duration: 4000,
        position: 'bottom',
        color: 'success',
        buttons: [{ text: 'OK', role: 'cancel' }]
      });
      await toast.present();
    } else {
      const toastError = await this.toastController.create({
        message: 'Error al exportar la base de datos.',
        duration: 3000,
        position: 'bottom',
        color: 'danger'
      });
      await toastError.present();
    }
  }

  cerrarApp() {
    App.exitApp(); 
  }
}