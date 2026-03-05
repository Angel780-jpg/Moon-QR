const qrCode = new QRCodeStyling({
  width: 300,
  height: 300,
  type: "svg",
  data: "Hello",
  dotsOptions: { color: "#01040a", type: "rounded" },
  backgroundOptions: { color: "#e9ebee" },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 20,
    hideBackgroundDots: false,
    imageSize: 0.35,
  },
});

qrCode.append(document.getElementById("canvas"));

const inputText = document.getElementById("qrText");
document.getElementById("generate").addEventListener("click", () => {
  const newText = inputText.value.trim();

  if (!newText) {
    alert("writte something");
    return;
  }

  qrCode.update({
    data: newText,
  });
});

const inputLogo = document.getElementById("logoUpload");
const previewImg = document.getElementById("logoPreview");

inputLogo.addEventListener("change", (event) => {
  const archivo = event.target.files[0];

  if (!archivo) return;

  const urlImagen = URL.createObjectURL(archivo);

  previewImg.src = urlImagen;
  previewImg.style.display = "block";

  qrCode.update({
    image: urlImagen,
  });
});

document.getElementById("action").addEventListener("click", () => {
  qrCode.download({ name: "qr", extension: "png" });
});

const sliderSize = document.getElementById("logoSize");
const sizeDisplay = document.getElementById("sizeValue");

sliderSize.addEventListener("input", () => {
  const nuevoSize = parseFloat(sliderSize.value);
  sizeDisplay.textContent = nuevoSize.toFixed(2);

  qrCode.update({
    imageOptions: {
      imageSize: nuevoSize,
    },
  });
});

const colorDots = document.getElementById("colorDots");
const colorBg = document.getElementById("colorBg");
const colorCorners = document.getElementById("colorCorners");

colorDots.addEventListener("input", () => {
  qrCode.update({
    dotsOptions: {
      color: colorDots.value,
    },
  });
});

colorBg.addEventListener("input", () => {
  qrCode.update({
    backgroundOptions: {
      color: colorBg.value,
    },
  });
});

if (colorCorners) {
  colorCorners.addEventListener("input", () => {
    qrCode.update({
      cornersSquareOptions: { color: colorCorners.value },
      cornersDotOptions: { color: colorCorners.value },
    });
  });
}
