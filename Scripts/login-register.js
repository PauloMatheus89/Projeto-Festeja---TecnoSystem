const inputNome = document.getElementById('name')
const inputCNPJ = document.getElementById('CNPJ')
const inputEmail = document.getElementById('email')
const inputSenha = document.getElementById('senha')
const inputEmaiLLogin = document.getElementById('emailLogin')
const inputSenhaLogin = document.getElementById('senhaLogin')
const botaoRegistrar = document.getElementById('botaoRegistrar')
const botaoLogin = document.getElementById('botaoLogin')

let itens = JSON.parse(localStorage.getItem('dbfunc')) ?? []

const getItensBD = () => JSON.parse(localStorage.getItem('dbfunc')) ?? []
const setItensBD = () => localStorage.setItem('dbfunc', JSON.stringify(itens))

// validação de CNPJ repetidos
let cnpjsCadastrados = JSON.parse(localStorage.getItem("cnpjsCadastrados")) || [];


botaoRegistrar.addEventListener('click', e => {
    e.preventDefault();

    const cnpj = inputCNPJ.value.trim();

    if (!cnpj) {
        alert("⚠️ Informe um CNPJ!");
        return;
    }

    // verifica se já foi cadastrado
    if (cnpjsCadastrados.includes(cnpj)) {
        alert("❌ Este CNPJ já foi cadastrado!");
        return;
    }

    // adiciona o usuário ao localStorage
    itens = getItensBD();
    itens.push({
        nome: inputNome.value,
        cnpj: cnpj,
        email: inputEmail.value,
        senha: inputSenha.value
    });
    setItensBD();

    // adiciona o CNPJ à lista de cadastrados
    cnpjsCadastrados.push(cnpj);
    localStorage.setItem("cnpjsCadastrados", JSON.stringify(cnpjsCadastrados));

    alert("✅ Registro salvo com sucesso!");

    // limpa os campos
    inputNome.value = '';
    inputCNPJ.value = '';
    inputEmail.value = '';
    inputSenha.value = '';
});


