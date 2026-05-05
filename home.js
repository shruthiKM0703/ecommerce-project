let cartIcon = document.querySelector("#cart-icon")
let cartItems = document.querySelector(".cart-items")
let cartClose = document.querySelector(".close-cart")
let cartContent = document.querySelector(".cart-content")

// OPEN / CLOSE CART
cartIcon.addEventListener("click", () => {
    cartItems.classList.add("active")
})

cartClose.addEventListener("click", () => {
    cartItems.classList.remove("active")
})

// ADD TO CART BUTTONS
let addCartButtons = document.querySelectorAll(".add-cart")

addCartButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        let productBox = event.target.closest(".product-box")
        addToCart(productBox)
    })
})

// ADD PRODUCT
function addToCart(productBox) {

    let productImgSrc = productBox.querySelector("img").src
    let productTitle = productBox.querySelector(".product-title").textContent
    let productPrice = productBox.querySelector(".price").textContent

    // CHECK DUPLICATE
    let cartTitles = document.querySelectorAll(".cart-product-title")
    for (let item of cartTitles) {
        if (item.textContent === productTitle) {
            alert("Product already added")
            return
        }
    }

    let div = document.createElement("div")
    div.classList.add("cart-box")

    div.innerHTML = `
        <img src="${productImgSrc}">
        <div class="cart-details">
            <h2 class="cart-product-title">${productTitle}</h2>
            <span class="cart-price">${productPrice}</span>
            <div class="cart-quantity">
                <button id="decrement" class="inc">-</button>
                <span class="number">1</span>
                <button id="increment" class="inc">+</button>
            </div>
        </div>
        <i class="cart-remove">🗑</i>
    `

    cartContent.append(div)

    updateTotalPrice()
    updateCartCount()
}

// HANDLE + - DELETE (WORKS FOR ALL ITEMS INCLUDING DEFAULT ONE)
cartContent.addEventListener("click", (event) => {

    let box = event.target.closest(".cart-box")
    if (!box) return

    let numEl = box.querySelector(".number")
    let qty = parseInt(numEl.textContent)

    // INCREMENT
    if (event.target.id === "increment") {
        qty++
    }

    // DECREMENT
    if (event.target.id === "decrement" && qty > 1) {
        qty--
    }

    numEl.textContent = qty

    // DELETE
    if (event.target.classList.contains("cart-remove") || event.target.closest(".cart-remove")) {
        box.remove()
    }

    updateTotalPrice()
    updateCartCount()
})

// TOTAL PRICE

function updateTotalPrice() {
    let total = 0;

    document.querySelectorAll(".cart-box").forEach((box) => {

        let priceText = box.querySelector(".cart-price").innerText;
        
        // REMOVE EVERYTHING EXCEPT NUMBERS
        let price = parseFloat(priceText.replace(/[^0-9]/g, "")) || 0;

        let qty = parseInt(box.querySelector(".number").innerText) || 0;

        total += price * qty;
    });

    document.querySelector(".total-price").innerText = "$" + total;
}

// CART COUNT
function updateCartCount() {
    let totalQty = 0

    document.querySelectorAll(".cart-box").forEach((box) => {
        totalQty += parseInt(box.querySelector(".number").textContent)
    })

    let badge = document.querySelector(".cart-count")

    if (badge) {
        badge.textContent = totalQty
        badge.style.display = totalQty > 0 ? "block" : "none"
    }
}

// RUN ON LOAD (VERY IMPORTANT)
updateTotalPrice()
updateCartCount()

// BUY NOW BUTTON
// let buyBtn = document.querySelector(".btn-buy")

// buyBtn.addEventListener("click", () => {

//     let cartItems = []

//     document.querySelectorAll(".cart-box").forEach((box) => {
//         let title = box.querySelector(".cart-product-title").innerText
//         let price = box.querySelector(".cart-price").innerText
//         let qty = box.querySelector(".number").innerText

//         cartItems.push({
//             title: title,
//             price: price,
//             quantity: qty
//         })
//     })

//     // SAVE DATA
//     localStorage.setItem("checkoutItems", JSON.stringify(cartItems))

//     // REDIRECT
//     window.location.href = "payment.html"
// })
let buyBtn = document.querySelector(".btn-buy")

if (buyBtn) {
    buyBtn.addEventListener("click", () => {

        let cartItems = []

        document.querySelectorAll(".cart-box").forEach((box) => {
            let title = box.querySelector(".cart-product-title").innerText
            let price = box.querySelector(".cart-price").innerText
            let qty = box.querySelector(".number").innerText

            cartItems.push({
                title: title,
                price: price,
                quantity: qty
            })
        })

        if (cartItems.length === 0) {
            alert("Cart is empty!")
            return
        }

        localStorage.setItem("checkoutItems", JSON.stringify(cartItems))

        window.location.href = "payment.html"
    })
}