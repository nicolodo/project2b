
const imgSelectBox = document.querySelector('.imgSelectBox');
console.log(imgSelectBox);

images = [
    {
        src:"./images/cat.jpg",
        alt:"It's a cute cat1"
    },
    {
        src:"./images/dog.jpg",
        alt:"It's a cute dog"
    },
    {
        src:"./images/squid.jpg",
        alt:"It's a cute squid"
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

        // add img to button
        imgButton = document.createElement('button');  
        imgButton.append(newImg);

        // add button to div
        imgSelectBox.append(imgButton);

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




