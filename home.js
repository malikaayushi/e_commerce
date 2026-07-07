getData(1)
let totalPages
let pageCount=1
let myPageLimit=12

let products=[]
let main=document.getElementById("main")
let home=document.getElementById("home")
let productBox=document.getElementById("productBox")
let cart=document.getElementById("cart")
let footer=document.createElement("div")
let cartbtn=document.getElementById("cartbtn")
cartbtn.addEventListener("click",()=>{
    home.style.display="none"
    cart.style.display="grid"
})
let homebtn=document.getElementById("homebtn")
homebtn.addEventListener("click",()=>{
    cart.style.display="none"
    home.style.display="grid"
})

footer.classList=" border-2 border-stone-200 shadow-md text-white rounded-[4px] px-5 bg-[rgba(30,41,59,0.8)] mb-20  mx-240 align-center w-35"
home.appendChild(footer)
let prev = document.createElement("button")
prev.innerText = "<"
prev.classList="text-[25px]"

prev.addEventListener("click", () => {
  if (pageCount == 1) return
  pageCount--
  getData(pageCount - 1 * myPageLimit)
})
let pageCountBox = document.createElement("span")
pageCountBox.innerText = "1/20";
pageCountBox.classList="text-[23px]"
let next = document.createElement("button");
next.innerText = ">";
next.classList="text-[25px]"
next.addEventListener("click", () => {
  if (totalPages == pageCount) {
    return;
  }
  getData(pageCount * myPageLimit);
  pageCount++;
});

footer.appendChild(prev);
footer.appendChild(pageCountBox);
footer.appendChild(next);

async function getData(skipValue) {
  const url = `https://dummyjson.com/products?skip=${skipValue - 1}&limit=12`;
  let response = await fetch(url, {
    method: "GET",
  });
  let result = await response.json();
  console.log(result);
  totalPages = Math.ceil(result.total / myPageLimit);
  pageCountBox.innerHTML = `  ${pageCount}/${totalPages}  `;
  products = result.products;
  console.log(products[0].images[0])
  productBox.innerHTML = "";
  products.forEach((product) => {
    productBox.innerHTML += `
        <div class="bg-stone-100 rounded-xl shadow-md p-4 hover:shadow-xl 
        transition duration-300 flex flex-col gap-3">
            <div h=50 w=50>
            <img src="${product.images[0]}" alt="${product.title}" class=" h-50  rounded-lg">
            </div>
            <h1 class="text-xl font-bold text-gray-1000">
                ${product.title}
            </h1>

            <p class="text-gray-800 text-sm">
                ${product.description}
            </p>

            <h3 class="text-lg font-semibold text-green-600">
                $${product.price}
            </h3>

            <h3 class="text-sm text-gray-500">
                Stock: ${product.stock}
            </h3>

            <button
                class="bg-yellow-400 hover:bg-red-300 px-4 py-2 rounded-lg font-semibold transition duration-200"
                onclick="addToCart(${product.id})"
            >
                Add to cart
            </button>

        </div>
        `
      
});
}
 

