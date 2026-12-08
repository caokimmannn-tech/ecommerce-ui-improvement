var isCanadian = true;

function taxRate() {
  return isCanadian ? 0.05 : 0;
}

function calculateTax(amount) {
  return amount * taxRate();
}

function calculateTotal(price, quantity) {
  var amount = price * quantity;
  return amount + calculateTax(amount);
}