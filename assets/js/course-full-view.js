const courseId = new URLSearchParams(location.search).get("id");
const API = "http://localhost:3000";
const colors = ["bg-[#EBF5FF]", "bg-[#FDDCB5]", "bg-[#EBF5FF]", "bg-[#FBD0D0]"];
const $ = (selector) => document.querySelector(selector);

function addItem(list, item, index) {
  const row = document.createElement("div");
  row.className = `flex justify-between gap-2 p-3 rounded-md text-xs xl:text-sm ${colors[index % colors.length]}`;

  const name = document.createElement("span");
  name.textContent = item.title;
  const time = document.createElement("span");
  time.className = "shrink-0";
  time.textContent = item.duration;

  row.append(name, time);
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

  lessons.forEach((lesson, i) => addItem("#lesson-list", lesson, i));
  quizzes.forEach((quiz, i) => addItem("#quiz-list", quiz, i));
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