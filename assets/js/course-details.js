

const urlParams = new URLSearchParams(window.location.search);

const courseId = urlParams.get("id");

console.log(courseId);



fetch("http://localhost:3000/allProducts")
    .then((response) => response.json())
    .then((data) => {

        const course = data.find((elem) => elem.id == courseId);

        console.log(course);



        document.querySelector(".course-details").innerHTML = `
    <section class="hero">
        <img src="${course.img}" alt=""
            class="h-[200px] w-full object-cover sm:h-[280px] md:h-[360px] xl:h-[490px]">
    </section>

    <section class="relative mx-auto w-full max-w-[1200px] px-4 pb-12 sm:px-6 md:pb-16 lg:px-8 2xl:max-w-[1320px]">

        <div class="flex flex-col items-start gap-6 lg:flex-row lg:gap-8 lg:justify-between">

            <div class="w-full min-w-0 lg:w-fit lg:pt-8 xl:pt-10">

                <div id="tabs" class="mb-6 flex flex-wrap gap-3 sm:gap-5 lg:mb-10">

                    <button
                        class="btn h-auto min-h-0 rounded-lg border-0 bg-[#E5E5E5] px-3 py-2 text-[14px] font-bold text-[#777] shadow-none hover:bg-[#48B8BE] hover:text-white sm:px-4 sm:text-[16px] md:px-6 md:py-3 md:text-[20px]"   data-tab="overview">
                        Overview
                    </button>
                    <button
                        class="btn h-auto min-h-0 rounded-lg border-0 bg-[#E5E5E5] px-3 py-2 text-[14px] font-bold text-[#777] shadow-none hover:bg-[#48B8BE] hover:text-white sm:px-4 sm:text-[16px] md:px-6 md:py-3 md:text-[20px]"  data-tab="curriculum">
                        Curriculum
                    </button>
                    <button
                        class="btn h-auto min-h-0 rounded-lg border-0 bg-[#E5E5E5] px-3 py-2 text-[14px] font-bold text-[#777] shadow-none hover:bg-[#48B8BE] hover:text-white sm:px-4 sm:text-[16px] md:px-6 md:py-3 md:text-[20px]"  data-tab="instructor" >
                        Instructor
                    </button>

                   <button
    class="btn h-auto min-h-0 rounded-lg border-0 bg-[#E5E5E5] px-3 py-2 text-[14px] font-bold text-[#777] shadow-none hover:bg-[#48B8BE] hover:text-white sm:px-4 sm:text-[16px] md:px-6 md:py-3 md:text-[20px]" data-tab="reviews">
    Reviews
</button>

                </div>
                <div id="tab-content"></div>

            </div>

            <aside
                class="relative z-10 order-first -mt-[70px] w-full shrink-0 self-center sm:-mt-[100px] md:w-[420px] lg:order-last lg:-mt-[160px] lg:w-[340px] lg:self-start xl:-mt-[240px] xl:w-[380px] ">

                <div class="card w-full border-0  rounded-[20px] bg-white dark:bg-[#0A0A0A] cream:bg-[#f5e9dc] p-3  xl:p-4">

                    <img id="course-img" src="${course.img}" alt="Course"
                        class="h-[160px] w-full rounded-[12px] object-cover md:h-[180px] xl:h-[200px] ">

                    <div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span id="price-current" class="text-[22px] font-bold text-[#111] dark:text-[#777] xl:text-2xl ">$${course.price}</span>
                        <span id="price-old" class="text-[14px] text-[#888] line-through font-semibold">$${course.oldPrice}</span>
                        <span id="price-discount" class="text-[14px] text-[#777] font-semibold">50% Off</span>
                    </div>

                    <p class="mt-4 text-center text-[10px] text-[#48B8BE] xl:text-xs">
                        <span id="hours-left">11</span> hour left at this price
                    </p>

                    <a id="buy-btn" href="./checkout.html?id=${course.id}"
                        class="btn mt-4 h-[30px] min-h-0 w-full rounded-lg border-0 bg-[#48B8BE] text-[10px] font-medium text-white shadow-none hover:bg-[#3da7ad] xl:h-[36px] xl:text-xs">
                        Buy Now
                    </a>

                    <div class="my-4 h-px bg-[#BDBDBD]"></div>

                    <section>
                        <h3 class="text-[15px] font-semibold text-[#222] dark:text-[#777] xl:text-base">This Course included</h3>

                        <ul id="included-list" class="mt-3 flex flex-col gap-2 text-[9px] text-[#777] xl:text-xs">
                            <li class="flex items-center gap-2"><span class="text-[#48B8BE]">
                                    <img src="./assets/img/course-details/1.svg" alt="">
                                </span>Money Back Guarantee</li>
                            <li class="flex items-center gap-2"><span class="text-[#48B8BE]">

                                    <img src="./assets/img/course-details/2.svg" alt="">

                                </span>Access on all devices</li>
                            <li class="flex items-center gap-2"><span class="text-[#48B8BE]">
                                    <img src="./assets/img/course-details/3.svg" alt="">

                                </span>Certification of completion</li>
                            <li class="flex items-center gap-2">
                                <span class="text-[#48B8BE]">
                                    <img src="./assets/img/course-details/4.svg" alt="">

                                </span>
                                <span><span id="modules">32</span> Modules</span>
                            </li>
                        </ul>
                    </section>

                    <div class="my-5 h-px bg-[#BDBDBD]"></div>

                    <section>
                        <h3 class="text-[15px] font-semibold text-[#222] dark:text-[#777] xl:text-base">Training 5 or more people</h3>

                        <p id="training-text" class="mt-3 text-[9px] leading-4 text-[#777] xl:text-xs xl:leading-5">
                            Class, launched less than a year ago by Blackboard
                            co-founder Michael Chasen, integrates exclusively...
                        </p>
                    </section>

                    <div class="my-5 h-px bg-[#BDBDBD]"></div>

                    <section>
                        <h3 class="text-[15px] font-semibold text-[#222] dark:text-[#777] xl:text-base">Share this course</h3>

                        <div class="mt-4 flex flex-wrap items-center gap-3">

                            <button class="btn btn-circle h-7 min-h-0 w-7 border-0 bg-transparent p-0 shadow-none">
                                <span class="text-[12px] text-[#68708A]">

                                    <img src="./assets/img/course-details/twitter.svg" alt="">
                                </span>
                            </button>

                            <button class="btn btn-circle h-7 min-h-0 w-7 border-0 bg-transparent p-0 shadow-none">
                                <span class="text-[12px] text-[#68708A]">

                                    <img src="./assets/img/course-details/facebook.svg" alt="">

                                </span>
                            </button>

                            <button class="btn btn-circle h-7 min-h-0 w-7 border-0 bg-transparent p-0 shadow-none">
                                <span class="text-[12px] text-red-500">
                                    <img src="./assets/img/course-details/youtube.svg" alt="">

                                </span>
                            </button>

                            <button class="btn btn-circle h-7 min-h-0 w-7 border-0 bg-transparent p-0 shadow-none">
                                <span class="text-[12px] text-[#68708A]">
                                    <img src="./assets/img/course-details/instagram.svg" alt="">

                                </span>
                            </button>

                            <button class="btn btn-circle h-7 min-h-0 w-7 border-0 bg-transparent p-0 shadow-none">
                                <span class="text-[12px] text-[#68708A]">
                                    <img src="./assets/img/course-details/telegram.svg" alt="">

                                </span>
                            </button>
                            <button class="btn btn-circle h-7 min-h-0 w-7 border-0 bg-transparent p-0 shadow-none">
                                <span class="text-[12px] text-[#68708A]">
                                    <img src="./assets/img/course-details/whatsapp.svg" alt="">

                                </span>
                            </button>

                        </div>
                    </section>

                </div>

            </aside>

        </div>

    </section>


`;
document.getElementById("buy-btn").href = `./checkout.html?id=${course.id}`;

const box = "rounded-[10px] bg-[#E1F1FF] p-5 sm:p-6 xl:p-8";

        const tabs = {
            overview: (c) => `
    <div class="${box} dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]">
      <h2 class="text-[22px] font-bold text-[#222] dark:text-white xl:text-2xl">Course Overview</h2>
      <p class="mt-4 text-[14px] leading-7 text-[#777] xl:text-base">${c.overview?.about || c.description}</p>

      <h3 class="mt-8 text-[18px] font-bold text-[#222] dark:text-white">What You'll Learn?</h3>
      <ul class="mt-4 flex flex-col gap-3 text-[14px] text-[#555]">
        ${(c.overview?.learn || ["Understand the core concepts step by step", "Apply what you learn with real-world examples"])
                    .map((t) => `<li class="flex items-center gap-2"><span class="text-[#48B8BE]">✓</span>${t}</li>`).join("")}
      </ul>

      <h3 class="mt-8 text-[18px] font-bold text-[#222] dark:text-white">Course Information</h3>
      <div class="mt-4 flex flex-wrap gap-4 ">
        ${[["Category", c.category], ["Duration", c.duration], ["Language", c.language], ["Learning Type", c.learningType]]
                    .map(([k, v]) => `
            <div class="rounded-lg bg-white dark:bg-[#1d232a] cream:bg-[#fffaf4] p-4">
              <p class="text-xs text-[#777]">${k}</p>
              <p class="mt-1 font-semibold">${v}</p>
            </div>`).join("")}
      </div>
    </div>`,

            curriculum: (c) => `
    <div class="${box} dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]">
      <h2 class="text-[22px] font-bold text-[#222] dark:text-white xl:text-2xl">Course Curriculum</h2>
      <div class="mt-6 flex flex-col gap-3">
        ${(c.curriculum || []).map((m, i) => `
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white dark:bg-[#1d232a] cream:bg-[#fffaf4] p-4">
            <h3 class="font-semibold text-[#222] dark:text-white ">${String(i + 1).padStart(2, "0")}. ${m.title}</h3>
            <p class="text-sm text-[#777]">${m.lessons} lessons · ${m.duration}</p>
          </div>`).join("")}
      </div>
    </div>`,

            instructor: (c) => `
    <div class="${box} dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]">
      <h2 class="text-[22px] font-bold text-[#222] dark:text-white xl:text-2xl">Instructor</h2>
      <div class="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <img src="${c.teacherImage}" alt="" class="h-20 w-20 rounded-full object-cover">
        <div>
          <h3 class="font-semibold text-[#222] dark:text-[#777]">${c.teacher}</h3>
          <p class="text-sm text-[#48B8BE]">${c.instructor?.title || ""}</p>
        </div>
      </div>
      <p class="mt-4 text-[14px] leading-7 text-[#777]">${c.instructor?.bio || ""}</p>
    </div>`,

            reviews: (c) => `
    <div class="${box} dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div class="rounded-lg bg-white cream:bg-[#fffaf4] dark:bg-[#1d232a] p-5 text-center">
          <p class="font-semibold text-[#777]">${c.rating?.average ?? 4} out of 5</p>
          <p class="mt-2 text-[#F6B100]">★★★★★</p>
        </div>
        <div class="flex w-full min-w-0 flex-col gap-2">
          ${(c.rating?.bars || [80, 80, 80, 80, 80]).map((w, i) => `
            <div class="flex items-center gap-3 text-xs text-[#777]">
              <span class="w-12 shrink-0">${5 - i} Stars</span>
              <div class="h-1.5 flex-1 rounded bg-white"><div class="h-full rounded bg-[#48B8BE]" style="width:${w}%"></div></div>
            </div>`).join("")}
        </div>
      </div>
      <div class="mt-8 flex flex-col gap-6">
        ${(c.reviews || []).map((r) => `
          <div class="border-b border-[#BDBDBD] pb-4">
            <div class="flex items-center justify-between gap-2">
            <div class="flex flex-row justify-start gap-2" >
<div><img  src="${r.avatar || './assets/img/img-avatar/avatar2.png'}"
            alt="${r.name}"
            class="h-10 w-10 rounded-full object-cover"></div>
            <div class="flex flex-col">
                          <span class="font-semibold text-[#222] dark:text-[#777]">${r.name}</span>
          <p class=" text-[#F6B100]">★★★★★</p>

            </div>

            </div>

              <span class="text-xs text-[#777]">${r.time}</span>
            </div>
            <p class="mt-2 text-sm text-[#777]">${r.text}</p>
          </div>`).join("")}
      </div>
    </div>`,
        };

        const tabContent = document.querySelector("#tab-content");
        const tabButtons = document.querySelectorAll("#tabs [data-tab]");
        const ACTIVE = ["bg-[#48B8BE]", "text-white"];
        const IDLE = ["bg-[#E5E5E5]", "text-[#777]"];

        function showTab(name) {
            if (!tabs[name]) name = "overview";
            tabContent.innerHTML = tabs[name](course);

            tabButtons.forEach((btn) => {
                const on = btn.dataset.tab === name;
                btn.classList.remove(...(on ? IDLE : ACTIVE));
                btn.classList.add(...(on ? ACTIVE : IDLE));
            });

            history.replaceState(null, "", "#" + name);
        }

        tabButtons.forEach((btn) => btn.addEventListener("click", () => showTab(btn.dataset.tab)));
        showTab(location.hash.slice(1) || "overview");

    }




    )



    // start section 

// start recommend deta
let showeDetaswiperRecommend=()=>{
let xml=new XMLHttpRequest()
xml.open("get","http://localhost:3000/allProducts")
xml.responseType="json"
xml.onload=()=>{
xml.response.forEach((elem)=>{
  document.querySelector("div.swiper-wrapper-recommend").innerHTML+=
  `
            <a href="./course-details.html?id=${elem.id}"

   
   
   class="swiper-slide h-auto swiper-slide !h-auto !flex">
    <div class="h-full bg-white dark:bg-[#0A0A0A] rounded-[20px] p-3 md:p-4 2xl:p-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex flex-col gap-2 md:gap-3">

      <img class="w-full rounded-[15px] aspect-[4/3] object-cover transition-all duration-500 ease-out hover:scale-105" src="${elem.img}" alt="${elem.title}">

      <div class="flex items-center justify-between text-[10px] md:text-xs 2xl:text-sm text-[#696984]">
        <span class="flex items-center gap-1">
          <svg class="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
          </svg>
          ${elem.category}
        </span>
        <span class="flex items-center gap-1">
          <svg class="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
          </svg>
          ${elem.duration}
        </span>
      </div>

      <h3 class="text-base md:text-lg 2xl:text-xl font-medium text-[#252641] dark:text-[#E2E8F0]">${elem.title}</h3>
      <p class="text-xs md:text-sm 2xl:text-base text-[#696984] line-clamp-3">${elem.description}</p>

      <div class="mt-auto flex items-center justify-between">
        <span class="flex items-center gap-2">
          <img class="w-6 h-6 md:w-7 md:h-7 2xl:w-9 2xl:h-9 rounded-full transition-all duration-500 ease-out hover:scale-105" src="${elem.teacherImage}" alt="${elem.teacher}">
          <span class="text-xs md:text-sm 2xl:text-base text-[#252641] dark:text-[#D1D5DB]">${elem.teacher}</span>
        </span>
        <span class="flex items-baseline gap-2">
          <s class="text-[10px] md:text-xs 2xl:text-sm text-[#696984]">$${elem.oldPrice}</s>
          <b class="text-sm md:text-base 2xl:text-xl text-[#49BBBD]">$${elem.price}</b>
        </span>
      </div>
    </div>
  </a>`
  
  
  
  
})
}
xml.onerror=()=>{
console.log("error")
}
xml.send(null)
}

showeDetaswiperRecommend()


// end recommend deta


// start swiper recommend

const recommendSwiper = new Swiper('.recommend-swiper', {
  slidesPerView: 1,
  spaceBetween: 16,
  breakpoints: {
    640:  { slidesPerView: 2, spaceBetween: 20 },
  1024: { slidesPerView: 3, spaceBetween: 24 },
  1280: { slidesPerView: 4, spaceBetween: 24 },

  },
  navigation: {
    nextEl: '.recommend-next',
    prevEl: '.recommend-prev',
  },

});








// end swiper recommend

let showeDataoffers=()=>{
  let xml=new XMLHttpRequest()

  xml.open("get","http://localhost:3000/allProducts")
  xml.responseType="json"
  xml.onload=()=>{
    xml.response.slice(0,3).forEach((elem)=>{
      document.querySelector("div.offers-list").innerHTML+=`
      <a href="course-details.html?id=${elem.id}"
   class="block  h-72 w-full max-w-md shrink-0 overflow-hidden rounded-[20px] bg-cover bg-center sm:h-80 sm:w-[calc(50%-0.75rem)] sm:max-w-none lg:h-64 lg:w-[calc(33.333%-1rem)] xl:h-72 2xl:h-[420px] transition-all duration-500 ease-out hover:scale-105"
   style="background-image: url('${elem.img}');">

  <div class="flex h-full flex-col  bg-black/40 p-8 text-white lg:p-5 xl:p-6 2xl:p-10 ">
    <span class="flex h-20 w-20 shrink-0 items-center justify-center rounded-[10px] bg-[#FF000099] cream:bg-[#fffaf4] cream:text-[#6F4E37] text-[32px] font-semibold lg:h-14 lg:w-14 lg:text-2xl xl:h-16 xl:w-16 xl:text-[28px] 2xl:h-24 2xl:w-24 2xl:text-[40px]">${elem.count}%</span>
    <p class="mt-6 text-xl font-semibold lg:mt-4 lg:text-base xl:mt-5 xl:text-lg 2xl:text-2xl mt-[20px]">${elem.title}</p>
    <p class="mt-2 line-clamp-4 text-sm lg:text-xs xl:text-[13px] 2xl:text-base">${elem.description}</p>
  </div>
</a>




      
      `
    })
  }
  xml.onerror=()=>{


    console.log("errore")
  }
  xml.send(null)
}

showeDataoffers()


