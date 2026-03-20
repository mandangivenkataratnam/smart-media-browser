const container=document.getElementById("container")
const category=document.getElementById("category")
const search=document.getElementById("searchInput")
const darkBtn=document.getElementById("darkBtn")

const modal=document.getElementById("modal")
const modalTitle=document.getElementById("modalTitle")
const modalDesc=document.getElementById("modalDesc")

let currentData=[]

category.addEventListener("change",loadData)

function loadData(){

let value=category.value


// MOVIES API
if(value==="movies"){

fetch("https://api.tvmaze.com/shows")

.then(res=>res.json())

.then(data=>{

currentData=data.slice(0,20)

displayMovies(currentData)

})

}


// EVENTS API
if(value==="events"){

fetch("https://jsonplaceholder.typicode.com/users")

.then(res=>res.json())

.then(data=>{

currentData=data

displayEvents(currentData)

})

}


// BOOKS API
if(value==="books"){

fetch("https://openlibrary.org/search.json?q=javascript")

.then(res=>res.json())

.then(data=>{

currentData=data.docs.slice(0,20)

displayBooks(currentData)

})

}

}



function displayMovies(list){

container.innerHTML=""

list.forEach(item=>{

container.innerHTML+=`

<div class="card">

<img src="${item.image.medium}">

<h3>${item.name}</h3>

<button onclick="openModal('${item.name}','Movie available for booking')">

View Details

</button>

</div>

`

})

}


function displayEvents(list){

container.innerHTML=""

let eventImages=[

"https://images.unsplash.com/photo-1506157786151-b8491531f063",
"https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
"https://images.unsplash.com/photo-1511578314322-379afb476865",
"https://images.unsplash.com/photo-1470225620780-dba8ba36b745",
"https://images.unsplash.com/photo-1508098682722-e99c643e7f0b"

]

list.forEach((event,index)=>{

let img=eventImages[index % eventImages.length]

container.innerHTML+=`

<div class="card">

<img src="${img}">

<h3>${event.company.name}</h3>

<p>📍 ${event.address.city}</p>

<p>Host: ${event.name}</p>

<button onclick="openModal('${event.company.name}','Tech meetup registration available')">

Register

</button>

</div>

`

})

}

function displayBooks(list){

container.innerHTML=""

list.forEach(item=>{

let img=`https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`

container.innerHTML+=`

<div class="card">

<img src="${img}">

<h3>${item.title}</h3>

<button onclick="openModal('${item.title}','Book information')">

View Details

</button>

</div>

`

})

}



function openModal(title,desc){

modal.style.display="flex"

modalTitle.innerText=title
modalDesc.innerText=desc

}

function closeModal(){

modal.style.display="none"

}

function bookNow(){

alert("Booking successful!")

}



search.addEventListener("input",function(){

let value=this.value.toLowerCase()

let filtered=currentData.filter(item=>

(item.title || item.name).toLowerCase().includes(value)

)

if(category.value==="movies") displayMovies(filtered)

if(category.value==="events") displayEvents(filtered)

if(category.value==="books") displayBooks(filtered)

})



darkBtn.addEventListener("click",function(){

document.body.classList.toggle("dark")

})


loadData()