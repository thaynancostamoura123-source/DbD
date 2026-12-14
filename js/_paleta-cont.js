  if (!k && !cores && RM.pronto) { RM.poe(x, { jL, jR, cL, cR, incl, pL, pR, bL, bR, abL, abR }, hex(ch.faixa || ch.camisa)); return; }
  // modelo ou textura indisponivel: o boneco de caixas segue com as cores do personagem
  if (!k && !cores) cores = { pele: hex(ch.pele), cabelo: hex(ch.cabelo), camisa: hex(ch.camisa), calca: hex(ch.calca), extra: ch.extra ? hex(ch.extra) : null };