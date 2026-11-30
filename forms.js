/* Envio dos formulários para o Google Sheets (via Google Apps Script). */
(function () {
  // Cole aqui o "URL do app da Web" da implantação do Apps Script (termina em /exec).
  var SHEETS_URL = 'https://script.google.com/macros/s/AKfycbzscroLNj0U-btG4yFS1RpAkOTnkcmjzOm6P4pPnOtSVCSelIcknMRNt6X7zvw-QJZsVw/exec';

  window.SoluteForms = {
    enviar: function (origem, dados) {
      return new Promise(function (resolve, reject) {
        if (SHEETS_URL.indexOf('https://script.google.com/') !== 0) {
          reject(new Error('URL do Apps Script não configurada'));
          return;
        }
        var corpo = new URLSearchParams();
        corpo.set('origem', origem);
        corpo.set('pagina', location.pathname.split('/').pop() || 'index.html');
        Object.keys(dados).forEach(function (k) { corpo.set(k, dados[k]); });
        // no-cors: o Google não devolve resposta legível, mas o envio acontece.
        fetch(SHEETS_URL, { method: 'POST', mode: 'no-cors', body: corpo })
          .then(function () { resolve(); }, reject);
      });
    }
  };
})();
