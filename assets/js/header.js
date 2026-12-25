
document.getElementById("header-placeholder").innerHTML = `


    <!-- start menu light-->
<section class="menu-light">

    <div class="navbar bg-white w-full px-4 md:px-8 xl:px-16 2xl:px-[120px]">

        <div class="navbar-start gap-1 md:gap-3">
            <div class="dropdown">
                <div tabindex="0" role="button" class="btn btn-ghost btn-circle btn-sm md:btn-md lg:hidden">
                    <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h8m-8 6h16" />
                    </svg>
                </div>
                <ul tabindex="-1"
                    class="menu menu-sm dropdown-content bg-white rounded-box z-20 mt-3 w-52 p-2 shadow">
                    <li><a href="./index.html">Home</a></li>
                    <li><a href="./course.html">Courses</a></li>
                    <li><a href="./careers.html">Careers</a></li>
                    <li><a href="./blog.html">Blog</a></li>
                    <li><a href="./about.html">About Us</a></li>
                </ul>
            </div>

            <a href="./index.html">
                <img src="./assets/img/course/logo.lightmenu.svg" alt="TOTC" class="w-20 md:w-24 xl:w-auto">
            </a>
        </div>

        <div class="navbar-center hidden lg:flex">
            <ul class="menu menu-horizontal px-1 gap-2 xl:gap-5 2xl:gap-8">
                <li><a href="./index.html">Home</a></li>
                <li><a href="./course.html">Courses</a></li>
                <li><a href="./careers.html">Careers</a></li>
                <li><a href="./blog.html">Blog</a></li>
                <li><a href="./about.html">About Us</a></li>
            </ul>
        </div>

        <div class="navbar-end gap-1 md:gap-3">

            <div class="dropdown dropdown-end">
                <button tabindex="0" class="btn btn-ghost btn-circle btn-sm md:btn-md" aria-label="Change theme">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="swap-off lucide lucide-sun preview-icon">
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2" />
                        <path d="M12 20v2" />
                        <path d="m4.93 4.93 1.41 1.41" />
                        <path d="m17.66 17.66 1.41 1.41" />
                        <path d="M2 12h2" />
                        <path d="M20 12h2" />
                        <path d="m6.34 17.66-1.41 1.41" />
                        <path d="m19.07 4.93-1.41 1.41" />
                    </svg>
                </button>
                <ul tabindex="0"
                    class="dropdown-content menu bg-base-100 text-base-content rounded-box z-20 mt-3 w-40 p-2 shadow">
                    <li><button id="light" data-set-theme="light">Light</button></li>
                    <li><button id="dark" data-set-theme="dark">Dark</button></li>
                    <li><button id="cream" data-set-theme="cream">cream</button></li>
                </ul>
            </div>

            <div class="dropdown dropdown-end">
                <button tabindex="0" class="btn btn-ghost btn-circle btn-sm md:btn-md" aria-label="Change language">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-globe preview-icon">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                    </svg>
                </button>
                <ul tabindex="0"
                    class="dropdown-content menu bg-base-100 text-base-content rounded-box z-20 mt-3 w-40 p-2 shadow">
                    <li><button>english</button></li>
                    <li><button>فارسی</button></li>
                </ul>
            </div>

            <div class="dropdown dropdown-end">
                <div class="flex flex-row gap-1.5 items-center" tabindex="0" role="button">
                    <div class="btn btn-ghost btn-circle btn-sm md:btn-md avatar">
                        <div class="w-8 md:w-10 rounded-full">
                            <img alt="lina" src="./assets/img/course/linaprofile.svg" />
                        </div>
                    </div>
                    <span class="hidden md:inline">lina</span>
                    <img src="./assets/img/course/chevron-down.svg" alt="" class="w-3 h-3 shrink-0 dark:invert">
                </div>
                <ul tabindex="-1"
                    class="menu menu-sm dropdown-content bg-white rounded-box z-20 mt-3 w-52 p-2 shadow">
                    <li><a class="justify-between" href="./course.html">My Courses</a></li>
                    <li><a href="./membership.html">Upgrade</a></li>
                    <li><button onclick="document.getElementById('logout_modal').showModal()">Log Out</button></li>
                </ul>
            </div>

        </div>
    </div>
</section>


    <!-- end menu light -->
<dialog id="logout_modal" class="modal">
    <div class="modal-box max-w-sm text-center">

        <div class="flex justify-center mb-4">
           <div class="logout-icon bg-[#EAF4FF] text-[#1558C9] rounded-full p-4">
  <svg xmlns="http://www.w3.org/2000/svg"
         width="24" height="24"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        <polyline points="16 17 21 12 16 7"/>
        <line x1="21" y1="12" x2="9" y2="12"/>
    </svg></div>
        </div>

        <h3 class="font-bold text-xl mb-3">
            Are you sure?
        </h3>

        <p class="text-base-content/70 mb-6">
            Do you really want to log out of your account?
        </p>

        <div class="flex justify-center gap-3">

            <button class="btn btn-ghost"
                onclick="document.getElementById('logout_modal').close()">
                Cancel
            </button>

          <button class="logout-confirm btn bg-[#35aeb2] cream:bg-[#6F4E37] text-white border-none hover:opacity-90">
    Yes, Log Out
</button>
        </div>
    </div>

    <form method="dialog" class="modal-backdrop">
        <button>close</button>
    </form>
</dialog>

`







const themes = ["light", "dark", "cream"]





const rows = [
    ["bg-white", "bg-[#0A0A0A]", "bg-[#FFFAF4]"],
    ["bg-bg-blue", "bg-[#1B2A41]", "bg-[#F5E9DC]"],
    ["bg-[#EAF4FF]", "bg-[#1B2A41]", "bg-[#F5E9DC]"],

    // Footer
    ["bg-[#252641]", "bg-[#161A20]", "bg-[#2C1B12]"],

    ["text-dark2", "text-[#f5f5f5]", "text-[#2C1B12]"],
    ["text-dark", "text-[#ff1493]", "text-[#6F4E37]"],
    ["text-[#010514]", "text-[#f5f5f5]", "text-[#2C1B12]"],
    ["text-[#010514CC]", "text-[#f5f5f5CC]", "text-[#2C1B12CC]"],
    ["text-white", "text-[#161A20]", "text-[#FFFAF4]"],
    ["text-[#252641]", "text-[#f5f5f5]", "text-[#2C1B12]"],
    ["text-[#696984]", "text-[#b8b8c8]", "text-[#8A7564]"],
    ["text-[#5F5F7E]", "text-[#b8b8c8]", "text-[#8A7564]"],
    ["bg-[#9DCCFF]/20", "bg-[#1558C9]/20", "bg-[#C9B39B]/20"],
    ["bg-[#252641]", "dark:bg-[#0A0A0A]", "bg-[#6F4E37]"],
    ["bg-[#EBF5FF]", "dark:bg-[#1B2A41]", "bg-[#F5E9DC]"],
    ["bg-[#252847]", "dark:bg-[#0A0A0A]", "bg-[#2C1B12]"]

];
let current = 0

const groups = rows.map(row => document.querySelectorAll("." + CSS.escape(row[0])))

function setTheme(name) {
    const next = themes.indexOf(name)
    if (next === -1 || next === current) return

    rows.forEach((row, i) => {
        groups[i].forEach(el => el.classList.replace(row[current], row[next]))
    })

    document.documentElement.setAttribute("data-theme", name)
    current = next
    localStorage.setItem("theme", name)
}

document.querySelectorAll("[data-set-theme]").forEach(btn => {
    btn.addEventListener("click", () => setTheme(btn.dataset.setTheme))
})

setTheme(localStorage.getItem("theme") || "light")