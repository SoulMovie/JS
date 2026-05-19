// 1
for( var i=1; i<=10; i++ ){
    console.log( i );
}

// 2
let n = prompt("Numba?");
for(var i = 2; i<=n; i += 2 ){
    console.log( i );
}

// 3
let sum = 0;
let n = prompt("Numba?");
for (var i = 1; i<=n; i++ ){
    sum += i;
}
console.log( sum );

// 4
let n = prompt("Numba?");
for(var i = n; i>=1; i-- ) {
    console.log(i);
}

// 5
let n = prompt("Numba?");
for (var i = 1; i<=10; i++ ){
    console.log(n + " x " + i + " = " + (n*i));
}

// 6
let p;
do{
    p = prompt("Password?");
} while( p != "andmin123"){
    alert("Password incorrect");
}
alert("Password correct");

// 7
let c = "F";
for(let i = 1; i<=3; i++ ){
    let p = prompt("Password?");
    if( p != "andmin123" ){
        alert("Password incorrect");
        i++
    }else{
        alert("Password correct");
        c = "T"
        break;
    }
}
if ( c == "F" ){
    alert("Access denied");
}

// 8
for( var i=1; i<=20; i += 2 ){
    console.log( i );
}

// 9
let a = prompt("Numba?");
console.log( a.length );

// 10
let a = 67;
do{
    n = prompt("Numba?");
} while( n != a ){
    if(n>a){
        alert("Less");
    }else if(n < a){
        alert("More");
    }else{
        alert("Correct");
    }
}
alert("Correct");