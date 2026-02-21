import { randNumber } from '@ngneat/falso';

export const mount = (el) => {
    el.innerHTML = `You have ${randNumber()} products in cart`;
}