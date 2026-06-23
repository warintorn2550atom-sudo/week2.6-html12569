//Closures function
const createCouter = () => {
    let count = 0;
    return {
        increment: () => count++,
        decrement: () => count--,
        getCunter: () => count
    };
}
        
const my Counter = createCouter(),
console.log(myCounter.increment());//1
console.log(myCounter.decrement())//0
console.log(matchMedia.getCunter())//0