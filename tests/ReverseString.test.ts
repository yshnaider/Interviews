// tests/TwoSum.test.ts
import { reverseString } from '../src/modules/ReverseString';

describe('Two Sum Module', () => {
    test('Check string is reversed', () => {
        const result = reverseString('abcdefg');
        expect(result).toEqual('gfedcba');
    });
});