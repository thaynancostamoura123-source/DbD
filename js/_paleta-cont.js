// =====================================================================
// PALETES — malha 3D do modelo "Pallet Dead By Daylight" (madeira pintada,
// cordas, ferragens). Dados em <script id="pp-dados"> e <script id="pp-tex0..6">.
// =====================================================================
const PP = { id: 'pp', pronto: false, lista: [], tex: [], pa: {} };

// ---------------------------------------------------------- bonecos
// Cores por personagem quando a malha/textura nao puder ser usada.
// (sem isto o sobrevivente saia sem roupa: peca sem cor definida)
function coresDoAtor(ch, k) {
  if (k) return { pele: hex(0x5a4a44), cabelo: hex(0x1a1414), camisa: hex(ch.cor), calca: hex(0x1a1716), mascara: hex(ch.mascara), olho: hex(ch.olho) };
  return { pele: hex(ch.pele), cabelo: hex(ch.cabelo), camisa: hex(ch.camisa), calca: hex(ch.calca), extra: ch.extra ? hex(ch.extra) : null };
}
