// ENCADENAMIENTO BASICO DE PROMESAS

function paso1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const numero=5
            console.log(`PASO 1 obtenido el numero. ${numero}`)
            resolve(numero)
        },2000)
    })
}

function paso2(numero){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const resultado= numero + 4
            console.log(`PASO 2: SUMANDO 4 al numero ${numero}, resultado = ${resultado}`)
            resolve(resultado)
        },2000)
    })
}

function paso3(numero){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const resultado= numero * 2
            console.log(`MULTIPLICANDO POR 2 al numero ${numero}, resultado ${resultado}`)
            resolve(resultado)
        },2000)
    })
}


paso1()
.then(numero =>{
    return paso2(numero)
})
.then(numerosumado4 =>{
    return paso3(numerosumado4)
})
.then(numeromultiplicado2 => {
    console.log(`El resultado final es: ${numeromultiplicado2}`)
})