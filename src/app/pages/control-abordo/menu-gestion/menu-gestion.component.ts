import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { Dataservice } from '../../../services/sql-database/dataservice';
@Component({
  selector: 'app-menu-gestion',
  templateUrl: './menu-gestion.component.html',
  styleUrls: ['./menu-gestion.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class MenuGestionComponent implements OnInit {
  idContenedor: string = '';
  contenedor: any = null;
  cargando: boolean = true;
  camposVisibles: any[] = [];
  tipoDisplay: string = '';
  form: any = {}; 
  mostrarModalExito: boolean = false;
  fechaGuardadoModal: string = '';
  constructor(
    private route: ActivatedRoute,
    private db: Dataservice,
    private location: Location
  ) { }
  ngOnInit() {
    this.idContenedor = this.route.snapshot.paramMap.get('contenedor') || '';
    if (this.idContenedor) {
      this.cargarDatos();
    }
  }
  async cargarDatos() {
    this.cargando = true;
    try {
      const sql = `SELECT * FROM contenedores WHERE contenedor = ?`;
      const res = await this.db.ejecutarSQL(sql, [this.idContenedor]);
      if (res.values && res.values.length > 0) {
        this.contenedor = res.values[0];
        this.configurarVista(this.contenedor.tipo_contenedor);
        this.inicializarFormulario();
      } else {
        this.location.back();
      }
    } catch (e) {
    } finally {
      this.cargando = false;
    }
  }
  configurarVista(tipo: string) {
    const t = tipo ? tipo.toUpperCase() : 'N';
    const nombres: any = { 'N': 'Normal', 'AC': 'Atmosfera Controlada', 'SF': 'Super Reefer', 'CT': 'Cold Treatment' };
    this.tipoDisplay = nombres[t] || t;
    const todos = [
      { id: 'sum', label: 'Suministro', keyAnt: 'sum', keyAct: 'sum_act' },
      { id: 'ret', label: 'Retorno',    keyAnt: 'ret', keyAct: 'ret_act' },
      { id: 'vent', label: 'Vent.',     keyAnt: 'vent', keyAct: 'vent_act' },
      { id: 'hmc', label: 'Hmc',        keyAnt: 'hmc', keyAct: 'hmc_act' },
      { id: 'o2', label: 'O2',          keyAnt: 'o2',  keyAct: 'o2_act' },
      { id: 'co2', label: 'CO2',        keyAnt: 'co2', keyAct: 'co2_act' },
      { id: 'usda1', label: 'usda 1',    keyAnt: 'usda1', keyAct: 'usda1_act' },
      { id: 'usda2', label: 'usda 2',    keyAnt: 'usda2', keyAct: 'usda2_act' },
      { id: 'usda3', label: 'usda 3',    keyAnt: 'usda3', keyAct: 'usda3_act' }
    ];

    let claves: string[] = [];
    if (t === 'N') claves = ['sum', 'ret', 'vent', 'hmc'];
    else if (t === 'SF') claves = ['sum', 'ret'];
    else if (t === 'AC') claves = ['sum', 'ret', 'hmc', 'o2', 'co2'];
    else if (t === 'CT') claves = ['sum', 'ret', 'vent', 'hmc', 'usda1', 'usda2', 'usda3'];
    else claves = ['sum', 'ret', 'hmc'];
    this.camposVisibles = todos.filter(c => claves.includes(c.id));
  }

  inicializarFormulario() {
    const c = this.contenedor;
    this.form = {
      sum_act: c.sum_act || '',
      ret_act: c.ret_act || '',
      vent_act: c.vent_act || '',
      hmc_act: c.hmc_act || '',
      o2_act: c.o2_act || '',
      co2_act: c.co2_act || '',
      usda1_act: c.usda1_act || '',
      usda2_act: c.usda2_act || '',
      usda3_act: c.usda3_act || '',
      hora_conexion: c.hora_conexion || '',
      observacion: c.observacion || '',
      alerta_fugas: c.alerta_fugas === 1,
      alerta_sensores: c.alerta_sensores === 1,
      alerta_circuitos: c.alerta_circuitos === 1,
      alerta_electricos: c.alerta_electricos === 1
    };
  }

  async guardar() {
    const now = new Date();
    const dia = String(now.getDate()).padStart(2, '0');
    const mes = String(now.getMonth() + 1).padStart(2, '0');
    const ano = now.getFullYear();
    const hora = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const seg = String(now.getSeconds()).padStart(2, '0');
    this.form.hora_conexion = `${dia}/${mes}/${ano} ${hora}:${min}:${seg}`;
    this.fechaGuardadoModal = this.form.hora_conexion;
    try {
      await this.db.actualizarContenedor(this.idContenedor, this.form);
      this.mostrarModalExito = true;
    } catch (e) {
    }
  }

  cerrarModal() {
    this.mostrarModalExito = false;
    this.cancelar();
  }

  cancelar() {
    this.location.back();
  }

  formatId(id: string) {
    if (!id || id.length < 11) return id;
    return `${id.substring(0, 4)} ${id.substring(4, 10)} ${id.substring(10, 11)}`;
  }
  
  cleanVal(val: any) {
    return (!val || val === '' || val === '-') ? '0.0' : val;
  }
}