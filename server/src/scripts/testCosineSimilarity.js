import { cosineSimilarity } from "../utils/cosineSimilarity.js";

const vectorA = [1, 0];

console.log(cosineSimilarity(vectorA, [1, 0]));
console.log(cosineSimilarity(vectorA, [0.8, 0.6]));
console.log(cosineSimilarity(vectorA, [0, 1]));
console.log(cosineSimilarity(vectorA, [-1, 0]));