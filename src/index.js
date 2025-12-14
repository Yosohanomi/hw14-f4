console.log("Promise all");
const delayPromise = (value, delay) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const promises = [
  delayPromise("first promise: ", 1000),
  delayPromise("second promise: ", 3000),
  delayPromise("third promise: ", 2000),
  delayPromise("forth promise: ", 1500),
  delayPromise("fifth promise: ", 2500),
];

console.log("Promises ...");

Promise.all(promises)
  .then((results) => {
    console.log("All promises succed! ");
    console.log("Result:");
    results.forEach((result, index) => {
      console.log(`Promise ${index + 1}: ${result}`);
    });
  })
  .catch((error) => {
    console.error("Error while doing promises:", error);
  });
console.log("Promise rush");
const randomDelay = (value) => {
    const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;
    
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ value, delay });
      }, delay);
    });
  };
  
  const racePromises = [
    randomDelay('Promise A'),
    randomDelay('Promise B'),
    randomDelay('Promise C'),
    randomDelay('Promise D'),
    randomDelay('Promise E')
  ];
  
  console.log('Rase is starting!');
  console.log('Rase delay:');
  
  racePromises.forEach((promise, index) => {
    promise.then(result => {
      console.log(`Promise ${result.value} was in work for ${result.delay}ms`);
    });
  });
  
  Promise.race(racePromises)
    .then(result => {
      console.log('The fastest promise won!');
      console.log(`It's: ${result.value}`);
      console.log(`Time: ${result.delay}ms`);
    })
    .catch(error => {
      console.error('Error during rush:', error);
    });
