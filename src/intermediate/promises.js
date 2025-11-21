// This file covers the concept of promises in JavaScript. It provides examples of creating, resolving, and rejecting promises.

function createPromise() {
    return new Promise((resolve, reject) => {
        const success = true; // Change this to false to see the rejection case
        if (success) {
            resolve("Promise resolved successfully!");
        } else {
            reject("Promise rejected!");
        }
    });
}

createPromise()
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.error(error);
    });

// Example of using Promise.all
function promise1() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Result from promise 1");
        }, 1000);
    });
}

function promise2() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Result from promise 2");
        }, 500);
    });
}

Promise.all([promise1(), promise2()])
    .then(results => {
        console.log("All promises resolved:", results);
    })
    .catch(error => {
        console.error("One of the promises rejected:", error);
    });