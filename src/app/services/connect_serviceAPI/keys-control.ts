
export interface ServidorConfig {
  nombre: string;
  url: string;         
  clientId: string;
  refreshToken: string;
}


export const SERVIDORES: ServidorConfig[] = [
  {
    nombre: 'OneDrive Principal',
    url: 'https://graph.microsoft.com/v1.0/me/drive/root:/refer-data-pruebas/reefer-entrada.json:/content',
    clientId: 'c6f8aa39-95e4-4ef5-a1fb-df925837e7cf',
    refreshToken: 'M.C561_SN1.0.U.-CiLJAq7OlMKFJTOAJd4ZQHmYYI8Qwv6iidIG!JvWeZ*0Zzf34FJF3EUA9AE4Z6dCtU2Jm!KvUen8x4NUT40tVl19xOEr*THk*rmGflcdVBMzSkm!qaUbcg*mpPRhlCAKYK9GUrfLqEcJZ3J4Ufp3zQ13ImaQvoSOzY7HY3b8vNvrmpSul8y0jyXdDC1SWgrEr8XbGJZ*3IIcexQjWAbVt*QwFHApwm6Yh0gnFvfydeJCxs8ATgusxusZe1NRG355FIrs5S3!1iIh5ngJignlXC!EBaakLPr1TpkgIBHp!awvQiaQSOI8koWR6pZsqHuyd3opNfBt1pHFmR0hhoz1jyo0YhIKFPlsS70fpcubutNS'        // <--- PEGA AQUÍ
  }
  // Puedes añadir más servidores aquí siguiendo el mismo formato
  //  ,{
  //  nombre: '',
  //  url: 'https://graph.microsoft.com/v1.0/me/drive/root:/(----DIRECCION AQUI----):/content',
  //  clientId: 'ID DE TU APLICACIÓN',
  //  refreshToken: 'M.C561_BAY.0.U.-Cqod6AbFy!vyLgXiPG*iTFHC91RqIDchbiGWhV1Phn9dSeI0pxeP!VJtb!zW2We98ZEPIh!8M5zloTEe9RD8HcjRksW*TdW50j7ynQjRXM4ivEtbhBGdOUftHevahrVHLykEYewrmbyHG2KYNRTTWDvpsjEBVcyY!qOnyK5!kZjQZV5l0AoWlkX5WFS7YE7pzVHpuXyySjUWrO84mvAIJ7eMxuHWZSZyQiMb9hiUyfnCb3WOvLTBHUiJB18rvBKce0JXg6B4oi9MhNx*rOYLS6!CwhJj44bClp4KsLK4jrriMa6RIVRZOv6RtS8COqpvkELKpF3STNCstCWdIn8x6uC*GaHb7zHLx5NLjFnN39fn'        // <--- PEGA AQUÍ
  //}
];