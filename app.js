// MENÜ VERİLERİ
const menu = [
    {
        id: 1,
        title: "Tteokbokki",
        category: "Korea",
        price: 10.99,
        img: "https://picsum.photos/seed/tteok/300/300",
        desc: "Spicy rice cakes, serving with fish cakes and green onion.",
    },
    {
        id: 2,
        title: "Chicken Ramen",
        category: "Japan",
        price: 7.99,
        img: "https://picsum.photos/seed/ramen/300/300",
        desc: "Chicken noodle soup, serving with vegetables such as soy bean, green onion. You can ask for egg.",
    },
    {
        id: 3,
        title: "Bibimbap",
        category: "Korea",
        price: 8.99,
        img: "https://picsum.photos/seed/bibim/300/300",
        desc: "Boiling vegetables, serving with special hot sauce and egg on top.",
    },
    {
        id: 4,
        title: "Dan Dan Mian",
        category: "China",
        price: 5.99,
        img: "https://picsum.photos/seed/dandan/300/300",
        desc: "Dan dan noodle, serving with green onion and spicy sauce.",
    },
    {
        id: 5,
        title: "Yangzhou Fried Rice",
        category: "China",
        price: 12.99,
        img: "https://picsum.photos/seed/yangzhou/300/300",
        desc: "Yangzhou style fried rice, serving with bean and pickles.",
    },
    {
        id: 6,
        title: "Onigiri",
        category: "Japan",
        price: 9.99,
        img: "https://picsum.photos/seed/onigiri/300/300",
        desc: "Rice sandwich, serving with soy sauce and seaweed.",
    },
    {
        id: 7,
        title: "Jajangmyeon",
        category: "Korea",
        price: 15.99,
        img: "https://picsum.photos/seed/jajang/300/300",
        desc: "Black bean sauce noodle, serving with green onion and cucumber.",
    },
    {
        id: 8,
        title: "Ma Yi Shang Shu",
        category: "China",
        price: 12.99,
        img: "https://picsum.photos/seed/mayi/300/300",
        desc: "Hot pepper sauce noodle, serving with soy bean and onion.",
    },
    {
        id: 9,
        title: "Takoyaki",
        category: "Japan",
        price: 6.99,
        img: "https://picsum.photos/seed/takoyaki/300/300",
        desc: "Octopus balls, serving with takoyaki sauce and bonito flakes.",
    },
];

// ELEMENTLER
const sectionCenter = document.getElementById("section-center");
const btnContainer = document.getElementById("btn-container");

// SAYFA YÜKLENDİĞİNDE
document.addEventListener("DOMContentLoaded", function () {
    displayMenuItems(menu);
    displayMenuButtons();
});

// MENÜ ÖĞELERİNİ GÖSTER
function displayMenuItems(menuItems) {
    let displayMenu = menuItems
        .map(function (item) {
            return `
            <article class="menu-item">
                <img src="${item.img}" alt="${item.title}">
                <div class="item-info">
                    <div class="item-header">
                        <h4>${item.title}</h4>
                        <span class="price">$${item.price}</span>
                    </div>
                    <p class="item-text">${item.desc}</p>
                </div>
            </article>
        `;
        })
        .join("");

    sectionCenter.innerHTML = displayMenu;
}

// BUTONLARI OLUŞTUR
function displayMenuButtons() {
    // Kategorileri al (reduce ile benzersiz kategorileri bul)
    const categories = menu.reduce(
        function (values, item) {
            if (!values.includes(item.category)) {
                values.push(item.category);
            }
            return values;
        },
        ["All"]
    );

    // Butonları oluştur
    const categoryBtns = categories
        .map(function (category) {
            return `
            <button class="filter-btn ${category === "All" ? "active" : ""}" 
                    type="button" 
                    data-id="${category}">
                ${category}
            </button>
        `;
        })
        .join("");

    btnContainer.innerHTML = categoryBtns;

    // Butonlara tıklama olayı ekle
    const filterBtns = document.querySelectorAll(".filter-btn");

    filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            const category = e.currentTarget.dataset.id;

            // Aktif buton stilini güncelle
            filterBtns.forEach(function (btn) {
                btn.classList.remove("active");
            });
            e.currentTarget.classList.add("active");

            // Filtreleme
            if (category === "All") {
                displayMenuItems(menu);
            } else {
                const filteredMenu = menu.filter(function (menuItem) {
                    return menuItem.category === category;
                });
                displayMenuItems(filteredMenu);
            }
        });
    });
}