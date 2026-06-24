/* =========================
   SASU APP.JS
========================= */

/* CART */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {

    const cartCount =
    document.getElementById("cartCount");

    if(cartCount){
        cartCount.innerText = cart.length;
    }
}

function addToCart(name, price) {

    cart.push({
        name:name,
        price:price
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert(name + " added to cart");
}

async function addToCart(
userId,
productId,
quantity
){

try{

const response =
await fetch(
`${API_URL}/cart/add`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

userId,
productId,
quantity

})

}
);

const data =
await response.json();

alert(data.message);

}
catch(error){

console.log(error);

}

}

/* =========================
   WISHLIST
========================= */

let wishlist =
JSON.parse(
localStorage.getItem("wishlist")
) || [];

function updateWishlistCount(){

    const wishlistCount =
    document.getElementById("wishlistCount");

    if(wishlistCount){
        wishlistCount.innerText =
        wishlist.length;
    }
}

function addWishlist(name){

    wishlist.push({
        name:name
    });

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    updateWishlistCount();

    alert(name + " added to wishlist");
}

/* =========================
   SEARCH
========================= */

function searchProduct(){

    const input =
    document.getElementById("searchInput");

    if(!input) return;

    let keyword =
    input.value.toLowerCase();

    if(keyword.includes("mobile")){
        window.location =
        "category.html?electronics=mobile";
    }

    else if(keyword.includes("laptop")){
        window.location =
        "category.html?electronics=laptop";
    }

    else if(keyword.includes("watch")){
        window.location =
        "category.html?electronics=watch";
    }

    else if(keyword.includes("tv")){
        window.location =
        "category.html?tv";
    }

    else if(keyword.includes("men")){
        window.location =
        "category.html?men";
    }

    else if(keyword.includes("women")){
        window.location =
        "category.html?women";
    }

    else if(keyword.includes("kids")){
        window.location =
        "category.html?kids";
    }

    else{
        alert(
        "No matching products found"
        );
    }
}

/* =========================
   CATEGORY FILTER
========================= */

function showCategory(category){

    window.location =
    "category.html?category="
    + category;
}

/* =========================
   BUY NOW
========================= */

function buyNow(price){

    let qty =
    prompt(
    "Enter Quantity",
    1
    );

    if(
        qty === null ||
        qty === ""
    ){
        return;
    }

    qty = parseInt(qty);

    if(isNaN(qty) || qty <= 0){

        alert(
        "Invalid Quantity"
        );

        return;
    }

    let total =
    price * qty;

    alert(
    "Quantity : "
    + qty +
    "\nTotal Amount : ₹"
    + total
    );
}

/* =========================
   SASU PLUS THEME
========================= */

const plusBtn =
document.getElementById("plusBtn");

if(plusBtn){

    plusBtn.addEventListener(
    "click",
    function(){

        document.body.classList.toggle(
        "plus-theme"
        );

        localStorage.setItem(
        "theme",
        document.body.classList.contains(
        "plus-theme"
        )
        ? "plus"
        : "normal"
        );
    });

}

/* LOAD SAVED THEME */

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "plus"){

    document.body.classList.add(
    "plus-theme"
    );
}

/* =========================
   NORMAL THEME BUTTON
========================= */

const themeBtn =
document.getElementById("themeBtn");

if(themeBtn){

    themeBtn.addEventListener(
    "click",
    function(){

        document.body.classList.remove(
        "plus-theme"
        );

        localStorage.setItem(
        "theme",
        "normal"
        );
    });

}
const API_URL = "http://localhost:5000/api";

/* =========================
   LOGIN
========================= */
const user =
JSON.parse(localStorage.getItem("user"));

let finalPrice = product.price;

if(user && user.sasuPlus){
    finalPrice =
    Math.round(product.price * 0.80);
}

productCard.innerHTML = `
<h3>${product.name}</h3>
<p>₹${finalPrice}</p>
`;
async function loginUser(email, password) {

    try {

        const response = await fetch(
            `${API_URL}/auth/login`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            alert("Login Successful");

            window.location =
            "index.html";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error");

    }

}
async function registerUser(
username,
email,
mobile,
password
){

try{

const response =
await fetch(
`${API_URL}/auth/register`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

username,
email,
mobile,
password

})

}
);

const data =
await response.json();

if(response.ok){

alert(
"Registration Successful"
);

window.location =
"login.html";

}
else{

alert(data.message);

}

}
catch(error){

console.log(error);

}

}

/* =========================
   LOGIN CHECK
========================= */

function loginUser(){

    let username =
    document.getElementById(
    "username"
    ).value;

    let password =
    document.getElementById(
    "password"
    ).value;

    if(
        username === "Satheesh" &&
        password === "satheesh123"
    ){

        alert(
        "Login Successful"
        );

        window.location =
        "index.html";
    }

    else{

        alert(
        "Invalid Username or Password"
        );
    }
}

/* =========================
   LOAD COUNTS
========================= */

updateCartCount();
updateWishlistCount();
async function sendSupportMessage(
name,
email,
phone,
message
){

try{

const response =
await fetch(
`${API_URL}/support/send`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name,
email,
phone,
message

})

}
);

const data =
await response.json();

alert(data.message);

}
catch(error){

console.log(error);

}

}

/* =========================
   ENTER KEY SEARCH
========================= */

const searchInput =
document.getElementById(
"searchInput"
);

if(searchInput){

    searchInput.addEventListener(
    "keypress",
    function(e){

        if(e.key === "Enter"){

            searchProduct();
        }
    });
}