import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { Referservice } from '../../../services/logical/referservice'; 
@Component({
  selector: 'app-menu-naves',
  templateUrl: './menu-naves.component.html',
  styleUrls: ['./menu-naves.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class MenuNavesComponent implements OnInit {
  listaNavesCompleta: any[] = [];
  listaNavesFiltrada: any[] = [];
  textoBuscar: string = '';
  itemsPorPagina: number = 5;
  paginaActual: number = 1;
  totalPaginas: number = 1;
  constructor(
    private router: Router,
    private referService: Referservice
  ) { }

  ngOnInit() {
    this.cargarDatos();
  }

  ionViewWillEnter() {
    this.cargarDatos();
  }

  async cargarDatos() {
    const datosRaw = await this.referService.obtenerNavesResumen();
    this.listaNavesCompleta = datosRaw.map(d => {const totalActivos = (d.count_E || 0) + (d.count_D || 0) + (d.count_R || 0);
      return {
        codigo: d.cod_nave,
        nombre: d.nom_nave,
        counts: {
          E: d.count_E || 0,
          D: d.count_D || 0,
          R: d.count_R || 0,
          C: d.count_C || 0,
          F: d.count_F || 0,
          totalReef: totalActivos
        }
      };
    });
    this.filtrarNaves();
  }

  filtrarNaves() {
    const term = this.textoBuscar.toLowerCase().trim();
    if (!term) {
      this.listaNavesFiltrada = [...this.listaNavesCompleta];
    } else {
      this.listaNavesFiltrada = this.listaNavesCompleta.filter(n => {
        const cod = n.codigo ? n.codigo.toLowerCase() : '';
        const nom = n.nombre ? n.nombre.toLowerCase() : '';
        return cod.includes(term) || nom.includes(term);
      });
    }
    this.paginaActual = 1;
    this.calcularPaginas();
  }
  calcularPaginas() {
    this.totalPaginas = Math.ceil(this.listaNavesFiltrada.length / this.itemsPorPagina) || 1;
  }
  
  cambiarPagina(delta: number) {
    const nuevaPagina = this.paginaActual + delta;
    if (nuevaPagina >= 1 && nuevaPagina <= this.totalPaginas) {
      this.paginaActual = nuevaPagina;
    }
  }

  irABays(codNave: string, filtro: string | null) {
    if (filtro) {
      this.router.navigate(['/menu-bays', codNave, filtro]);
    } else {
      this.router.navigate(['/menu-bays', codNave]);
    }
  }

  get itemsVisualizados() {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.listaNavesFiltrada.slice(inicio, inicio + this.itemsPorPagina);
  }
  volverAlMenu() {
    this.router.navigate(['/menu-refer']);
  }
}