export const TAX_RATE = 0.08;

export function parsePrice(text: string): number {
    const value = text.match(/\$(\d+(?:\.\d+)?)/)?.[1];
    if (value === undefined) {
        throw new Error(`Cannot parse price from "${text}"`);
    }
    return parseFloat(value);
}