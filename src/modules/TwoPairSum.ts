function twoPairSum(arr) {

    let n = arr.length;
    
    // Hash table to store sum of pairs
    let sumMap = new Map();

    // Checking all possible pairs (a, b)
    for (let i = 0; i < n; i++) {

        for (let j = i + 1; j < n; j++) {

            let sum = arr[i] + arr[j];

            // If sum already exists, return both pairs
            if (sumMap.has(sum)) {

                let p = sumMap.get(sum);

                // Ensuring all elements are distinct
                if (p[0] !== i && p[0] !== j && 
                    p[1] !== i && p[1] !== j) {

                    return [arr[p[0]], arr[p[1]], arr[i], arr[j]];
                }
            }

            // Store the pair for this sum
            sumMap.set(sum, [i, j]);
        }
    }

    // Returning empty array if no valid pairs found
    return [];
}

export { twoPairSum }