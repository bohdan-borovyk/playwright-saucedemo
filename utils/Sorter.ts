import {type ProductDetails} from "../components/ProductCard.js";

export class Sorter {

    static byNameAsc(products: ProductDetails[]): ProductDetails[] {
        return [...products].sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    static byNameDesc(products: ProductDetails[]): ProductDetails[] {
        return [...products].sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    static byPriceAsc(products: ProductDetails[]): ProductDetails[] {
        return [...products].sort((a, b) =>
            a.price - b.price
        );
    }

    static byPriceDesc(products: ProductDetails[]): ProductDetails[] {
        return [...products].sort((a, b) =>
            b.price - a.price
        );
    }
}