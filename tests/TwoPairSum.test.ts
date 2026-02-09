// tests/TwoSum.test.ts
import { twoPairSum } from '../src/modules/TwoPairSum';

describe('Two Sum Module', () => {
    test('Check string is reversed', () => {
        const result = twoPairSum([3, 4, 7, 1, 2, 9, 8]);
        expect(result).toEqual([3,8,4,7]);
    });
});