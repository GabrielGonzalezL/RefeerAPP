import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ServidorConfig } from './keys-control';

@Injectable({
  providedIn: 'root'
})
export class CloudService {

  private tokenUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0/token';
  private tokensCache = new Map<string, { token: string, expira: number }>();
  constructor(private http: HttpClient) { }
  async descargarArchivo(config: ServidorConfig): Promise<any[]> {
    try {
      const token = await this.getMsToken(config);
      const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });
      const res: any = await firstValueFrom(this.http.get(config.url, { headers }));
      return Array.isArray(res) ? res : [];
    } catch (error: any) {
      if (error.status === 404) return []; 
      return [];
    }
  }
  async subirArchivo(datos: any[], config: ServidorConfig): Promise<void> {
    const token = await this.getMsToken(config);
    const headers = new HttpHeaders({ 
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    await firstValueFrom(this.http.put(config.url, datos, { headers }));
  }

  private async getMsToken(config: ServidorConfig): Promise<string> {
    const now = Date.now();
    const cached = this.tokensCache.get(config.nombre);
    if (cached && now < cached.expira - 60000) {
      return cached.token;
    }    
    const body = new HttpParams()
      .set('client_id', config.clientId)
      .set('refresh_token', config.refreshToken)
      .set('grant_type', 'refresh_token')
      .set('scope', 'Files.ReadWrite.All offline_access');
    try {
      const res: any = await firstValueFrom(this.http.post(this.tokenUrl, body));      
      this.tokensCache.set(config.nombre, {
        token: res.access_token,
        expira: now + (res.expires_in * 1000)
      });
      return res.access_token;
    } catch (e: any) {
      throw e;
    }
  }
}