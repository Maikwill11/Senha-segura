// pass.js
function gerarSenha(tamanho) {
  const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$/%&*()=+[]{}|;:,.<>?";// 86 caracteres
  let senha = "";
  for (let i = 0; i < tamanho; i++) {
    const indice = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[indice];
  }
  return senha;
}

// Programa principal
console.log("=== Gerador de Senhas ===");
let senha = gerarSenha(18); // gera senha de 18 caracteres
console.log("Sua senha gerada é:", senha);
