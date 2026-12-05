const courseId = new URLSearchParams(location.search).get("id");
const API = "http://localhost:3000";
const colors = ["bg-[#EBF5FF]", "bg-[#FDDCB5]", "bg-[#EBF5FF]", "bg-[#FBD0D0]"];
const $ = (selector) => document.querySelector(selector);

function addItem(list, item, index, href) {
  const row = document.createElement(href ? "a" : "div");
  if (href) row.href = href;

  const active = href && index === 0;
  const color = active ? "bg-[#49bbbd] text-white" : colors[index % colors.length];
  row.className = `flex items-center gap-3 px-3 py-3 xl:px-4 xl:py-4 rounded-xl text-xs xl:text-sm ${color}`;

  const number = String(index + 1).padStart(2, "0");
  const title = href ? `Lesson ${number} : ${item.title}` : item.title;

  row.innerHTML = `
    <i class="fa-solid fa-book-open shrink-0 text-sm xl:text-base"></i>
    <span class="flex-1 min-w-0">${title}</span>
    <span class="shrink-0 ${active ? "text-[#252641]" : ""}">${item.duration}</span>
  `;
  $(list).append(row);
}

async function loadPage() {
  const course = await (await fetch(`${API}/allProducts/${courseId}`)).json();
  const quizzes = await (await fetch(`${API}/quizzes`)).json();
  const lessons = course.curriculum || [{ title: "Introduction", duration: "30 mins" }];

  $("#course-title").textContent = course.title;
  $("#course-duration").textContent = course.duration;
  $("#lesson-title").textContent = lessons[0].title;
  $("#back-link").href = `course-full-view.html?id=${courseId}`;

lessons.forEach((lesson, i) => addItem("#lesson-list", lesson, i, `lesson.html?id=${courseId}&lesson=${i}`));  quizzes.forEach((quiz, i) => addItem("#quiz-list", quiz, i));
}

$("#event-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const event = Object.fromEntries(new FormData(e.target));
  event.courseId = courseId;

  try {
    const res = await fetch(`${API}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event)
    });
    if (!res.ok) throw new Error();

    alert("رویداد ذخیره شد");
    location.href = `course-calendar.html?id=${courseId}`;
  } catch {
    alert("ذخیره انجام نشد");
  }
});

loadPage();


let create=document.querySelector(".create-event")
let btnSave=document.querySelector(".save-btn")
let calendarSection=document.querySelector(".calendar-section ")
let shareBtn=document.querySelector(".share-btn")
let shareSection=document.querySelector(".share-section")
btnSave.addEventListener("click",(e)=>{
e.preventDefault();
create.classList.add("hidden")
 calendarSection.classList.remove("hidden")
})

shareBtn.addEventListener("click",function(){
   calendarSection.classList.add("hidden")

shareSection.classList.remove("hidden")

})