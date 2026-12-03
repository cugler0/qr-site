// ====== DADOS DE QUEM VENDE (obrigatório pela Lei do E-commerce, Decreto 7.962/2013) ======
// Preencha com seus dados. Quando abrir o MEI, troque pelo nome empresarial e CNPJ.
window.EMPRESA = {
  RESPONSAVEL: 'Lucas Reis',
  DOCUMENTO: '39771552880',
  ENDERECO: 'Rua Dom Joao VI, 1205, Dourados/MS',
  EMAIL: 'Cugler0@gmail.com',
  FORO: 'Dourados/MS',
  ATUALIZADO_EM: '03/12/2026'
};

// Preenche automaticamente o rodapé e os campos marcados com data-e="..."
document.addEventListener('DOMContentLoaded', function () {
  var E = window.EMPRESA, C = window.QR_CONFIG || {};
  var nome = C.NOME || 'QR Dinâmico';
  document.querySelectorAll('[data-e]').forEach(function (el) {
    var k = el.getAttribute('data-e');
    if (k === 'NOME') el.textContent = nome;
    else if (k === 'PRECO') el.textContent = C.PRECO || '';
    else if (k === 'WHATSAPP') el.textContent = C.WHATSAPP || '';
    else if (E[k] !== undefined) el.textContent = E[k];
  });
  var rod = document.getElementById('rodape');
  if (rod) {
    rod.innerHTML =
      '<div><b>' + nome + '</b> · ' + E.RESPONSAVEL + ' · CPF/CNPJ ' + E.DOCUMENTO + '</div>' +
      '<div>' + E.ENDERECO + ' · ' + E.EMAIL +
      (C.WHATSAPP ? ' · <a href="https://wa.me/' + C.WHATSAPP + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</div>' +
      '<div style="margin-top:6px"><a href="termos.html">Termos de Uso</a> · <a href="privacidade.html">Política de Privacidade</a> · <a href="denunciar.html">Denunciar um QR code</a></div>';
  }
});
