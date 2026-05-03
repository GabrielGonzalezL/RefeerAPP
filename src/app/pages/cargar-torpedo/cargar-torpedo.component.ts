import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { CsvService } from '../../services/csv-service/csv.service';

@Component({
  selector: 'app-cargar-torpedo',
  templateUrl: './cargar-torpedo.component.html',
  styleUrls: ['./cargar-torpedo.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class CargarTorpedoComponent {
  nombreArchivo: string = "";
  cargando: boolean = false;
  mensaje: string = "";
  tipoMensaje: 'success' | 'error' | '' = '';

  constructor(
    private router: Router,
    private csvService: CsvService,
    private toastController: ToastController
  ) {}

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.nombreArchivo = file.name;
      this.procesarArchivo(file);
    }
  }

  procesarArchivo(file: File) {
    this.cargando = true;
    this.mensaje = "Analizando Torpedo...";
    this.tipoMensaje = '';
    this.csvService.procesarArchivoCSV(file)
      .then(async (cantidad: number) => {
        
        if (cantidad > 0) {
          this.mensaje = `¡Carga Exitosa! ${cantidad} registros en BD.`;
          this.tipoMensaje = 'success';

          const toast = await this.toastController.create({
            message: `Se cargaron ${cantidad} contenedores correctamente.`,
            duration: 3000,
            position: 'bottom',
            color: 'dark',
            buttons: [{ text: 'OK', role: 'cancel' }]
          });
          await toast.present();

        } else {
          this.mensaje = "El archivo no contenía datos válidos o estaba vacío.";
          this.tipoMensaje = 'error';
        }
      })
      .catch((error) => {
        this.mensaje = "Error: " + error;
        this.tipoMensaje = 'error';
      })
      .finally(() => {
        this.cargando = false;
      });
  }

  irAlMenu() {
    this.router.navigate(['/menu-refer']);
  }
}