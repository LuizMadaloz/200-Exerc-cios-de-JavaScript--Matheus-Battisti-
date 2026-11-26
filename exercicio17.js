function parImpar(num){
    let verificar = num % 2;
    if(verificar == 0){
        console.log("O número " + num + " é par")
    }else{
        console.log("O número " + num + " é ímpar")
    }
}
parImpar(2);
parImpar(3);
parImpar(-2);
parImpar(-3);
parImpar(0);