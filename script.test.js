const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body><input id="display"></body></html>', { url: 'http://localhost' });
global.document = dom.window.document;
global.document.querySelectorAll = () => [];
global.document.addEventListener = jest.fn();

require('./script');

describe('Calculator', () => {
  beforeEach(() => {
    // reset to initial state using clear()
    clear();
  });

  test('should append numbers and update display', () => {
    appendNumber('1');
    appendNumber('2');
    expect(currentNumber).toBe('12');
    expect(display.value).toBe('12');
    // leading zero replacement
    clear();
    appendNumber('5');
    expect(currentNumber).toBe('5');
  });

  test('should handle decimal point correctly (ignore multiple decimals)', () => {
    appendNumber('3');
    appendNumber('.');
    expect(currentNumber).toBe('3.');
    appendNumber('1');
    expect(currentNumber).toBe('3.1');
    appendNumber('.');
    expect(currentNumber).toBe('3.1'); // ignored
  });

  test('should replace leading zero on first digit', () => {
    expect(currentNumber).toBe('0');
    appendNumber('8');
    expect(currentNumber).toBe('8');
    // edge: zero then decimal
    clear();
    appendNumber('0');
    expect(currentNumber).toBe('0');
    appendNumber('.');
    expect(currentNumber).toBe('0.');
  });

  test('should perform addition and display correct result', () => {
    appendNumber('2');
    chooseOperator('+');
    appendNumber('3');
    compute();
    expect(currentNumber).toBe('5');
    expect(display.value).toBe('5');
    // chained operation
    appendNumber('4');
    chooseOperator('-'); // compute previous, then new operator
    expect(currentNumber).toBe('9');
    appendNumber('1');
    compute();
    expect(currentNumber).toBe('8');
  });

  test('should return Error on division by zero', () => {
    appendNumber('9');
    chooseOperator('/');
    appendNumber('0');
    compute();
    expect(currentNumber).toBe('Error');
  });

  test('should clear state and reset display', () => {
    appendNumber('9');
    chooseOperator('+');
    appendNumber('1');
    clear();
    expect(currentNumber).toBe('0');
    expect(previousNumber).toBeNull();
    expect(operator).toBeNull();
    expect(shouldResetDisplay).toBe(false);
    expect(display.value).toBe('0');
  });

  test('deleteLast should remove last digit or set to 0 for single digit', () => {
    appendNumber('1');
    appendNumber('2');
    appendNumber('3');
    deleteLast();
    expect(currentNumber).toBe('12');
    deleteLast();
    deleteLast();
    expect(currentNumber).toBe('0');
  });
});