
// butterflies

for(let i=0;i<8;i++){

let b=document.createElement("div")
b.innerHTML="🦋"
b.className="butterfly"

b.style.left=Math.random()*100+"vw"
b.style.animationDuration=(10+Math.random()*10)+"s"

document.body.appendChild(b)

}


// scroll animation

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show")
}
})
})

document.querySelectorAll(".hidden").forEach(el=>{
observer.observe(el)
})