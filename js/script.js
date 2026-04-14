function executar(btn) {
    let codigo = btn.parentElement.querySelector('.codigo').innerText;
    let output = btn.parentElement.querySelector('.output');

    try {
        let originalLog = console.log;
        let resultado = '';

        console.log = function (msg) {
            resultado += msg + '\n';
        }

        eval(codigo);
        console.log = originalLog;

        output.innerText = resultado || 'Executado com sucesso';
    } catch (e) {
        output.innerText = 'Erro: ' + e.message;
    }
}

function copiarTexto(btn) {
    let texto = btn.parentElement.querySelector('.codigo').innerText;
    navigator.clipboard.writeText(texto);
    alert('Copiado!');
}

function toggleTema() {
    document.body.classList.toggle('light');
}