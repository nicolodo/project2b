
const imgSelectBox = document.getElementsByClassName('imgSelectBox');

images = [
    {
        src:"./images/kitten.jpg",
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
        newImg = document.createElement('newImg');
        newImg.src = image.src
        newImg.alt = image.alt
        imgSelectBox.(newImg);
    }); 
}

fillImgSelectBox(images);

