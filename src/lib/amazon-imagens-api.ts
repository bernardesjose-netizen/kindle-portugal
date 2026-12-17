/** Imagens autorizadas pela Creators API. Não guardar os bytes da fotografia. */
const IMAGENS = {
  B07F21SC9B: { largura: 319, altura: 500 },
  B009AT9RHO: { largura: 334, altura: 500 },
  B0D39WQ79W: { largura: 327, altura: 500 },
  B0D3BZXBLZ: { largura: 327, altura: 500 },
  B0DLTXR4CM: { largura: 321, altura: 500 },
  B0GF8RL6CM: { largura: 329, altura: 500 },
  B0D6T6S5CQ: { largura: 330, altura: 500 },
  B07D3GRCQ8: { largura: 344, altura: 500 },
  B09CBX63PX: { largura: 327, altura: 500 },
  B00NOPQU2K: { largura: 320, altura: 500 },
  B0FNNHCKPS: { largura: 334, altura: 500 },
  B0CLC426FZ: { largura: 307, altura: 500 },
  B015EWTCK2: { largura: 344, altura: 500 },
  B0DBX5ZJX7: { largura: 327, altura: 500 },
  B0GS8FDVKN: { largura: 333, altura: 500 },
  B0FXNHDN7K: { largura: 329, altura: 500 },
  B0FFB9DWTF: { largura: 332, altura: 500 },
  B0DB5MFNC7: { largura: 500, altura: 500 },
  B0H4SCZKJY: { largura: 313, altura: 500 },
  '9895701608': { largura: 375, altura: 500 },
  B0DG6354T9: { largura: 319, altura: 500 },
  B08ZHWNHNG: { largura: 339, altura: 500 },
  B0DWH49CTB: { largura: 328, altura: 500 },
  B0GV5YVVCD: { largura: 313, altura: 500 },
  B0BSP3PNQJ: { largura: 327, altura: 500 },
  B0B5VWNZTX: { largura: 330, altura: 500 },
  B0B78GM8B2: { largura: 318, altura: 500 },
  B0BSP3LZ6S: { largura: 326, altura: 500 },
  B07MCVWXDK: { largura: 321, altura: 500 },
  B09NL1CVXJ: { largura: 326, altura: 500 },
  B009AT80L8: { largura: 345, altura: 500 },
  B01DA0YBMO: { largura: 318, altura: 500 },
  B07GZYZ2T2: { largura: 334, altura: 500 },
  B09RSTD97N: { largura: 319, altura: 500 },
  B01DA0Y6P6: { largura: 318, altura: 500 },
  B0FC1XB22K: { largura: 313, altura: 500 },
  B0FC1K5QZ9: { largura: 313, altura: 500 },
  B0C4FYH4YM: { largura: 500, altura: 500 },
  B0CWH4ND6V: { largura: 500, altura: 500 },
  B0BVQZJ7TP: { largura: 328, altura: 500 },
  B0FQ6W12XS: { largura: 319, altura: 500 },
  B009AS91ZS: { largura: 330, altura: 500 },
  B00N3Q0SZK: { largura: 326, altura: 500 },
  B0G4SHXZNZ: { largura: 313, altura: 500 },
  B0HKYTFWW2: { largura: 323, altura: 500 },
  B0GYV3LSK6: { largura: 328, altura: 500 },
  B0GKX59LWS: { largura: 327, altura: 500 },
  B0DJKNMDVM: { largura: 327, altura: 500 },
  B0DCZ3P72G: { largura: 326, altura: 500 },
  B0F1ZBZLMS: { largura: 329, altura: 500 },
  B0G4SM81G1: { largura: 313, altura: 500 },
  B0CZY1LRT4: { largura: 500, altura: 500 },
  B0CJ8DX129: { largura: 327, altura: 500 },
  B0GYV68GL7: { largura: 327, altura: 500 },
  B0FNSKC65Y: { largura: 327, altura: 500 },
  '9897228411': { largura: 300, altura: 450 },
  B009CB1IG8: { largura: 330, altura: 500 },
  B01DA0YCJQ: { largura: 318, altura: 500 },
  B083N54TYR: { largura: 328, altura: 500 },
  B0FDKCKKJM: { largura: 331, altura: 500 },
  B0G3YRH2B8: { largura: 331, altura: 500 },
  B0FY4SSSF6: { largura: 333, altura: 500 },
  B0GF8H6XYW: { largura: 319, altura: 500 },
  B0GKWW7SDZ: { largura: 327, altura: 500 },
  B0GYVBC3KF: { largura: 328, altura: 500 },
  B00B7NPRY8: { largura: 279, altura: 500 },
  B0F5P8TBRQ: { largura: 328, altura: 500 },
  B0FGZYTRP1: { largura: 344, altura: 500 },
  B0FDPHPWQY: { largura: 325, altura: 500 },
  B0G4SHH6YH: { largura: 313, altura: 500 },
  B0CX8MQF7R: { largura: 500, altura: 500 },
  B0CFPWLGF2: { largura: 500, altura: 500 },
  B0CM7ZXQWC: { largura: 500, altura: 500 },
  B0C4LSRTYT: { largura: 500, altura: 500 },
} as const;

export function imagemAmazonApi(asin: string) {
  if (!Object.hasOwn(IMAGENS, asin)) return null;
  return {
    src: `/api/amazon-imagem/${asin}?site=kindle`,
    ...IMAGENS[asin as keyof typeof IMAGENS],
  };
}

export function temImagemAmazonApi(livro: { asin?: string }): boolean {
  return Boolean(livro.asin && Object.hasOwn(IMAGENS, livro.asin));
}

/** JSON público com o detailPageURL oficial; nunca é usado como href de uma âncora. */
export function endpointProdutoAmazonApi(asin: string): string | null {
  return Object.hasOwn(IMAGENS, asin) ? `/api/amazon-produto/${asin}?site=kindle` : null;
}
