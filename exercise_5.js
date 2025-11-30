// PROMISE ALL ( TODAS AL MISMO TIEMPO)

function obtenerusuario(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve[{
                id:1,
                nombre: "jORGE"
            }]
        },2000)
    })
}

function obtenerpost(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve[
                {
                    id:1 ,
                    comment:"QUE RICOOO"
                }
                // {
                //     id
                // }
            ]
        }, 10000)
    })
}


function obtenercomentario(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve[
                {
                    id:1,
                    comment:"Quebponito"
                }
                // {
                //     id:2,
                //     comment:"qUE FEO"
                // }
            ]
        },5000)
    })
}

// Promise.all{[
//     obtenerusuario(),obtenerpost(),obtenercomentario()
// ]}

// .then(([usuario,posts,comments])=>{
//     console.log(JSON.stringify(usuario))
//     console.log(JSON.stringify(posts))
//     console.log(JSON.stringify(comments))

// })

Promise.race([
    obtenerusuario(),obtenerpost(),obtenercomentario()
])

.then(resultado=>{
    console.log(resultado)
})