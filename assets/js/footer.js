 document.getElementById('footer-placeholder').innerHTML = `




  <!-- start footer -->
<button id="scroll-top" aria-label="Back to top"
  class="btn btn-circle btn-sm md:btn-md 2xl:btn-lg fixed z-50
         bottom-4 right-4 md:bottom-6 md:right-6 2xl:bottom-10 2xl:right-10
         bg-[#49BBBD] hover:bg-[#7ECCCE] text-[#ffffff] border-none shadow-lg
         opacity-0 pointer-events-none transition-opacity duration-300
         dark:hover:shadow-[0_0_20px_#ff1493]">
  <svg class="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
    <path d="M18 15l-6-6-6 6" />
  </svg>
</button>



<footer
  class="w-full text-center bg-[#252641] dark:bg-[#161A20] pt-10 md:pt-14 2xl:pt-18.5 pb-6 md:pb-8 2xl:pb-10">
  <div
    class="flex flex-col justify-center text-center w-11/12 md:w-3/4 xl:w-1/2 mx-auto gap-10 md:gap-16 xl:gap-20 2xl:gap-24">

    <div class="flex flex-row justify-center items-center gap-6 md:gap-10 xl:gap-14 2xl:gap-20">
      <img class="w-20 md:w-24 2xl:w-28.5" src="./assets/img/img-home/logo-footer.svg" alt="">
      <span
        class="text-sm md:text-base xl:text-xl 2xl:text-[22px] text-white dark:text-white font-bold ps-5 md:ps-7 2xl:ps-10 border-s-2">
        <span class="lang-en tracking-wider dark:text-white">Virtual Class<br>for Zoom</span>
        <span class="lang-fa hidden text-white">کلاس مجازی<br>برای زوم</span>
      </span>
    </div>

    <div class="flex flex-col gap-3 md:gap-4 2xl:gap-5">
      <p class="text-base md:text-lg xl:text-xl 2xl:text-[26px] font-medium text-center text-[#B2B3CF] cream:text-[#FAF6F0]">
        <span class="lang-en">Subscribe to get our Newsletter</span>
        <span class="lang-fa hidden">برای دریافت خبرنامه عضو شوید</span>
      </p>
      <form class="flex email-div flex-col min-[590px]:flex-row items-center gap-3 md:gap-4 justify-center">
        <input type="email" placeholder="Your Email" class="input input-sub input-bordered border-2 w-full max-w-xs min-[590px]:w-auto h-11 md:h-12 xl:h-14 2xl:h-15 border-[#696984] text-[#696984] cream:border-[#C9B39B] cream:text-[#FAF6F0] cream:placeholder:text-[#C9B39B] text-sm md:text-base xl:text-lg 2xl:text-xl ps-5 2xl:ps-7 py-3.5 rounded-full! bg-transparent focus:border-[#49BBBD]" required>
        <button
          class="btn btn-sub w-full max-w-xs min-[590px]:w-auto h-11 md:h-12 xl:h-14 2xl:h-15 rounded-full text-sm md:text-base xl:text-xl 2xl:text-[22px] font-medium bg-[#49BBBD] hover:bg-[#7ECCCE] text-white border-none shadow-none">
          <span class="loading loading-dots loading-xl hidden"></span>

          <span class="text-sub">
            <span class="lang-en ">Subscribe</span>
            <span class="lang-fa hidden">عضویت</span>
          </span>
          <span class="text-sub-finally hidden">
            <span class="lang-en">Please wait...</span>
            <span class="lang-fa hidden">لطفاً صبر کنید</span>
          </span>
          <span class="end-sub hidden">
            <span class="lang-en">You are subscribed!</span>
            <span class="lang-fa hidden">عضو شدید!</span>
          </span>
        </button>
      </form>
    </div>

    <div class="flex flex-col gap-3 md:gap-4 2xl:gap-5">
      <div
        class="flex flex-row flex-wrap justify-center gap-y-2 text-sm md:text-base xl:text-xl 2xl:text-[22px] text-[#696984] cream:text-[#C9B39B]">
        <a class="px-3 md:px-4 2xl:px-5 border-e-2 hover:text-white transition-colors" href="./careers.html">
          <span class="lang-en">Careers</span>
          <span class="lang-fa hidden">فرصت‌های شغلی</span>
        </a>
        <a class="px-3 md:px-4 2xl:px-5 border-e-2 max-sm:border-e-0 hover:text-white transition-colors" href="#">
          <span class="lang-en">Privacy Policy</span>
          <span class="lang-fa hidden">حریم خصوصی</span>
        </a>
        <a class="px-3 md:px-4 2xl:px-5 hover:text-white transition-colors" href="#Frequently">
          <span class="lang-en">Terms &amp; Conditions</span>
          <span class="lang-fa hidden">قوانین و مقررات</span>
        </a>
      </div>
      <p class="text-sm md:text-base xl:text-xl 2xl:text-[22px] text-center text-[#696984] cream:text-[#C9B39B]">
        <span class="lang-en">© 2021 Class Technologies Inc.</span>
        <span class="lang-fa hidden">© ۲۰۲۱ تمامی حقوق محفوظ است</span>
      </p>
    </div>

  </div>
</footer>
  <!-- end footer -->
`





let btnSub = document.querySelector(".btn-sub")
let loading = document.querySelector(".loading")

let textFinally = document.querySelector(".text-sub-finally")

let inputSub = document.querySelector(".input-sub")

let textSub = document.querySelector(".text-sub")
let endSub = document.querySelector(".end-sub")
sub = true




inputSub.form.addEventListener("submit", function (e) {
  e.preventDefault()

  if (inputSub.value.trim() === "") {
    console.log("hey")

  }

  else {

    if(sub===true){


    loading.classList.remove("hidden")
    textSub.classList.add("hidden")
    textFinally.classList.remove("hidden")
    sub=false
    
    setTimeout(function () {
      endSub.classList.remove("hidden")
      textFinally.classList.add("hidden")
      loading.classList.add("hidden")

    }, 3000);
    }
else{
      console.log("heyyyy")

}






  }

})


const scrollBtn = document.getElementById("scroll-top")

window.addEventListener("scroll", function () {
  const show = window.scrollY > 400
  scrollBtn.classList.toggle("opacity-0", !show)
  scrollBtn.classList.toggle("pointer-events-none", !show)
})

scrollBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" })
})

