import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./index.js";

test('capitalize', () => {
  expect(capitalize("capitalize")).toBe("Capitalize");
});

test('reverseString', () => {
  expect(reverseString("car")).toBe("rac");
});

test('calculator add', () => {
  expect(calculator.add(5, 5)).toBe(10);
})

test('calculator sub', () => {
  expect(calculator.subtract(5, 5)).toBe(0);
})

test('calculator div', () => {
  expect(calculator.divide(5, 5)).toBe(1);
})

test('calculator mul', () => {
  expect(calculator.multiply(5, 5)).toBe(25);
})


test('cipher', () => {
   expect(caesarCipher(1, "abc")).toBe("bcd");
})

test('cipher test 2', () => {
   expect(caesarCipher(3, "xyz")).toBe("abc");
})

test('cipher key 1', () => {
   expect(caesarCipher(2, "abc")).toBe("cde");
})

test('cipher key 2', () => {
   expect(caesarCipher(4, "abc")).toBe("efg");
})

test('cipher wraping 1 ', () => {
   expect(caesarCipher(3, "xyz")).toBe("abc");
})

test('cipher wraping 2 ', () => {
   expect(caesarCipher(5, "xyz")).toBe("cde");
})

test('cipher wraping 3 ', () => {
   expect(caesarCipher(50, "HeLLo")).toBe("FcJJm");
})

test('cipher lettercase 1 ', () => {
   expect(caesarCipher(3, "HeLLo")).toBe("KhOOr");
})

test('cipher lettercase 2 ', () => {
   expect(caesarCipher(3, "hEllO")).toBe("kHooR");
})

test('cipher punctuation 1 ', () => {
   expect(caesarCipher(3, "Hello, World!")).toBe("Khoor, Zruog!");
})

test('cipher punctuation 2 ', () => {
   expect(caesarCipher(3, "hE, llO")).toBe("kH, ooR");
})


test('analyze ', () => {
  expect(analyzeArray([1,8,3,4,2,6])).toEqual(
    {
      average: 4,
      min: 1,
      max: 8,
      length: 6
    }
  );
})
