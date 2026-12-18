// test('health endpoint should return UP', async () => {
//   const server = app.listen(0);
//   await new Promise((resolve) => server.once('listening', resolve));
//   const { port } = server.address();
//   const res = await fetch(`http://localhost:${port}/health`);
//   assert.strictEqual(res.status, 200);
//   assert.strictEqual((await res.json()).status, 'UP');
//   server.close();
// });

const test = require('node:test');
const assert = require('node:assert');
const app = require('../app'); // Dosya konumuna göre yolunu doğrulayın

test('health endpoint should return UP', async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://localhost:${port}/health`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, 'UP');
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

// Tespit Edilen İnce Noktalar ve İyileştirmeler

// 1. server.close() İşleminin Asenkron Olması:
// 	• server.close() metodu sunucuyu anında kapatmaz; arka planda çalışan bir callback/olay bekler. Test fonksiyonu server.close() satırını beklemeksizin bittiği için Node.js test runner bazen açık kalan TCP soketi (keep-alive bağlantısı) yüzünden konteynerin kapanmasını geciktirebilir veya uyarıyla çıkabilir.
// 	• Çözüm: await new Promise((resolve) => server.close(resolve)); şeklinde kapatma işleminin tamamlanmasını bekleyin.
// 2. fetch Bağlantısının Açık Kalması (HTTP Keep-Alive):
// 	• Node.js'deki yerleşik fetch (Undici tabanlıdır), varsayılan olarak HTTP Keep-Alive bağlantısını bir süre açık tutar. Sunucu açık bir bağlantı varken server.close() çağrılırsa, bağlantı zaman aşımına uğrayana kadar (yaklaşık 5 saniye) sunucu kapanmaz.
// 	• Çözüm: Sunucu kapatılmadan hemen önce server.closeAllConnections() (Node 18.2+ sürümünde mevcuttur) çağırmak konteynerin milisaniyeler içinde temizce kapanmasını sağlar.
// (Not: Dosyanın en üstünde const test = require('node:test');, const assert = require('node:assert'); ve const app = require('../app'); (veya dosya yoluna göre ./app) satırlarının tanımlı olduğunu varsayıyorum.)