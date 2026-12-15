let parent = document.getElementById("parent")
let child = document.getElementById("child")
let btn = document.getElementById("btn")

let image1 = document.getElementById("image1")
let image2 = document.getElementById("image2")

btn.addEventListener("click",()=>{
    
   let temp = image1.src
    image1.src = image2.src
    image2.src = temp
})

