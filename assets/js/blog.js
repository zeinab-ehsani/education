new Swiper(".blog-swiper", {
  slidesPerView: 1.15,
  spaceBetween: 16,
  breakpoints: {
    480: { slidesPerView: 2, spaceBetween: 16 },
    768: { slidesPerView: 3, spaceBetween: 24 },
    1024: { slidesPerView: 4, spaceBetween: 44 }
  }
})
// end swiper 


let parentSwiperBlog=document.querySelector(".parent-swiperblog")

let xml=new XMLHttpRequest()
xml.open("get","http://localhost:3000/blogs")
xml.responseType="json"
xml.onload=()=>{
xml.response.forEach((elem) => {
   parentSwiperBlog.innerHTML+=`
    
   <a href="blog-detail.html?id=${elem.id}" 
<div class="swiper-slide">
  <button type="button" data-category="${elem.category}"
          class="relative block w-full aspect-[11/10] rounded-2xl overflow-hidden cursor-pointer">

    <img src="${elem.img}" alt="${elem.category}" class="w-full h-full object-cover  transition-all duration-500 ease-out hover:scale-105">

    <span class="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 w-2/3 rounded-lg bg-white/70 py-2 text-center text-sm md:text-base xl:text-lg font-semibold text-[#252641]">
      ${elem.category}
    </span>
  </button>
</div>
</a>
`
    
    
});
}
xml.onerror=()=>{
    console.log("error");
    
}
xml.send(null)



// start swiper2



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
        <div class="h-full flex flex-col gap-3 bg-white dark:bg-[#0A0A0A]  rounded-2xl p-4 xl:p-6 shadow-lg">
          <img src="${elem.img}" alt="${elem.title}" class="w-full aspect-[17/9] object-cover rounded-xl transition-all duration-500 ease-out hover:scale-105">
          <h3 class="text-base md:text-lg xl:text-xl font-medium cream:text-[#2C1B12]">${elem.title}</h3>

          <div class="flex items-center gap-3">
            <img src="${elem.authorImage}" alt="${elem.author}" class="w-9 h-9 xl:w-11 xl:h-11 rounded-full object-cover transition-all duration-500 ease-out hover:scale-105">
            <span class="text-sm font-medium">${elem.author}</span>
          </div>

          <p class="text-sm xl:text-base text-[#696984] cream:text-[#6F4E37]">${elem.summary}</p>

          <div class="mt-auto flex items-center justify-between text-sm text-[#696984]">
            <a href="blog-detail.html?id=${elem.id}" class="underline cream:text-[#6F4E37]">Read more</a>
            <span class="cream:text-[#6F4E37]" >
             <span class="text-[#49BBBD] cream:text-[#6F4E37]"> 👁</span>
            ${elem.views.toLocaleString("en-US")}</span>
          </div>
        </div>
      </div>`





})

})

// start swiper3

new Swiper(".marketing-swiper", {
  slidesPerView: 1.2,
  spaceBetween: 16,
  observer: true,
  observeParents: true,
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3, spaceBetween: 24 },
    1280: { slidesPerView: 4, spaceBetween: 32 }
  }
})




// endswiper3

let marketingCourses=document.querySelector(".marketing-courses")

fetch("http://localhost:3000/allProducts")
.then((res)=>res.json())
.then((data)=>{
    data.forEach((elem)=>{
        marketingCourses.innerHTML+=`
        
        <a href="course-details.html?id=${elem.id}" class="swiper-slide !h-auto !flex">
  <div class="w-full h-full flex flex-col gap-3 shadow-lg bg-white dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] cream:shadow-[0_5px_20px_rgba(44,27,18,0.07)] hover:shadow-[0_14px_32px_rgba(44,27,18,0.13)] rounded-2xl p-3 xl:p-4 ">

    <img src="${elem.img}" alt="${elem.title}" class="w-full aspect-[4/3] object-cover rounded-xl transition-all duration-500 ease-out hover:scale-105">

<div class="flex items-center justify-between text-xs xl:text-sm text-[#696984]">
  <span class="flex items-center gap-1.5">
    <img src="./assets/img/blog/design.svg" alt="" class="w-4 h-4">
    ${elem.category}
  </span>
  <span class="flex items-center gap-1.5">
    <img src="./assets/img/blog/time.svg" alt="" class="w-4 h-4">
    ${elem.duration}
  </span>
</div>    <h3 class="text-base xl:text-xl font-medium text-[#252641] cream:text-[#2C1B12] dark:text-[#8C9EFF]">${elem.title}</h3>

    <p class="text-xs xl:text-sm text-[#696984] cream:text-[#6F4E37] line-clamp-3">${elem.description}</p>

    <div class="mt-auto flex items-center justify-between gap-2">
      <span class="flex items-center gap-2">
        <img src="${elem.teacherImage}" alt="${elem.teacher}" class="w-7 h-7 xl:w-9 xl:h-9 rounded-full object-cover transition-all duration-500 ease-out hover:scale-105">
        <span class="text-xs xl:text-sm text-[#252641] dark:text-gray-300">${elem.teacher}</span>
      </span>

      <span class="flex items-baseline gap-2">
        <s class="text-xs text-[#696984]">$${elem.oldPrice}</s>
        <b class="text-sm xl:text-xl text-[#49bbbd]">$${elem.price}</b>
      </span>
    </div>
  </div>
</a>
        
        
        `
    })
})