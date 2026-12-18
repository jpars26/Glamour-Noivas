// Link da página já filtrado pelo código do modelo (?codigo=D0003), para
// quem receber abrir direto na peça. Os outros filtros são removidos para
// não esconderem a peça compartilhada.
export const buildItemShareUrl = (code, href = window.location.href) => {
  if (!code) return href;
  const url = new URL(href);
  ["cor", "modelo", "tamanho"].forEach((param) => url.searchParams.delete(param));
  url.searchParams.set("codigo", code);
  return url.toString();
};

export const sharePage = async (url = window.location.href, text = "Olha que lindo!") => {
  const shareData = { title: document.title, text, url };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return "shared";
    }
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "error";
  }
};
