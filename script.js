let users =
JSON.parse(localStorage.getItem('users')) || [];

let cart =
JSON.parse(localStorage.getItem('cart')) || [];

let history =
JSON.parse(localStorage.getItem('history')) || [];



function registerUser() {

  const username =
  document.getElementById('registerUsername').value;

  const password =
  document.getElementById('registerPassword').value;

  if(username === '' || password === '') {

    alert('Isi username dan password');

    return;
  }

  users.push({
    username,
    password
  });

  localStorage.setItem(
    'users',
    JSON.stringify(users)
  );

  alert('Register berhasil 🎉');

}


function loginUser() {

  const username =
  document.getElementById('loginUsername').value;

  const password =
  document.getElementById('loginPassword').value;

  const user = users.find(
    u =>
    u.username === username &&
    u.password === password
  );

  if(user) {

    localStorage.setItem(
      'login',
      'true'
    );

    alert('Login berhasil 🍰');

  } else {

    alert('Username atau password salah');

  }

}


function addToCart(name, price) {

  cart.push({
    name,
    price
  });

  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );

  renderCart();

  alert(name + ' masuk keranjang 🛒');

}



function renderCart() {

  const cartItems =
  document.getElementById('cartItems');

  const cartTotal =
  document.getElementById('cartTotal');

  const cartCount =
  document.getElementById('cartCount');

  cartItems.innerHTML = '';

  let total = 0;

  cart.forEach((item, index) => {

    total += item.price;

    cartItems.innerHTML += `

      <div class="card p-3 mb-3">

        <h5>${item.name}</h5>

        <p>Rp ${item.price}</p>

        <button
        class="btn btn-danger"
        onclick="removeCart(${index})">

          Hapus
        </button>

      </div>

    `;

  });

  cartTotal.innerText = total;

  cartCount.innerText = cart.length;

}


function removeCart(index) {

  cart.splice(index, 1);

  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );

  renderCart();

}



function buyNow(name, price) {

  document.getElementById(
    'checkoutInfo'
  ).innerHTML = `

    <h5>${name}</h5>

    <p>Harga: Rp ${price}</p>

  `;

  const modal =
  new bootstrap.Modal(
    document.getElementById(
      'checkoutModal'
    )
  );

  modal.show();

}



function checkoutCart() {

  if(cart.length === 0) {

    alert('Keranjang kosong');

    return;
  }

  let total = cart.reduce(
    (sum, item) =>
    sum + item.price,
    0
  );

  document.getElementById(
    'checkoutInfo'
  ).innerHTML = `

    <h5>Total Belanja</h5>

    <p>Rp ${total}</p>

  `;

  const modal =
  new bootstrap.Modal(
    document.getElementById(
      'checkoutModal'
    )
  );

  modal.show();

}



function confirmOrder() {

  const customer =
  document.getElementById(
    'buyerName'
  ).value;

  const address =
  document.getElementById(
    'buyerAddress'
  ).value;

  const payment =
  document.getElementById(
    'paymentMethod'
  ).value;

  if(customer === '' || address === '') {

    alert('Lengkapi data pembeli');

    return;
  }

  const order = {

    customer,
    address,
    payment,

    date:
    new Date().toLocaleString()

  };

  history.push(order);

  localStorage.setItem(
    'history',
    JSON.stringify(history)
  );

  alert(
    'Pesanan berhasil dibuat 🍰'
  );

  cart = [];

  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );

  renderCart();

  renderHistory();
}

document.getElementById('paymentMethod')
.addEventListener('change', function () {

  const paymentInfo =
  document.getElementById('paymentInfo');

  if(this.value === 'Transfer Bank') {

    paymentInfo.innerHTML = `
      <p>
      BCA : 123456789<br>
      A/N SweetBite
      </p>
    `;

  }

  else if(this.value === 'DANA') {

    paymentInfo.innerHTML = `
      <p>
      DANA : 085783875228
      </p>
    `;

  }

  else {

    paymentInfo.innerHTML = `
      <p>
      Bayar langsung saat pesanan datang
      </p>
    `;

  }

});

function renderHistory() {

  const historyList =
  document.getElementById(
    'historyList'
  );

  historyList.innerHTML = '';

  history.forEach((item,index) => {

    historyList.innerHTML += `

  <div class="card p-3 mb-3">

    <h5>${item.customer}</h5>

    <p>${item.address}</p>

    <p>${item.payment}</p>

    <small>${item.date}</small>

    <br><br>

    <button
    class="btn btn-danger"
    onclick="deleteHistory(${index})">

      Hapus Riwayat
    </button>

  </div>

`;

  });

}


renderCart();

renderHistory();