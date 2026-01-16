const form   = document.getElementById('qrForm');
const input  = document.getElementById('text');
const divQR  = document.getElementById('qrcode');
const downloadBtn = document.getElementById('downloadBtn');

let qrcode = null;   // instancia QRCode

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = input.value.trim();
  if (!data) return;

  // limpia código anterior
  divQR.innerHTML = '';
  downloadBtn.classList.add('hidden');

  // genera nuevo
  qrcode = new QRCode(divQR, {
    text: data,
    width: 256,
    height: 256,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });

  // cuando termine el render, añade botón descarga
  setTimeout(() => {
    const img = divQR.querySelector('img');
    if (img) {
      downloadBtn.href = img.src;
      downloadBtn.download = 'codigo-qr.png';
      downloadBtn.classList.remove('hidden');
    }
  }, 300);
});