
const imgSelectBox = document.querySelector('.imgSelectBox');
console.log(imgSelectBox);

images = [
    {
        src:"./images/cat.jpg",
        alt:"It's a cute cat"
    },
    {
        src:"./images/cat.jpg",
        alt:"It's a cute cat"
    },
    {
        src:"./images/cat.jpg",
        alt:"It's a cute cat"
    },
    // {
    //     src:"./images/badger.jpg",
    //     alt:"look out it's a badger"
    // },
    // {
    //     src:"./images/robin.jpg",
    //     alt:"the robin is a small bird"
    // }
]



function fillImgSelectBox(images){
    images.forEach(image => {
        // create a new img element
        newImg = document.createElement('img');
        newImg.src = image.src;
        newImg.alt = image.alt;
        console.log(imgSelectBox);
        imgSelectBox.append(newImg);
    }); 
};

fillImgSelectBox(images);

