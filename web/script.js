// ===============================
// FLORIA FLOWERS - SCRIPT.JS
// ===============================


// ===============================
// DATA
// ===============================

let cart = JSON.parse(localStorage.getItem("floriaCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("floriaWishlist")) || [];

const products = document.querySelectorAll(".product-card");


// ===============================
// HELPER FUNCTIONS
// ===============================

function formatPrice(price) {
    return Number(price).toLocaleString("uz-UZ") + " so'm";
}

function saveData() {
    localStorage.setItem("floriaCart", JSON.stringify(cart));
    localStorage.setItem("floriaWishlist", JSON.stringify(wishlist));
}

function updateCounters() {
    const cartCount = document.getElementById("cartCount");
    const wishlistCount = document.getElementById("wishlistCount");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}


// ===============================
// CART
// ===============================

function addToCart(product) {
    if (!product) return;

    const name = product.dataset.name;
    const price = Number(product.dataset.price);
    const image = product.dataset.image;

    const exists = cart.find(function (item) {
        return item.name === name;
    });

    if (!exists) {

        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });

        saveData();
        updateCounters();

        showCartSuccess(product, false);

    } else {

        // Yana + bosilsa soni bittaga oshadi
        exists.quantity = Number(exists.quantity || 1) + 1;

        saveData();
        updateCounters();

        showCartSuccess(product, true);
    }
}


/* =====================================================
   PREMIUM CART SUCCESS MODAL
===================================================== */

function showCartSuccess(product, alreadyExists = false) {

    const modal = document.getElementById("cartSuccessModal");

    if (!modal) {
        console.error("cartSuccessModal topilmadi!");
        return;
    }

    const image = modal.querySelector("#successProductImage");
    const name = modal.querySelector("#successProductName");
    const price = modal.querySelector("#successProductPrice");
    const title = modal.querySelector("#successTitle");

    if (image) {
        image.src = product.dataset.image;
        image.alt = product.dataset.name;
    }

    if (name) {
        name.textContent = product.dataset.name;
    }

    if (price) {
        price.textContent =
            formatPrice(product.dataset.price);
    }

    if (title) {
        title.textContent = alreadyExists
            ? "Savatda mavjud"
            : "Savatga qo‘shildi";
    }

    modal.classList.add("show");
}


/* X tugmasi */

document.addEventListener("click", function (e) {

    const closeButton =
        e.target.closest("#closeCartSuccess");

    if (closeButton) {

        const modal =
            document.getElementById("cartSuccessModal");

        if (modal) {
            modal.classList.remove("show");
        }
    }

});


/* Modal tashqarisini bosish */

document.addEventListener("click", function (e) {

    if (e.target.id === "cartSuccessModal") {

        e.target.classList.remove("show");

    }

});


/* =====================================================
   ADD CART BUTTONS
===================================================== */

document.addEventListener("click", function (e) {

    const button = e.target.closest(".add-cart");

    if (!button) return;

    e.preventDefault();
    e.stopPropagation();

    const product =
        button.closest(".product-card");

    if (!product) return;

    addToCart(product);

});


/* Savatni ko‘rish */
const cartSuccessModal = document.getElementById("cartSuccessModal");
const successCartBtn = document.getElementById("successCartBtn");
const closeCartSuccess = document.getElementById("closeCartSuccess");
if (successCartBtn) {

    successCartBtn.addEventListener("click", function () {

        cartSuccessModal.classList.remove("show");

        renderCart();

        cartModal.classList.add("show");

    });

}

/* Modalni yopish */

if (closeCartSuccess) {

    closeCartSuccess.addEventListener(
        "click",
        function () {

            cartSuccessModal.classList.remove("show");

        }
    );

}


/* Tashqarisini bosganda yopish */

if (cartSuccessModal) {

    cartSuccessModal.addEventListener(
        "click",
        function (e) {

            if (e.target === cartSuccessModal) {

                cartSuccessModal.classList.remove("show");

            }

        }
    );

}


// Add cart buttons

document.querySelectorAll(".add-cart").forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.stopPropagation();

        const product = this.closest(".product-card");

        if (product) {
            addToCart(product);
        }

    });

});


// ===============================
// CART MODAL
// ===============================

const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderCart() {

    if (!cartItems || !cartTotal) {
        return;
    }

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-message">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Savatingiz hozircha bo'sh.</p>
            </div>
        `;

        cartTotal.textContent = "0 so'm";

        return;
    }

    let total = 0;

    cart.forEach(function (item, index) {

        // Eski mahsulotlarda quantity bo'lmasa
        // avtomatik 1 qilib oladi
        const quantity = Number(item.quantity || 1);

        const itemTotal =
            Number(item.price) * quantity;

        total += itemTotal;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>
                        ${formatPrice(item.price)}
                    </p>

                    <div class="quantity-control">

                        <button
                            class="quantity-btn quantity-minus"
                            data-index="${index}"
                        >
                            <i class="fa-solid fa-minus"></i>
                        </button>

                        <span class="quantity-number">
                            ${quantity}
                        </span>

                        <button
                            class="quantity-btn quantity-plus"
                            data-index="${index}"
                        >
                            <i class="fa-solid fa-plus"></i>
                        </button>

                    </div>

                </div>

                <div class="cart-item-right">

                    <strong>
                        ${formatPrice(itemTotal)}
                    </strong>

                    <button
                        class="remove-cart"
                        data-index="${index}"
                        aria-label="Mahsulotni o'chirish"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>
        `;
    });

    cartTotal.textContent =
        formatPrice(total);

    /* ===============================
       PLUS
    =============================== */

    document
        .querySelectorAll(".quantity-plus")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(this.dataset.index);

                    increaseQuantity(index);
                }
            );
        });


    /* ===============================
       MINUS
    =============================== */

    document
        .querySelectorAll(".quantity-minus")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(this.dataset.index);

                    decreaseQuantity(index);
                }
            );
        });


    /* ===============================
       DELETE
    =============================== */

    document
        .querySelectorAll(".remove-cart")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(this.dataset.index);

                    removeCart(index);
                }
            );
        });
}
/* ===============================
   QUANTITY +
=============================== */

function increaseQuantity(index) {

    if (
        index < 0 ||
        index >= cart.length
    ) {
        return;
    }

    cart[index].quantity =
        Number(cart[index].quantity || 1) + 1;

    saveData();
    updateCounters();
    renderCart();
}


/* ===============================
   QUANTITY -
=============================== */

function decreaseQuantity(index) {

    if (
        index < 0 ||
        index >= cart.length
    ) {
        return;
    }

    const quantity =
        Number(cart[index].quantity || 1);

    if (quantity > 1) {

        cart[index].quantity =
            quantity - 1;

    } else {

        // 1 dan keyin minus bosilsa
        // mahsulot o'chadi
        cart.splice(index, 1);
    }

    saveData();
    updateCounters();
    renderCart();
}


function removeCart(index) {

    if (index < 0 || index >= cart.length) {
        return;
    }

    cart.splice(index, 1);

    saveData();
    updateCounters();
    renderCart();
}


// Open cart

const cartBtn = document.getElementById("cartBtn");

if (cartBtn && cartModal) {

    cartBtn.addEventListener("click", function () {

        renderCart();

        cartModal.classList.add("show");

    });

}


// Close cart

const closeCart = document.getElementById("closeCart");

if (closeCart && cartModal) {

    closeCart.addEventListener("click", function () {

        cartModal.classList.remove("show");

    });

}


// ===============================
// WISHLIST
// ===============================

function toggleWishlist(product) {

    if (!product) {
        return;
    }

    const name = product.dataset.name;

    const exists = wishlist.find(function (item) {

        return item.name === name;

    });


    if (exists) {

        wishlist = wishlist.filter(function (item) {

            return item.name !== name;

        });

    } else {

        wishlist.push({

            name: product.dataset.name,
            price: Number(product.dataset.price),
            image: product.dataset.image

        });

    }


    saveData();
    updateCounters();
    updateHeartIcons();
}


function updateHeartIcons() {

    products.forEach(function (product) {

        const name = product.dataset.name;
        const heart = product.querySelector(".product-heart");

        if (!heart) {
            return;
        }

        const liked = wishlist.some(function (item) {

            return item.name === name;

        });


        if (liked) {

            heart.classList.add("liked");

            heart.innerHTML = `
                <i class="fa-solid fa-heart"></i>
            `;

        } else {

            heart.classList.remove("liked");

            heart.innerHTML = `
                <i class="fa-regular fa-heart"></i>
            `;

        }

    });

}


// Wishlist buttons

document.querySelectorAll(".product-heart").forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.stopPropagation();

        const product = this.closest(".product-card");

        if (product) {

            toggleWishlist(product);

        }

    });

});


// ===============================
// WISHLIST MODAL
// ===============================

const wishlistModal = document.getElementById("wishlistModal");
const wishlistItems = document.getElementById("wishlistItems");


function renderWishlist() {

    if (!wishlistItems) {
        return;
    }

    wishlistItems.innerHTML = "";


    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <div class="empty-message">
                <i class="fa-regular fa-heart"></i>
                <p>Hozircha tanlangan mahsulot yo'q.</p>
            </div>
        `;

        return;
    }


    wishlist.forEach(function (item) {

        wishlistItems.innerHTML += `
            <div class="wishlist-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>
                    <h4>${item.name}</h4>
                    <strong>
                        ${formatPrice(item.price)}
                    </strong>
                </div>

            </div>
        `;

    });

}


// Open wishlist

const wishlistBtn = document.getElementById("wishlistBtn");

if (wishlistBtn && wishlistModal) {

    wishlistBtn.addEventListener("click", function () {

        renderWishlist();

        wishlistModal.classList.add("show");

    });

}


// Close wishlist

const closeWishlist = document.getElementById("closeWishlist");

if (closeWishlist && wishlistModal) {

    closeWishlist.addEventListener("click", function () {

        wishlistModal.classList.remove("show");

    });

}


// ===============================
// PRODUCT MODAL
// ===============================

const productModal = document.getElementById("productModal");

let selectedProduct = null;


products.forEach(function (product) {

    product.addEventListener("click", function () {

        selectedProduct = product;


        const modalImage = document.getElementById("modalImage");
        const modalName = document.getElementById("modalName");
        const modalPrice = document.getElementById("modalPrice");
        const modalCategory = document.getElementById("modalCategory");


        if (modalImage) {

            modalImage.src = product.dataset.image;

        }


        if (modalName) {

            modalName.textContent = product.dataset.name;

        }


        if (modalPrice) {

            modalPrice.textContent =
                formatPrice(product.dataset.price);

        }


        if (modalCategory) {

            modalCategory.textContent =
                (product.dataset.category || "").toUpperCase();

        }


        if (productModal) {

            productModal.classList.add("show");

        }

    });

});


// Close product modal

const closeProduct = document.getElementById("closeProduct");

if (closeProduct && productModal) {

    closeProduct.addEventListener("click", function () {

        productModal.classList.remove("show");

    });

}


// Add product from modal to cart

const modalAddCart = document.getElementById("modalAddCart");

if (modalAddCart) {

    modalAddCart.addEventListener("click", function () {

        if (selectedProduct) {

            addToCart(selectedProduct);

            if (productModal) {

                productModal.classList.remove("show");

            }

        }

    });

}


// ===============================
// PRODUCT FILTER
// ===============================

const filterButtons = document.querySelectorAll(".filter");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        this.classList.add("active");


        const filter = this.dataset.filter;


        products.forEach(function (product) {

            const category = product.dataset.category;


            if (
                filter === "all" ||
                category === filter
            ) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

});


// ===============================
// SEARCH
// ===============================

const searchOverlay =
    document.getElementById("searchOverlay");

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const closeSearch =
    document.getElementById("closeSearch");


// Open search

if (searchBtn && searchOverlay) {

    searchBtn.addEventListener("click", function () {

        searchOverlay.classList.add("show");

        if (searchInput) {

            searchInput.focus();

        }

    });

}


// Close search

if (closeSearch && searchOverlay) {

    closeSearch.addEventListener("click", function () {

        searchOverlay.classList.remove("show");

        if (searchInput) {
            searchInput.value = "";
        }

    });

}


// Search products

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const value =
            this.value.toLowerCase().trim();


        products.forEach(function (product) {

            const name =
                (product.dataset.name || "").toLowerCase();


            if (name.includes(value)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

}


// ===============================
// MOBILE MENU
// ===============================

const menuBtn =
    document.getElementById("menuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");


if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", function () {

        mobileMenu.classList.toggle("show");

    });

}


document.querySelectorAll(".mobile-menu a").forEach(function (link) {

    link.addEventListener("click", function () {

        if (mobileMenu) {

            mobileMenu.classList.remove("show");

        }

    });

});


// ===============================
// CONTACT FORM
// ===============================

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        showMessageModal(
    "Xabar yuborildi",
    "Rahmat! Xabaringiz muvaffaqiyatli yuborildi."
);

        contactForm.reset();

    });

}


// ===============================
// CHECKOUT
// ===============================

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {

            showMessageModal(
                "Savat bo‘sh",
                "Buyurtma berish uchun avval savatga mahsulot qo‘shing.",
                "warning"
            );

            return;
        }

        showMessageModal(
            "Buyurtma berildi",
            "Buyurtmangiz muvaffaqiyatli qabul qilindi."
        );

        cart = [];

        saveData();
        updateCounters();
        renderCart();
    });
}


// ===============================
// CLOSE MODALS BY BACKGROUND
// ===============================

document.querySelectorAll(".modal").forEach(function (modal) {

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {

            modal.classList.remove("show");

        }

    });

});


// ===============================
// ESC KEY
// ===============================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        document
            .querySelectorAll(".modal.show")
            .forEach(function (modal) {

                modal.classList.remove("show");

            });


        if (searchOverlay) {

            searchOverlay.classList.remove("show");

        }

    }

});


// ===============================
// START
// ===============================

updateCounters();
updateHeartIcons();



/* ================= SHOW MORE PRODUCTS ================= */

const showMoreProducts = document.getElementById("showMoreProducts");
const productsGrid = document.getElementById("productsGrid");

if (showMoreProducts && productsGrid) {

    showMoreProducts.addEventListener("click", function () {

        const opened = productsGrid.classList.toggle("show-extra");

        if (opened) {

            this.classList.add("open");
            this.querySelector("span").textContent = "Yopish";

        } else {

            this.classList.remove("open");
            this.querySelector("span").textContent = "Barchasini ko‘rish";

            const buttonPosition =
    this.getBoundingClientRect().top +
    window.scrollY -
    500;

window.scrollTo({
    top: buttonPosition,
    behavior: "smooth"
});
        }
    });
}

/* =====================================================
   FLORIA PREMIUM INTRO
===================================================== */

const floriaIntro = document.getElementById("floriaIntro");

if (floriaIntro) {

    document.body.style.overflow = "hidden";

    setTimeout(function () {

        floriaIntro.classList.add("hide");

        document.body.style.overflow = "";

    }, 3500);

}

/* =========================================
   UNIVERSAL MESSAGE MODAL
========================================= */

const messageModal =
    document.getElementById("messageModal");

const messageModalTitle =
    document.getElementById("messageModalTitle");

const messageModalText =
    document.getElementById("messageModalText");

const messageModalIcon =
    document.getElementById("messageModalIcon");

const messageModalClose =
    document.getElementById("messageModalClose");

const messageModalBtn =
    document.getElementById("messageModalBtn");


function showMessageModal(title, text, type = "success") {

    if (!messageModal) return;

    messageModalTitle.textContent = title;
    messageModalText.textContent = text;

    if (type === "warning") {

        messageModalIcon.innerHTML =
            '<i class="fa-solid fa-bag-shopping"></i>';

    } else {

        messageModalIcon.innerHTML =
            '<i class="fa-solid fa-check"></i>';

    }

    messageModal.classList.add("show");
}


function hideMessageModal() {

    if (!messageModal) return;

    messageModal.classList.remove("show");
}


/* X */

if (messageModalClose) {

    messageModalClose.addEventListener(
        "click",
        hideMessageModal
    );

}


/* Tushunarli */

if (messageModalBtn) {

    messageModalBtn.addEventListener(
        "click",
        hideMessageModal
    );

}


/* Tashqarisini bosish */

if (messageModal) {

    messageModal.addEventListener(
        "click",
        function (e) {

            if (e.target === messageModal) {
                hideMessageModal();
            }

        }
    );

}
