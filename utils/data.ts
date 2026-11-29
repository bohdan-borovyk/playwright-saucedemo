import {randomBytes} from 'node:crypto';
import {requireEnvVar} from "./env.js";

export const BASE_URL = 'https://www.saucedemo.com/';
export const PASSWORD = requireEnvVar('SAUCE_PASSWORD')!;
export type UserRole = 'standard_user' | 'locked_out_user' | 'problem_user';
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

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