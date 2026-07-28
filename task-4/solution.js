function add_item (cart, itemName, price, quantity) {
  if (Object.prototype.hasOwnProperty.call(cart, itemName)) {
    cart[itemName].quantity += quantity;
  } else {
    cart[itemName] = { price, quantity };
  }

  return cart;
}

function remove_item (cart, itemName) {
  if (!Object.prototype.hasOwnProperty.call(cart, itemName)) {
    return `Item not found: ${itemName}`;
  }

  delete cart[itemName];
  return `Removed: ${itemName}`;
}

function get_total (cart) {
  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return Number(total.toFixed(2));
}

function get_receipt (cart) {
  const lines = Object.entries(cart).map(([itemName, item]) => {
    const lineTotal = item.price * item.quantity;
    return `${itemName.padEnd(10)} x${String(item.quantity).padEnd(3)} $${lineTotal.toFixed(2)}`;
  });

  lines.push('--------------------');
  lines.push(`Total:        $${get_total(cart).toFixed(2)}`);
  return lines.join('\n');
}

module.exports = { add_item, remove_item, get_total, get_receipt };
