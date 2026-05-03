import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { Referservice } from '../../../services/logical/referservice'; 

@Component({
  selector: 'app-menu-contenedores',
  templateUrl: './menu-contenedores.component.html',
  styleUrls: ['./menu-contenedores.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class MenuContenedoresComponent implements OnInit {

  codNave: string = '';
  bayActual: string = '';
  filtroActual: string | null = null; 
  nomNave: string = ''; 

  listaCompleta: any[] = [];
  listaFiltrada: any[] = [];
  textoBuscar: string = '';

  itemsPorPagina: number = 4;
  paginaActual: number = 1;
  totalPaginas: number = 1;
  cargando: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private referService: Referservice
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.codNave = params.get('codNave') || '';
      this.bayActual = params.get('bay') || '';
      this.filtroActual = params.get('filtro');
      
      this.cargarContenedores();
    });
  }

  ionViewWillEnter() {
    if (this.codNave && this.bayActual) {
      this.cargarContenedores();
    }
  }

  async cargarContenedores() {
    this.cargando = true;
    try {
      const datos = await this.referService.obtenerContenedores(this.codNave, this.bayActual, this.filtroActual);
      this.listaCompleta = datos;
      if (datos.length > 0 && datos[0].nom_nave) {
        this.nomNave = datos[0].nom_nave;
      }
      this.filtrarLista();
    } catch (error) {} 
    finally {
      this.cargando = false;
    }
  }

  filtrarLista() {
    const term = this.textoBuscar.toLowerCase().trim();

    if (!term) {
      this.listaFiltrada = [...this.listaCompleta];
    } else {
      this.listaFiltrada = this.listaCompleta.filter(c => {
        const ctndr = c.contenedor ? c.contenedor.toLowerCase() : '';
        const ubic = c.ubicacion ? c.ubicacion.toLowerCase() : '';
        const prod = c.producto ? c.producto.toLowerCase() : '';
        const oper = c.cod_oper ? c.cod_oper.toLowerCase() : '';
        return ctndr.includes(term) || ubic.includes(term) || prod.includes(term) || oper.includes(term);
      });
    }
    this.paginaActual = 1;
    this.calcularPaginas();
  }

  calcularPaginas() {
    this.totalPaginas = Math.ceil(this.listaFiltrada.length / this.itemsPorPagina) || 1;
  }

  cambiarPagina(delta: number) {
    const nueva = this.paginaActual + delta;
    if (nueva >= 1 && nueva <= this.totalPaginas) {
      this.paginaActual = nueva;
    }
  }

  get itemsVisualizados() {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    return this.listaFiltrada.slice(inicio, inicio + this.itemsPorPagina);
  }
  
  formatContainerId(id: string): string {
    if (!id || id.length < 11) return id;
    return `${id.substring(0, 4)} ${id.substring(4, 10)} ${id.substring(10, 11)}`;
  }
  irAFicha(contenedor: any) {
    this.router.navigate(['/menu-gestion', contenedor.contenedor]); 
  }

  volver() {
    if (this.filtroActual) {
      this.router.navigate(['/menu-bays', this.codNave, this.filtroActual]);
    } else {
      this.router.navigate(['/menu-bays', this.codNave]);
    }
  }
}