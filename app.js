/* app.js
   Quản lý:
   - Tạo mã QR từ văn bản/URL (QRCode.toDataURL)
   - Hiển thị & tải xuống ảnh QR
   - Quét QR bằng camera (html5-qrcode) hoặc tải ảnh lên
   - UI bindings và một vài tiện ích (copy, clear)
*/
(() => {
  // Elements
  const qrImage = document.getElementById('qr-image');
  const qrCanvas = document.getElementById('qr-canvas');
  const qrInput = document.getElementById('qr-input');
  const btnGenerate = document.getElementById('btn-generate');
  const btnGenerateText = document.getElementById('btn-generate-text');
  const btnDownload = document.getElementById('btn-download-qr');
  const btnCopyContent = document.getElementById('btn-copy-content');

  const startBtn = document.getElementById('start-scan');
  const stopBtn = document.getElementById('stop-scan');
  const qrFileInput = document.getElementById('qr-file');

  const qrReaderElem = document.getElementById('qr-reader');
  const qrResult = document.getElementById('qr-result');
  const scannedTextEl = document.getElementById('scanned-text');
  const openLinkBtn = document.getElementById('open-link');
  const copyBtn = document.getElementById('copy-text');
  const clearBtn = document.getElementById('clear-result');

  const shareDefaultBtn = document.getElementById('share-qr-default');
  const shareUrlBtn = document.getElementById('share-qr-url');

  const toggleMusicBtn = document.getElementById('toggle-music');
  const carolAudio = document.getElementById('carol');

  // Default greeting text
  const defaultGreeting = `Chúc bạn một mùa Giáng Sinh an lành và tràn đầy yêu thương. 
Mong mọi ước mơ được thắp sáng, và năm mới mang đến sức khỏe, bình an và những khởi đầu rực rỡ.`;

  // Prepare default QR content (as text)
  let lastGeneratedData = '';
  let lastGeneratedDataUrl = '';

  // Initialize UI
  qrInput.value = ''; // empty so user can customize
  btnDownload.disabled = true;

  // Generate QR helper (uses qrcode library)
  async function generateQr(data, options = {}) {
    if (!data) throw new Error('No data to encode');
    const opts = Object.assign({ margin: 1