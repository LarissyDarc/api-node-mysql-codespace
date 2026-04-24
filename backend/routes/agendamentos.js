router.get("/", (req, res) => {

  db.query(`
    SELECT 
      agendamentos.id,
      clientes.nome,
      agendamentos.servico,
      agendamentos.data,
      agendamentos.hora
    FROM agendamentos
    JOIN clientes ON clientes.id = agendamentos.cliente_id
  `, (err, result) => {

    const eventos = result.map(item => ({
      title: item.nome + " - " + item.servico,
      start: item.data + "T" + item.hora
    }));

    res.json(eventos);

  });

});