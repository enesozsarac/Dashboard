function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.classList.toggle("active");
}

//Table
const categories = ["Elektronik", "Ayakkabı", "Giyim", "Ev & Yaşam", "Diğer"];

let products = [
  {
    id: 1,
    productName: "Laptop",
    price: 25000,
    stock: 5,
    category: "Elektronik",
  },
  {
    id: 2,
    productName: "Telefon",
    price: 15000,
    stock: 10,
    category: "Elektronik",
  },
  {
    id: 3,
    productName: "Kulaklık",
    price: 750,
    stock: 30,
    category: "Elektronik",
  },
];
products = JSON.parse(localStorage.getItem("products")) || products;

function renderTable() {
  const tbody = document.querySelector(".productTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  products.forEach((p, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.productName}</td>
        <td>${p.price}</td>
        <td>${p.stock}</td>
        
        <td>${p.category}</td>
        <td>
          <button class="table-btn" onclick="editProduct(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
          <button class="table-btn" onclick="deleteProduct(${index})"><i class="fa-solid fa-trash"></i></button>
          <button class="table-btn" onclick="saleProduct(${index})"><i class="fa-solid fa-cart-shopping"></i></button>
        </td>
      </tr>
    `;
  });
}

renderTable();

const isMobile = window.innerWidth < 768;

new DataTable(".productTable", {
  responsive: !isMobile,
  scrollX: isMobile,
  paging: true,
  searching: true,
  ordering: true,
  language: {
    url: "https://cdn.jsdelivr.net/gh/DataTables/Plugins/i18n/tr.json",
    paginate: {
      first: "İlk",
      last: "Son",
      next: "Sonraki",
      previous: "Önceki",
    },
  },
});

// Edit Product

function editProduct(index) {
  const product = products[index];

  Swal.fire({
    title: "Ürünü Düzenle",
    html: `
      <input id="swal-productName" class="swal2-input" placeholder="Ürün Adı" value="${
        product.productName
      }">
      <input id="swal-price" type="number" class="swal2-input" placeholder="Fiyat" value="${
        product.price
      }">
      <input id="swal-stock" type="number" class="swal2-input" placeholder="Stok" value="${
        product.stock
      }">
      <div class="prod-select"><select id="swal-category" class="swal2-input swal2-select">
        ${categories
          .map((cat) => `<option value="${cat}">${cat}</option>`)
          .join("")}
      </select>   </div>    `,
    showCancelButton: true,
    background: "#001a66",
    color: "#ffffff",
    confirmButtonColor: "#0088ff",
    cancelButtonColor: "#414040",
    confirmButtonText: "Kaydet",
    cancelButtonText: "İptal",
    preConfirm: () => {
      const productName = document.getElementById("swal-productName").value;
      const price = parseFloat(document.getElementById("swal-price").value);
      const stock = parseInt(document.getElementById("swal-stock").value);
      const category = document.getElementById("swal-category").value;

      if (
        !productName ||
        isNaN(price) ||
        isNaN(stock) ||
        !category ||
        stock < 0
      ) {
        Swal.showValidationMessage(
          "Lütfen tüm alanları doğru şekilde doldurun"
        );
        return false;
      }

      return { productName, price, stock, category };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      products[index] = {
        ...product,
        ...result.value,
      };

      localStorage.setItem("products", JSON.stringify(products));
      renderTable();

      Swal.fire({
        icon: "success",
        title: "Başarılı!",
        text: "Ürün güncellendi",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

// Delete Product
function deleteProduct(index) {
  Swal.fire({
    title: "Emin misin?",
    text: "Bu ürünü silmek istediğine emin misin?",
    icon: "warning",
    showCancelButton: true,
    background: "#001a66",
    color: "#ffffff",
    confirmButtonColor: "#0088ff",
    cancelButtonColor: "#414040",
    confirmButtonText: "Evet, sil!",
    cancelButtonText: "İptal",
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1);
      localStorage.setItem("products", JSON.stringify(products));
      renderTable();

      Swal.fire({
        icon: "success",
        title: "Silindi!",
        text: "Ürün başarıyla silindi.",
        timer: 1500,
        showConfirmButton: false,
        background: "#001a66",
        color: "#ffffff",
      });
    }
  });
}

//Add Product
function addProduct() {
  Swal.fire({
    title: "Yeni Ürün Ekle",
    html: `
      <input id="swal-productName" class="swal2-input" placeholder="Ürün Adı">
      <input id="swal-price" type="number" class="swal2-input" placeholder="Fiyat">
      <input id="swal-stock" type="number" class="swal2-input" placeholder="Stok">
      <div class="prod-select"><select id="swal-category" class="swal2-input swal2-select">
        ${categories
          .map((cat) => `<option value="${cat}">${cat}</option>`)
          .join("")}
      </select>   </div>
       `,
    showCancelButton: true,
    background: "#001a66",
    color: "#ffffff",
    confirmButtonColor: "#0088ff",
    cancelButtonColor: "#414040",
    confirmButtonText: "Ekle",
    cancelButtonText: "İptal",
    preConfirm: () => {
      const productName = document.getElementById("swal-productName").value;
      const price = parseFloat(document.getElementById("swal-price").value);
      const stock = parseInt(document.getElementById("swal-stock").value);
      const category = document.getElementById("swal-category").value;

      if (
        !productName ||
        isNaN(price) ||
        isNaN(stock) ||
        !category ||
        stock < 0
      ) {
        Swal.showValidationMessage(
          "Lütfen tüm alanları doğru şekilde doldurun"
        );
        return false;
      }

      return { productName, price, stock, category };
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        ...result.value,
      };

      products.push(newProduct);
      localStorage.setItem("products", JSON.stringify(products));
      renderTable();

      Swal.fire({
        icon: "success",
        title: "Başarılı!",
        text: "Yeni ürün eklendi",
        timer: 1500,
        showConfirmButton: false,
        background: "#001a66",
        color: "#ffffff",
      });
    }
  });
}

//Sales Product
let sales = JSON.parse(localStorage.getItem("sales")) || [];

function saleProduct(index) {
  const product = products[index];

  if (product.stock <= 0) {
    Swal.fire({
      icon: "error",
      title: "Stokta Yok!",
      text: `${product.productName} ürünü stokta kalmamış.`,
      background: "#001a66",
      color: "#ffffff",
      confirmButtonColor: "#ff0000",
    });
    return;
  }

  Swal.fire({
    title: `Satış Yap - ${product.productName}`,
    html: `
        <p>Birim Fiyat: ${product.price} TL</p>
        <p>Stok: ${product.stock}</p>
      <input id="swal-quantity" type="number" min="1" max="${product.stock}" value="1" class="swal2-input">
            <p id="swal-total">Toplam: ${product.price} TL</p>

    `,
    showCancelButton: true,
    confirmButtonText: "Satış Yap",
    cancelButtonText: "İptal",
    background: "#001a66",
    color: "#ffffff",
    confirmButtonColor: "#0088ff",
    cancelButtonColor: "#414040",
    didOpen: () => {
      const quantityInput = document.getElementById("swal-quantity");
      const totalEl = document.getElementById("swal-total");
      quantityInput.addEventListener("input", () => {
        const quantity = parseInt(quantityInput.value) || 0;
        totalEl.textContent = `Toplam: ${quantity * product.price} TL`;
      });
    },

    preConfirm: () => {
      const quantity = parseInt(document.getElementById("swal-quantity").value);
      if (isNaN(quantity) || quantity < 1 || quantity > product.stock) {
        Swal.showValidationMessage(
          `Lütfen 1 ile ${product.stock} arasında bir miktar girin`
        );
        return false;
      }
      return quantity;
    },
  }).then((result) => {
    if (result.isConfirmed) {
      const quantity = result.value;

      product.stock -= quantity;
      localStorage.setItem("products", JSON.stringify(products));
      renderTable();

      const sale = {
        id: sales.length ? sales[sales.length - 1].id + 1 : 1,
        productId: product.id,
        productName: product.productName,
        quantity: quantity,
        totalPrice: quantity * product.price,
        date: new Date().toLocaleString("tr-TR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
      };
      sales.push(sale);
      localStorage.setItem("sales", JSON.stringify(sales));
      renderSalesTable();

      Swal.fire({
        icon: "success",
        title: "Satış Başarılı!",
        text: `${product.productName} ürününden ${quantity} adet satıldı.`,
        timer: 1500,
        showConfirmButton: false,
        background: "#001a66",
        color: "#ffffff",
      });
    }
  });
}

// Sales Table

function renderSalesTable() {
  const tbody = document.querySelector(".salesTable tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  sales.forEach((sale, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${sale.id}</td>
        <td>${sale.productName}</td>
        <td>${sale.quantity}</td>
        <td>${sale.totalPrice}</td>
        <td>${sale.date}</td>
        <td>
        <button class="table-btn" onclick="editSale(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
        <button class="table-btn" onclick="deleteSale(${index})"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `;
  });
}

renderSalesTable();

new DataTable(".salesTable", {
  responsive: !isMobile,
  scrollX: isMobile,
  paging: true,
  searching: true,
  ordering: true,
  language: {
    url: "https://cdn.jsdelivr.net/gh/DataTables/Plugins/i18n/tr.json",
    paginate: {
      first: "İlk",
      last: "Son",
      next: "Sonraki",
      previous: "Önceki",
    },
  },
});

//Saled Delete
function deleteSale(index) {
  Swal.fire({
    title: "Emin misin?",
    text: "Bu ürünü silmek istediğine emin misin?",
    icon: "warning",
    showCancelButton: true,
    background: "#001a66",
    color: "#ffffff",
    confirmButtonColor: "#0088ff",
    cancelButtonColor: "#414040",
    confirmButtonText: "Evet, sil!",
    cancelButtonText: "İptal",
  }).then((result) => {
    if (result.isConfirmed) {
      sales.splice(index, 1);
      localStorage.setItem("sales", JSON.stringify(sales));
      renderSalesTable();

      Swal.fire({
        icon: "success",
        title: "Silindi!",
        text: "Ürün başarıyla silindi.",
        timer: 1500,
        showConfirmButton: false,
        background: "#001a66",
        color: "#ffffff",
      });
    }
  });
}

//Edit Sale
function editSale(index) {
  const sale = sales[index];
  if (!sale) return;

  // Ürünü productId üzerinden buluyoruz (daha güvenli)
  const product = products.find((p) => p.id === sale.productId);

  // Birim fiyat: öncelikle sale kaydından hesapla, yoksa product.price kullan
  const unitPrice =
    sale.quantity && sale.totalPrice
      ? sale.totalPrice / sale.quantity
      : product
      ? product.price
      : 0;

  Swal.fire({
    title: "Satışı Düzenle",
    html: `
      <div style="text-align:center">
        <p><strong>Ürün:</strong> ${sale.productName}</p>
        <p><strong>Birim Fiyat:</strong> ${unitPrice} ₺</p>
        <p><strong>Mevcut Satılan Adet:</strong> ${sale.quantity}</p>
        ${
          product
            ? `<p><strong>Stok (şu an):</strong> ${product.stock}</p>`
            : `<p style="color:#f5c6cb">Stok bilgisi bulunamadı</p>`
        }
        <input id="swal-edit-qty" type="number" min="1" value="${
          sale.quantity
        }" class="swal2-input" style="width:120px; margin-top:8px;">
        <p id="swal-edit-total" style="margin-top:8px">Toplam: ${(
          unitPrice * sale.quantity
        ).toFixed(2)} ₺</p>
      </div>
    `,
    showCancelButton: true,
    confirmButtonText: "Kaydet",
    cancelButtonText: "İptal",
    background: "#001a66",
    color: "#ffffff",
    confirmButtonColor: "#0088ff",
    cancelButtonColor: "#414040",
    didOpen: () => {
      const qtyInput = document.getElementById("swal-edit-qty");
      const totalEl = document.getElementById("swal-edit-total");
      qtyInput.addEventListener("input", () => {
        const q = parseInt(qtyInput.value) || 0;
        totalEl.textContent = `Toplam: ${(q * unitPrice).toFixed(2)} ₺`;
      });
    },
    preConfirm: () => {
      const newQty = parseInt(document.getElementById("swal-edit-qty").value);
      if (!newQty || newQty < 1) {
        Swal.showValidationMessage("Geçerli bir adet girin!");
        return false;
      }

      // Eğer product varsa stok kontrolü yap
      if (product) {
        // product.stock şu anki stok (daha önce yapılan satış düşüldükten sonra kalan).
        // Mevcut toplam (ilk stok) = product.stock + sale.quantity
        const available = product.stock + sale.quantity;
        if (newQty > available) {
          Swal.showValidationMessage(`Stok yetersiz. Maks ${available} adet.`);
          return false;
        }
      }

      return { newQty };
    },
  }).then((result) => {
    if (!result.isConfirmed) return;

    const newQty = result.value.newQty;

    // Stok güncelle (eğer product varsa)
    if (product) {
      // önce eski satılan miktarı iade et, sonra yeni miktarı düş
      product.stock = product.stock + sale.quantity - newQty;
      if (product.stock < 0) product.stock = 0;
      localStorage.setItem("products", JSON.stringify(products));
      renderTable(); // ürün tablosunu güncelle
    }

    // Satış kaydını güncelle
    sale.quantity = newQty;
    sale.totalPrice = parseFloat((unitPrice * newQty).toFixed(2));
    sale.date = new Date().toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // Kaydet ve tabloyu güncelle
    localStorage.setItem("sales", JSON.stringify(sales));
    renderSalesTable();

    Swal.fire({
      icon: "success",
      title: "Güncellendi!",
      text: "Satış başarıyla güncellendi.",
      timer: 1500,
      showConfirmButton: false,
      background: "#001a66",
      color: "#ffffff",
    });
  });
}


