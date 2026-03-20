let name=""
let icon=""

function nextSlide(){

name=document.getElementById("nameInput").value

if(name===""){
alert("Nhập tên trước nha")
return
}

document.getElementById("slide1").classList.remove("active")
document.getElementById("slide2").classList.add("active")

}

function selectIcon(el){

document.querySelectorAll(".icons span").forEach(i=>{
i.classList.remove("selected")
})

el.classList.add("selected")

icon = el.innerText

}

function sendWish(){

let wish=document.getElementById("wishInput").value

if(icon===""){
alert("Chọn icon trước nha")
return
}

if(wish===""){
alert("Viết lời chúc trước nha")
return
}

db.collection("wishes").add({
name:name,
wish:wish,
icon:icon
})

confetti()

document.getElementById("slide2").classList.remove("active")
document.getElementById("slide3").classList.add("active")

}

function showCake(){

document.getElementById("slide3").classList.remove("active")
document.getElementById("slide4").classList.add("active")

}

function loadIcons(){

db.collection("wishes").get().then((snapshot)=>{

const cake=document.getElementById("cakeIcons")
cake.innerHTML=""

snapshot.forEach(doc=>{

let data=doc.data()

let span=document.createElement("span")
span.innerText=data.icon

span.style.left=Math.random()*180+"px"
span.style.top=Math.random()*120+"px"

cake.appendChild(span)

})

})

}

/* confetti */

function confetti(){

for(let i=0;i<80;i++){

let conf=document.createElement("div")
conf.className="confetti"

conf.style.left=Math.random()*100+"vw"
conf.style.background=`hsl(${Math.random()*360},100%,50%)`
conf.style.animationDuration=2+Math.random()*2+"s"

document.body.appendChild(conf)

setTimeout(()=>{
conf.remove()
},3000)

}

}

