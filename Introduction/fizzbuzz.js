// Write a function, fizzBuzz, that takes in a number n as an argument. 
// The function should return an array containing numbers from 1 to n, 
// replacing certain numbers according to the following rules:

//     if the number is divisible by 3, make the element "fizz"
//     if the number is divisible by 5, make the element "buzz"
//     if the number is divisible by 3 and 5, make the element "fizzbuzz"


let fizzBuzz = (number)=>{
    let result = [];
    for(let i = 1; i<= number; i++){

        if(i % 3 === 0 && i % 5 === 0){
            result.push("fizzbuzz");
        }
        else if (i % 5 === 0 ){
            result.push("buzz");

        }
        else if (i % 3 === 0 ){
            result.push("fizz");
        }
        else{
            result.push(i);
        }
    }
    console.log(result)
    return result 
}

fizzBuzz(11);