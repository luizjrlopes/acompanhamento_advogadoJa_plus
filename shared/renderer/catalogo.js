/* Monta o contrato do catálogo em memória, tanto por HTTP como por file://. */
window.AJCatalog = async function (read) {
  const json = async path => JSON.parse(await read('data/' + path));
  const [index, base, assets] = await Promise.all([
    json('dados/catalogo_telas.json'), json('dados/contrato.json'), json('assets/inline.generated.json')
  ]);
  const map = async entries => Object.fromEntries(await Promise.all(
    Object.entries(entries).map(async ([id, path]) => [id, await json(path)])
  ));
  const [layouts, components, pages] = await Promise.all([
    map(index.layouts), map(index.components),
    map(Object.fromEntries(index.pages.map(p => [p.id, p.arquivo])))
  ]);
  function resolve(value) {
    if (typeof value === 'string' && /^@AJ_ASSET:\d+$/.test(value)) {
      const asset = assets[Number(value.slice(10))];
      if (!asset) throw Error('Imagem ausente ' + value);
      return asset;
    }
    if (value && typeof value === 'object') {
      for (const key of Object.keys(value)) value[key] = resolve(value[key]);
    }
    return value;
  }
  return {raw: pages, contract: resolve({...base, layouts, components, pages: structuredClone(pages)})};
};
