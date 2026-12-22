const CODE_OF_A = "a".charCodeAt(0);
const ALPHABET_SIZE = 26;

class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        if (s.length !== t.length) {
            return false;
        }

        let counts: number[] = new Array(ALPHABET_SIZE).fill(0);

        for (let i = 0; i < s.length; i++) {
            counts[s.charCodeAt(i) - CODE_OF_A]++;
            counts[t.charCodeAt(i) - CODE_OF_A]--;
        }

        return counts.every(c => c === 0);
    }
}
