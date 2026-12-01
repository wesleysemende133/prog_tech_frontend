export interface Coordinates {
  latitude: number;
  longitude: number;
}

export const getCurrentPosition = (): Promise<Coordinates> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('A geolocalização não é suportada pelo seu navegador.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(new Error('Permissão de geolocalização negada pelo utilizador.'));
            break;
          case error.POSITION_UNAVAILABLE:
            reject(new Error('Informação de localização indisponível.'));
            break;
          case error.TIMEOUT:
            reject(new Error('O tempo de espera para obter a localização esgotou-se.'));
            break;
          default:
            reject(new Error('Ocorreu um erro desconhecido ao obter a localização.'));
            break;
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });
};