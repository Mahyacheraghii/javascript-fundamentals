# PROMISES

## issues with using callbacks

1- pyramid of doom(callback hell, nested callbacks):
these functions are asynchronous(we don't know how much time it will take) and they are dependent on each other.

```js
const cart = ["shoes", "bag"]

api.createOrder(cart, function(){
    api.Payment(function(){
        api.showSummery(
            funtion(){
                api.updateWallet();
            }
        )
    })
})
```

(what is wring? why can't we trust?)

2- inversion of control:
loosing control of the code bc of using callbacks.

```js
api.createOrder(cart, function () {
  api.Payment();
});
```

we relay on createOrder to call a very important api, payment.
what if it was never called? or it was called twice?

we have a better reliable way to do this.

## Promises:

Promise is an object representing eventual completion of an asynchronous operation.

```js
const promis = createOrder(cart);
```

whenever this line is executed this line will return a promise which is an object like this:

```
promis: Promis
[[prototype]] : Promis
[[PromisState]] : "pending"
[[PromisResult]]: undefined

```

result will store the returned data and state tells us in which step the promis is(pending or fulfilled)

then next lines will be executed and whenever the functions is done the promis will fill the object automatically.

we will attach a callback fucntion to the promis object and once we have the data the callback functions will be called

```js
promis.then(function (orderId) {
  payment(orderId);
});
```

attaching a function to a promis object is more reliable than passign a function to another function.
pros and cons of each method:
?????

fetch returns a promis, let's see an example:

```js
const git_api = "https;//api.github.come/users/mahyacheraghii";

const user = fetch(git_api);

console.log(user);
```

in console we will see this:
Promis: {<pending>}
[[prototype]] : Promis
[[PromisState]] : "fulfilled"
[[PromisResult]]: Response

the reason is chrome inconsistency. when this line is executed the promise is pending so it says pending at that time. but after that we got the data so now we have a response and fulfilled state.(huh?)

now it we attach a callback we can use the data

```js
user.then(function (data) {
  console.log(data);
});
```

js garantees that this object will be resolved just once whether it's successfull or not and there can be only three states, pending, fulfilled and rejected.
promise objects are emutable. so we can pass the data through the code.
(what is emutable?)

when we have a promise chain we should pass the data to the next promise.
so we return a promise from a promis:

```js
ftunction createOrder(cart){
  const pr = new Promise(function(resolve, reject){

    if(!validateCart(cart)){
      const err = new Error("cart is not valid");
      reject(err);
    }

    const orderId = "1234";

    if(orderId){
      resolve(orderId);
    }
  });

  return pr;
}

function validateCartO(cart){
  return ture;
}

createOrder(cart)
  .then(function (orderId) {
    return payment(orderId);
  })
  .then(function (paymentInfo) {
    return showSummery(paymentInfo);
  })
  .then(function (paymantInfo) {
    return updateWallet(paymentInfo);
  });
```

or using arrow functions we can write:

```js
createOrder(cart)
  .then((orderId) => payment(orderId))
  .then((paymentInfo) => showSummery(paymentInfo))
  .then((paymantInfo) => updateWallet(paymentInfo));
```

we can use .catch at the end of promise chain to catch any errors in the chain.
but if we put it after a specific promise in the chain it works only for that one.

## Promise APIs

1- Promise.all()
to handle multiple promises together
if we want to call some APIs at the same time (like getting 10 users info and showing in one list )
input: iterable(e.g arrays of promises)

let's assume we have 3 promises all of which has been resloved and they took 1, 2 and 3 seconds . we will have the output after 3 seconds(bc it waits for all of them to finish)

output: array of results

as soon as any of the promises fail, Promise.all won't wait for other promises and it will through an error.

2- Promise.allSettled()
we pass an array of promises, if all resolve after the longest promise has been resolved we will get the output but if any of them gets rejected the API will still for other promises to get the results(get settled) and after the longest promise has been settled it will gives us the output (e.g for 3 : [val1, err2, val3])

3- Promise.race()
takes an array of promises and retirns the result of the promise which gets **settled** first(
no matter it was fulfilled or rejected).

4- Promise.any()
takes an array of promises and returns the first fulfilled promise.
if all of the promises fail, it will return and AggreagateError and we will get an array of all the errors.
we can access errors by err.errors
