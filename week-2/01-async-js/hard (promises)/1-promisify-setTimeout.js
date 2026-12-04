/*
    Write a function that returns a promise that resolves after n seconds have passed, where n is passed as an arguments to the function.
*/

function wait(n) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, n * 1000);
    });
}

module.exports = wait;
