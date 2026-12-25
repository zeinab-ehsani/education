





const params = new URLSearchParams(location.search);
const ids = (params.get("id") || "").split(",").filter(Boolean);

const itemsBox = document.getElementById("summary-items");
const TAX = 5;
const DISCOUNT = 0; // percent

async function loadSummary() {
    if (ids.length === 0) return;

    const responses = await Promise.all(
        ids.map(id => fetch(`http://localhost:3000/allProducts/${id}`))
    );
    const courses = await Promise.all(
        responses.filter(r => r.ok).map(r => r.json())
    );

    let subtotal = 0;

    itemsBox.innerHTML = courses.map((course, i) => {
        const price = parseFloat(String(course.price).replace(/[^0-9.]/g, ""));
        subtotal += price;
        const border = i < courses.length - 1 ? "border-b border-gray-400" : "";

        return `
            <div class="flex items-center gap-3 md:gap-5 py-4 ${border}">
                <img src="${course.img}" alt="${course.title}"
                     class="w-28 h-20 md:w-40 md:h-28 rounded-2xl object-cover shrink-0">
                <div class="flex flex-col gap-1 md:gap-2">
                    <p class="text-xs md:text-base text-black">${course.title}</p>
                    <p class="text-[10px] md:text-sm text-gray-500">${course.teacher}</p>
                    <p class="text-sm md:text-2xl text-black">$${price.toFixed(2)}</p>
                </div>
            </div>
        `;
    }).join("");

    const afterDiscount = subtotal - (subtotal * DISCOUNT) / 100;
    const total = afterDiscount + TAX;

    document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("discount").textContent = `${DISCOUNT} %`;
    document.getElementById("tax").textContent = TAX;
    document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}

loadSummary();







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
    <span class="flex h-20 w-20 shrink-0 items-center justify-center rounded-[10px] bg-[#FF000099] cream:bg-[#FFFAF4] cream:text-[#6F4E37] text-[32px] font-semibold lg:h-14 lg:w-14 lg:text-2xl xl:h-16 xl:w-16 xl:text-[28px] 2xl:h-24 2xl:w-24 2xl:text-[40px]">${elem.count}%</span>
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

showMessage("Success", "Payment completed successfully.");
setTimeout(() => location.href = `courseFullView.html?id=${courseId}`, 2000);