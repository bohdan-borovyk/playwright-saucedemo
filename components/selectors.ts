export const SELECTORS = {
    elements: {
        item: '[data-test="inventory-item"]',
        itemName: '[data-test="inventory-item-name"]',
        itemPrice: '[data-test="inventory-item-price"]',
        itemQuantity: '[data-test="item-quantity"]',
        image: 'img'
    },

    buttons: {
        addToCart: 'Add to cart',
        remove: 'Remove',
        backToProducts: 'Back to products'
    }
} as const;