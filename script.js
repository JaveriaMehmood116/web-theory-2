// DOM elements
const menuContainer = document.getElementById('menu');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const addItemForm = document.getElementById('addItemForm');

// Load menu items directly from menu.json
const menuItems = [
    {
        "name": "Caramel Macchiato",
        "price": 650,
        "description": "Freshly steamed milk with vanilla-flavored syrup, marked with espresso and caramel drizzle.",
        "image": "https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        "name": "Cold Brew Delight",
        "price": 720,
        "description": "Smooth cold brew coffee steeped for 20 hours, served over ice with a hint of vanilla.",
        "image": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        "name": "Hazelnut Mocha",
        "price": 750,
        "description": "Rich chocolate and hazelnut combined with espresso and steamed milk, topped with whipped cream.",
        "image": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        "name": "Vanilla Latte",
        "price": 620,
        "description": "Espresso combined with steamed milk and a touch of vanilla syrup for a subtly sweet flavor.",
        "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        "name": "Cinnamon Dolce",
        "price": 680,
        "description": "Sweet cinnamon and buttery brown sugar flavors combined with espresso and steamed milk.",
        "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

function loadMenuItems() {
    let items = JSON.parse(localStorage.getItem('coffeeMenuItems'));
    
    if (!items || items.length === 0) {
        items = menuItems;
        localStorage.setItem('coffeeMenuItems', JSON.stringify(items));
    }
    
    displayMenuItems(items);
}

// Display menu items
function displayMenuItems(items) {
    menuContainer.innerHTML = '';
    
    if (items.length === 0) {
        menuContainer.innerHTML = `
            <div class="col-12 empty-state">
                <i class="fas fa-coffee"></i>
                <h3>No coffee items found</h3>
                <p>Try a different search or add a new item to the menu</p>
            </div>
        `;
        return;
    }
    
    items.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="coffee-card card h-100">
                <div class="coffee-img" style="background-image: url('${item.image}')">
                    <span class="price-tag">Rs. ${item.price}</span>
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text flex-grow-1">${item.description}</p>
                    <div class="mt-auto">
                        <button class="btn btn-coffee w-100 add-to-cart-btn" data-name="${item.name}">
                            <i class="fas fa-shopping-cart me-1"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        menuContainer.appendChild(col);
    });
    
    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemName = this.getAttribute('data-name');
            alert(`Added ${itemName} to your cart!`);
        });
    });
}

// Filter menu items based on search input
function filterMenuItems() {
    const searchTerm = searchInput.value.toLowerCase();
    const items = JSON.parse(localStorage.getItem('coffeeMenuItems')) || [];
    
    if (searchTerm === '') {
        displayMenuItems(items);
        return;
    }
    
    const filteredItems = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm) || 
        item.description.toLowerCase().includes(searchTerm)
    );
    
    displayMenuItems(filteredItems);
}

// Add new item to the menu
function addMenuItem(name, price, description, image) {
    const items = JSON.parse(localStorage.getItem('coffeeMenuItems')) || [];
    
    const newItem = {
        name,
        price: parseInt(price),
        description,
        image
    };
    
    items.push(newItem);
    localStorage.setItem('coffeeMenuItems', JSON.stringify(items));
    
    displayMenuItems(items);
    
    // Reset form
    addItemForm.reset();
    
    // Show success message
    alert(`${name} has been added to the menu!`);
}

// Event listeners
searchInput.addEventListener('input', filterMenuItems);

clearSearchBtn.addEventListener('click', function() {
    searchInput.value = '';
    filterMenuItems();
});

addItemForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('itemName').value;
    const price = document.getElementById('itemPrice').value;
    const description = document.getElementById('itemDescription').value;
    const image = document.getElementById('itemImage').value;
    
    addMenuItem(name, price, description, image);
});

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadMenuItems();
});