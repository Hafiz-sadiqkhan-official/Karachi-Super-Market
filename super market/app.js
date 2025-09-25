var user1 = prompt("enter your chicken  kg ");
var user2 = prompt("enter your rice kg");
var user3 = prompt("enter your daal kg");


var chickenprice = 800;
var riceprice = 400;
var daalprice = 300;

var total1 = user1 * chickenprice;
var total2 = user2 * riceprice;
var total3 = user3 * daalprice;

var total = total1 + total2 + total3;

console.log(total);

document.write("<h1>"+"karachi super marrket" +"</h1>")

document.write('chicken price : ' + chickenprice +"kg" + "<br>" + "<br>");
document.write('rice price : ' + riceprice +"kg" + "<br>"+ "<br>");
document.write('daal price : ' + daalprice +"kg" + "<br>"+ "<br>");
document.write("<h1>"+"customer item"+"<br>"+"</h1>");
document.write('total chicken ' + user1 +'kg : ' + " = " + total1 + "<br>"+ "<br>");
document.write('total rice ' + user1 +'kg : ' + " = " + total2 + "<br>"+ "<br>");
document.write('total daal '  + user1 +'kg : '  + " = " + total3 + "<br>"+ "<br>");
document.write('total all item price : ' + total + "<br>")




