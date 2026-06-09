function CriarPerfil(nome,idade){   
    return{nome: nome, idade: idade}
}
console.log(CriarPerfil("lázaro",82))


const perfil = (nome,idade) => ({nome: nome, idade: idade})
console.log(perfil("Maria",91))