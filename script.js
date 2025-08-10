
// Script para generar código de barra usando JsBarcode (SVG) y permitir descarga como PNG
const form = document.getElementById('barcodeForm');
const textInput = document.getElementById('text');
const format = document.getElementById('format');
const widthInput = document.getElementById('width');
const heightInput = document.getElementById('height');
const displayValue = document.getElementById('displayValue');
const previewArea = document.getElementById('previewArea');
const generateBtn = document.getElementById('generate');
const downloadBtn = document.getElementById('download');
const clearBtn = document.getElementById('clear');
const meta = document.getElementById('meta');

function showMessage(msg, isError=false){
  meta.textContent = msg;
  meta.style.color = isError ? 'crimson' : '';
}

function generateBarcode(){

  const value = textInput.value.trim();
  if(!value){
    showMessage('Ingresa el contenido del código.', true);
    return;
  }

  // crear un elemento SVG
  previewArea.innerHTML = '';
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('id','barcodeSVG');
  previewArea.appendChild(svg);

  const options = {
    format: format.value,
    lineColor: '#000',
    width: Number(widthInput.value) || 2,
    height: Number(heightInput.value) || 100,
    displayValue: displayValue.checked,
    margin: 10
  };

  try{
    JsBarcode(svg, value, options);
    showMessage('Código generado: formato ' + options.format + ', contenido: "' + value + '".');
    downloadBtn.disabled = false;
  }catch(err){
    showMessage('Error generando el código: ' + err.message, true);
    downloadBtn.disabled = true;
  }
}

// convertir SVG a PNG para descarga
function downloadPNG(){
  const svg = document.getElementById('barcodeSVG');
  if(!svg){ showMessage('No hay código para descargar.', true); return; }

  const svgData = new XMLSerializer().serializeToString(svg);
  const canvas = document.createElement('canvas');
  const bbox = svg.getBBox();
  canvas.width = Math.ceil(bbox.width + 20); // margen extra
  canvas.height = Math.ceil(bbox.height + 20);
  const ctx = canvas.getContext('2d');

  const img = new Image();
  const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
  const url = URL.createObjectURL(svgBlob);

  img.onload = function(){
    // fondo blanco
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    const nameSafe = (textInput.value || 'barcode').replace(/[^a-z0-9\-\_]/ig,'_');
    a.download = nameSafe + '.png';
    a.click();
  };
  img.onerror = function(e){
    showMessage('No se pudo convertir SVG a PNG.', true);
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

generateBtn.addEventListener('click', generateBarcode);
downloadBtn.addEventListener('click', downloadPNG);
clearBtn.addEventListener('click', ()=>{
  textInput.value = '';
  previewArea.innerHTML = '';
  downloadBtn.disabled = true;
  showMessage('Formulario limpio.');
});

// pre-carga de ejemplo (útil para estudiantes)
textInput.value = '123456789012';
format.value = 'CODE128';
generateBarcode();
