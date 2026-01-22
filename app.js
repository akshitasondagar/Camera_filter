const fileInput = document.querySelector(".file-input");
const chooseImageBtn = document.querySelector(".choose-image");
const downloadBtn = document.querySelector(".btnDownload");
const previewImg = document.querySelector(".preview_img img");
const resetBtn = document.querySelector("#reset");

const filters = {
    blur: document.querySelector("#blur"),
    opacity: document.querySelector("#opacity"),
    saturate: document.querySelector("#saturate"),
    brightness: document.querySelector("#brightness"),
};
//round buttons
const buttons = document.querySelectorAll(".buttons .btn");

let rotate = 0;
//horizontal,vertical
let flipX = 1;
let flipY = 1;

//filter applying transform for rotate flip
function applyFilters() {
    previewImg.style.filter = `
        blur(${filters.blur.value}px)
        opacity(${filters.opacity.value / 100})
        saturate(${filters.saturate.value}%)
        brightness(${filters.brightness.value}%)
    `;

    previewImg.style.transform = `
        rotate(${rotate}deg)
        scale(${flipX}, ${flipY})
    `;
}

//choose imahe function
function loadImage() {
    //arrray for storing value=image
    const file = fileInput.files[0];
    if (!file) return;
    previewImg.src = URL.createObjectURL(file);
    //onload apply filter function call
    previewImg.onload = () => applyFilters();
}

chooseImageBtn.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", loadImage);

Object.values(filters).forEach(slider => {
    slider.addEventListener("input", applyFilters);
});

//rotate,flipx and y buttons 
buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        if (index === 0) flipX *= -1;
        if (index === 1) flipY *= -1;
        if (index === 2) rotate -= 90;
        if (index === 3) rotate += 90;
        applyFilters();
    });
});

//reset all value to its original value back
resetBtn.addEventListener("click", () => {
    filters.blur.value = 0;
    filters.opacity.value = 100;
    filters.saturate.value = 100;
    filters.brightness.value = 100;
    rotate = 0;
    flipX = 1;
    flipY = 1;
    applyFilters();
});


//canvas method which use for downloading image 
downloadBtn.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = previewImg.naturalWidth;
    canvas.height = previewImg.naturalHeight;

    ctx.filter = `
        blur(${filters.blur.value}px)
        opacity(${filters.opacity.value / 100})
        saturate(${filters.saturate.value}%)
        brightness(${filters.brightness.value}%)
    `;

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotate * Math.PI) / 180);
    ctx.scale(flipX, flipY);

    ctx.drawImage(
        previewImg,
        -canvas.width / 2, //0
        -canvas.height / 2, //0
        canvas.width,
        canvas.height
    );
    //created <a> elemet to store value on it
    const link = document.createElement("a");
    link.download = "image.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});
