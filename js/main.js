'use strict';

const firebaseConfig = {

  apiKey: "AIzaSyAEINEVQh5wep_f1pJb7Dh9ZbQKSy5GUII",

  authDomain: "delivery-food-d4871.firebaseapp.com",

  databaseURL: "https://delivery-food-d4871-default-rtdb.europe-west1.firebasedatabase.app",

  projectId: "delivery-food-d4871",

  storageBucket: "delivery-food-d4871.firebasestorage.app",

  messagingSenderId: "448922385521",

  appId: "1:448922385521:web:524e04fe83bfc721a0afd0",

  measurementId: "G-KFWBTBXNKD"

};


firebase.initializeApp(firebaseConfig);
const database = firebase.database();

const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const cartButton = document.querySelector('#cart-button');
const modal = document.querySelector('.modal-cart');
const close = modal.querySelector('.close');
const modalBody = modal.querySelector('.modal-body');
const modalPrice = modal.querySelector('.modal-pricetag');
const buttonClearCart = modal.querySelector('.clear-cart');
const buttonOrder = modal.querySelector('.button-order');
const modalPhone = document.querySelector('.modal-phone');
const closePhone = modalPhone.querySelector('.close-phone');
const phoneForm = document.querySelector('#phoneForm');
const phoneModalBody = modalPhone.querySelector('.phone-modal-body');
const phoneModalFooter = modalPhone.querySelector('.modal-footer');
const orderPhoneInput = document.querySelector('#orderPhone');
const phonePricetag = modalPhone.querySelector('.phone-pricetag');
const buttonSendOrder = modalPhone.querySelector('.button-send-order');
const inputAddress = document.querySelector('.input-address');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const logo = document.querySelector('.logo');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = document.querySelector('.restaurant-title');
const rating = menu.querySelector('.rating');
const minPrice = menu.querySelector('.price');
const category = menu.querySelector('.category');
const inputSearch = document.querySelector('.input-search');

const RED_COLOR = '#ff0000';

let login = localStorage.getItem('gloDelivery');

const cart = JSON.parse(localStorage.getItem('gloDeliveryCart')) || [];

function saveCart() {
  localStorage.setItem('gloDeliveryCart', JSON.stringify(cart));
}

const getData = function (path) {
  return database
    .ref()
    .child(path)
    .once('value')
    .then(function (snap) {
      const data = snap.val();
      if (!data) {
        throw new Error(`Дані за шляхом "${path}" не знайдено у базі даних`);
      }
      return data;
    });
};

function toggleModal() {
  modal.classList.toggle('is-open');

  if (modal.classList.contains('is-open')) {
    disableScroll();
  } else {
    enableScroll();
  }
}

function toggleModalPhone() {
  orderPhoneInput.style.borderColor = '';
  modalPhone.classList.toggle('is-open');

  if (modalPhone.classList.contains('is-open')) {
    phonePricetag.textContent = getTotalPrice() + ' ₴';
    disableScroll();
  } else {
    enableScroll();
  }
}

function toggleModalAuth() {
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';
  logInForm.reset();
  modalAuth.classList.toggle('is-open');

  if (modalAuth.classList.contains('is-open')) {
    disableScroll();
  } else {
    enableScroll();
  }
}

function returnMain() {
  containerPromo.classList.remove('hide');
  restaurants.classList.remove('hide');
  menu.classList.add('hide');
}

function authorized() {
  console.log('Авторизован');

  function logOut() {
    login = null;
    localStorage.removeItem('gloDelivery');
    logInForm.reset();

    buttonAuth.style.display = '';
    userName.style.display = '';
    buttonOut.style.display = '';
    cartButton.style.display = '';
    userName.textContent = '';

    buttonOut.removeEventListener('click', logOut);
    checkAuth();
    returnMain();
  }

  userName.textContent = login;
  buttonAuth.style.display = 'none';
  userName.style.display = 'inline';
  buttonOut.style.display = 'flex';
  cartButton.style.display = 'flex';

  buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
  console.log('Не авторизован');

  function logIn(event) {
    event.preventDefault();

    const loginValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (loginValue && passwordValue) {
      loginInput.style.borderColor = '';
      passwordInput.style.borderColor = '';

      login = loginValue;
      localStorage.setItem('gloDelivery', login);

      toggleModalAuth();
      buttonAuth.removeEventListener('click', toggleModalAuth);
      closeAuth.removeEventListener('click', toggleModalAuth);
      logInForm.removeEventListener('submit', logIn);
      logInForm.reset();

      checkAuth();
    } else {
      loginInput.style.borderColor = loginValue ? '' : 'red';
      passwordInput.style.borderColor = passwordValue ? '' : 'red';
    }
  }

  buttonAuth.addEventListener('click', toggleModalAuth);
  closeAuth.addEventListener('click', toggleModalAuth);
  logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

function createCardRestaurant({
  image,
  kitchen,
  name,
  price,
  products,
  stars,
  time_of_delivery: timeOfDelivery,
}) {
  const card = `
    <a class="card card-restaurant" data-products="${products}" data-name="${name}" data-stars="${stars}" data-price="${price}" data-kitchen="${kitchen}">
      <img src="${image}" alt="${name}" class="card-image" />
      <div class="card-text">
        <div class="card-heading">
          <h3 class="card-title">${name}</h3>
          <span class="card-tag tag">${timeOfDelivery} хвилин</span>
        </div>
        <div class="card-info">
          <div class="rating">${stars}</div>
          <div class="price">від ${price} ₴</div>
          <div class="category">${kitchen}</div>
        </div>
      </div>
    </a>
  `;

  cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function createCardGood({ description, id, image, name, price }) {
  const card = document.createElement('div');
  card.className = 'card';

  card.insertAdjacentHTML('beforeend', `
    <img src="${image}" alt="${name}" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">${name}</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">${description}</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart" id="${id}">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price card-price-bold">${price} ₴</strong>
      </div>
    </div>
  `);

  cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
  const target = event.target;
  const restaurant = target.closest('.card-restaurant');

  if (restaurant) {
    if (login) {
      const { products, name, stars, price, kitchen } = restaurant.dataset;

      cardsMenu.textContent = '';
      containerPromo.classList.add('hide');
      restaurants.classList.add('hide');
      menu.classList.remove('hide');

      restaurantTitle.textContent = name;
      rating.textContent = stars;
      minPrice.textContent = `від ${price} ₴`;
      category.textContent = kitchen;

      getData(`products/${products}`)
        .then(function (data) {
          data.forEach(createCardGood);
        })
        .catch(console.error);
    } else {
      toggleModalAuth();
    }
  }
}

function addToCart(event) {
  const target = event.target;
  const buttonAddToCart = target.closest('.button-add-cart');

  if (buttonAddToCart) {
    if (!login) {
      toggleModalAuth();
      return;
    }

    const card = target.closest('.card');
    const title = card.querySelector('.card-title-reg').textContent;
    const cost = card.querySelector('.card-price').textContent;
    const id = buttonAddToCart.id;

    const food = cart.find(function (item) {
      return item.id === id;
    });

    if (food) {
      food.count += 1;
    } else {
      cart.push({
        id,
        title,
        cost,
        count: 1,
      });
    }

    saveCart();
  }
}

function getTotalPrice() {
  return cart.reduce(function (result, item) {
    return result + parseFloat(item.cost) * item.count;
  }, 0);
}

function renderCart() {
  modalBody.textContent = '';

  cart.forEach(function ({ id, title, cost, count }) {
    const itemCart = `
      <div class="food-row">
        <span class="food-name">${title}</span>
        <strong class="food-price">${cost}</strong>
        <div class="food-counter">
          <button class="counter-button counter-minus" data-id="${id}">-</button>
          <span class="counter">${count}</span>
          <button class="counter-button counter-plus" data-id="${id}">+</button>
        </div>
      </div>
    `;

    modalBody.insertAdjacentHTML('beforeend', itemCart);
  });

  modalPrice.textContent = getTotalPrice() + ' ₴';
}

function changeCount(event) {
  const target = event.target;

  if (target.classList.contains('counter-button')) {
    const food = cart.find(function (item) {
      return item.id === target.dataset.id;
    });

    if (target.classList.contains('counter-minus')) {
      food.count--;
      if (food.count === 0) {
        cart.splice(cart.indexOf(food), 1);
      }
    }

    if (target.classList.contains('counter-plus')) {
      food.count++;
    }

    saveCart();
    renderCart();
  }
}

function openPhoneModal() {
  if (cart.length === 0) {
    return;
  }

  modal.classList.remove('is-open');
  phoneForm.reset();
  toggleModalPhone();
}

function sendOrder(event) {
  event.preventDefault();

  if (cart.length === 0) {
    return;
  }

  const phoneValue = orderPhoneInput.value.trim();
  const phoneDigits = phoneValue.replace(/\D/g, '');

  if (phoneDigits.length < 9) {
    orderPhoneInput.style.borderColor = 'red';
    orderPhoneInput.focus();
    return;
  }

  orderPhoneInput.style.borderColor = '';
  buttonSendOrder.disabled = true;

  const orderData = {
    user: login,
    phone: phoneValue,
    address: inputAddress ? inputAddress.value.trim() : '',
    items: cart.map(function (item) {
      return { ...item };
    }),
    totalPrice: getTotalPrice(),
    createdAt: new Date().toLocaleString('uk-UA'),
  };

  database
    .ref()
    .child('orders')
    .push(orderData)
    .then(function () {
      cart.length = 0;
      saveCart();
      phoneForm.reset();

      const successMessage = document.createElement('p');
      successMessage.className = 'order-success';
      successMessage.textContent = "Дякую за замовлення! Наш менеджер з вами зв'яжеться.";

      phoneModalBody.replaceChildren(successMessage);
      phoneModalFooter.style.display = 'none';

      setTimeout(function () {
        if (modalPhone.classList.contains('is-open')) {
          toggleModalPhone();
        }
        const label = document.createElement('label');
        label.className = 'label-phone';
        label.setAttribute('for', 'orderPhone');

        const span = document.createElement('span');
        span.textContent = 'Ваш номер телефону:';

        label.append(span, orderPhoneInput);
        phoneModalBody.replaceChildren(label);
        phoneModalFooter.style.display = '';
      }, 2000);
    })
    .catch(function (error) {
      console.error('Помилка відправки замовлення:', error);
    })
    .finally(function () {
      buttonSendOrder.disabled = false;
    });
}

function init() {
  getData('partners')
    .then(function (data) {
      data.forEach(createCardRestaurant);
    })
    .catch(console.error);

  cartButton.addEventListener('click', function () {
    renderCart();
    toggleModal();
  });

  close.addEventListener('click', toggleModal);

  modal.addEventListener('click', function (event) {
    if (event.target.classList.contains('is-open')) {
      toggleModal();
    }
  });

  buttonClearCart.addEventListener('click', function () {
    cart.length = 0;
    saveCart();
    renderCart();
  });

  buttonOrder.addEventListener('click', openPhoneModal);
  closePhone.addEventListener('click', toggleModalPhone);

  modalPhone.addEventListener('click', function (event) {
    if (event.target.classList.contains('is-open')) {
      toggleModalPhone();
    }
  });

  phoneForm.addEventListener('submit', sendOrder);
  cardsMenu.addEventListener('click', addToCart);
  modalBody.addEventListener('click', changeCount);

  modalAuth.addEventListener('click', function (event) {
    if (event.target.classList.contains('is-open')) {
      toggleModalAuth();
    }
  });

  cardsRestaurants.addEventListener('click', openGoods);
  logo.addEventListener('click', returnMain);

  inputSearch.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      const value = event.target.value.trim();

      if (!value) {
        event.target.style.backgroundColor = RED_COLOR;
        event.target.value = '';
        setTimeout(function () {
          event.target.style.backgroundColor = '';
        }, 1500);
        return;
      }

      getData('partners')
        .then(function (data) {
          return data.map(function (partner) {
            return partner.products;
          });
        })
        .then(function (linksProduct) {
          cardsMenu.textContent = '';

          linksProduct.forEach(function (link) {
            getData(`products/${link}`).then(function (data) {
              const resultSearch = data.filter(function (item) {
                const name = item.name.toLowerCase();
                return name.includes(value.toLowerCase());
              });

              containerPromo.classList.add('hide');
              restaurants.classList.add('hide');
              menu.classList.remove('hide');

              restaurantTitle.textContent = 'Результат пошуку';
              rating.textContent = '';
              minPrice.textContent = '';
              category.textContent = 'різна кухня';

              resultSearch.forEach(createCardGood);
            });
          });
        })
        .catch(console.error);
    }
  });

  checkAuth();
}

init();