// Pré-renderização: gera o HTML de cada página no build (scripts/prerender.js).
// Assim o Google e os robôs das IAs (que em geral não executam JavaScript)
// recebem o conteúdo completo, e não uma página vazia.
import { Writable } from "node:stream";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router";
import { AppRoutes, Providers } from "./App";

export { getPageMeta, PRERENDER_PATHS, INDEXABLE_PATHS, absoluteUrl, OG_IMAGE } from "./seo/meta";
export { getPageSchema, buildLlmsTxt } from "./seo/schema";

const streamToString = (stream) =>
  new Promise((resolve, reject) => {
    let html = "";
    stream.pipe(
      new Writable({
        write(chunk, _encoding, callback) {
          html += chunk.toString();
          callback();
        },
        final(callback) {
          resolve(html);
          callback();
        },
      })
    );
    stream.on("error", reject);
  });

const renderOnce = async (url) => {
  const { prelude } = await prerenderToNodeStream(
    <Providers helmetContext={{}}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </Providers>,
    // Sem limite de tamanho: o React não "separa" blocos grandes num trecho
    // escondido + <script> inline (bloqueado pela Content-Security-Policy).
    { progressiveChunkSize: Number.POSITIVE_INFINITY }
  );
  return streamToString(prelude);
};

// O conteúdo precisa sair direto no HTML, visível e sem <script> inline
// (compatível com a Content-Security-Policy do firebase.json).
export const render = async (url) => {
  const html = await renderOnce(url);
  if (/<div hidden id="S:|<script>/.test(html)) {
    throw new Error(`Pré-renderização de ${url} ainda tem conteúdo escondido (Suspense)`);
  }
  return html;
};
