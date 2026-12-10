function printNumbers(x, y){
    let temp = x;
    if (x<=y) while(x<=y) console.log(x++);
    if(x>y) while(x!=temp) console.log(--x);
}

printNumbers(75, 100);

// print number ascend-descend