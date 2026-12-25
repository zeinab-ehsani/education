{let showeDetabookTeacher1 = () => {
    let xml = new XMLHttpRequest()
    xml.open("get", "http://localhost:3000/booksTeacher1")
    xml.responseType = "json"
    xml.onload = () => {
xml.response.slice(0,6).forEach((elem)=>{
    document.querySelector(".books-techer1").innerHTML+=`
     <div class="w-full  w-full sm:w-[48%] xl:w-[30%]  xl:py-[30px]">
            <div class="card card-book flex flex-col gap-3 rounded-xl bg-white cream:bg-[#F8F0E3] dark:bg-[#0A0A0A] p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-5 xl:p-5">
                <img src=${elem.image} alt="Build Your Dream Network "
                    class="aspect-[7/8] w-full rounded-lg object-cover transition-all duration-500 ease-out hover:scale-105">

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
            <div class="card card-book flex flex-col gap-3 rounded-xl  bg-white cream:bg-[#F8F0E3]  dark:bg-[#0A0A0A]  p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-5 xl:p-5">
                <img src=${elem.image} alt="Build Your Dream Network"
                    class="aspect-[7/8] w-full rounded-lg object-cover transition-all duration-500 ease-out hover:scale-105">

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
            <div class="card card-book flex flex-col gap-3 rounded-xl  bg-white dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]  p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-5 xl:p-5">
                <img src=${elem.image} alt="Build Your Dream Network "
                    class="aspect-[7/8] w-full rounded-lg object-cover transition-all duration-500 ease-out hover:scale-105">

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



    





let tabBtns = document.querySelectorAll(".tab-btn")
let tabSections = document.querySelectorAll("[data-tab-content]")

tabBtns.forEach((btn) => {

    btn.addEventListener("click", function () {

        tabBtns.forEach((b) => {
            b.classList.remove("!bg-[#49BBBD]", "!text-white")
        })

        btn.classList.add("!bg-[#49BBBD]", "!text-white")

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

 <div class="flex w-full sm:w-[48%] xl:w-[30%] rounded-xl bg-white dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] ">
        <div class="flex w-full flex-col gap-3 rounded-xl bg-white cream:bg-[#F5E9DC] dark:bg-[#0A0A0A] p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-4 xl:p-4">

            <img src="${elem.image}" alt="${elem.title}"
                class="aspect-[16/10] w-full rounded-lg object-cover transition-all duration-500 ease-out hover:scale-105">

            <div class="flex flex-col gap-1">
                <h3 class="text-base font-bold text-slate-900 dark:text-[#f5f5f5] md:text-lg">${elem.title}</h3>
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




// start notes section
let noteIcons = {
    "Summary": `<i class="fa-solid fa-book text-xl text-sky-600 md:text-2xl"></i>`,
    "Study Guide": `<i class="fa-solid fa-file-pdf text-xl text-red-600 md:text-2xl"></i>`,
    "Reference": `<i class="fa-solid fa-bookmark text-xl text-slate-900 md:text-2xl"></i>`
}

let notesBox=document.querySelector(".notes-teacher1")
let xml1=new XMLHttpRequest()

xml1.open("get","http://localhost:3000/notesTeacher1")
xml1.responseType="json"
xml1.onload=()=>{
xml1.response.forEach((elem)=>{
notesBox.innerHTML += `
    <div class="flex w-full sm:w-[48%] xl:w-[30%]">
        <div class="flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]  p-4 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-4 xl:p-5">

            <div class="flex items-start gap-2">
 ${noteIcons[elem.type]}
                 <h3 class="text-base font-semibold text-slate-900 dark:text-[#f5f5f5] md:text-lg">${elem.title}</h3>
            </div>

            <div class="flex flex-col gap-1 text-sm text-gray-600 md:text-base">
                <span>${elem.type}</span>
                <span>${elem.pages} pages</span>
                <span>${elem.format} format</span>
            </div>

            <a href="${elem.file}" download
                class="mt-auto rounded-md border border-[#49BBBD] py-2 text-center text-sm font-medium text-[#49BBBD] transition hover:bg-[#49BBBD] hover:text-white md:text-base">
                Download Note
            </a>
        </div>
    </div>
`
})
}
xml1.onerror=()=>{
    console.log("error");
    
}
xml1.send(null)

// start section padcast

let podcastsBox=document.querySelector(".podcasts-teacher1")
 let xml2=new XMLHttpRequest()

xml2.open("get","http://localhost:3000/podcastsTeacher1")
xml2.responseType="json"
xml2.onload=()=>{
xml2.response.forEach((elem)=>{
podcastsBox.innerHTML += `
    <div class="flex w-full xl:w-[48%]">
        <div class="flex w-full flex-col gap-4 rounded-xl bg-white dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]  p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] sm:flex-row md:p-4">

         <div class="flex aspect-square w-full shrink-0 items-center justify-center rounded-lg bg-[#49BBBD33] sm:w-36 md:w-40">
    <i class="fa-solid fa-podcast text-5xl text-[#49BBBD] md:text-6xl"></i>
</div>
            <div class="flex flex-1 flex-col gap-2">
                <div class="flex items-center justify-between gap-2 text-xs md:text-sm">
                    <span class="rounded-full bg-[#49BBBD33] px-3 py-0.5 font-medium text-[#49BBBD]">EP ${elem.episode}</span>
                    <span class="text-gray-500">${elem.date}</span>
                </div>

                <h3 class="text-base font-semibold text-slate-900 dark:text-[#f5f5f5] md:text-lg">${elem.title}</h3>
                <p class="line-clamp-2 text-sm text-gray-600">${elem.description}</p>

                <div class="mt-auto flex items-center justify-between pt-2">
                    <span class="text-sm text-gray-500"><i class="fa-regular fa-clock mr-1"></i>${elem.duration}</span>
                   <a href="${elem.audio}" download
    class="flex h-10 w-10 items-center justify-center rounded-full bg-[#49BBBD] text-white transition hover:opacity-80 md:h-11 md:w-11">
    <i class="fa-solid fa-download"></i>
</a>
                </div>
            </div>
        </div>
    </div>
`})
}
xml2.onerror=()=>{
    console.log("error");
    
}
xml2.send(null)


// start section review
let reviewsBox=document.querySelector(".reviews-teacher1")

let xml3=new XMLHttpRequest()
xml3.open("get","http://localhost:3000/reviewsTeacher1")
xml3.responseType="json"
xml3.onload=()=>{
xml3.response.forEach((elem)=>{
reviewsBox.innerHTML += `
    <div class="flex w-full sm:w-[48%] xl:w-[30%]">
        <div class="flex w-full flex-col gap-3 rounded-xl bg-white dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]  p-4 shadow-[0_0_10px_rgba(0,0,0,0.15)] md:gap-4 xl:p-5">

            <div class="flex items-center gap-3">
                <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#49BBBD33] text-lg font-bold text-[#49BBBD]">
                    ${elem.name.charAt(0)}
                </div>
                <div class="flex flex-col">
                    <h3 class="text-base font-semibold text-slate-900 dark:text-[#f5f5f5]">${elem.name}</h3>
                    <span class="text-xs text-gray-500">${elem.date}</span>
                </div>
            </div>

            <div class="text-sm text-yellow-400">
                ${'<i class="fa-solid fa-star"></i>'.repeat(elem.rating)}${'<i class="fa-regular fa-star"></i>'.repeat(5 - elem.rating)}
            </div>

            <p class="text-sm leading-6 text-gray-600 md:text-base">${elem.comment}</p>
        </div>
    </div>
`
})
}
xml3.onerror=()=>{
    console.log("error");
    
}
xml3.send(null)


// start section course
let coursesBox=document.querySelector(".courses-teacher1")

let xml4=new XMLHttpRequest()
xml4.open("get","http://localhost:3000/coursesTeacher1")
xml4.responseType="json"
xml4.onload=()=>{
xml4.response.forEach((elem)=>{
coursesBox.innerHTML += `
    <div class="flex w-full sm:w-[48%] xl:w-[30%]">
        <div class="flex w-full flex-col overflow-hidden rounded-xl 
         dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] shadow-[0_0_10px_rgba(0,0,0,0.15)]">

            <div class="flex h-28 items-center justify-center bg-[#49BBBD33] md:h-32">
                <i class="fa-solid fa-graduation-cap text-4xl text-[#49BBBD] md:text-5xl"></i>
            </div>

            <div class="flex flex-1 flex-col gap-3 p-4 xl:p-5">
                <div class="flex items-center justify-between text-xs md:text-sm">
                    <span class="rounded-full bg-[#49BBBD33] px-3 py-0.5 font-medium text-[#49BBBD]">${elem.level}</span>
                    <span class="text-gray-600"><i class="fa-solid fa-star mr-1 text-yellow-400"></i>${elem.rating}</span>
                </div>

                <h3 class="text-base font-semibold text-slate-900 md:text-lg">${elem.title}</h3>
                <p class="line-clamp-2 text-sm text-gray-600">${elem.description}</p>

                <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 md:text-sm">
                    <span><i class="fa-regular fa-circle-play mr-1"></i>${elem.lessons} lessons</span>
                    <span><i class="fa-regular fa-clock mr-1"></i>${elem.hours} hours</span>
                    <span><i class="fa-solid fa-user-group mr-1"></i>${elem.students}</span>
                </div>

                <div class="mt-auto flex items-center justify-between gap-3 pt-2">
                    <span class="text-xl font-bold text-[#49BBBD] md:text-2xl">${elem.price}$</span>
                    <a href="course-detail.html?id=${elem.id}"
                        class="rounded-md border border-[#49BBBD] px-4 py-2 text-sm font-medium text-[#49BBBD] transition hover:bg-[#49BBBD] hover:text-white md:text-base">
                        View Course
                    </a>
                </div>
            </div>
        </div>
    </div>
`})
}
xml4.onerror=()=>{
    console.log("error");
    
}
xml4.send(null)

}








