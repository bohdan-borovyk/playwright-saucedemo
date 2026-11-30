import {randomBytes} from 'node:crypto';
import {requireEnvVar} from "./env.js";

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';
export const BASE_URL = 'https://www.saucedemo.com/';
export const SAUCE_USER = requireEnvVar('SAUCE_USER');
export const SAUCE_PASSWORD = requireEnvVar('SAUCE_PASSWORD');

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