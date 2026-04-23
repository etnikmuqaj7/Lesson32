var text = "The best school in the world is Digital School"
var result = text.search(/Digital School/);
document.getElementById("result1").innerHTML=result;

var text = "The best school in the world is Digital School";
var result = text.replace(/Digital School/,"Another School")
document.getElementById("result2").innerHTML=result;

var text = "abcdef";
var regex = new RegExp('abc');
document.getElementById("result3").innerHTML=regex.test(regex);

var text = "My school is the best school"
var regex = /school/g;
document.getElementById("result4").innerHTML=text.match(regex);

var text = "The best school in the world is Digital School";
regex = /i/g;
document.getElementById("result5").innerHTML=text.match(regex);

var text = "The best school in the world is Digital School";
regex = /[abc]/g;
document.getElementById("result6").innerHTML=text.match(regex);

var text = "Digital School is in top 10 best's school in world"
var regex = /[0-9]/g;
document.getElementById("result7").innerHTML=text.match(regex);

var text = "The best school in the world is Digital School";
var regex = (/top|best|school/g);
document.getElementById("result8").innerHTML=text.match(regex);

var text = "100 percent";
var regex = /\d/g;
document.getElementById("result9").innerHTML=text.match(regex);

var text = "The best school in the world is Digital School";
var regex = /\s/g;
document.getElementById("result10").innerHTML=text.match(regex);

var text = "Heeey, how are you!";
var regex = /e+/g;
document.getElementById("result11").innerHTML=text.match(regex);

var text = "Hey,hi,hiiii!";
var regex = /hi?/g;
document.getElementById("result12").innerHTML=text.match(regex);

var text = "The  best schoool in the wooorld is Digital Schoool";
var regex = /o{3}/g;
document.getElementById("result13").innerHTML=text.match(regex);

var text = "The  best schoool in the wooorld is Digital Schoool";
var regex = /o{3}/g;
document.getElementById("result14").innerHTML=text.match(regex);

var text = "The  best schoool in the wooorld is Digital Schoool end";
var regex = /end$/g;
document.getElementById("result15").innerHTML=text.match(regex);

var text = "cat The  best schoool in the wooorld is Digital Schoool";
var regex = /^cat /g;
document.getElementById("result16").innerHTML=text.match(regex);











