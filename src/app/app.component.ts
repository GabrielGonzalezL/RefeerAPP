import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet, Platform } from '@ionic/angular/standalone';
import { Dataservice } from './services/sql-database/dataservice';
import { NavigationBar } from '@capgo/capacitor-navigation-bar';
import { Filesystem } from '@capacitor/filesystem'; // <--- IMPORTANTE: Agregado

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  
  constructor(
    private platform: Platform,
    private dbService: Dataservice,
  ) {}

  async ngOnInit() {
    this.platform.ready().then(async () => {
      
      // --- BLOQUE NUEVO PARA FORZAR PERMISOS ---
      if (this.platform.is('capacitor')) {
        try {
           // Esto fuerza al sistema a mostrar el cartelito de permisos
           await Filesystem.requestPermissions();
        } catch (e) {
           console.error('El usuario no quiso dar permisos o falló:', e);
        }
      }
      // ------------------------------------------

      if (this.platform.is('capacitor') && this.platform.is('android')) {
        try {
          await NavigationBar.setNavigationBarColor({
            color: '#FFFFFF', 
            darkButtons: true 
          });
        } catch (error) {}
      }

      // Iniciar la BD después de pedir los permisos
      const inicioCorrecto = await this.dbService.inicializarBD();
      
      if (inicioCorrecto) {
        console.log('Sistema iniciado con éxito.');
      } else {
        console.error('Error interno en la BD.');
      }
    });
  }
}