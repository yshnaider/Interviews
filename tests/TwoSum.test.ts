// tests/TwoSum.test.ts
import { twoSum } from '../src/modules/TwoSum';

describe('Two Sum Module', () => {
    test('should find indices for target 9', () => {
        const result = twoSum([2, 7, 11, 15], 9);
        expect(result).toEqual([0, 1]);
    });

    test('should return empty array if no solution exists', () => {
        expect(twoSum([1, 2, 3], 7)).toEqual([]);
    });
});