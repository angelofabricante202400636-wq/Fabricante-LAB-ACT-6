## Reflection 

1. What does `await` do? Why do we need it?
await is used inside an async function to pause the execute of the function until a Promise resolves.

2. What happens if the API is down? How does our code handle that?
if the api is down the fetch or any async call will throw an error usually a network error or a rejected promise.


3. What's the difference between `try` and `catch`?
the "try" contains the code you want to attempt that might fail and the "catch" contains the code that runs if an error occurs in the try block.