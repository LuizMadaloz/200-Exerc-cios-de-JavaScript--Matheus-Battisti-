function verificarIntervalo(intIncial, numero, intFinal){
    if(intIncial <= numero && numero <= intFinal){
        console.log("Número dentro do intervalo");
    }else{
        console.log("Número fora do intervalo")
    };      
};

verificarIntervalo(1,5,10);
verificarIntervalo(1,1,1);
verificarIntervalo(10,5,3);
verificarIntervalo(1,5,4);