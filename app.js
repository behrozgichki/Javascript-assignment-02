var street = prompt("Enter your street:");
var city = prompt("Enter your city:");
var country = prompt("Enter your country:");

var fullAddress = street + ", " + city + ", " + country;
alert("Your full address is: " + fullAddress);

var firstName = prompt("Enter your first name:");
var favNumber = prompt("Enter your favorite number:");

var username = firstName + favNumber;
alert("Your new username is: " + username);

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var email = firstName + "." + lastName + "@gmail.com";
alert("Your new email is: " + email);

var color = prompt("What is your favorite color?");
var animal = prompt("What is your favorite animal?");
var food = prompt("What is your favorite food?");

var sentence = "Your favorite things are: " + color + " " + animal + " and " + food + "!";
alert(sentence);

var quote = prompt("Enter your favorite quote:");
var author = prompt("Enter the author's name:");

var result = '"' + quote + '" - ' + author;
alert(result);
