// ENCADENANDO ERRORES

function dividir(a,b){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if (b==0){
                reject("No se puede dividir para 0")
            } else {
                resolve(a/b)
            }
        },2000)
    })
}

// ENCADENAMIENTO

dividir(100,5)
.then(resultado => {
    console.log(`PRIMERA LLAMADA: El resultado es. ${resultado}`)
    return dividir(4,0)
})
.then(resultado => {
    console.log(`SEGUNDA LLAMADA: El resultado es: ${resultado}`)
    return dividir (4,2)
})
.then (resultado => {
    console.log(`TERCERA LLAMADA: El resultado es : ${resultado}`)
    
})
.catch(error => console.log(`A tu casa bro , ${error}`))