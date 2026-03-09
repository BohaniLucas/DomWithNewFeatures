document.addEventListener("DOMContentLoaded" , ()=>{

    const gallery = document.getElementById("gallery");

    const favorites = document.getElementById("favorites");

    const total = document.getElementById("total");

    const galleryTotal = gallery.querySelectorAll("IMG").length;

    const galleryForSearch = gallery.querySelectorAll("IMG");

    console.log(galleryForSearch);

    const favCount = document.getElementById("favCount");

    const favTotal = favorites.querySelectorAll("IMG").length;
    
    total.textContent = galleryTotal;

    favCount.textContent = favTotal;

    let countGalleryTotal = 0;

    let countFavTotal = 0;

    const updateGalleryTotal = (count)=>{
        total.textContent = `${galleryTotal + count}`;
    }

    const updateFavTotal = (count)=>{
        favCount.textContent = `${favTotal + count}`;
    }

    document.addEventListener("click"  , (events) => {
        console.log(events);

        if(events.target.tagName !== "IMG") return;

        const image = events.target;

        if(image.parentElement.id === "gallery"){

            countFavTotal ++;

            updateFavTotal(countFavTotal);

            countGalleryTotal--;

            updateGalleryTotal(countGalleryTotal);

            image.style.border = "3px solid pink";

            favorites.appendChild(image);

        }else if(image.parentElement.id === "favorites"){

            countFavTotal --;

            updateFavTotal(countFavTotal);

            countGalleryTotal++;

            image.style.border = "none";

            updateGalleryTotal(countGalleryTotal);

            gallery.appendChild(image);
        }

    })

    document.addEventListener("keypress" , (events) =>{

        console.log(events)

        if(events.key !== "Enter"){
            return
        }

        let input = document.getElementById("search").value;

        let cleanedInput = input.trim().toLowerCase();

        if(!cleanedInput){
            alert("Please enter the item you want to search!");
            return;
        }

        let doesExist = false;

        // let target = null;

        // for(let i = 0; i < galleryForSearch.length ; i ++){
            
        //     if(cleanedInput === galleryForSearch[i].alt.toLowerCase()){
                
        //         doesExist = true;

        //         galleryForSearch[i].style.border = "5px solid pink";

        //         setTimeout(() => {
        //             galleryForSearch[i].style.border = "none";
        //         } , 6000);

        //     }
   
        // }

        for(let i = 0; i < galleryForSearch.length; i++){

            const img = galleryForSearch[i];

            if(img.alt.toLowerCase() === cleanedInput){

                img.style.display = "inline";

                doesExist = true;

                img.style.border = "5px solid pink";

                setTimeout(()=>{

                    img.style.border = "none";

                },6000)

            }else{

                img.style.display = "none";

                setTimeout(()=>{
                    
                    img.style.display = "inline";
                } , 6000)
            }

        }

        if(!doesExist){
            alert("Could not find the picture!");
            return;
        }

        // gallery.target.style.border = "3px solid pink";
       

        // if(!target){
        //     alert("The target was found!!");
        //     return;
        // }

    })

})