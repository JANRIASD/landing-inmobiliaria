// Registro del Service Worker para convertir la web en PWA (App instalable)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('PWA lista y Service Worker registrado:', reg.scope))
      .catch((err) => console.error('Error en Service Worker:', err));
  });
}