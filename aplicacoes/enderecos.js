(() => {
  const script = document.currentScript;
  const configUrl = new URL('enderecos.json', script.src);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  fetch(configUrl).then(r => { if (!r.ok) throw Error(); return r.json(); }).then(config => {
    document.querySelectorAll('[data-endereco]').forEach(link => {
      const value = config[local ? 'local' : 'publicado']?.[link.dataset.endereco];
      try {
        const url = new URL(value);
        if (!['http:', 'https:'].includes(url.protocol) || (!local && url.protocol !== 'https:')) throw Error();
        link.href = url.href;
      } catch { link.removeAttribute('href'); link.setAttribute('aria-disabled', 'true'); link.querySelector('span').textContent = 'Endereço ainda não configurado'; }
    });
  }).catch(() => document.querySelectorAll('[data-endereco]').forEach(link => { link.removeAttribute('href'); link.setAttribute('aria-disabled', 'true'); link.querySelector('span').textContent = 'Configuração indisponível'; }));
})();
