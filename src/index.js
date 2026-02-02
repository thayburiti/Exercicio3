let personagem = "Homem-Aranha"
let energia = 50
situacao = ""
if (energia === 0)
    situacao = "Personagem morto ☠️"
else if (energia <=30)
    situacao = "Energia baixa"
else if ((energia > 30) && (energia <=70))
    situacao = "Energia média"
else if ((energia > 70) && (energia <= 100))
    situacao = "Energia cheia"
let mensagem = `O ${personagem} está com energia = ${energia}. Assim, seu status é ${situacao}.`
console.log(mensagem)