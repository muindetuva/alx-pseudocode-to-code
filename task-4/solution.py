def add_item(cart, item_name, price, quantity):
    """Add an item or increase the quantity of an existing item."""
    if item_name in cart:
        cart[item_name]["quantity"] += quantity
    else:
        cart[item_name] = {"price": price, "quantity": quantity}
    return cart


def remove_item(cart, item_name):
    """Remove an item entirely or return a message when it is absent."""
    if item_name not in cart:
        return f"Item not found: {item_name}"

    del cart[item_name]
    return f"Removed: {item_name}"


def get_total(cart):
    """Return the combined price of every cart item."""
    total = sum(
        item["price"] * item["quantity"] for item in cart.values()
    )
    return round(total, 2)


def get_receipt(cart):
    """Return an itemized, multiline receipt for the cart."""
    lines = []

    for item_name, item in cart.items():
        line_total = item["price"] * item["quantity"]
        lines.append(
            f"{item_name:<10} x{item['quantity']:<3} ${line_total:.2f}"
        )

    lines.append("--------------------")
    lines.append(f"Total:        ${get_total(cart):.2f}")
    return "\n".join(lines)
