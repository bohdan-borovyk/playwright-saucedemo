import {randomBytes} from 'node:crypto';
import {requireEnvVar} from "./env.js";
import {type ProductDetails} from "../components/ProductCard.js";

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';
export const SAUCE_USER = requireEnvVar('SAUCE_USER');
export const SAUCE_PASSWORD = requireEnvVar('SAUCE_PASSWORD');

export const ACCEPTED_USERNAMES = [
    'standard_user',
    'locked_out_user',
    'problem_user',
    'performance_glitch_user',
    'error_user',
    'visual_user',
];

export interface CheckoutData {
    firstName: string,
    lastName: string,
    postalCode: string
}

export function generateUser(): CheckoutData {
    const firstName = randomBytes(8).toString('hex');
    const lastName = randomBytes(8).toString('hex');
    const postalCode = String(Math.floor(100000 + Math.random() * 900000));
    return {firstName, lastName, postalCode};
}

export const expectedProducts: ProductDetails [] = [
    {name: 'Sauce Labs Backpack', price: 29.99, description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.'},
    {name: 'Sauce Labs Bike Light', price: 9.99, description: 'A red light isn\'t the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.'},
    {name: 'Sauce Labs Bolt T-Shirt', price: 15.99, description: 'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.'},
    {name: 'Sauce Labs Fleece Jacket', price: 49.99, description: 'It\'s not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.'},
    {name: 'Sauce Labs Onesie', price: 7.99, description: 'Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.'},
    {name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99, description: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.'}
];