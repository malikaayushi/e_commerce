
let quantity = 1;

let store = retrivetasks();
console.log(store);

if (store == null) {
    store = [];
} else {
    for (let i = 0; i < store.length; i++) {
        createcartItems(store[i].id)
    }
}
function createcartItems(id) {
    console.log(id)

    let filteredProduct = products.filter((product) => product.id == Number(id));
    console.log(filteredProduct)
    let myproduct = filteredProduct[0];
    console.log(myproduct)

    let qty = 1;

    for (let i = 0; i < store.length; i++) {
        if (store[i].id == id) {
            qty = store[i].quantity;
            break;
        }
    }

    cart.innerHTML += `
        <div id="${id}" class="bg-stone-100 rounded-xl shadow-md p-4 hover:shadow-xl 
        transition duration-300 flex flex-col gap-3">

            <h1 class="text-xl font-bold text-gray-1000">
                ${myproduct.title}
            </h1>

            <p class="text-gray-800 text-sm">
                ${myproduct.description}
            </p>

            <h3 class="text-lg font-semibold text-green-600">
                $${myproduct.price}
            </h3>

            <button onclick="remove(${myproduct.id})" class="bg-red-300 w-30 border rounded-[4px]">
                Remove
            </button>

            <div>

                <button onclick="decreaseqty(${id})" class="border-2 mx-2 rounded-full text-sm text-gray-800 w-5 inline">
                    -
                </button>

                <span id="qty-${id}" class="border-2 mx-1 text-sm w-30 p-2 text-gray-500 inline">
                    ${qty}
                </span>

                <button onclick="increaseqty(${id})decreaseqty(${id})" class="mx-2 rounded-full border-2 text-sm text-gray-800 w-5 inline">
                    +
                </button>

            </div>

        </div>`;
}
function increaseqty(id){
    let myitem = store.find(item => item.id == id);

    if (myitem) {
        myitem.quantity++;

        document.getElementById(`qty-${id}`).innerText = myitem.quantity;

        localStorage.setItem("cart", JSON.stringify(store));
    }
}
function decreaseqty(id){
    let myitem = store.find(item => item.id == id);

    if (myitem) {

        if (myitem.quantity > 1) {
            myitem.quantity--;

            document.getElementById(`qty-${id}`).innerText = myitem.quantity;

            localStorage.setItem("cart", JSON.stringify(store));
        }
    }
}
function addToCart(id) {

    let filteredProduct = products.filter((product) => product.id == id);
    let myproduct = filteredProduct[0];

    if (Increase(id)) return;

    cart.innerHTML += `
        <div id="${id}" class="bg-stone-100 rounded-xl shadow-md p-4 hover:shadow-xl 
        transition duration-300 flex flex-col gap-3">

            <h1 class="text-xl font-bold text-gray-1000">
                ${myproduct.title}
            </h1>

            <p class="text-gray-800 text-sm">
                ${myproduct.description}
            </p>

            <h3 class="text-lg font-semibold text-green-600">
                $${myproduct.price}
            </h3>

            <button onclick="remove(${myproduct.id})" class="bg-red-300 w-30 border rounded-[4px]">
                Remove
            </button>

            <div>

                <button onclick="decreaseqty(${id})" class="border-2 mx-2 rounded-full text-sm text-gray-800 w-5 inline">
                    -
                </button>

                <span id="qty-${id}" class="border-2 mx-1 text-sm w-30 p-2 text-gray-500 inline">
                    ${quantity}
                </span>

                <button onclick="increaseqty(${id})" class="mx-2 rounded-full border-2 text-sm text-gray-800 w-5 inline">
                    +
                </button>

            </div>

        </div>`;

    store.push({"title": myproduct.title,"id": myproduct.id,"quantity": quantity});

    localStorage.setItem("cart", JSON.stringify(store));
}

function Increase(id) {

    let cartitem = document.getElementById(id);

    if (cartitem) {

        let counter = document.getElementById(`qty-${id}`);

        let qty = Number(counter.innerText);
        qty++;

        counter.innerText = qty;

        for (let i = 0; i < store.length; i++) {
            if (store[i].id == id) {
                store[i].quantity = qty;
                break;
            }
        }

        localStorage.setItem("cart", JSON.stringify(store));

        return true;
    }

    return false;
}

function remove(id) {

    let elementToRemove = document.getElementById(id);

    console.log(id, elementToRemove);

    if (elementToRemove) {
        elementToRemove.remove();
    }

    let temp = [];

    for (let i = 0; i < store.length; i++) {

        if (store[i].id != id) {
            temp.push(store[i]);
        }

    }

    store = temp;

    localStorage.setItem("cart", JSON.stringify(store));
}

function retrivetasks() {

    let storeStr = localStorage.getItem("cart");   
    let storeArr = JSON.parse(storeStr);
    return storeArr;
}
