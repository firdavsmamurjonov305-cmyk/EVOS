
document.addEventListener("DOMContentLoaded", () => {
    const translations = {
        uz: {
            loginTitle: "Shaxsiy kabinet",
            loginSubtitle: "Telefon raqamingiz bilan tizimga kiring",
            loginName: "Ismingiz",
            logout: "Chiqish",
            register: "Ro'yxatdan o'tish",
            registerSubtitle: "Yangi hisob yaratish uchun ma'lumotlarni kiriting",
            password: "Parol",
            wrongCredentials: "Telefon raqam yoki parol noto'g'ri",
            accountExists: "Bu telefon raqam ro'yxatdan o'tgan",
            cart: "Savat",
            total: "Jami:",
            checkout: "Buyurtma berish",
            emptyCart: "Savat bo'sh",
            checkoutTitle: "Buyurtma ma'lumotlari",
            fullName: "Ism va familiya",
            phone: "Telefon raqam",
            address: "Yetkazib berish manzili",
            payment: "To'lov turi",
            cash: "Naqd pul",
            card: "Karta orqali",
            comment: "Izoh (ixtiyoriy)",
            confirmOrder: "Buyurtmani tasdiqlash",
            orderAccepted: "Buyurtma qabul qilindi!",
            orderNumber: "Buyurtma raqami:",
            continueShopping: "Xaridni davom ettirish",
            branches: "Filiallar",
            vacancies: "Vakansiyalar",
            about: "Biz haqimizda",
            login: "Kirish",
            chizzi: "Chizzi Chizz",
            promotions: "Aksiyalar",
            new: "Yangiliklar",
            lavash: "Lavash",
            shaurma: "Shaurma",
            hotDog: "Xot Dog",
            salads: "Salatlar",
            forKids: "Bolalarga",
            kidsSets: "Bolalar uchun setlar",
            kidsFavorite: "Bolalar sevimlisi",
            kidsBurger: "Kids burger set",
            kidsChicken: "Kids chicken set",
            kidsPizza: "Kids pizza set",
            withToy: "O'yinchiqli",
            addToCart: "Savatga"
        },
        ru: {
            loginTitle: "Личный кабинет",
            loginSubtitle: "Войдите с помощью номера телефона",
            loginName: "Ваше имя",
            logout: "Выйти",
            register: "Регистрация",
            registerSubtitle: "Введите данные для создания нового аккаунта",
            password: "Пароль",
            wrongCredentials: "Неверный номер телефона или пароль",
            accountExists: "Этот номер уже зарегистрирован",
            cart: "Корзина",
            total: "Итого:",
            checkout: "Оформить заказ",
            emptyCart: "Корзина пуста",
            checkoutTitle: "Данные заказа",
            fullName: "Имя и фамилия",
            phone: "Номер телефона",
            address: "Адрес доставки",
            payment: "Способ оплаты",
            cash: "Наличными",
            card: "Картой",
            comment: "Комментарий (необязательно)",
            confirmOrder: "Подтвердить заказ",
            orderAccepted: "Заказ принят!",
            orderNumber: "Номер заказа:",
            continueShopping: "Продолжить покупки",
            branches: "Филиалы",
            vacancies: "Вакансии",
            about: "О нас",
            login: "Войти",
            chizzi: "Чиззи Чизз",
            promotions: "Акции",
            new: "Новинки",
            lavash: "Лаваш",
            shaurma: "Шаурма",
            hotDog: "Хот-дог",
            salads: "Салаты",
            forKids: "Для детей",
            kidsSets: "Детские сеты",
            kidsFavorite: "Любимое у детей",
            kidsBurger: "Детский бургер сет",
            kidsChicken: "Детский сет с курицей",
            kidsPizza: "Детский сет с пиццей",
            withToy: "С игрушкой",
            addToCart: "В корзину"
        },
        en: {
            loginTitle: "Personal account",
            loginSubtitle: "Sign in with your phone number",
            loginName: "Your name",
            logout: "Log out",
            register: "Sign up",
            registerSubtitle: "Enter details to create a new account",
            password: "Password",
            wrongCredentials: "Incorrect phone number or password",
            accountExists: "This phone number is already registered",
            cart: "Cart",
            total: "Total:",
            checkout: "Place order",
            emptyCart: "Cart is empty",
            checkoutTitle: "Checkout details",
            fullName: "Full name",
            phone: "Phone number",
            address: "Delivery address",
            payment: "Payment method",
            cash: "Cash",
            card: "Card",
            comment: "Comment (optional)",
            confirmOrder: "Confirm order",
            orderAccepted: "Order accepted!",
            orderNumber: "Order number:",
            continueShopping: "Continue shopping",
            branches: "Branches",
            vacancies: "Vacancies",
            about: "About us",
            login: "Log in",
            chizzi: "Chizzi Chizz",
            promotions: "Promotions",
            new: "New",
            lavash: "Lavash",
            shaurma: "Shaurma",
            hotDog: "Hot Dog",
            salads: "Salads",
            forKids: "For kids",
            kidsSets: "Kids sets",
            kidsFavorite: "Kids' favorite",
            kidsBurger: "Kids burger set",
            kidsChicken: "Kids chicken set",
            kidsPizza: "Kids pizza set",
            withToy: "With a toy",
            addToCart: "Add to cart"
        }
    };

    const langSwitcher = document.getElementById("langSwitcher");
    const langMenu = document.getElementById("langMenu");
    const langLabel = document.getElementById("langLabel");
    const langFlag = document.getElementById("langFlag");
    const languageInfo = {
        uz: ["O'zbekcha", "https://flagcdn.com/w20/uz.png"],
        ru: ["Русский", "https://flagcdn.com/w20/ru.png"],
        en: ["English", "https://flagcdn.com/w20/us.png"]
    };

    function setLanguage(lang) {
        const safeLang = translations[lang] ? lang : "uz";
        document.documentElement.lang = safeLang;
        langLabel.textContent = languageInfo[safeLang][0];
        langFlag.src = languageInfo[safeLang][1];
        langFlag.alt = safeLang.toUpperCase();

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            if (translations[safeLang][key]) {
                element.textContent = translations[safeLang][key];
            }
        });

        let storedUser = null;
        try {
            storedUser = JSON.parse(localStorage.getItem("evos-user") || "null");
        } catch {
            storedUser = null;
        }
        const loginButtonLabel = document.querySelector("#loginButton span");
        if (loginButtonLabel && storedUser) {
            loginButtonLabel.textContent = storedUser.name;
        }

        const emptyCart = document.querySelector(".cart-empty");
        if (emptyCart) {
            emptyCart.textContent = translations[safeLang].emptyCart;
        }

        localStorage.setItem("evos-language", safeLang);
        langSwitcher.classList.remove("open");
    }

    langSwitcher.addEventListener("click", event => {
        event.stopPropagation();
        langSwitcher.classList.toggle("open");
    });

    langMenu.querySelectorAll("[data-lang]").forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();
            setLanguage(button.dataset.lang);
        });
    });

    document.addEventListener("click", () => langSwitcher.classList.remove("open"));

    document.querySelectorAll("[data-scroll-kids]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            document.getElementById("kids")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    setLanguage(localStorage.getItem("evos-language") || "uz");

    const cartButton = document.getElementById("cartButton");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartClose = document.getElementById("cartClose");
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const checkoutButton = document.querySelector(".checkout-btn");
    const checkoutModal = document.getElementById("checkoutModal");
    const checkoutClose = document.getElementById("checkoutClose");
    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutFormView = document.getElementById("checkoutFormView");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const orderSuccess = document.getElementById("orderSuccess");
    const orderNumber = document.getElementById("orderNumber");
    const successClose = document.getElementById("successClose");
    const loginButton = document.getElementById("loginButton");
    const loginModal = document.getElementById("loginModal");
    const loginClose = document.getElementById("loginClose");
    const loginForm = document.getElementById("loginForm");
    const loginFormView = document.getElementById("loginFormView");
    const profileView = document.getElementById("profileView");
    const profileName = document.getElementById("profileName");
    const profilePhone = document.getElementById("profilePhone");
    const profileAvatar = document.getElementById("profileAvatar");
    const logoutButton = document.getElementById("logoutButton");
    const nameField = document.getElementById("nameField");
    const authSubtitle = document.getElementById("authSubtitle");
    const authSubmit = document.getElementById("authSubmit");
    const authError = document.getElementById("authError");
    let authMode = "login";

    let cart = [];
    try {
        cart = JSON.parse(localStorage.getItem("evos-cart") || "[]");
    } catch {
        cart = [];
    }

    function openCart() {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeCart() {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem("evos-user"));
    } catch {
        currentUser = null;
    }

    function openLogin() {
        loginModal.classList.add("open");
        loginModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        renderProfile();
    }

    function closeLogin() {
        loginModal.classList.remove("open");
        loginModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function renderProfile() {
        if (currentUser) {
            loginFormView.hidden = true;
            profileView.hidden = false;
            profileName.textContent = currentUser.name;
            profilePhone.textContent = currentUser.phone;
            profileAvatar.textContent = currentUser.name.trim().charAt(0).toUpperCase();
            loginButton.querySelector("span").textContent = currentUser.name;
        } else {
            loginFormView.hidden = false;
            profileView.hidden = true;
            const lang = document.documentElement.lang || "uz";
            loginButton.querySelector("span").textContent = translations[lang].login;
        }
    }

    function saveCart() {
        localStorage.setItem("evos-cart", JSON.stringify(cart));
    }

    function formatPrice(price) {
        return `${price.toLocaleString("ru-RU")} so'm`;
    }

    function renderCart() {
        const lang = document.documentElement.lang || "uz";
        const emptyText = translations[lang]?.emptyCart || translations.uz.emptyCart;
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        cartCount.textContent = itemCount;
        cartTotal.textContent = formatPrice(total);
        cartItems.replaceChildren();

        if (cart.length === 0) {
            const empty = document.createElement("div");
            empty.className = "cart-empty";
            empty.textContent = emptyText;
            cartItems.appendChild(empty);
            return;
        }

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "cart-item";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const details = document.createElement("div");
            const name = document.createElement("h3");
            name.className = "cart-item-name";
            name.textContent = item.name;

            const price = document.createElement("div");
            price.className = "cart-item-price";
            price.textContent = formatPrice(item.price);

            const quantity = document.createElement("div");
            quantity.className = "cart-quantity";
            const minus = document.createElement("button");
            minus.type = "button";
            minus.textContent = "−";
            minus.dataset.action = "minus";
            minus.dataset.id = item.id;
            const amount = document.createElement("span");
            amount.textContent = item.quantity;
            const plus = document.createElement("button");
            plus.type = "button";
            plus.textContent = "+";
            plus.dataset.action = "plus";
            plus.dataset.id = item.id;
            quantity.append(minus, amount, plus);
            details.append(name, price, quantity);

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "cart-remove";
            remove.textContent = "×";
            remove.dataset.action = "remove";
            remove.dataset.id = item.id;

            row.append(image, details, remove);
            cartItems.appendChild(row);
        });
    }

    document.querySelectorAll(".add-to-cart-btn").forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".product-card");
            const name = card.querySelector(".product-title").textContent.trim();
            const priceText = card.querySelector(".product-price").textContent;
            const price = Number(priceText.replace(/\D/g, ""));
            const image = card.querySelector(".product-img img")?.src || "";
            const existing = cart.find(item => item.name === name);

            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({
                    id: `${name}-${cart.length}-${Date.now()}`,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }

            saveCart();
            renderCart();
            openCart();
        });
    });

    cartItems.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const item = cart.find(entry => entry.id === button.dataset.id);
        if (!item) return;

        if (button.dataset.action === "plus") item.quantity += 1;
        if (button.dataset.action === "minus") item.quantity -= 1;
        if (button.dataset.action === "remove" || item.quantity <= 0) {
            cart = cart.filter(entry => entry.id !== item.id);
        }

        saveCart();
        renderCart();
    });

    function openCheckout() {
        if (cart.length === 0) return;

        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        checkoutTotal.textContent = formatPrice(total);
        checkoutFormView.hidden = false;
        orderSuccess.hidden = true;
        checkoutModal.classList.add("open");
        checkoutModal.setAttribute("aria-hidden", "false");
        closeCart();
        document.body.style.overflow = "hidden";
        checkoutForm.querySelector("input")?.focus();
    }

    function closeCheckout() {
        checkoutModal.classList.remove("open");
        checkoutModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    checkoutButton.addEventListener("click", openCheckout);
    checkoutClose.addEventListener("click", closeCheckout);
    successClose.addEventListener("click", closeCheckout);

    checkoutModal.addEventListener("click", event => {
        if (event.target === checkoutModal) closeCheckout();
    });

    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!checkoutForm.reportValidity()) return;

        const formData = new FormData(checkoutForm);
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const order = {
            number: `EV-${Date.now().toString().slice(-7)}`,
            customer: {
                fullName: formData.get("fullName").trim(),
                phone: formData.get("phone").trim(),
                address: formData.get("address").trim(),
                payment: formData.get("payment"),
                comment: formData.get("comment").trim()
            },
            items: cart.map(item => ({ ...item })),
            total,
            createdAt: new Date().toISOString()
        };

        localStorage.setItem("evos-last-order", JSON.stringify(order));
        orderNumber.textContent = order.number;
        checkoutFormView.hidden = true;
        orderSuccess.hidden = false;

        cart = [];
        saveCart();
        renderCart();
        checkoutForm.reset();
    });

    cartButton.addEventListener("click", openCart);
    cartClose.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);
    loginButton.addEventListener("click", openLogin);
    loginClose.addEventListener("click", closeLogin);
    loginModal.addEventListener("click", event => {
        if (event.target === loginModal) closeLogin();
    });

    document.querySelectorAll("[data-auth-mode]").forEach(tab => {
        tab.addEventListener("click", () => {
            authMode = tab.dataset.authMode;
            document.querySelectorAll("[data-auth-mode]").forEach(item => item.classList.remove("active"));
            tab.classList.add("active");
            nameField.hidden = authMode !== "register";
            nameField.querySelector("input").required = authMode === "register";
            authError.hidden = true;
            const lang = document.documentElement.lang || "uz";
            authSubtitle.textContent = authMode === "register"
                ? translations[lang].registerSubtitle
                : translations[lang].loginSubtitle;
            authSubmit.textContent = translations[lang][authMode === "register" ? "register" : "login"];
        });
    });

    loginForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!loginForm.reportValidity()) return;

        const formData = new FormData(loginForm);
        const name = formData.get("name").trim();
        const phone = formData.get("phone").trim();
        const password = formData.get("password");
        const lang = document.documentElement.lang || "uz";
        let account = null;
        try {
            account = JSON.parse(localStorage.getItem("evos-account"));
        } catch {
            account = null;
        }

        if (authMode === "register") {
            if (account && account.phone === phone) {
                authError.textContent = translations[lang].accountExists;
                authError.hidden = false;
                return;
            }
            account = { name, phone, password };
            localStorage.setItem("evos-account", JSON.stringify(account));
        } else {
            if (!account || account.phone !== phone || account.password !== password) {
                authError.textContent = translations[lang].wrongCredentials;
                authError.hidden = false;
                return;
            }
        }

        currentUser = { name: account.name, phone: account.phone };
        localStorage.setItem("evos-user", JSON.stringify(currentUser));
        loginForm.reset();
        authError.hidden = true;
        renderProfile();
    });

    logoutButton.addEventListener("click", () => {
        currentUser = null;
        localStorage.removeItem("evos-user");
        renderProfile();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCart();
            closeCheckout();
            closeLogin();
        }
    });

    renderProfile();
    renderCart();

    // Barcha bo'limlar va yon panel linklarini tanlab olamiz
    const sections = document.querySelectorAll(".menu-section");
    const navLinks = document.querySelectorAll(".category-item");

    // Ekranda qaysi qism turganini kuzatuvchi ob'ekt (IntersectionObserver)
    const observerOptions = {
        root: null,
        rootMargin: "-130px 0px -70% 0px", // Aktiv hududni sozlash
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Barcha linklardan "active" klassini olib tashlaymiz
                navLinks.forEach(link => link.classList.remove("active"));

                // Faqat ekrandagi bo'limga tegishli linkka "active" beramiz
                const activeId = entry.target.getAttribute("id");
                const activeLink = document.querySelector(`.category-item[href="#${activeId}"]`);
                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }
        });
    }, observerOptions);

    // Har bir bo'limni kuzatuvga qo'shamiz
    sections.forEach(section => {
        observer.observe(section);
    });
});
