//CHOOSE IMAGE BTN
//1
const fileInput = document.querySelector(".file-input");
//2
const chooseImageBtn = document.querySelector(".Choose_img");
//9
const previewImage = document.querySelector(".preview_img img");
//11
const filterOption = document.querySelectorAll(".filter button");
//16
const filterName = document.querySelector(".filter_info .name");
//18
const filterSlide = document.querySelector(".slider input");
//21
const filterValue = document.querySelector(".filter_info .value");
//29
const rotateOption = document.querySelectorAll(".rotate button");
// 33
const resetFilterBtn = document.querySelector(".reset_filter");
// 36
const saveImageBtn = document.querySelector(".Save_img");

// 23 assigning value to filter
let brightness = 100, saturation = 100, inversion = 0, grayscale = 0;
//31
let rotate = 0, flipHorizontal = 1, flipVertical = 1;

// 28 filter will be applyed over here when updatefilter(range) will clicked
const applyFilters = () => {
    // 32
    previewImage.style.transform =
        `rotate(${rotate}deg) scale(${flipHorizontal}, ${flipVertical})`;

    previewImage.style.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%)`;
}

//5
const loadImage = () => {
    //6
    let file = fileInput.files[0]; //geting user selected file
    //8
    if (!file) return; //when user will not select file
    //7
    // console.log(file);
    //10
    previewImage.src = URL.createObjectURL(file);//passing file url as a preview image src so image shown in image box
}

//12
filterOption.forEach(option => {
    // 13
    option.addEventListener("click", () => { //adding click event listener to all the filters
        // 14
        document.querySelector(".filter .active").classList.remove("active"); //classlist used for accesing elements list(multiple)
        //15
        option.classList.add("active"); //for filter button slection (onclick)
        //17
        filterName.innerText = option.innerText; //from this the name will be change depends on thw which button is selected 

        //26 value will not changed if u shifted to other filter button
        if (option.id === "brightness") {
            filterSlide.max = 200;
            filterSlide.value = brightness;
            filterValue.innerText = `${brightness}%`;
        } else if (option.id === "saturation") {
            filterSlide.max = 200;
            filterSlide.value = saturation;
            filterValue.innerText = `${saturation}%`;
        } else {
            filterSlide.max = 100;
            filterSlide.value = grayscale;
            filterValue.innerText = `${grayscale}%`;
        }

    });
    // console.log(Option);

});

//20
const updateFilter = () => {
    // 22 for value which given to range
    filterValue.innerText = `${filterSlide.value}%`;
    // console.log(filterSlide.value);
    //24 getting slected filter btn
    const selectedFilter = document.querySelector(".filter .active");

    // 25
    if (selectedFilter.id === "brightness") {
        //if selected value is brightness then pass value as brightness value
        brightness = filterSlide.value;
    } else if (selectedFilter.id === "saturation") {
        saturation = filterSlide.value;
    } else if (selectedFilter.id === "inversion") {
        inversion = filterSlide.value;
    } else {
        grayscale = filterSlide.value;
    }
    // 27
    applyFilters();
}

// 30
rotateOption.forEach(option => {
    option.addEventListener("click", () => { //adding click event listener to all the rotate/flip buttons
        if (option.id === "left") {
            rotate -= 90; //if clicked left rorate button it will decrement value by -90
        }
        else if (option.id === "right") {
            rotate += 90; //if clicked left rorate button it will increment value by -90
        }
        else if (option.id === "horizontal") {
            //if horizontal value is 1,set this value to -1 else 1
            flipHorizontal = flipHorizontal === 1 ? -1 : 1;
        } else {
            //if vertical value is 1,set this value to -1 else 1
            flipVertical = flipVertical === 1 ? -1 : 1;
        }
        // console.log(option); //button is clicked 
        applyFilters();
    });

});

// 34
const resetFilter = () => {
    //reseting all varible value to its deafult value
    brightness = 100; saturation = 100; inversion = 0; grayscale = 0;
    rotate = 0; flipHorizontal = 1; flipVertical = 1;
    // 35
    filterOption[0].click(); //clicking brightness button, so the brightness selected by default 
    applyFilters();
}
// 38
const saveImage = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = previewImage.naturalWidth;
    canvas.height = previewImage.naturalHeight;

    // apply filters
    ctx.filter = `brightness(${brightness}%) saturate(${saturation}%) invert(${inversion}%) grayscale(${grayscale}%)`;

    // move to center
    ctx.translate(canvas.width / 2, canvas.height / 2);

    // rotate
    if (rotate !== 0) {
        ctx.rotate(rotate * Math.PI / 180);
    }

    // flip
    ctx.scale(flipHorizontal, flipVertical);

    // draw image
    ctx.drawImage(
        previewImage,
        -canvas.width / 2,
        -canvas.height / 2,
        canvas.width,
        canvas.height
    );

    // download AFTER drawing
    const link = document.createElement("a");
    link.download = "image.jpg";
    link.href = canvas.toDataURL("image/jpeg");
    link.click();
};

//3
chooseImageBtn.addEventListener("click", () => fileInput.click());
//4
fileInput.addEventListener("change", loadImage);
//CHOOSE EVENT BTN CLICK EVENT ON FILEINPUT

// 19
filterSlide.addEventListener("input", updateFilter);

resetFilterBtn.addEventListener("click", resetFilter);
// 37
saveImageBtn.addEventListener("click", saveImage);

