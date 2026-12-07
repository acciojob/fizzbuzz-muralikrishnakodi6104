// Source - https://stackoverflow.com/q/40447869
// Posted by Joe Consterdine
// Retrieved 2026-12-07, License - CC BY-SA 3.0

for(i=1; i<101; i++) {
    if(i % 3 === 0) {
        console.log("Fizz");
    } else if(i % 5 === 0) {
        console.log("Buzz");
    } else if (i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
    } else {
        console.log("What should this be?");
    }
}
