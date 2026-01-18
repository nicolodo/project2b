
const imgSelectBox = document.querySelector('.imgSelectBox');
console.log(imgSelectBox);

images = [
    {
        src:"./images/cat.jpg",
        alt:"Select this cute cat img to set it to the background"
    },
    {
        src:"./images/dog.jpg",
        alt:"Select this dog img to set to the background"
    },
    {
        src:"./images/squid.jpg",
        alt:"Select this squid img to set it to the background"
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


let currentSelectedImg = 0;
console.log('lets try and select an image',images[currentSelectedImg]);


function fillImgSelectBox(images, imgSelectBox){
    images.forEach(image => {
        // create a new img element
        newImg = document.createElement('img');
        newImg.src = image.src;
        newImg.alt = image.alt;

        newImg.className = 'thumbnail';

        // newImg.tabindex = "0";

        newImg.addEventListener('click', function (event){
            // console.log('you clicked', image.alt);
            // event.target.style.borderRight += 10;
            console.log('you clicked', event.target.alt);


            const bigBgImg = document.querySelector('.bigBgImg');
            console.log(bigBgImg)
            // bigBgImg.style.backgroundColor = "red";
            
            bigBgImg.style.backgroundImage = 'url('+event.target.src+')';
            // bigBgImg.style.backgroundRepeat = 'no-repeat';

        });

        // add img to div
        
        const newButton = document.createElement('button');
        newButton.append(newImg);

        imgSelectBox.append(newButton);

        // add event listener for clicking on img in selection
        // imgSelectBox.addEventListener("click")
            // console.log(imgSelectBox.childNodes[0])
        

    }); 
};

function setBigImage(image){
    const bigBgImg = document.querySelector('.bigBgImg')
}

console.log(imgSelectBox);
fillImgSelectBox(images, imgSelectBox);

// tab keypress listener for the thumbnails

// function getArrowPressEvents(){
//     const bigBgImg = document.querySelector('.bigBgImg');
//     const imgSelectBox = document.querySelector('.imgSelectBox');


// }



