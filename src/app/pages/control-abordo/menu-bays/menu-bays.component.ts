import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { Referservice } from '../../../services/logical/referservice'; 
@Component({
  selector: 'app-menu-bays',
  templateUrl: './menu-bays.component.html',
  styleUrls: ['./menu-bays.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class MenuBaysComponent implements OnInit {
  codNave: string = '';
  filtroActual: string | null = null; 
  tituloPantalla: string = 'Bays';
  listaBays: any[] = [];
  cargando: boolean = true;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private referService: Referservice,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.codNave = params.get('codNave') || '';
      this.filtroActual = params.get('filtro'); 
      this.configurarTitulo();
      this.cargarBays();
    });
  }

  ionViewWillEnter() {
    if(this.codNave) this.cargarBays();
  }

  configurarTitulo() {
    const diccionario: {[key: string]: string} = {
      'E': 'Embarque',
      'D': 'Descarga',
      'R': 'Reestiba',
      'C': 'Conexión',
      'F': 'Fijos'
    };
    if (this.filtroActual && diccionario[this.filtroActual]) {
      this.tituloPantalla = `Bays ${diccionario[this.filtroActual]}`;
    } else {
      this.tituloPantalla = 'Bays Vista General';
    }
  }

  async cargarBays() {
    this.cargando = true;
    try {
      const datos = await this.referService.obtenerBaysPorNave(this.codNave, this.filtroActual);
      this.listaBays = datos.map(d => ({
        nave: this.codNave,
        bay: d.tip_bay,
        count: d.count
      }));
    } catch (error) {
    } finally {
      this.cargando = false;
    }
  }

  mostrarListaContenedores(bay: string) {
    if (this.filtroActual) {
      this.router.navigate(['/menu-contenedores', this.codNave, bay, this.filtroActual]);
    } else {
      this.router.navigate(['/menu-contenedores', this.codNave, bay]);
    }
  }

  async realizarConexionMasiva() {
    const toast = await this.toastController.create({
      message: 'Conexión Masiva realizada (Simulación)',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    toast.present();
  }

  volver() {
    this.router.navigate(['/control-abordo']);
  }
}