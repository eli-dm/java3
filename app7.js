var arr = [11, 55, 68, 25, 2, 6, 8, 3, 5, 2];
var max_z = null;
var min_f = Infinity;

for (i = 0; i < 10; i++) {

    if (arr[i] % 2 == 0 && max_z < arr[i]) {
        max_z = arr[i];
    };
    if (arr[i] % 2 == 1 && min_f > arr[i]) {
        min_f = arr[i];
    };

};
console.log(max_z);
console.log(min_f);
