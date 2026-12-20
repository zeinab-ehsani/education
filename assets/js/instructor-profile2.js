const main = document.querySelector(".main");
const params = new URLSearchParams(location.search);

const id = params.get("id");


if (!main) throw new Error('عنصر .main در صفحه پیدا نشد.');
if (!id) { console.error('شناسه مدرس در آدرس وجود ندارد.'); }


function socialLink(value) {
    if (!value) return "#";
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

function renderCards(items, selector, type) {
    const container = document.querySelector(selector);
    if (!container) return;

    if (!Array.isArray(items) || items.length === 0) {
        container.innerHTML = '<p class="w-full py-8 text-center text-gray-500">No items available.</p>';
        return;
    }

    container.innerHTML = items.map(item => {
        const image = escapeHTML(item.img || "");
        const title = escapeHTML(item.title || item.name || "Untitled");
        const description = escapeHTML(item.description || item.text || "");
        const price = item.price !== undefined && item.price !== null ? `<p class="mt-2 font-semibold text-[#49BBBD]">${escapeHTML(item.price)}$</p>` : "";
        const duration = item.duration ? `<p class="mt-2 text-sm text-gray-500">${escapeHTML(item.duration)}</p>` : "";
        const rating = item.rating !== undefined ? `<p class="mt-2 text-sm text-amber-500">★ ${escapeHTML(item.rating)}</p>` : "";
        if (type === "podcast") {
            return `
                <div class="flex w-full xl:w-[48%]">
                    <div class="flex w-full flex-col gap-4 rounded-xl bg-white p-3 shadow-[0_0_10px_rgba(0,0,0,0.15)] dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] md:flex-row md:p-4 xl:p-5">
                        <div class="relative h-40 w-full shrink-0 overflow-hidden rounded-lg bg-[#49BBBD33] md:h-auto md:min-h-28 md:w-40 xl:w-44">
                                                        <img src="./assets/img/teacher3/pad.jpg" alt="${title}" class="absolute inset-0 h-full w-full object-cover">

                        </div>
                        <div class="flex min-w-0 flex-1 flex-col justify-between gap-2">
                            <span class="w-fit rounded-full bg-[#49BBBD33] px-3 py-0.5 text-xs font-medium text-[#49BBBD] md:text-sm">EP ${escapeHTML(item.id)}</span>
                            <h3 class="text-base font-semibold text-slate-900 dark:text-[#f5f5f5] cream:text-[#2C1B12] md:text-lg xl:text-xl">${title}</h3>
                            <div class="flex items-center justify-between gap-2 pt-2">
                                <span class="text-sm text-gray-500 dark:text-gray-400 cream:text-[#6F4E37]"><i class="fa-regular fa-clock me-1"></i>${escapeHTML(item.duration || "")}</span>
                                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#49BBBD] text-white md:h-11 md:w-11"><i class="fa-solid fa-play"></i></span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        if (type === "book") {
            return `
        <article class="mb-6 w-full rounded-xl bg-white p-3 shadow-[0_0_8px_rgba(0,0,0,0.12)] dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] sm:w-[48%] lg:w-[31%]">
            <img src="${image}" alt="${escapeHTML(title)}" class="mx-auto aspect-[2/3] w-[75%] rounded-lg object-cover sm:w-[70%] xl:w-[68%]">
            <div class="mt-3 flex items-center justify-between gap-2">
                <h3 class="min-w-0 truncate text-sm text-slate-900 dark:text-[#f5f5f5] cream:text-[#2C1B12] md:text-base">${escapeHTML(title)}</h3>
                <span class="shrink-0 text-sm font-bold text-[#49BBBD] md:text-base">${escapeHTML(item.price)}$</span>
            </div>
        </article>
    `;
        }
        if (type === "note") {
            return `
        <article class="mb-6 w-full rounded-2xl bg-white p-4 shadow-[0_0_10px_rgba(0,0,0,0.1)] dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] sm:w-[48%] md:p-5 lg:w-[31%]">
            <div class="flex items-start gap-3">
                <i class="fa-solid fa-book mt-1 text-xl text-[#0B84D8] md:text-2xl"></i>
                <h3 class="text-base font-semibold text-slate-900 dark:text-[#f5f5f5] cream:text-[#2C1B12] md:text-lg xl:text-xl">${title}</h3>
            </div>

            <div class="mt-4 flex flex-col gap-1 text-sm text-gray-600 dark:text-gray-300 cream:text-[#6F4E37] md:text-base">
                <span>${escapeHTML(item.type)}</span>
                <span>${escapeHTML(item.pages)} pages</span>
                <span>${escapeHTML(item.format)} format</span>
            </div>


            <a href="${escapeHTML(item.file)}" download
                class="mt-5 block w-full rounded-lg border border-[#49BBBD] py-2 text-center text-sm text-[#49BBBD] transition hover:bg-[#49BBBD] hover:text-white md:text-base">
                Download Note
            </a>
        </article>
    `;
        }
        return `
            <article class="mb-6 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:bg-[#0A0A0A] cream:bg-[#F5E9DC] sm:w-[48%] lg:w-[31%]">

${image ? `<img src="${image}" alt="${title}" class="h-48 w-full ${type === "book" ? "object-contain bg-[#0b1020] p-2" : "object-cover"}">` : ""}
                <div class="p-4">
                    <h3 class="text-lg font-semibold">${title}</h3>
                    ${description ? `<p class="mt-2 text-sm leading-6 text-gray-600">${description}</p>` : ""}
                    ${type === "review" && item.name ? `<p class="mt-2 text-sm text-gray-500">${escapeHTML(item.name)}</p>` : ""}
                    ${price}${duration}${rating}
                </div>
            </article>
        `;
    }).join("");
}

const xml5 = new XMLHttpRequest();
xml5.open("GET", `http://localhost:3000/teachers/${encodeURIComponent(id || "")}`);
xml5.responseType = "json";

xml5.onload = () => {
    const elem = xml5.response;

    if (!elem) {
        console.error("اطلاعات مدرس پیدا نشد.");
        return;
    }

    main.innerHTML = `

        <section class="px-4 md:px-10 xl:px-[120px] main">

        <section class="hero-teacher rounded-[20px]"
            style="background-image: url(./assets/img/instructor-profile/hero.svg); background-position: center; background-size: cover;">
            <section
                class="flex flex-col items-center gap-4 overflow-hidden rounded-2xl bg-cover bg-center p-4 md:flex-row md:gap-8 md:p-8"
                style="background-image: url('${elem.cover || "./images/instructors/john-anderson-cover.jpg"}')">

                <!-- Avatar -->
                <div class="shrink-0">
                    <img class="h-32 w-32 rounded-full border border-[10px] border-white object-cover ring-[#4FC3C3] md:h-44 md:w-44"
                        src="${elem.img || ""}" alt="${elem.name || "Teacher"}">
                </div>

                <!-- Info card -->
                <div
                    class="flex w-full flex-1 flex-col gap-3 rounded-xl bg-white/60 p-4 shadow backdrop-blur-sm md:p-6">

                    <div class="flex flex-wrap items-start justify-between gap-3">
                        <div class="flex flex-col gap-[8px]">
                            <h1 class="text-lg font-semibold md:text-xl">${elem.name}</h1>
                            <p class="text-xs text-gray-500">${elem.position || ""}</p>
                        </div>
                        <a href="#" class="btn btn-sm border-none bg-[#49BBBD] px-5 text-white hover:bg-[#3aa9a9]">
                            Enroll Now
                        </a>
                    </div>

                    <p class="text-sm text-gray-700">
                        ${elem.description || ""}
                    </p>

                    <div class="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
                        <div class="flex flex-wrap items-center gap-4 md:gap-16">
                            <span class="flex items-center gap-1">
                                <i class="fa-regular fa-star"></i>${elem.rating} Instructor Rating
                            </span>
                            <span class="flex items-center gap-1">
                                <i class="fa-regular fa-eye"></i> ${elem.students} Students
                            </span>
                            <span class="flex items-center gap-1">
                                <i class="fa-regular fa-circle-play"></i>${elem.coursesCount} Courses
                            </span>
                        </div>

                        <div class="flex items-center gap-2">
                            <a href="${socialLink(elem.social && elem.social.twitter)}" target="_blank" rel="noopener noreferrer"
                                class="flex h-5 w-5 items-center justify-center rounded-full bg-[#49BBBD] text-[10px] text-white">
                                <i class="fa-brands fa-twitter"></i>
                            </a>
                            <a href="${socialLink(elem.social && elem.social.youtube)}" target="_blank" rel="noopener noreferrer"
                                class="flex h-5 w-5 items-center justify-center rounded-full bg-[#49BBBD] text-[10px] text-white">
                                <i class="fa-brands fa-youtube"></i>
                            </a>
                            <a href="${socialLink(elem.social && elem.social.instagram)}" target="_blank" rel="noopener noreferrer"
                                class="flex h-5 w-5 items-center justify-center rounded-full bg-[#49BBBD] text-[10px] text-white">
                                <i class="fa-brands fa-instagram"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

        </section>

        <div id="tabs" class="flex flex-wrap gap-3 md:gap-5 xl:gap-[25px] mt-8 md:mt-12 xl:mt-[68px]">

            <button data-tab="about"
                class="tab-btn btn btn-about h-9 border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-4 text-sm text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px]">About</button>

            <button data-tab="courses"
                class="tab-btn btn btn-sm border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-6 text-sm text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px]">Course</button>

            <button data-tab="notes"
                class="tab-btn btn btn-sm border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-6 text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px] btn-notes">Notes</button>

            <button data-tab="projects"
                class="tab-btn btn btn-sm border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-6 text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px] btn-project">Project</button>

            <button data-tab="podcasts"
                class="tab-btn btn btn-sm border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-6 text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px] btn-podcast">Podcast</button>

            <button data-tab="books"
                class="tab-btn btn btn-sm border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-6 text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px] btn-book">Book</button>

            <button data-tab="reviews"
                class="tab-btn btn btn-sm border-none bg-gray-200 dark:bg-[#0A0A0A] dark:text-[#19D3E6] px-6 text-gray-600 md:h-12 md:px-6 md:text-lg xl:h-[63px] xl:px-8 xl:text-[24px] btn-review">Review</button>

        </div>

        <div id="tab-content" class="pt-6"></div>

    </section>

    <section class="books" data-tab-content="books">

        <div class="px-4 md:px-10 xl:px-[120px] ">
           <h1 class="books-title text-xl font-medium md:mb-8 md:text-2xl xl:text-[30px]">
    Books
</h1>

        </div>

        <section class="books-techer1 flex flex-row flex-wrap px-4 md:px-10 xl:px-[120px] justify-between">
        </section>

        <section class="books-techer1-section2 hidden flex flex-row flex-wrap px-4 md:px-10 xl:px-[120px] justify-between">
        </section>

        <section class="books-techer1-section3 hidden flex flex-row flex-wrap px-4 md:px-10 xl:px-[120px] justify-between">
        </section>

        <div class="flex flex-row justify-center mb-[52px]">
            <div class="join">

                <button class="join-item btn btn-prev-book text-[#49BBBD] bg-[#49BBBD33] border-none">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>

                <button class="join-item btn btn-md btn-active btn-techer1-book1 border-none bg-white">1</button>
                <button class="join-item btn btn-md btn-techer1-book2 border-none bg-white">2</button>
                <button class="join-item btn btn-md btn-techer1-book3 border-none bg-white">3</button>

                <button class="join-item btn btn-next-book text-[#49BBBD] bg-[#49BBBD33] border-none">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>

            </div>
        </div>

    </section>

    <section class="about hidden" data-tab-content="about">

        <section class="w-full max-w-[1200px] mx-auto px-4 py-8">

            <!-- Top Row -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">

                <!-- About -->
                <div class="card bg-base-100 border border-base-300 shadow-sm lg:col-span-2 rounded-2xl">
                    <div class="card-body p-5 md:p-6">

                        <h2 class="text-xl font-bold text-[#49BBBD] mb-2">
                            About ${elem.name || "Teacher"}
                        </h2>

                        <p class="text-base md:text-lg leading-7 text-base-content/80">
                            ${(elem.about && elem.about.description) || ""}
                        </p>

                        <p class="text-base md:text-lg leading-7 text-base-content/80 mt-3">
                            ${(elem.about && elem.about.secondDescription) || ""}
                        </p>

                    </div>
                </div>

                <!-- Teaching Overview -->
                <div class="card bg-base-100 border border-base-300 shadow-sm rounded-2xl">
                    <div class="card-body p-5 md:p-6">

                        <h2 class="text-xl font-bold text-[#49BBBD] mb-3">
                            Teaching Overview
                        </h2>

                        <div class="flex items-center justify-between py-2 border-b border-dashed border-base-300 gap-3">
                            <span class="text-sm md:text-base text-base-content/60">
                                Teaching Experience
                            </span>

                            <span class="font-bold text-sm md:text-base whitespace-nowrap">
                                ${(elem.about && elem.about.teachingOverview && elem.about.teachingOverview.experience) || ""}
                            </span>
                        </div>

                        <div class="flex items-center justify-between py-2 border-b border-dashed border-base-300 gap-3">
                            <span class="text-sm md:text-base text-base-content/60">
                                Students Mentored
                            </span>

                            <span class="font-bold text-sm md:text-base">
                                ${(elem.about && elem.about.teachingOverview && elem.about.teachingOverview.students) || elem.students || ""}
                            </span>
                        </div>

                        <div class="flex items-center justify-between py-2 border-b border-dashed border-base-300 gap-3 ">
                            <span class="text-sm md:text-base text-base-content/60">
                                Courses Published
                            </span>

                            <span class="font-bold text-sm md:text-base">
                                ${(elem.about && elem.about.teachingOverview && elem.about.teachingOverview.courses) || elem.coursesCount || ""}
                            </span>
                        </div>

                        <div class="flex items-center justify-between py-2 gap-3">
                            <span class="text-sm md:text-base text-base-content/60">
                                Languages
                            </span>

                            <span class="font-bold text-sm md:text-base text-right">
                                ${(elem.about && elem.about.teachingOverview && elem.about.teachingOverview.languages) || ""}
                            </span>
                        </div>

                    </div>
                </div>

            </div>

            <!-- Middle Row -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">

                <!-- Education -->
                <div class="card bg-base-100 border border-base-300 shadow-sm rounded-2xl">
                    <div class="card-body p-5 md:p-6">

                        <h2 class="text-xl font-bold text-[#49BBBD] mb-3">
                            Education
                        </h2>

                        <ul class="space-y-2">

                            ${((elem.about && elem.about.education) || []).map(item => `<li class="flex items-start gap-3 text-sm md:text-base"><span class="w-2.5 h-2.5 rounded-full bg-[#49BBBD] shrink-0 mt-1.5"></span><span>${item}</span></li>`).join("")}

                        </ul>

                    </div>
                </div>

                <!-- Areas of Expertise -->
                <div class="card bg-base-100 border border-base-300 shadow-sm rounded-2xl">
                    <div class="card-body p-5 md:p-6">

                        <h2 class="text-xl font-bold text-[#49BBBD] mb-4">
                            Areas of Expertise
                        </h2>

                        <div class="space-y-4">${((elem.about && elem.about.expertise) || []).map(item => `<div class="flex flex-col sm:flex-row sm:items-center gap-2"><span class="text-sm md:text-base sm:min-w-[145px]">${item.title || ""}</span><progress class="progress progress-info h-2 flex-1" value="${Number(item.value) || 0}" max="100"></progress></div>`).join("")}</div>

                    </div>
                </div>

            </div>

            <!-- Achievements -->
            <div class="card bg-base-100 border border-base-300 shadow-sm rounded-2xl">
                <div class="card-body p-4 md:p-5">

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">

                        <!-- Award -->
                        <div class="rounded-2xl bg-[#49BBBD33] p-4 text-center">
                            <div class="text-xl md:text-2xl font-bold text-[#49BBBD]">
                                ${(elem.about && elem.about.achievements && elem.about.achievements.award) || ""}
                            </div>

                            <p class="text-sm md:text-base text-base-content/60 mt-1">
                                Award
                            </p>
                        </div>

                        <!-- Books -->
                        <div class="rounded-2xl bg-[#49BBBD33] p-4 text-center">
                            <div class="text-xl md:text-2xl font-bold text-[#49BBBD]">
                                ${(elem.about && elem.about.achievements && elem.about.achievements.books) || ""}
                            </div>

                            <p class="text-sm md:text-base text-base-content/60 mt-1">
                                Books
                            </p>
                        </div>

                        <!-- Satisfaction -->
                        <div class="rounded-2xl bg-[#49BBBD33] p-4 text-center">
                            <div class="text-xl md:text-2xl font-bold text-[#49BBBD]">
                                ${(elem.about && elem.about.achievements && elem.about.achievements.satisfaction) || ""}
                            </div>

                            <p class="text-sm md:text-base text-base-content/60 mt-1">
                                Student Satisfaction
                            </p>
                        </div>

                    </div>

                </div>
            </div>

        </section>
    </section>

    <div data-tab-content="projects" class="hidden pt-6 md:pt-8 xl:pt-10 md:pb-16 xl:pb-24 bg-white p-4 shadow-[0_0_10px_rgba(0,0,0,0.1)] dark:bg-[#0A0A0A] cream:bg-[#F5E9DC]">
        <div class="px-4 md:px-10 xl:px-[120px]">
            <h2 class="mb-4 text-xl font-medium md:mb-6 md:text-2xl xl:mb-8 xl:text-[30px]">Projects by ${elem.name || "Teacher"}</h2>
        </div>
        <section class="projects-techer1 flex flex-row flex-wrap justify-between gap-y-6 px-4 md:gap-y-8 md:px-10 xl:gap-y-[50px] xl:px-[120px]"></section>
    </div>

    <div data-tab-content="notes" class="hidden pt-6 md:pt-8 xl:pt-10 md:pb-16 xl:pb-24">
        <div class="px-4 md:px-10 xl:px-[120px]">
            <h2 class="mb-4 text-xl font-medium md:mb-6 md:text-2xl xl:mb-8 xl:text-[30px]">Notes by ${elem.name || "Teacher"}</h2>
        </div>
        <section class="notes-teacher1 flex flex-row flex-wrap justify-between gap-y-6 px-4 md:gap-y-8 md:px-10 xl:gap-y-[50px] xl:px-[120px]"></section>
    </div>

    <div data-tab-content="podcasts" class="hidden pt-6 md:pt-8 xl:pt-10 md:pb-16 xl:pb-24">
        <div class="px-4 md:px-10 xl:px-[120px]">
            <h2 class="mb-4 text-xl font-medium md:mb-6 md:text-2xl xl:mb-8 xl:text-[30px]">Podcasts by ${elem.name || "Teacher"}</h2>
        </div>
        <section class="podcasts-teacher1 flex flex-row flex-wrap justify-between gap-y-4 px-4 md:gap-y-6 md:px-10 xl:gap-y-8 xl:px-[120px]"></section>
    </div>

    <div data-tab-content="reviews" class="hidden pt-6 pb-10 md:pt-8 md:pb-16 xl:pt-10 xl:pb-24 ">
        <div class="px-4 md:px-10 xl:px-[120px] ">
            <h2 class="mb-4 text-xl font-medium md:mb-6 md:text-2xl xl:mb-8 xl:text-[30px]">Reviews for ${elem.name || "Teacher"}</h2>
        </div>
        <section class="reviews-teacher1 flex flex-row flex-wrap justify-between gap-y-4 px-4 md:gap-y-6 md:px-10 xl:gap-y-8 xl:px-[120px]"></section>
    </div>

    <div data-tab-content="courses" class="hidden pt-6 pb-10 md:pt-8 md:pb-16 xl:pt-10 xl:pb-24 ">
        <div class="px-4 md:px-10 xl:px-[120px] ">
            <h2 class="mb-4 text-xl font-medium md:mb-6 md:text-2xl xl:mb-8 xl:text-[30px]">Courses by ${elem.name || "Teacher"}</h2>
        </div>
        <section class="courses-teacher1 flex flex-row flex-wrap justify-between gap-y-6 px-4 md:gap-y-8 md:px-10 xl:gap-y-[50px] xl:px-[120px]"></section>
    </div>

    `;

    const tabButtons = main.querySelectorAll("[data-tab]");
    const tabSections = main.querySelectorAll("[data-tab-content]");
    const ACTIVE_CLASSES = ["bg-[#49BBBD]", "text-white"];
    const INACTIVE_CLASSES = ["bg-gray-200", "text-gray-600", "dark:bg-[#0A0A0A]", "dark:text-[#19D3E6]"];
    function showTab(tabName) {
        tabSections.forEach(section => {
            section.classList.toggle("hidden", section.dataset.tabContent !== tabName);
        });

        tabButtons.forEach(button => {
            // button.classList.toggle("btn-active", button.dataset.tab === tabName);
            const isActive = button.dataset.tab === tabName;
            ACTIVE_CLASSES.forEach(cls => button.classList.toggle(cls, isActive));
            INACTIVE_CLASSES.forEach(cls => button.classList.toggle(cls, !isActive));
        });
    }

    tabButtons.forEach(button => {
        button.addEventListener("click", () => showTab(button.dataset.tab));
    });

    showTab("about");

    renderCards(elem.courses, ".courses-teacher1", "course");
    renderCards(elem.notes, ".notes-teacher1", "note");
    renderCards(elem.projects, ".projects-techer1", "project");
    renderCards(elem.podcasts, ".podcasts-teacher1", "podcast");
    renderCards(elem.reviews, ".reviews-teacher1", "review");

    const books = Array.isArray(elem.books) ? elem.books : [];

    const bookSections = [
        main.querySelector(".books-techer1"),
        main.querySelector(".books-techer1-section2"),
        main.querySelector(".books-techer1-section3")
    ];

    const pageButtons = [
        main.querySelector(".btn-techer1-book1"),
        main.querySelector(".btn-techer1-book2"),
        main.querySelector(".btn-techer1-book3")
    ];

    const prevButton = main.querySelector(".btn-prev-book");
    const nextButton = main.querySelector(".btn-next-book");

    const pageCount = Math.min(3, Math.max(1, Math.ceil(books.length / 6)));
    let currentPage = 1;
    const activeClasses = ["bg-[#49BBBD]!", "text-white!"];

    const normalClasses = [
        "bg-white!",
        "text-slate-900!",
        "dark:bg-[#0A0A0A]!",
        "dark:text-[#f5f5f5]!",
        "cream:bg-[#F5E9DC]!",
        "cream:text-[#2C1B12]!",
    ];
    function showBooks(page) {
        currentPage = Math.max(1, Math.min(page, pageCount));

        bookSections.forEach((section, index) => {
            if (!section) return;

            section.classList.toggle("hidden", index !== currentPage - 1);

            if (index === currentPage - 1) {
                const pageBooks = books.slice(index * 6, index * 6 + 6);

                renderCards(
                    pageBooks,
                    `.books-techer1${index === 0 ? "" : index === 1 ? "-section2" : "-section3"}`,
                    "book"
                );
            }
        });

        pageButtons.forEach((button, index) => {
            if (!button) return;

            const isActive = index + 1 === currentPage;

            button.classList.toggle("hidden", index >= pageCount);
            button.classList.remove(...(isActive ? normalClasses : activeClasses));
            button.classList.add(...(isActive ? activeClasses : normalClasses));
        });
        if (prevButton) prevButton.disabled = currentPage === 1;
        if (nextButton) nextButton.disabled = currentPage === pageCount;
    }

    pageButtons.forEach((button, index) => {
        if (button) {
            button.addEventListener("click", () => showBooks(index + 1));
        }
    });

    if (prevButton) {
        prevButton.addEventListener("click", () => showBooks(currentPage - 1));
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => showBooks(currentPage + 1));
    }

    const pagination = prevButton && prevButton.parentElement;

    if (pagination) {
        pagination.classList.toggle("hidden", books.length <= 6);
    }

    showBooks(1);

};

xml5.onerror = () => {
    console.log("error");
};

xml5.send(null);