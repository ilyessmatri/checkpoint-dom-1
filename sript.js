var plusBtns = document.getElementsByClassName("btnPlus");
var minusBtns = document.getElementsByClassName("btnMoins");
var deleteBtns = document.getElementsByClassName("btn-delete");
var likeBtns = document.getElementsByClassName("btn-like");
// var totalTag = document.getElementById("total");

// function updateTotal() {
//   var cards = document.getElementsByClassName("card");
//   var total = 0;
//   for (var i = 0; i < cards.length; i++) {
//     var price = Number(cards[i].getAttribute("data-price")) || 0;
//     var qEl = cards[i].getElementsByClassName("qte")[0];
//     var qty = Number(qEl.innerHTML) || 0;
//     total = total + price * qty;
//   }
//   if (totalTag) {
//     totalTag.innerHTML = "Total : $" + total;
//   }
// }

for (var i = 0; i < plusBtns.length; i++) {
  plusBtns[i].onclick = function () {
    var qtyEl = this.previousElementSibling;
    qtyEl.innerHTML = Number(qtyEl.innerHTML) + 1;
    TotalPrice();
  };
}

for (var j = 0; j < minusBtns.length; j++) {
  minusBtns[j].onclick = function () {
    var qtyEl = this.nextElementSibling;
    var current = Number(qtyEl.innerHTML) || 0;
    if (current > 0) {
      qtyEl.innerHTML = current - 1;
      TotalPrice();
    }
  };
}

for (var k = 0; k < deleteBtns.length; k++) {
  deleteBtns[k].onclick = function () {
    var node = this;
    while (
      node &&
      node.className.indexOf &&
      node.className.indexOf("card") === -1
    ) {
      node = node.parentNode;
    }
    if (node && node.parentNode) {
      node.parentNode.removeChild(node);
    }
    TotalPrice();
  };
}

for (var m = 0; m < likeBtns.length; m++) {
  likeBtns[m].onclick = function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  };
}

// updateTotal();

function TotalPrice() {
  var price = document.querySelectorAll(".price");
  var qte = document.querySelectorAll(".qte");
  var total = document.querySelector("#total");
  var sum = 0;
  for (let i = 0; i < price.length; i++) {
    sum += price[i].innerText * qte[i].innerText;
  }

  total.innerText = sum;
}
