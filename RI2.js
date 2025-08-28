function Telefone(ddd, numero) {
    this.ddd = ddd
    this.numero = numero

    this.getDDD = function() {
         return this.ddd 
    }
    this.setDDD = function(novoDDD) {
         this.ddd = novoDDD 
    }
    this.getNumero = function() {
         return this.numero 
    }
    this.setNumero = function(novoNumero) {
         this.numero = novoNumero 
    }
    this.getDDDUpper = function() {
        return this.ddd.toUpperCase() 
    }
    this.getDDDLower = function() {
        return this.ddd.toLowerCase() 
    }
    this.getNumeroUpper = function() {
         return this.numero.toUpperCase() 
    }
    this.getNumeroLower = function() 
    { return this.numero.toLowerCase() 

    }
}

function Endereco(estado, cidade, rua, numeroCasa) {
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numeroCasa = numeroCasa

    this.getEstado = function() {
         return this.estado 
    }
    this.setEstado = function(novoEstado) {
         this.estado = novoEstado 
    }
    this.getCidade = function() {
         return this.cidade 
    }
    this.setCidade = function(novaCidade) {
         this.cidade = novaCidade }
    this.getRua = function() { 
        return this.rua 
    }
    this.setRua = function(novaRua) { 
        this.rua = novaRua 
    }
    this.getNumeroCasa = function() {
         return this.numeroCasa 
    }
    this.setNumeroCasa = function(novoNumeroCasa) {
         this.numeroCasa = novoNumeroCasa 
    }
    this.getEstadoUpper = function() {
         return this.estado.toUpperCase()
    }
    this.getEstadoLower = function() {
         return this.estado.toLowerCase() 
    }
    this.getCidadeUpper = function() {
         return this.cidade.toUpperCase() 
    }
    this.getCidadeLower = function() { return this.cidade.toLowerCase() 

    }
    this.getRuaUpper = function() {
         return this.rua.toUpperCase() 
    }
    this.getRuaLower = function() {
         return this.rua.toLowerCase() 
    }
    this.getNumeroCasaUpper = function() {
         return this.numeroCasa.toString().toUpperCase() 
    }
    this.getNumeroCasaLower = function() {
         return this.numeroCasa.toString().toLowerCase() 
    }
}

function Cliente(nome, telefone, email, endereco) {
    this.nome = nome
    this.telefone = telefone   
    this.email = email
    this.endereco = endereco   

    this.getNome = function() {
         return this.nome 
    }
    this.setNome = function(novoNome) {
         this.nome = novoNome 
    }
    this.getEmail = function() {
         return this.email 
    }
    this.setEmail = function(novoEmail) {
         this.email = novoEmail
    }

    this.getNomeUpper = function() {
         return this.nome.toUpperCase() 
    }
    this.getNomeLower = function() {
         return this.nome.toLowerCase()
    }
    this.getEmailUpper = function() {
         return this.email.toUpperCase() 
    }
    this.getEmailLower = function() {
         return this.email.toLowerCase() 
    }

    this.getDescricao = function() {
        return `
-------------------------
Informações do Cliente:
Nome: ${this.getNome()}
-------------------------
Telefone:
DDD: ${this.telefone.getDDD()}
Número: ${this.telefone.getNumero()}
-------------------------
Endereço:
Rua: ${this.endereco.getRua()}
Número: ${this.endereco.getNumeroCasa()}
Cidade: ${this.endereco.getCidade()}
Estado: ${this.endereco.getEstado()}
-------------------------`
    }
}

let telefone1 = new Telefone("12", "98845-6100")
let endereco1 = new Endereco("SP", "São José dos Campos", "Rua Moscou", "103")
let cliente1 = new Cliente("João Vitor de Moura", telefone1, "jv.moura.sjc@gmail.com", endereco1)

let telefone2 = new Telefone("12", "98674-1602")
let endereco2 = new Endereco("SP", "Taubaté", "Rua dos corintias", "24")
let cliente2 = new Cliente("Enzo Gabriel Code", telefone2, "crentefalso@hotmail.com", endereco2)

let telefone3 = new Telefone("12", "4002-8922")
let endereco3 = new Endereco("PA", "Belem", "Rua 11 de maio", "2025")
let cliente3 = new Cliente("REMO MAIOR DO NORTE", telefone3, "remomaiorquepayssandu@gmail.com", endereco3)

let clientes = [cliente1, cliente2, cliente3]
console.log('--- OBJETIVO 1 ---')
console.log(cliente1.getDescricao())
console.log(cliente2.getDescricao())
console.log(cliente3.getDescricao())

clientes.sort((a, b) => a.getNome().localeCompare(b.getNome()))

console.log('--- OBJETIVO 2 ---')
for (let i = 0; i < clientes.length; i++) {
    console.log(clientes[i].getDescricao())
}