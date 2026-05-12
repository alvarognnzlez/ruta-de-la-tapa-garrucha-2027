import PocketBase from 'pocketbase';

const pb = new PocketBase('http://127.0.0.1:8090');

// Desactivar auto-cancelación para evitar colisiones en modo desarrollo de Next.js
pb.autoCancellation(false);

export default pb;
