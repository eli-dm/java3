

for (var i = 0; i < 4; i++) {
    var t = " ";
   
for (var j = 0; j < 3 - i; j++) {
            t = t + " ";

        }
    for (var c = 0; c < 2 * i + 1; c++) {
        t = t + "*";
    }
console.log(t)

}
