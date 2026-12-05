const id = new URLSearchParams(location.search).get("id") || 1;
const $ = (selector) => document.querySelector(selector);
const back = `course-details.html?id=${id}`;

const sample = [
  { title: "Get Started", duration: "1 Hour", lessons: 5 },
  { title: "Illstarator Structuors", duration: "2 Hour", lessons: 3 },
  { title: "Using Illstarator", duration: "1 Hour", lessons: 4 },
  { title: "What is Pandas?", duration: "12:54", lessons: 5 },
  { title: "Work with Numpy", duration: "59:00", lessons: 3 }
];

function showContents(sections) {
  $("#contents").innerHTML = sections.map((section, i) => `
    <details name="contents" class="group border border-[#49bbbd]/25 open:border-[#49bbbd] rounded-xl p-3" ${i === 1 ? "open" : ""}>
      <summary class="flex flex-col gap-1 cursor-pointer list-none">
        <span class="flex justify-between gap-2 text-sm group-open:text-[#49bbbd]">
          ${section.title}
          <i class="fa-solid fa-chevron-down group-open:rotate-180"></i>
        </span>
        <span class="flex justify-between text-xs">
          <span><i class="fa-regular fa-clock"></i> ${section.duration}</span>
          <span><i class="fa-solid fa-book-open"></i> ${section.lessons} Lessons</span>
        </span>
      </summary>
      <div class="flex flex-col mt-2 text-xs">
        ${Array.from({ length: section.lessons }, (_, j) => `
          <a href="lesson.html?id=${id}&lesson=${i}" class="flex justify-between py-2 border-t border-gray-100 ${j === 0 ? "text-[#49bbbd]" : ""}">
            <span>${j + 1}. Lesson ${j + 1}</span>
            ${j > 0 ? '<i class="fa-solid fa-lock"></i>' : ""}
          </a>
        `).join("")}
      </div>
    </details>
  `).join("");
}

async function loadCourse() {
  try {
    const course = await (await fetch(`http://localhost:3000/allProducts/${id}`)).json();
    showContents(course.curriculum || sample);
    $("#meeting-title").textContent = course.title;
  } catch (error) {
    console.log(error);
  }
}

showContents(sample);
loadCourse();

if ($("#back-link")) $("#back-link").href = back;

const video = $("#meeting-video");
const mic = $('[aria-label="Microphone"]');
mic?.classList.add("opacity-40");

document.querySelectorAll(".js-toggle").forEach((button) => {
  button.addEventListener("click", () => button.classList.toggle("opacity-40"));
});

$('[aria-label="Camera"]')?.addEventListener("click", () => {
  video?.paused ? video.play() : video?.pause();
});

mic?.addEventListener("click", () => {
  if (video) video.muted = !video.muted;
});

document.querySelectorAll(".leave").forEach((button) => {
  button.addEventListener("click", () => location.href = back);
});