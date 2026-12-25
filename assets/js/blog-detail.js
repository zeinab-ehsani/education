let blogId = new URLSearchParams(location.search).get("id") || 1

let xml=new XMLHttpRequest()
xml.open("get","http://localhost:3000/blogs")
xml.responseType="json"
xml.onload=()=>{
    // xml.response.forEach((elem) => {
        
    // });


      let blog = xml.response.find((elem) => elem.id == blogId) || xml.response[0]

       document.querySelector("#detail-img").src = blog.img
  document.querySelector("#detail-title").textContent = blog.title
  document.querySelector("#detail-author").textContent = blog.author
  document.querySelector("#detail-author-img").src = blog.authorImage
 blog.content.forEach((text) => {
    document.querySelector("#detail-content").innerHTML += `<p>${text}</p>`
  })

  blog.tags.forEach((tag) => {
    document.querySelector("#detail-tags").innerHTML +=
      `<span class="rounded-full bg-[#EBF5FF] dark:shadow-[0_3px_6px_#FF149370,0_0_8px_#FF149340] dark:bg-[#0A0A0A] dark:dark:text-[#FF1493] dark:border-[#FF1493]/30 dark:border px-4 py-1 text-xs md:text-sm text-[#696984] cream:bg-[#6F4E37] cream:text-white">${tag}</span>`
  })
}
xml.onerror=()=>{
    console.log("error");
    
}
xml.send(null)




// start swiper
new Swiper(".related-swiper", {
  slidesPerView: 1,
  spaceBetween: 16,
  observer: true,
  observeParents: true,
  navigation: { prevEl: ".related-prev", nextEl: ".related-next" },
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 32 },
    1280: { slidesPerView: 2, spaceBetween: 60 }
  }
})


// endswiper2
let swiper2=document.querySelector(".swiper2")

fetch("http://localhost:3000/blogs")
.then((res)=>res.json())
.then((data)=>{

data.forEach((elem)=>{
swiper2.innerHTML+=`

 <div class="swiper-slide !h-auto">
        <div class="h-full flex flex-col gap-3 bg-white dark:bg-[#0A0A0A] rounded-2xl p-4 xl:p-6 shadow-lg">
          <img src="${elem.img}" alt="${elem.title}" class="w-full aspect-[17/9] object-cover rounded-xl transition-all duration-500 ease-out hover:scale-105">
          <h3 class="text-base md:text-lg xl:text-xl font-medium cream:text-[#2C1B12]">${elem.title}</h3>

          <div class="flex items-center gap-3">
            <img src="${elem.authorImage}" alt="${elem.author}" class="w-9 h-9 xl:w-11 xl:h-11 rounded-full object-cover">
            <span class="text-sm font-medium">${elem.author}</span>
          </div>

          <p class="text-sm xl:text-base text-[#696984] cream:text-[#6F4E37]">${elem.summary}</p>

          <div class="mt-auto flex items-center justify-between text-sm text-[#696984]">
            <a href="blog-detail.html?id=${elem.id}" class="underline cream:text-[#6F4E37]">Read more</a>
            <span class="cream:text-[#6F4E37]">
             <span class="text-[#49BBBD] cream:text-[#6F4E37]"> 👁</span>
            ${elem.views.toLocaleString("en-US")}</span>
          </div>
        </div>
      </div>`





})

})