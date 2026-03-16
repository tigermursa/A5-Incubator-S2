const tabs = document.querySelectorAll(".tab");
const container = document.getElementById("shopContainer");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");

let shops = [];

// fetching data
loader.classList.remove("hidden");
fetch("https://simple-server-sepia.vercel.app/api/v1/get-all")
  .then((d) => d.json())
  .then((data) => {
    shops = data.data;
    //console.log(shops);
    renderShops("all");
    loader.classList.add("hidden");
  });

// display data
function renderShops(type) {
  container.innerHTML = "";

  let filtered = [];

  if (type === "all") {
    filtered = shops;
  }

  if (type === "open") {
    filtered = shops.filter((s) => s.status === "open");
  }
  if (type === "close") {
    filtered = shops.filter((s) => s.status === "close");
  }

  filtered.forEach((shop) => {
    let card = document.createElement("div");
    let border = shop.status === "open" ? "border-green-500" : "border-red-500";
    card.className = `border ${border} p-2 cursor-pointer`;
    card.innerHTML = `${shop.name ? shop.name : "DATA NOT FOUND"}`;

    card.onclick = function () {
      openModal(shop._id);
    };

    container.appendChild(card);
  });
}

// modal
function openModal(id) {
  fetch(`https://simple-server-sepia.vercel.app/api/v1/get-single/${id}`)
    .then((d) => d.json())
    .then((data) => {
      let shop = data.data;

      modalContent.innerHTML = `
<div class="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">

  <h2 class="text-2xl font-bold text-gray-800 mb-5 border-b pb-2">
    Shop Details
  </h2>

  <div class="space-y-4">

    <div class="flex justify-between items-center">
      <span class="font-semibold text-gray-500">Shop Name</span>
      <span class="text-gray-800 font-medium">
        ${shop.name ? shop.name : "Data painai"}
      </span>
    </div>

    <div class="flex justify-between items-center">
      <span class="font-semibold text-gray-500">Status</span>
      <span class="px-3 py-1 text-sm rounded-full font-medium ${
        shop.status === "open"
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }">
        ${shop.status ? shop.status : "Data painai"}
      </span>
    </div>

    <div>
      <span class="font-semibold text-gray-500 block mb-2">Hot Products</span>
      <div class="flex flex-wrap gap-2">
        ${
          shop.hotProducts?.length
            ? shop.hotProducts
                .map(
                  (product) =>
                    `<span class="bg-blue-100 text-blue-700 px-3 py-1 text-sm rounded-full font-medium">${product}</span>`,
                )
                .join("")
            : `<span class="text-gray-400">Data painai</span>`
        }
      </div>
    </div>

    <div class="flex justify-between items-center">
      <span class="font-semibold text-gray-500">Date</span>
      <span class="text-gray-700">
        ${shop.date ? new Date(shop.date).toLocaleString() : "Data painai"}
      </span>
    </div>

  </div>

</div>
`;

      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
}

// close modal
document.getElementById("closeModal").onclick = function () {
  modal.classList.add("hidden");
};

document.getElementById("alltab").onclick = function () {
  setActive(this);
  console.log("all tab clicked");
  renderShops("all");
};

document.getElementById("openTab").onclick = function () {
  setActive(this);
  console.log(2 + 2);
  renderShops("open");
};

document.getElementById("closeTab").onclick = function () {
  setActive(this);
  console.log("close tab clicked");
  renderShops("close");
};

const setActive = (tab) => {
  tabs.forEach((t) => {
    t.classList.remove("bg-gray-500", "text-white");
    t.classList.add("bg-white");
  });

  //   main
  tab.classList.remove("bg-white");
  tab.classList.add("bg-gray-500", "text-white");
};
