















document.getElementById("header-placeholder").innerHTML=`


    <!-- start menu light-->
    <section class="menu-light">

        <div class="navbar bg-white justify-between w-full  px-4 md:px-8 xl:px-16 2xl:px-[120px]">
            <div class="dropdown">
                <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
                    <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h8m-8 6h16" />
                    </svg>
                </div>
                <ul tabindex="-1"
                    class="menu menu-sm dropdown-content bg-white rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li><a href="./index.html">Home</a></li>

                    <li><a href="./course.html">Courses</a></li>
                    <li><a href="./careers.html" >Careers</a></li>

                    <li><a href="./blog.html">Blog</a></li>
                    <li><a href="./about.html">About Us</a></li>
                </ul>
            </div>
            <div class="navbar-start">

                <a href=""><img src="./assets/img/course/logo.lightmenu.svg" alt=""></a>
            </div>

            <div class="navbar-center hidden lg:flex">
                <ul class="menu menu-horizontal px-1 gap-2 xl:gap-5 2xl:gap-8">
                    <li><a href="./index.html">Home</a></li>

                    <li><a href="./course.html">Courses</a></li>
                    <li><a href="./careers.html" >Careers</a></li>

                    <li><a href="./blog.html">Blog</a></li>
                    <li><a href="./about.html">About Us</a></li>
                </ul>
            </div>
           <div class="dropdown dropdown-end mx-0 lg:mx-2">
          <button tabindex="0" class="btn btn-ghost btn-circle btn-sm md:btn-md" aria-label="Change theme">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="swap-off lucide lucide-sun preview-icon  ">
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
            <li><button id="cupcake" data-set-theme="cupcake">Cupcake</button></li>
          </ul>
        </div>
            <div class="dropdown dropdown-end mx-0 lg:mx-2 ">
                <button tabindex="0" class="btn btn-ghost btn-circle btn-sm md:btn-md" aria-label="Change theme">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-globe preview-icon ">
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

                    <div class="btn btn-ghost btn-circle avatar">
                        <div class="w-10 rounded-full">
                            <img alt="Tailwind CSS Navbar component" src="./assets/img/course/linaprofile.svg" />
                        </div>
                    </div>
                    <span>lina</span>


                    <img src="./assets/img/course/chevron-down.svg" alt="" class="w-3 h-3 shrink-0">

                </div>
                <ul tabindex="-1"
                    class="menu menu-sm dropdown-content bg-[#ffffff] rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                        <a class="justify-between">
                            Profile

                        </a>
                    </li>
                    <li><a>Settings</a></li>
                    <li><a>Logout</a></li>
                </ul>
            </div>

        </div>

    </section>



    <!-- end menu light -->


`





// let pairs = [
//   ["bg-white", "bg-[#0A0A0A]"],

//   // ["bg-white", "bg-[#161A20]"],
//   ["bg-bg-blue", "bg-[#1B2A41]"],
//   ["text-dark2", "text-[#f5f5f5]"],
//   ["text-dark", "text-[#ff1493]"],

//   // ["text-dark", "text-[#f5f5f5]"],
//   ["text-[#010514]", "text-[#f5f5f5]"],
//   ["text-[#010514CC]", "text-[#f5f5f5CC]"],

//   //  ["text-white", "text-[#ff1493]"],

//   ["text-white", "text-[#161A20]"],
//   ["text-[#252641]", "text-[#f5f5f5]"],  
// ["text-[#696984]", "text-[#b8b8c8]"],   
// ["text-[#5F5F7E]", "text-[#b8b8c8]"],
// ["bg-[#252641]", "bg-[#161A20]"],
// ]


// let dark=document.querySelector("#dark")
// let header=document.querySelector("header")
// let groups = pairs.map(function (pair) {
//   return document.querySelectorAll("." + CSS.escape(pair[0]))


// })

// dark.addEventListener("click", function () {
//   document.documentElement.setAttribute("data-theme", "dark")
// //   header.style.backgroundImage="url('assets/img/img-home/header.dark3.png')"
//   pairs.forEach(function (pair, i) {
//     groups[i].forEach(el => el.classList.replace(pair[0], pair[1]))
//   })
// })

// light.addEventListener("click", function () {
//   document.documentElement.setAttribute("data-theme", "light")
// //   header.style.backgroundImage="url('assets/img/img-home/Header\ \(1\)new.svg')"
//   pairs.forEach(function (pair, i) {
//     groups[i].forEach(el => el.classList.replace(pair[1], pair[0]))
//   })
// })

const themes = ["light", "dark", "cupcake"]

// const rows = [
//   ["bg-white",          "bg-[#0A0A0A]",    "bg-[#FFF3EA]"],
//   ["bg-bg-blue",        "bg-[#1B2A41]",    "bg-[#FEE2CE]"],
//   ["bg-[#EAF4FF]",      "bg-[#1B2A41]",    "bg-[#FEE2CE]"],


// فوتر رنگ روشن
//   ["bg-[#252641]",  "bg-[#161A20]",  "bg-[#FFF3EA]"],
// فوترفیروزه ای 
// ["bg-[#252641]",  "bg-[#161A20]",  "bg-[#1B4B52]"],





//   ["text-dark2",        "text-[#f5f5f5]",  "text-dark2"],
//   ["text-dark",         "text-[#ff1493]",  "text-dark"],
//   ["text-[#010514]",    "text-[#f5f5f5]",  "text-[#010514]"],
//   ["text-[#010514CC]",  "text-[#f5f5f5CC]","text-[#010514CC]"],
//   ["text-white",        "text-[#161A20]",  "text-white"],
//   ["text-[#252641]",    "text-[#f5f5f5]",  "text-[#252641]"],
//   ["text-[#696984]",    "text-[#b8b8c8]",  "text-[#696984]"],
//   ["text-[#5F5F7E]",    "text-[#b8b8c8]",  "text-[#5F5F7E]"],
// ]
// ابی قشنگ
// const rows = [
//   ["bg-white",          "bg-[#0A0A0A]",    "bg-[#F0FAFA]"],
//   ["bg-bg-blue",        "bg-[#1B2A41]",    "bg-[#E0F7FA]"],
//   ["bg-[#EAF4FF]",      "bg-[#1B2A41]",    "bg-[#E0F7FA]"],

//   // Footer
//   ["bg-[#252641]",      "bg-[#161A20]",    "bg-[#D5F1F2]"],

//   ["text-dark2",        "text-[#f5f5f5]",  "text-dark2"],
//   ["text-dark",         "text-[#ff1493]",  "text-dark"],
//   ["text-[#010514]",    "text-[#f5f5f5]",  "text-[#010514]"],
//   ["text-[#010514CC]",  "text-[#f5f5f5CC]","text-[#010514CC]"],
//   ["text-white",        "text-[#161A20]",  "text-white"],
//   ["text-[#252641]",    "text-[#f5f5f5]",  "text-[#252641]"],
//   ["text-[#696984]",    "text-[#b8b8c8]",  "text-[#696984]"],
//   ["text-[#5F5F7E]",    "text-[#b8b8c8]",  "text-[#5F5F7E]"],
// ];

// Theme 3 - Lavender
// const rows = [
//   ["bg-white",          "bg-[#0A0A0A]",    "bg-[#F3F8F5]"],
//   ["bg-bg-blue",        "bg-[#1B2A41]",    "bg-[#E8F0EC]"],
//   ["bg-[#EAF4FF]",      "bg-[#1B2A41]",    "bg-[#E8F0EC]"],
//   ["bg-[#252641]",      "bg-[#161A20]",    "bg-[#B9D5C8]"],

//   ["text-dark2",        "text-[#f5f5f5]",  "text-[#244B43]"],
//   ["text-dark",         "text-[#ff1493]",  "text-[#386357]"],
//   ["text-[#010514]",    "text-[#f5f5f5]",  "text-[#010514]"],
//   ["text-[#010514CC]",  "text-[#f5f5f5CC]","text-[#010514CC]"],
//   ["text-white",        "bg-[#161A20]",   "text-white"],
//   ["text-[#252641]",    "text-[#f5f5f5]",  "text-[#244B43]"],
//   ["text-[#696984]",    "text-[#b8b8c8]",  "text-[#668078]"],
//   ["text-[#5F5F7E]",    "text-[#b8b8c8]",  "text-[#78918A]"],
// ];

// const rows = [
//   ["bg-white",          "bg-[#0A0A0A]",    "bg-[#F5F7FC]"],
//   ["bg-bg-blue",        "bg-[#1B2A41]",    "bg-[#E7EDFA]"],
//   ["bg-[#EAF4FF]",      "bg-[#1B2A41]",    "bg-[#C5D4F0]"],

//   // Footer
//   ["bg-[#252641]",      "bg-[#161A20]",    "bg-[#030407]"],

//   ["text-dark2",        "text-[#f5f5f5]",  "text-[#030407]"],
//   ["text-dark",         "text-[#ff1493]",  "text-[#1558C9]"],
//   ["text-[#010514]",    "text-[#f5f5f5]",  "text-[#030407]"],
//   ["text-[#010514CC]",  "text-[#f5f5f5CC]","text-[#030407CC]"],
//   ["text-white",        "text-[#161A20]",  "text-[#FFFFFF]"],
//   ["text-[#252641]",    "text-[#f5f5f5]",  "text-[#1558C9]"],
//   ["text-[#696984]",    "text-[#b8b8c8]",  "text-[#64748B]"],
//   ["text-[#5F5F7E]",    "text-[#b8b8c8]",  "text-[#8290A5]"],
// ];
// const rows = [
//   ["bg-white",          "bg-[#0A0A0A]",    "bg-[#F5E8CC]"],
//   ["bg-bg-blue",        "bg-[#1B2A41]",    "bg-[#EADBB8]"],
//   ["bg-[#EAF4FF]",      "bg-[#1B2A41]",    "bg-[#FFF7E6]"],

//   // Footer
//   ["bg-[#252641]",      "bg-[#161A20]",    "bg-[#14213D]"],

//   ["text-dark2",        "text-[#f5f5f5]",  "text-[#14213D]"],
//   ["text-dark",         "text-[#ff1493]",  "text-[#B87500]"],
//   ["text-[#010514]",    "text-[#f5f5f5]",  "text-[#030407]"],
//   ["text-[#010514CC]",  "text-[#f5f5f5CC]","text-[#030407CC]"],
//   ["text-white",        "text-[#161A20]",  "text-white"],
//   ["text-[#252641]",    "text-[#f5f5f5]",  "text-[#14213D]"],
//   ["text-[#696984]",    "text-[#b8b8c8]",  "text-[#77705F]"],
//   ["text-[#5F5F7E]",    "text-[#b8b8c8]",  "text-[#91836B]"],
// ];
const rows = [
  ["bg-white",          "bg-[#0A0A0A]",    "bg-[#F3F7F5]"],
  ["bg-bg-blue",        "bg-[#1B2A41]",    "bg-[#E3ECE8]"],
  ["bg-[#EAF4FF]",      "bg-[#1B2A41]",    "bg-[#D5E5DE]"],

  // Footer
  ["bg-[#252641]",      "bg-[#161A20]",    "bg-[#29343A]"],

  ["text-dark2",        "text-[#f5f5f5]",  "text-[#29343A]"],
  ["text-dark",         "text-[#ff1493]",  "text-[#477C69]"],
  ["text-[#010514]",    "text-[#f5f5f5]",  "text-[#29343A]"],
  ["text-[#010514CC]",  "text-[#f5f5f5CC]","text-[#29343ACC]"],
  ["text-white",        "text-[#161A20]",  "text-white"],
  ["text-[#252641]",    "text-[#f5f5f5]",  "text-[#29343A]"],
  ["text-[#696984]",    "text-[#b8b8c8]",  "text-[#718096]"],
  ["text-[#5F5F7E]",    "text-[#b8b8c8]",  "text-[#899A9D]"],
];
let current = 0

// المان‌ها یک بار و با کلاس تم روشن پیدا می‌شوند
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

// بعد از رفرش، تم ذخیره‌شده دوباره اعمال شود
setTheme(localStorage.getItem("theme") || "light")