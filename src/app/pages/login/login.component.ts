import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import { Referservice } from '../../services/logical/referservice'; 


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],

  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
  
})
export class LoginComponent {
  rutOperador: string = "";
  passwordOperador: string = "";
  mostrarError: boolean = false;
  mensajeError: string = "";

  constructor(
    private router: Router,
    private referService: Referservice,
    
  ) {}
  async validarIngreso() {

    if (!this.rutOperador.trim() || !this.passwordOperador.trim()) {
      this.mostrarMensaje("Ingrese RUT y Contraseña");
      return;
    }
    const resultado = await this.referService.iniciarSesion(this.rutOperador.trim(), this.passwordOperador.trim());

    if (resultado.success) {
      this.mostrarError = false;
      this.router.navigate(['../menu-refer']); 
    } else {
      this.mostrarMensaje(resultado.msg || "Operador no encontrado");
    }
  }

  mostrarMensaje(msg: string) {
    this.mensajeError = msg;
    this.mostrarError = true;
    setTimeout(() => this.mostrarError = false, 3000);
  }

  salirApp() {
    App.exitApp();
  }
}