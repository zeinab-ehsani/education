let showeDetabookTeacher1 = () => {
    let xml = new XMLHttpRequest()
    xml.open("get", "http://localhost:3000/booksTeacher1")
    xml.responseType = "json"
    xml.onload = () => {
xml.response.slice(0,6).forEach((elem)=>{
    document.querySelector(".books-techer1").innerHTML+=`
     <div class="w-full  w-full sm:w-[48%] xl:w-[30%]  xl:py-[30px]">
            <div class="card card-book flex flex-col gap-3 rounded-xl bg-white dark:bg-[#0A0A0A] p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-5 xl:p-5">
                <img src=${elem.image} alt="Build Your Dream Network"
                    class="aspect-[7/8] w-full rounded-lg object-cover">

                <div class="flex items-center justify-between">
                    <span class="text-sm md:text-base">${elem.title}</span>
                    <span class="text-lg font-bold text-[#4FC3C3] md:text-xl">${elem.price}$</span>
                </div>
            </div>
        </div>
    `








})
    }
    xml.onerror = () => {
        console.log("errore")
    }
    xml.send(null)
}
showeDetabookTeacher1()


let showeDetabookTeacher1Section2 = () => {
    let xml = new XMLHttpRequest()
    xml.open("get", "http://localhost:3000/booksTeacher1")
    xml.responseType = "json"
    xml.onload = () => {
xml.response.slice(6,12).forEach((elem)=>{
    document.querySelector(".books-techer1-section2").innerHTML+=`
     <div class="w-full  w-full sm:w-[48%] xl:w-[30%]  xl:py-[30px]  ">
            <div class="card card-book flex flex-col gap-3 rounded-xl  bg-white dark:bg-[#0A0A0A] p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-5 xl:p-5">
                <img src=${elem.image} alt="Build Your Dream Network"
                    class="aspect-[7/8] w-full rounded-lg object-cover">

                <div class="flex items-center justify-between">
                    <span class="text-sm md:text-base">${elem.title}</span>
                    <span class="text-lg font-bold text-[#4FC3C3] md:text-xl">${elem.price}$</span>
                </div>
            </div>
        </div>
    `








})
    }
    xml.onerror = () => {
        console.log("errore")
    }
    xml.send(null)
}
showeDetabookTeacher1Section2()



let showeDetabookTeacher1Section3 = () => {
    let xml = new XMLHttpRequest()
    xml.open("get", "http://localhost:3000/booksTeacher1")
    xml.responseType = "json"
    xml.onload = () => {
xml.response.slice(12,18).forEach((elem)=>{
    document.querySelector(".books-techer1-section3").innerHTML+=`
     <div class="w-full  w-full sm:w-[48%] xl:w-[30%]  xl:py-[30px] ">
            <div class="card card-book flex flex-col gap-3 rounded-xl  bg-white dark:bg-[#0A0A0A] p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-5 xl:p-5">
                <img src=${elem.image} alt="Build Your Dream Network"
                    class="aspect-[7/8] w-full rounded-lg object-cover">

                <div class="flex items-center justify-between">
                    <span class="text-sm md:text-base">${elem.title}</span>
                    <span class="text-lg font-bold text-[#4FC3C3] md:text-xl">${elem.price}$</span>
                </div>
            </div>
        </div>
    `








})
    }
    xml.onerror = () => {
        console.log("errore")
    }
    xml.send(null)
}
showeDetabookTeacher1Section3()



let btnBook1teacher1=document.querySelector(".btn-techer1-book1")
let btnBook1teacher2=document.querySelector(".btn-techer1-book2")
let btnBook1teacher3=document.querySelector(".btn-techer1-book3")
let btnPrevBook=document.querySelector(".btn-prev-book")
let btnNextBook=document.querySelector(".btn-next-book")

let book1Teacher1=document.querySelector(".books-techer1")
let bookTeacher1Section2=document.querySelector(".books-techer1-section2")
let bookTeacher1Section3=document.querySelector(".books-techer1-section3")

let numBtns = [btnBook1teacher1, btnBook1teacher2, btnBook1teacher3]
let current = 1

function setActive(btn) {
    numBtns.forEach((b) => {
        b.classList.remove("!bg-[#49BBBD]", "text-white")
    })
    btn.classList.add("!bg-[#49BBBD]", "text-white")
}btnBook1teacher1.addEventListener("click", function () {
    current = 1
    setActive(btnBook1teacher1)
    book1Teacher1.classList.remove("hidden")
    bookTeacher1Section2.classList.add("hidden")
    bookTeacher1Section3.classList.add("hidden")
})

btnBook1teacher2.addEventListener("click", function () {
    current = 2
    setActive(btnBook1teacher2)
    book1Teacher1.classList.add("hidden")
    bookTeacher1Section2.classList.remove("hidden")
    bookTeacher1Section3.classList.add("hidden")
})
btnBook1teacher3.addEventListener("click",function(){
 current = 3
    setActive(btnBook1teacher3)
    book1Teacher1.classList.add("hidden")
    bookTeacher1Section2.classList.add("hidden")
bookTeacher1Section3.classList.remove("hidden")
})
btnPrevBook.addEventListener("click",function(){

if(current>1)numBtns[current-2].click()

})
btnNextBook.addEventListener("click",function(){


    if(current<numBtns.length)numBtns[current].click()
})
// end section book and btn



// let btnBook=document.querySelector(".btn-book")
// let btnAbout=document.querySelector(".btn-about")
// let btnNotes=document.querySelector(".btn-notes")


// let books=document.querySelector(".books")
// let about=document.querySelector(".about")


// btnAbout.addEventListener("click",function(){
// about.classList.remove("hidden")
// books.classList.add("hidden")

// })

// btnBook.addEventListener("click",function(){
// about.classList.add("hidden")
// books.classList.remove("hidden")

// })
// btnNotes.addEventListener("click",function(){

    
// })





let tabBtns = document.querySelectorAll(".tab-btn")
let tabSections = document.querySelectorAll("[data-tab-content]")

tabBtns.forEach((btn) => {

    btn.addEventListener("click", function () {

        tabBtns.forEach((b) => {
            b.classList.remove("!bg-[#49BBBD]", "text-white")
        })

        btn.classList.add("!bg-[#49BBBD]", "text-white")

        tabSections.forEach((section) => {
            section.classList.add("hidden")
        })

        let target = document.querySelector(
            `[data-tab-content="${btn.dataset.tab}"]`
        )

        target.classList.remove("hidden")

    })

})


// start section projectsTeacher1

let projectsBox = document.querySelector("section.projects-techer1")
let xml=new XMLHttpRequest()
xml.open("get", "http://localhost:3000/projectsTeacher1")
xml.responseType="json"
xml.onload=()=>{
    xml.response.forEach((elem)=>{
projectsBox.innerHTML+=`

 <div class="flex w-full sm:w-[48%] xl:w-[30%] bg-white dark:bg-[#0A0A0A]">
        <div class="flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-[#0A0A0A] p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-4 xl:p-4">

            <img src="${elem.image}" alt="${elem.title}"
                class="aspect-[16/10] w-full rounded-lg object-cover">

            <div class="flex flex-col gap-1">
                <h3 class="text-base font-bold text-slate-900 md:text-lg">${elem.title}</h3>
                <p class="line-clamp-3 text-sm text-gray-600">${elem.description}</p>
            </div>

            <div class="flex flex-wrap gap-2">
                ${elem.tags.map((tag) => `<span class="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-700">${tag}</span>`).join("")}
            </div>

            <a href="project-detail.html?id=${elem.id}"
                class="mt-auto rounded-md border border-[#49BBBD] py-2 text-center text-sm font-medium text-[#49BBBD] transition hover:bg-[#49BBBD] hover:text-white md:text-base">
                View Project
            </a>
        </div>
    </div>
`
    })

}
xml.onerror=()=>{
    console.log("error");
    
}
xml.send(null)