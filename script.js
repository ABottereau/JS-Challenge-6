'use strict';

const calcAverage = (a, b, c) => (a + b + c) / 3;

const checkWinner = (avgDauphins, avgKoalas) => {
    if (avgDauphins >= 2 * avgKoalas) {
        console.log(`L'équipe Dauphin gagne (${avgDauphins} vs ${avgKoalas})`);
    } else if (avgKoalas >= 2 * avgDauphins) {
        console.log(`L'équipe Koala gagne (${avgKoalas} vs ${avgDauphins})`);
    } else {
        console.log("Personne ne gagne");
    }
};

// Test 1
const avgDauphins1 = calcAverage(44, 23, 71);
const avgKoalas1 = calcAverage(65, 54, 49);
checkWinner(avgDauphins1, avgKoalas1);

// Test 2
const avgDauphins2 = calcAverage(85, 54, 41);
const avgKoalas2 = calcAverage(23, 34, 27);
checkWinner(avgDauphins2, avgKoalas2);