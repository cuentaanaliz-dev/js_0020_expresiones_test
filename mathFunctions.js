function roundNumber(num) {
    return(Math.round(num));
}

function ceilNumber(num) {
    return(Math.ceil(num));
}

function floorNumber(num) {
     return(Math.floor(num));
}

function findMax(...nums) {
    let mayor = Math.max(...nums);
    return mayor;
}

function findMin(...nums) {
       let mayor = Math.min(...nums);
    return mayor; 
}

function calculatePower(base, exponent) {
    return (Math.pow(base, exponent));
}

function generateRandom() {
    return (Math.random());
}

function convertRadiansToDegrees(radians) {
    return (radians *( 180/Math.PI));
}

function findSquareRoot(num) {
     return (Math.sqrt(num));
}

function calculateLogarithm(num) {
    return (Math.log(num));
}

module.exports = {
    roundNumber,
    ceilNumber,
    floorNumber,
    findMax,
    findMin,
    calculatePower,
    generateRandom,
    convertRadiansToDegrees,
    findSquareRoot,
    calculateLogarithm
};
