/**
 * Recebe os pedidos do cardápio online e grava na planilha
 * "Bigode's — Pedidos (estatística)".
 * Implantar: Implantar → Nova implantação → Tipo: App da Web →
 *   Executar como: Eu · Quem pode acessar: Qualquer pessoa.
 */
const SPREADSHEET_ID = "1Fc9J28D-dH3p0Y6ydSQxdObH92-VRCbOY1rK4Q71r8I";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const now = new Date();
    const items = Array.isArray(d.items) ? d.items : [];
    ss.getSheetByName("Pedidos").appendRow([
      now, String(d.id || ""), String(d.name || ""), String(d.spot || ""), String(d.lang || ""),
      items.map(i => i.q + "x " + i.name).join("; "),
      items.reduce((s, i) => s + Number(i.q || 0), 0),
      Number(d.sub || 0), Number(d.fee || 0), Number(d.total || 0), String(d.gps || "")
    ]);
    const rows = items.map(i => [now, String(d.id || ""), String(i.id || ""), String(i.name || ""), String(i.cat || ""),
      Number(i.q || 0), Number(i.p || 0), Number(i.q || 0) * Number(i.p || 0), String(i.o || "")]);
    if (rows.length) {
      const sh = ss.getSheetByName("Itens");
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
    }
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

// Teste manual no editor: grava um pedido de exemplo (apague a linha depois).
function testePedido() {
  doPost({ postData: { contents: JSON.stringify({
    id: "TESTE", name: "Teste", spot: "Mesa 1", lang: "Português", sub: 13, fee: 1.3, total: 14.3,
    items: [{ id: "s1", name: "Coxinha", cat: "Salgados Fritos", q: 1, p: 13, o: "" }]
  }) } });
}
