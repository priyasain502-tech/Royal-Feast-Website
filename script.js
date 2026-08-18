// ==========================
// AOS
// ==========================

AOS.init({
    duration: 1200
});


// ==========================
// MOBILE MENU
// ==========================

function toggleMenu() {

    document.getElementById("menu").classList.toggle("show");

}


// ==========================
// COUNTER
// ==========================

let sp1 = document.getElementById("sp1");
let sp2 = document.getElementById("sp2");

let aboutDetails = document.querySelector(".about-details");

let started = false;


if (aboutDetails && sp1 && sp2) {

    let observer = new IntersectionObserver((entries) => {

        if (entries[0].isIntersecting && !started) {

            started = true;


            // First Counter

            let count1 = 0;

            let counter1 = setInterval(() => {

                count1++;

                sp1.innerHTML = count1;


                if (count1 >= 5) {

                    clearInterval(counter1);

                }

            }, 100);


            // Second Counter

            let count2 = 0;

            let counter2 = setInterval(() => {

                count2++;

                sp2.innerHTML = count2;


                if (count2 >= 18) {

                    clearInterval(counter2);

                }

            }, 100);

        }

    });


    observer.observe(aboutDetails);

}



// ==========================
// MENU DATA - INDEX.HTML
// ==========================

const menuData = [

    // ==========================
    // BREAKFAST
    // ==========================

    {
        image: "./imags/menu-data-1.jpg",
        category: "breakfast",
        name: "Paneer Momose",
        description: "Fresh paneer momos served with spicy red chutney.",
        price: 50,
        popular: true,
        aos: "fade-right"
        
    },

    {
        image: "./imags/menu-data-2.jpg",
        category: "breakfast",
        name: "Fried Eggs",
        description: "Fresh and delicious fried eggs prepared with herbs.",
        price: 100,
        popular: true,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-data-3.jpg",
        category: "breakfast",
        name: "Coffee",
        description: "Hot and refreshing coffee made with fresh milk.",
        price: 60,
        popular: true,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-cards-img/card-10.jpg",
        category: "breakfast",
        name: "Pancake",
        description: "Soft and delicious pancakes served with fresh toppings.",
        price: 90,
        popular: false,
        aos: "fade-right"
    },


    // ==========================
    // LUNCH
    // ==========================

    {
        image: "./imags/menu-data-4.jpg",
        category: "lunch",
        name: "Fruit Plate",
        description: "Fresh seasonal fruits served beautifully.",
        price: 100,
        popular: true,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-data-5.jpg",
        category: "lunch",
        name: "Sandwich",
        description: "Crispy sandwich loaded with fresh vegetables and cheese.",
        price: 80,
        popular: true,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-cards-img/card-12.avif",
        category: "lunch",
        name: "Veg Noodles",
        description: "Delicious noodles tossed with fresh vegetables.",
        price: 110,
        popular: false,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-cards-img/card-11.avif",
        category: "lunch",
        name: "Veg Burger",
        description: "Fresh vegetable burger with cheese and crispy patty.",
        price: 120,
        popular: false,
        aos: "fade-right"
    },


    // ==========================
    // DINNER
    // ==========================

    {
        image: "./imags/menu-cards-img/card-3.jpg",
        category: "dinner",
        name: "Paneer Pizza",
        description: "Cheesy paneer pizza topped with fresh vegetables.",
        price: 140,
        popular: true,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-cards-img/card-8.jpg",
        category: "dinner",
        name: "Pav Bhaji",
        description: "Buttery pav served with delicious spicy bhaji.",
        price: 100,
        popular: false,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-cards-img/card-4.avif",
        category: "dinner",
        name: "Chocolate Cake",
        description: "Soft and delicious chocolate cake topped with rich chocolate frosting.",
        price: 250,
        popular: false,
        aos: "fade-right"
    },

    {
        image: "./imags/menu-cards-img/card-9.jpg",
        category: "dinner",
        name: "Paneer Tikka",
        description: "Delicious grilled paneer tikka with fresh vegetables.",
        price: 160,
        popular: false,
        aos: "fade-right"
    }

];



// ==========================
// CONTAINERS
// ==========================

// INDEX.HTML MENU CONTAINER

const menuContainer =
    document.getElementById("menuData");


// MENU.HTML CARD CONTAINER

const menuGrid =
    document.getElementById("menuGrid");


// INDEX.HTML CATEGORY BUTTONS

const menuItems =
    document.querySelectorAll(".menu-item");



// ==========================
// INDEX.HTML MENU DISPLAY
// ==========================

function displayIndexMenu(data) {

    if (!menuContainer) return;

    const items = data.map(function (food) {

        return `

            <div class="main-food"
                 data-aos="fade-right"
                 data-aos-duration="1000">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                >

                <div class="food-content">

                    <div class="food-head">

                        <h4>
                            ${food.name}
                        </h4>

                        <h3>
                            ₹${food.price}
                        </h3>

                    </div>

                    <hr>

                    <p>
                        ${food.description}
                    </p>

                </div>

            </div>

        `;

    });

    menuContainer.innerHTML = items.join("");

    // Dynamic cards ke liye AOS refresh
    AOS.refresh();
}



// ==========================
// INDEX.HTML
// DEFAULT = 6 ITEMS
// ==========================

if (menuContainer) {


    // Default 6 popular items

    const popularItems =
        menuData
            .filter(function (food) {

                return food.popular === true;

            })
            .slice(0, 6);


    displayIndexMenu(popularItems);



    // ==========================
    // CATEGORY CLICK
    // ==========================

    menuItems.forEach(function (item) {

        item.addEventListener("click", function () {


            // Remove active

            menuItems.forEach(function (item) {

                item.classList.remove("active");

            });


            // Add active

            item.classList.add("active");


            // Get category

            const category =
                item.dataset.category;


            // Get category data

            const categoryItems =
                menuData
                    .filter(function (food) {

                        return food.category === category;

                    })
                    .slice(0, 4);


            // Show category

            displayIndexMenu(categoryItems);

        });

    });

}



// ==================================================
// MENU.HTML - 12 CARD DATA
// ==================================================

const menuPageData = [

    {
        image: "./imags/menu-cards-img/card-1.jpg",
        category: "Fast Food",
        name: "Paneer Momos",
        description: "Fresh paneer stuffed momos served with spicy red chutney.",
        price: 60,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-2.jpg",
        category: "Fast Food",
        name: "Veg Masala Maggi",
        description: "Hot and spicy veg masala Maggi prepared with fresh vegetables.",
        price: 50,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-3.jpg",
        category: "Fast Food",
        name: "Paneer Pizza",
        description: "Delicious paneer pizza topped with cheese and fresh vegetables.",
        price: 140,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-4.avif",
        category: "Dessert",
        name: "Chocolate Cake",
        description: "Soft and delicious chocolate cake with rich chocolate flavor.",
        price: 250,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-5.jpg",
        category: "South Indian",
        name: "Masala Dosa",
        description: "Crispy dosa served with delicious potato masala and chutney.",
        price: 90,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-6.jpg",
        category: "Fast Food",
        name: "Veg Noodles",
        description: "Delicious spicy noodles tossed with fresh vegetables.",
        price: 110,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-7.jpg",
        category: "Snacks",
        name: "Grilled Sandwich",
        description: "Crispy grilled sandwich loaded with fresh vegetables and cheese.",
        price: 120,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-8.jpg",
        category: "Indian Food",
        name: "Pav Bhaji",
        description: "Delicious buttery pav served with spicy vegetable bhaji.",
        price: 100,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-9.jpg",
        category: "Indian Food",
        name: "Paneer Tikka",
        description: "Delicious grilled paneer tikka with fresh vegetables.",
        price: 160,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-10.jpg",
        category: "Breakfast",
        name: "Pancake",
        description: "Soft and delicious pancakes served with fresh toppings.",
        price: 90,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-11.avif",
        category: "Fast Food",
        name: "Veg Burger",
        description: "Fresh vegetable burger with cheese and crispy patty.",
        price: 120,
        aos: "fade-up"
    },

    {
        image: "./imags/menu-cards-img/card-12.avif",
        category: "Fast Food",
        name: "Hakka Noodles",
        description: "Hot and spicy hakka noodles prepared with fresh vegetables.",
        price: 110,
        aos: "fade-up"
    }

];

// ==================================================
// MENU.HTML CARD DISPLAY
// ==================================================

function displayMenuCards(data) {

    if (!menuGrid) return;

    const cards = data.map(function (food) {

        return `

            <div class="food-card"
                 data-aos="${food.aos}"
                 data-aos-duration="1000">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                >

                <div class="food-content">

                    <span class="food-category">
                        ${food.category}
                    </span>

                    <h3>
                        ${food.name}
                    </h3>

                    <p>
                        ${food.description}
                    </p>

                    <div class="rating">

                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>{4.5}</span>

                    </div>

                    <div class="food-bottom">

                        <h4>
                            ₹${food.price}
                        </h4>

                        <button>
                            Add to Cart
                        </button>

                    </div>

                </div>

            </div>

        `;
    });

    menuGrid.innerHTML = cards.join("");

    AOS.refresh();
}



// ==================================================
// MENU.HTML
// SHOW ALL 12 CARDS
// ==================================================

if (menuGrid) {

    displayMenuCards(menuPageData);

}



// ==================================================
// RESERVATION FORM
// ==================================================

const reservationForm =
    document.getElementById("reservationForm");


if (reservationForm) {

    reservationForm.addEventListener("submit", function (e) {

        e.preventDefault();


        // ==========================
        // FORM VALUES
        // ==========================

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const date =
            document.getElementById("date").value;

        const people =
            document.getElementById("people").value;

        const request =
            document.getElementById("request").value;



        // ==========================
        // WHATSAPP NUMBER
        // ==========================

        const whatsappNumber = "917014529419";
            
        // ==========================
        // WHATSAPP MESSAGE
        // ==========================

        const message = `

🍽️ *ROYAL FEAST - TABLE RESERVATION*

👤 *Name:* ${name}

📧 *Email:* ${email}

📅 *Date:* ${date}

👥 *Number of People:* ${people}

📝 *Special Request:* ${request || "No special request"}

━━━━━━━━━━━━━━━━━━

Please confirm this reservation.

        `;

        // ==========================
        // WHATSAPP URL
        // ==========================

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;



        // ==========================
        // OPEN WHATSAPP
        // ==========================

        window.open(
            whatsappURL,
            "_blank"
        );



        // ==========================
        // RESET FORM
        // ==========================

        reservationForm.reset();

    });

}