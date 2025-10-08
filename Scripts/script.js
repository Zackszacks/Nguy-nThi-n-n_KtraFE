// JS đơn giản để tính tạm tính
const price = 1034550;
const qty = document.getElementById("quantity");
const total = document.getElementById("total");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");

function updateTotal() {
    total.textContent = (price * parseInt(qty.value)).toLocaleString('vi-VN');
}

plus.onclick = () => {
    qty.value = parseInt(qty.value) + 1;
    updateTotal();
};

minus.onclick = () => {
    if (qty.value > 1) qty.value = parseInt(qty.value) - 1;
    updateTotal();
};

qty.oninput = updateTotal;
