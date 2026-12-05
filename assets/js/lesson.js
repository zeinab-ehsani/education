// start viewing deta

const courseId = new URLSearchParams(location.search).get("id");
const lessonIndex = Number(new URLSearchParams(location.search).get("lesson")) || 0;
const colors = ["bg-[#EBF5FF]", "bg-[#FDDCB5]", "bg-[#EBF5FF]", "bg-[#FBD0D0]"];
const $ = (selector) => document.querySelector(selector);

function addItem(list, title, duration, index, href, active) {
  const row = document.createElement(href ? "a" : "div");
  if (href) row.href = href;

  const color = active ? "bg-[#49bbbd] text-white" : colors[index % colors.length];
  row.className = `flex items-center gap-3 px-3 py-3 xl:px-4 xl:py-4 rounded-xl text-xs xl:text-sm ${color}`;

  row.innerHTML = `
    <i class="fa-solid fa-book-open shrink-0 text-sm xl:text-base"></i>
    <span class="flex-1 min-w-0">${title}</span>
    <span class="shrink-0">${duration}</span>
  `;
  $(list).append(row);
}

async function loadLesson() {
  const course = await (await fetch(`http://localhost:3000/allProducts/${courseId}`)).json();
  const quizzes = await (await fetch("http://localhost:3000/quizzes")).json();
  const lesson = course.curriculum[lessonIndex] || course.curriculum[0];

  $("#course-title").textContent = course.title;
  $("#course-duration").textContent = course.duration;
  $("#lesson-title").textContent = lesson.title;
  $("#back-link").href = `course-full-view.html?id=${courseId}`;
$("#lesson-video").src = lesson.video || course.video;
  course.curriculum.forEach((item, i) => {
    const number = String(i + 1).padStart(2, "0");
    addItem("#lesson-list", `Lesson ${number} : ${item.title}`, item.duration, i,
      `lesson.html?id=${courseId}&lesson=${i}`, item === lesson);
  });

  quizzes.forEach((quiz, i) => addItem("#quiz-list", quiz.title, quiz.duration, i));
}

loadLesson();








let showeDetaswiperViewing=()=>{
let xml=new XMLHttpRequest()
xml.open("get","http://localhost:3000/allProducts")
xml.responseType="json"
xml.onload=()=>{
xml.response.forEach((elem)=>{
  document.querySelector("div.swiper-wrapper-viewing").innerHTML+=
  `
  
   <a href="./course-details.html?id=${elem.id}" class="swiper-slide h-auto swiper-slide !h-auto !flex  ">
    <div class="h-full bg-white dark:bg-[#161A20]  rounded-[20px] p-3 md:p-4 2xl:p-[18px] shadow-[0px_19px_47px_#2F327D1A] dark:shadow-none flex flex-col gap-2 md:gap-3 ">

      <img class="w-full rounded-[15px] aspect-[4/3] object-cover transition-all duration-500 ease-out hover:scale-105" src="${elem.img}" alt="${elem.title}">

      <div class="flex items-center justify-between text-[10px] md:text-xs 2xl:text-sm text-[#696984] dark:text-[#b8b8c8]">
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

      <h3 class="text-base md:text-lg 2xl:text-xl font-medium text-[#252641] dark:text-[#f5f5f5]">${elem.title}</h3>
      <p class="text-xs md:text-sm 2xl:text-base text-[#696984] dark:text-[#b8b8c8] line-clamp-3">${elem.description}</p>

      <div class="mt-auto flex items-center justify-between">
        <span class="flex items-center gap-2">
          <img class="w-6 h-6 md:w-7 md:h-7 2xl:w-9 2xl:h-9 rounded-full transition-all duration-500 ease-out hover:scale-110" src="${elem.teacherImage}" alt="${elem.teacher}">
          <span class="text-xs md:text-sm 2xl:text-base text-[#252641] dark:text-[#f5f5f5]">${elem.teacher}</span>
        </span>
        <span class="flex items-baseline gap-2">
          <s class="text-[10px] md:text-xs 2xl:text-sm text-[#696984] dark:text-[#b8b8c8]">$${elem.oldPrice}</s>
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

showeDetaswiperViewing()


 new Swiper(".viewing-swiper", {
    slidesPerView: 1.2,
    spaceBetween: 16,
    navigation: { prevEl: ".viewing-prev", nextEl: ".viewing-next" },
    breakpoints: {
      768: { slidesPerView: 2 },
      1280: { slidesPerView: 3 },
      1536: { slidesPerView: 3}
    }})