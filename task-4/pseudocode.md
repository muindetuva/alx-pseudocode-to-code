# Simple Shopping Cart Pseudocode

The cart is a map. Each item name is a key whose value stores the item's unit price and quantity.

```text
FUNCTION add_item(cart, item_name, price, quantity)
    IF item_name exists in cart THEN
        INCREASE cart[item_name].quantity BY quantity
    ELSE
        SET cart[item_name] TO {price: price, quantity: quantity}
    END IF
    RETURN cart
END FUNCTION

FUNCTION remove_item(cart, item_name)
    IF item_name does not exist in cart THEN
        RETURN "Item not found: " + item_name
    END IF
    DELETE cart[item_name]
    RETURN "Removed: " + item_name
END FUNCTION

FUNCTION get_total(cart)
    SET total TO 0
    FOR each item IN cart
        ADD item.price multiplied by item.quantity TO total
    END FOR
    RETURN total rounded to 2 decimal places
END FUNCTION

FUNCTION get_receipt(cart)
    SET lines TO an empty list
    FOR each item_name and item IN cart
        SET line_total TO item.price multiplied by item.quantity
        APPEND a formatted item_name, quantity, and line_total TO lines
    END FOR
    APPEND a separator line TO lines
    APPEND the formatted grand total from get_total(cart) TO lines
    RETURN lines joined with newline characters
END FUNCTION
```

Calling `remove_item` with an unknown name leaves the cart unchanged and returns a clear not-found message.
