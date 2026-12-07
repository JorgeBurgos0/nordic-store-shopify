const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup() {
  const elements = new Map();
  const status = { textContent: '', setAttribute(name, value) { this[name] = value; } };
  const errorText = { textContent: '' };
  elements.set('CartDrawer-LiveRegionText', status);
  elements.set('CartDrawer-LineItemError-1', { querySelector: () => errorText });
  const definitions = new Map();
  const customElements = {
    define: (name, element) => definitions.set(name, element),
    get: (name) => definitions.get(name),
  };
  const HTMLElement = class {};
  const window = {
    StandardEvents: { createViewEventElement: (base) => base },
    cartStrings: {
      nordicCountOne: 'Carrito actualizado: [count] artículo',
      nordicCountOther: 'Carrito actualizado: [count] artículos',
    },
  };
  vm.runInNewContext(fs.readFileSync('theme/assets/cart.js', 'utf8'), {
    HTMLElement, customElements, window,
    document: { getElementById: (id) => elements.get(id) },
    setTimeout: () => {},
  });
  const cart = Object.create(definitions.get('cart-items').prototype);
  cart.lineItemStatusElement = { setAttribute() {} };
  return { cart, status, errorText };
}

test('announces singular, plural, and empty cart counts', () => {
  const { cart, status } = setup();
  for (const [count, expected] of [[1, '1 artículo'], [2, '2 artículos'], [0, '0 artículos']]) {
    cart.updateLiveRegions(1, '', count);
    assert.equal(status.textContent, `Carrito actualizado: ${expected}`);
    assert.equal(status['aria-hidden'], false);
  }
});

test('preserves the line error instead of announcing a successful update', () => {
  const { cart, status, errorText } = setup();
  cart.updateLiveRegions(1, 'Cantidad no disponible', 2);
  assert.equal(errorText.textContent, 'Cantidad no disponible');
  assert.equal(status.textContent, '');
});
