//your JS code here. If required.

let output = "";
for (let i = 1; i <= 20; i++) {
  output += i + " ";
}
// alert(output);



if(output%3 == 0){
	console.log("Fizz" + "\n")
}
else if(output%5 == 0){
	console.log("Buzz" + "\n")
}
else if(output % 3  == 0|| output % 5 == 0 ){
	console.log("Fizz Buzz" + "\n")
}
