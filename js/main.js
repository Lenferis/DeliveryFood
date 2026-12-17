'use strict';

const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const buttonCart = document.querySelector('.button-cart');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const logo = document.querySelector('.logo');
const cardsMenu = document.querySelector('.cards-menu');

let login = localStorage.getItem('gloDelivery');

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

function authorized() {
  console.log('Авторизован');

  function logOut() {
    login = null;
    localStorage.removeItem('gloDelivery');
    logInForm.reset();

    buttonAuth.style.display = '';
    userName.style.display = '';
    buttonOut.style.display = '';
    buttonCart.style.display = '';
    userName.textContent = '';

    buttonOut.removeEventListener('click', logOut);
    checkAuth();
  }

  userName.textContent = login;
  buttonAuth.style.display = 'none';
  userName.style.display = 'inline';
  buttonOut.style.display = 'flex';

  if (!menu.classList.contains('hide')) {
    buttonCart.style.display = 'flex';
  }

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

function createCardRestaurant() {
  const card = `
    <a class="card card-restaurant">
      <img src="img/pizza-plus/preview.jpg" alt="image" class="card-image" />
      <div class="card-text">
        <div class="card-heading">
          <h3 class="card-title">Піца плюс</h3>
          <span class="card-tag tag">50 хвилин</span>
        </div>
        <div class="card-info">
          <div class="rating">4.5</div>
          <div class="price">від 200 ₴</div>
          <div class="category">Піца</div>
        </div>
      </div>
    </a>
  `;

  cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function createCardGood() {
  const card = document.createElement('div');
  card.className = 'card';

  card.insertAdjacentHTML('beforeend', `
    <img src="img/pizza-plus/pizza-classic.jpg" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">Піца Класика</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold">510 ₴</strong>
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
      cardsMenu.textContent = '';
      containerPromo.classList.add('hide');
      restaurants.classList.add('hide');
      menu.classList.remove('hide');
      buttonCart.style.display = 'flex';

      createCardGood();
      createCardGood();
      createCardGood();
    } else {
      toggleModalAuth();
    }
  }
}

modalAuth.addEventListener('click', function (event) {
  if (event.target.classList.contains('is-open')) {
    toggleModalAuth();
  }
});

cardsRestaurants.addEventListener('click', openGoods);

logo.addEventListener('click', function () {
  containerPromo.classList.remove('hide');
  restaurants.classList.remove('hide');
  menu.classList.add('hide');
  buttonCart.style.display = '';
});

checkAuth();

createCardRestaurant();
createCardRestaurant();
createCardRestaurant();