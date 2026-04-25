const close=document.querySelector(".close")
const show=document.querySelector(".btn")
const modal=document.querySelector(".modal_container")

show.addEventListener("click",()=>{
    modal.classList.remove("hide")
})
close.addEventListener("click",()=>{
    modal.classList.add("hide")
})

// const btn=document.querySelector(".sign")
