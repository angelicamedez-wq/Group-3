(function() {
  const products = [
    { id: 'p1', name: 'Classic Croissant', category: 'bread', price: 45, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format', description: 'Buttery, flaky French croissant.' },
    { id: 'p2', name: 'Chocolate Muffin', category: 'cupcakes', price: 55, image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&auto=format', description: 'Double chocolate chip.' },
    { id: 'p3', name: 'Fruit Tartlet', category: 'cakes', price: 60, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&auto=format', description: 'Fresh berries & custard.' },
    { id: 'p4', name: 'Cinnamon Roll', category: 'bread', price: 45, image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&auto=format', description: 'With cream cheese glaze.' },
    { id: 'p5', name: 'Red Velvet Cupcake', category: 'cupcakes', price: 55, image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400&auto=format', description: 'Topped with buttercream.' },
    { id: 'p6', name: 'Macaron Set (6pcs)', category: 'cookies', price: 330, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&auto=format', description: 'Assorted French macarons.' },
    { id: 'p6', name: 'Twisted Jam-Filled Pastries', category: 'cookies', price: 35, image: 'Twisted Jam-Filled Pastries.jpg', description: 'Assorted French macarons.' },
    { id: 'p7', name: 'Jelly Cat', category: 'bread', price: 45, image: 'Jelly Cat.jpg', description: 'Sweet pastry with a soft texture.' },
    { id: 'p8', name: 'Cream Pie', category: 'cupcakes', price: 50, image: 'Cream Pie.jpg', description: 'Made with a soft crust filled with sweet custard or cream and top with whipped cream.' },
    { id: 'p9', name: 'Churro', category: 'cakes', price: 35, image: 'Churro.jpg', description: 'Fried pastry made frm dough. ' },
    { id: 'p10', name: 'Pancake', category: 'bread', price: 45, image: 'Pancake.jpg', description: 'Flat pastry made from butter and cooked on a hot pan.' },
    { id: 'p11',name: 'Chocolate Chip', category: 'cupcakes', price: 40, image: 'Chocolate Chip.jpg', description: 'Crispy or soft and has a chocolate flavor.' },
    { id: 'p12',name: 'Doughnut', category: 'cookies', price: 35, image: 'Doughnut.jpg', description: 'Topped with sugar,glaze,or chocolate.' },
    { id: 'p13',name: 'Tiramisu', category: 'cake', price: 90, image: 'Tiramisu.jpg', description: 'It is soft, creamy, and topped with cocoa powder.' },
    { id: 'p14',name: 'Croissant', category: 'bread', price: 60, image: 'Croissant.jpg', description: 'It has light and crispy texture .' },
    { id: 'p15',name: 'Butter Pandesal', category: 'bread', price: 20, image: 'Butter Pandesal.jpg', description: 'Made with butter and slightly sweet dough.' },
    { id: 'p16',name: 'Strawberry Shortcake.jpg', category: 'cake', price: 70, image: 'Strawberry Shortcake.jpg', description: 'Soft cake layared with cream and topped with fresh strawberries.' },
    { id: 'p17',name: 'Plain Doughnut', category: 'fried pastry', price: 35, image: 'Plain Doughnut.jpg', description: 'Has soft and slightly chewy texture.' },
    { id: 'p18',name: 'Cheesecake', category: 'cake', price: 85, image: 'Cheesecake.jpg', description: 'It is sweet and warm.' },
    { id: 'p19',name: 'cinnamon roll', category: 'bread', price: 40, image: 'cinnamon roll.jpg', description: 'It is sweet and warm.' },
    { id: 'p20', name: 'Mixed Berry Cream Cheese Danishes', category: 'bread', price: 90, image: 'Mixed Berry Cream Cheese Danishes.jpg', description: 'Golden danishes with cream cheese, fresh berries and icing.' },
    { id: 'p21', name: 'Berry-Filled Mini Tarts', category: 'tart', price: 60, image: 'Berry-Filled Mini Tarts.jpg', description: 'With cream, rasberries,blue berries, and powdered sugsr.' },
    { id: 'p22', name: 'Blueberry Cream Cheese Danish with Mint', category: 'bread', price: 95, image: 'Blueberry Cream Cheese Danish with Mint.jpg', description: 'with cream cheese,blue berries, mint, and powdered sugar.' },
    { id: 'p23', name: 'Raspberry-Filled Pastry Bites', category: 'cupcakes', price: 45 , image: 'Raspberry-Filled Pastry Bites.jpg', description: 'With rasberry fillig and powdered sugar.' },
    { id: 'p24', name: 'Assorted Berry Cream Cheese Pastries', category: 'cookies', price: 115, image: 'Assorted Berry Cream Cheese Pastries.jpg', description: 'with cream cheese and fresh  berries.' },
    { id: 'p25', name: 'Star-Shaped Pastry Bites', category: 'cupcakes', price: 80, image: 'Star-Shaped Pastry Bites.jpg', description: 'With dark jam and powdered sugar.' },
    { id: 'p26', name: 'Jam-Filled Pastry Twists', category: 'cakes', price: 78, image: 'Jam-Filled Pastry Twists.jpg', description: 'With berry jam and powdered sugar.' },
    { id: 'p27', name: 'Heart-Accented Jam Pastries', category: 'bread', price: 65, image: 'Heart-Accented Jam Pastries.jpg', description: 'With red jam, heart cutouts and powdered sugar.' },
    { id: 'p28', name: 'Star-Shaped Jam Pastry Wreath', category: 'cupcakes', price: 67, image: 'Star-Shaped Jam Pastry Wreath.jpg', description: 'large star/flower shape pastry with twisted dough red jam.' },
    { id: 'p29', name: 'Dark Berry Jam-Filled Pastry Bites', category: 'cookies', price: 87, image: 'Dark Berry Jam-Filled Pastry Bites.jpg', description: 'Small rectangle pastries with dark berry jam.' },
    { id: 'p30', name: 'Mixed Berry Cream Cheese Square Danishes', category: 'cookies', price: 75, image: 'Mixed Berry Cream Cheese Square Danishes.jpg', description: 'Colorful and idulgent.' },
    { id: 'p31', name: 'Assorted Pastry Platter', category: 'cupcakes', price: 98, image: 'Mixed Berry Cream Cheese Danishes.jpg', description: 'Diverse Pastries Platter.' },
    { id: 'p32', name: 'Assorted Open-Faced Toast ', category: 'cakes', price: 75, image: 'Berry-Filled Mini Tarts.jpg', description: 'Six Unique sweet/savory toast with fruit, veggies, eggs, and salmon.' },
    { id: 'p33', name: 'Gourment Open Faced Toast', category: 'bread', price: 90, image: 'Blueberry Cream Cheese Danish with Mint.jpg', description: 'Four artful toast with creative pairings.' },
    { id: 'p34', name: 'Strawberry & Avocado Toast Duo', category: 'cupcakes', price: 98, image: 'Raspberry-Filled Pastry Bites.jpg', description: 'Two contrasting toast .' },
    { id: 'p35', name: 'Blue Berry Cream Cheese Danish', category: 'cookies', price: 96, image: 'Assorted Berry Cream Cheese Pastries.jpg', description: 'Sweet, buttery, and fruity.' },
   
   
  ];

  let cart = JSON.parse(localStorage.getItem('sweetCart')) || [];

  function saveCart() {
    localStorage.setItem('sweetCart', JSON.stringify(cart));
    updateCartCount();
    if (document.getElementById('cartItemsContainer')) renderCartItems();
    if (document.getElementById('cartTotal')) updateCartTotal();
  }

  function updateCartCount() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById('cartCount').innerText = totalItems;
  }

  function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    document.getElementById('cartTotal').innerText = total;
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    alert(`${product.name} added to cart`);
  }

  function updateQuantity(productId, newQty) {
    if (newQty <= 0) {
      cart = cart.filter(item => item.id !== productId);
    } else {
      const item = cart.find(i => i.id === productId);
      if (item) item.quantity = newQty;
    }
    saveCart();
  }

  function removeItem(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
  }

  function renderMenu() {
    const container = document.getElementById('productList');
    if (!container) return;
    container.innerHTML = products.map(p => `
      <div class="product-card">
        <img src="${p.image}" class="product-img" alt="${p.name}" loading="lazy">
        <h3>${p.name}</h3>
        <p style="font-size:0.9rem; color:#6b5a4a;">${p.description}</p>
        <div class="product-price">₱${p.price}</div>
        <button class="btn btn-small add-to-cart" data-id="${p.id}">Add to cart</button>
      </div>
    `).join('');
    container.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        addToCart(btn.dataset.id);
      });
    });
  }

  function renderCartItems() {
    const container = document.getElementById('cartItemsContainer');
    if (!container) return;
    if (cart.length === 0) {
      container.innerHTML = '<p style="padding:2rem; background:var(--blush); border-radius:40px;">Your cart feels lonely — add some treats 🍪</p>';
      document.getElementById('cartTotal').innerText = '0';
      return;
    }
    container.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" class="cart-item-img" alt="${item.name}">
        <div class="cart-item-details">
          <strong>${item.name}</strong> <br>
          <span>₱${item.price} each</span>
        </div>
        <div class="cart-controls">
          <button class="decr">−</button>
          <span class="qty">${item.quantity}</span>
          <button class="incr">+</button>
          <button class="remove-item"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.cart-item').forEach(itemDiv => {
      const id = itemDiv.dataset.id;
      const qtySpan = itemDiv.querySelector('.qty');
      const decr = itemDiv.querySelector('.decr');
      const incr = itemDiv.querySelector('.incr');
      const remove = itemDiv.querySelector('.remove-item');
      const currentItem = cart.find(i => i.id === id);
      if (!currentItem) return;

      incr.addEventListener('click', () => updateQuantity(id, currentItem.quantity + 1));
      decr.addEventListener('click', () => updateQuantity(id, currentItem.quantity - 1));
      remove.addEventListener('click', () => removeItem(id));
    });
    updateCartTotal();
  }

  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('[data-section]');

  function showSection(sectionId) {
    sections.forEach(s => s.classList.remove('active-section'));
    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active-section');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      if (section === 'cart') {
        renderCartItems();
      }
      showSection(section);
    });
  });

  document.getElementById('heroMenuBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    showSection('menu');
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('deliveryDate').min = today;
    showSection('checkout');
  });

  document.getElementById('customCakeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('customName').value;
    const phone = document.getElementById('customPhone').value;
    const type = document.getElementById('cakeType').value;
    const flavor = document.getElementById('flavor').value;
    const size = document.getElementById('size').value;
    const budget = document.getElementById('budget').value;
    const design = document.getElementById('designDesc').value;
    const date = document.getElementById('customDeliveryDate').value;
    const time = document.getElementById('customDeliveryTime').value;

    const message = `🍰 Custom cake request:%0aName: ${name}%0aPhone: ${phone}%0aType: ${type}%0aFlavor: ${flavor}%0aSize: ${size}%0aBudget: ₱${budget}%0aDesign: ${design}%0aDelivery: ${date} ${time}`;
    const waLink = `https://wa.me/1234567890?text=${message}`;
    document.getElementById('customResult').innerHTML = `<a href="${waLink}" target="_blank" class="btn btn-small">📲 Click to send via WhatsApp</a>`;
  });

  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const msg = document.getElementById('contactMsg').value;
    const fullMsg = `💬 Message from ${name} (${email}):%0a${msg}`;
    const waLink = `https://wa.me/1234567890?text=${fullMsg}`;
    document.getElementById('contactResult').innerHTML = `<a href="${waLink}" target="_blank" class="btn btn-small">📲 Send via WhatsApp</a>`;
  });

  document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    if (cart.length === 0) { alert('Cart empty'); return; }

    const name = document.getElementById('checkoutName').value;
    const email = document.getElementById('checkoutEmail').value;
    const phone = document.getElementById('checkoutPhone').value;
    const address = document.getElementById('checkoutAddress').value;
    const delDate = document.getElementById('deliveryDate').value;
    const delTime = document.getElementById('deliveryTime').value;
    const notes = document.getElementById('checkoutNotes').value;

    let itemsList = '';
    cart.forEach(item => {
      itemsList += `• ${item.name} x${item.quantity} = ₱${(item.price * item.quantity).toFixed(2)}%0a`;
    });
    const total = cart.reduce((s,i) => s + i.price * i.quantity, 0).toFixed(2);
    const message = `🛍 NEW ORDER%0aName: ${name}%0aEmail: ${email}%0aPhone: ${phone}%0aAddress: ${address}%0aDelivery: ${delDate} ${delTime}%0aNotes: ${notes}%0a%0aItems:%0a${itemsList}%0aTotal: ₱${total}`;
    const waLink = `https://wa.me/1234567890?text=${message}`;
    document.getElementById('checkoutResult').innerHTML = `<a href="${waLink}" target="_blank" class="btn">✅ Confirm order on WhatsApp</a><br><p style="margin-top:1rem;">After sending, your cart will be cleared.</p>`;

    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-outline btn-small';
    clearBtn.innerText = 'Clear cart (after sending)';
    clearBtn.onclick = () => { cart = []; saveCart(); showSection('home'); document.getElementById('checkoutResult').innerHTML = ''; };
    document.getElementById('checkoutResult').appendChild(clearBtn);
  });

  renderMenu();
  updateCartCount();
  if (cart.length > 0) renderCartItems();

  const today = new Date().toISOString().split('T')[0];
  const dateFields = ['deliveryDate', 'customDeliveryDate'];
  dateFields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = today;
  });

  document.getElementById('cartNavBtn').addEventListener('click', function() {
    renderCartItems();
  });

  /* ⭐ REVIEWS SYSTEM */

let reviews = JSON.parse(localStorage.getItem("sweetReviews")) || [
{ name:"Maria", rating:5, text:"Best croissants in town!" },
{ name:"Daniel", rating:5, text:"Amazing custom cake!" },
{ name:"Angela", rating:4, text:"Great pastries and friendly staff." }
];

function saveReviews(){
localStorage.setItem("sweetReviews",JSON.stringify(reviews));
}

function renderReviews(){

const container=document.getElementById("reviewsContainer");

if(!container) return;

container.innerHTML=reviews.map(r=>`

<div class="review-card">
<div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
<p>${r.text}</p>
<div class="review-name">– ${r.name}</div>
</div>

`).join("");

}

document.getElementById("reviewForm")?.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("reviewName").value;
const rating=parseInt(document.getElementById("reviewRating").value);
const text=document.getElementById("reviewText").value;

reviews.unshift({name,rating,text});

saveReviews();
renderReviews();

this.reset();

});

renderReviews();
})();