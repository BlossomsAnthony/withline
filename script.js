const slider = document.getElementById("slider");

const next = document.querySelector(".next");

const prev = document.querySelector(".prev");

const cardWidth = 390;

next.onclick = () => {

    slider.scrollBy({

        left: cardWidth,

        behavior: "smooth"

    });

};

prev.onclick = () => {

    slider.scrollBy({

        left: -cardWidth,

        behavior: "smooth"

    });

};


// Auto Slide

setInterval(()=>{

    if(slider.scrollLeft + slider.clientWidth >= slider.scrollWidth-5){

        slider.scrollTo({

            left:0,

            behavior:"smooth"

        });

    }

    else{

        slider.scrollBy({

            left:cardWidth,

            behavior:"smooth"

        });

    }

},5000);