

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
                class="relative z-10 order-first -mt-[70px] w-full shrink-0 self-center sm:-mt-[100px] md:w-[420px] lg:order-last lg:-mt-[160px] lg:w-[340px] lg:self-start xl:-mt-[240px] xl:w-[380px]">

                <div class="card w-full rounded-[20px] bg-white p-3 shadow-sm xl:p-4">

                    <img id="course-img" src=${course.img} alt="Course"
                        class="h-[160px] w-full rounded-[12px] object-cover md:h-[180px] xl:h-[200px] ">

                    <div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span id="price-current" class="text-[22px] font-bold text-[#111] xl:text-2xl ">$${course.price}</span>
                        <span id="price-old" class="text-[14px] text-[#888] line-through font-semibold">$${course.oldPrice}</span>
                        <span id="price-discount" class="text-[14px] text-[#777] font-semibold">50% Off</span>
                    </div>

                    <p class="mt-4 text-center text-[10px] text-[#48B8BE] xl:text-xs">
                        <span id="hours-left">11</span> hour left at this price
                    </p>

                    <button
                        class="btn mt-4 h-[30px] min-h-0 w-full rounded-lg border-0 bg-[#48B8BE] text-[10px] font-medium text-white shadow-none hover:bg-[#3da7ad] xl:h-[36px] xl:text-xs">
                        Buy Now
                    </button>

                    <div class="my-4 h-px bg-[#BDBDBD]"></div>

                    <section>
                        <h3 class="text-[15px] font-semibold text-[#222] xl:text-base">This Course included</h3>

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
                        <h3 class="text-[15px] font-semibold text-[#222] xl:text-base">Training 5 or more people</h3>

                        <p id="training-text" class="mt-3 text-[9px] leading-4 text-[#777] xl:text-xs xl:leading-5">
                            Class, launched less than a year ago by Blackboard
                            co-founder Michael Chasen, integrates exclusively...
                        </p>
                    </section>

                    <div class="my-5 h-px bg-[#BDBDBD]"></div>

                    <section>
                        <h3 class="text-[15px] font-semibold text-[#222] xl:text-base">Share this course</h3>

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


`;        const box = "rounded-[10px] bg-[#E1F1FF] p-5 sm:p-6 xl:p-8";

        const tabs = {
            overview: (c) => `
    <div class="${box}">
      <h2 class="text-[22px] font-bold text-[#222] xl:text-2xl">Course Overview</h2>
      <p class="mt-4 text-[14px] leading-7 text-[#777] xl:text-base">${c.overview?.about || c.description}</p>

      <h3 class="mt-8 text-[18px] font-bold text-[#222]">What You'll Learn?</h3>
      <ul class="mt-4 flex flex-col gap-3 text-[14px] text-[#555]">
        ${(c.overview?.learn || ["Understand the core concepts step by step", "Apply what you learn with real-world examples"])
                    .map((t) => `<li class="flex items-center gap-2"><span class="text-[#48B8BE]">✓</span>${t}</li>`).join("")}
      </ul>

      <h3 class="mt-8 text-[18px] font-bold text-[#222]">Course Information</h3>
      <div class="mt-4 flex flex-wrap gap-4">
        ${[["Category", c.category], ["Duration", c.duration], ["Language", c.language], ["Learning Type", c.learningType]]
                    .map(([k, v]) => `
            <div class="rounded-lg bg-white p-4">
              <p class="text-xs text-[#777]">${k}</p>
              <p class="mt-1 font-semibold">${v}</p>
            </div>`).join("")}
      </div>
    </div>`,

            curriculum: (c) => `
    <div class="${box}">
      <h2 class="text-[22px] font-bold text-[#222] xl:text-2xl">Course Curriculum</h2>
      <div class="mt-6 flex flex-col gap-3">
        ${(c.curriculum || []).map((m, i) => `
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white p-4">
            <h3 class="font-semibold text-[#222]">${String(i + 1).padStart(2, "0")}. ${m.title}</h3>
            <p class="text-sm text-[#777]">${m.lessons} lessons · ${m.duration}</p>
          </div>`).join("")}
      </div>
    </div>`,

            instructor: (c) => `
    <div class="${box}">
      <h2 class="text-[22px] font-bold text-[#222] xl:text-2xl">Instructor</h2>
      <div class="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <img src="${c.teacherImage}" alt="" class="h-20 w-20 rounded-full object-cover">
        <div>
          <h3 class="font-semibold text-[#222]">${c.teacher}</h3>
          <p class="text-sm text-[#48B8BE]">${c.instructor?.title || ""}</p>
        </div>
      </div>
      <p class="mt-4 text-[14px] leading-7 text-[#777]">${c.instructor?.bio || ""}</p>
    </div>`,

            reviews: (c) => `
    <div class="${box}">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div class="rounded-lg bg-white p-5 text-center">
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
              <span class="font-semibold text-[#222]">${r.name}</span>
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
