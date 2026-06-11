const acessoPadrao = { email: "gestor@sanusfood.com", senha: "123456", mfa: "000000" };
    const today = new Date("2026-06-11T12:00:00");

    const menu = [
      ["dashboard", "Dashboard", "bi-speedometer2"],
      ["usuarios", "Usuários", "bi-person-badge"],
      ["alimentos", "Alimentos", "bi-basket"],
      ["lotes", "Lotes", "bi-box-seam"],
      ["sensores", "Sensores IoT", "bi-thermometer-half"],
      ["alertas", "Alertas", "bi-bell"],
      ["inspecoes", "Inspeções", "bi-clipboard-check"],
      ["ocorrencias", "Ocorrências", "bi-exclamation-triangle"],
      ["acoes", "Ações Corretivas", "bi-tools"],
      ["rastreabilidade", "Rastreabilidade", "bi-signpost-split"],
      ["relatorios", "Relatórios", "bi-file-earmark-spreadsheet"],
      ["auditoria", "Auditoria", "bi-journal-text"],
      ["integracoes", "Órgãos Reguladores", "bi-cloud-arrow-up"]
    ];

    const schemas = {
      usuarios: {
        title: "Usuários",
        button: "Novo Usuário",
        id: "idUsuario",
        status: "status",
        columns: [["idUsuario", "ID"], ["nome", "Nome"], ["email", "E-mail"], ["perfil", "Perfil"], ["status", "Status"]],
        fields: [
          ["nome", "Nome", "text"],
          ["email", "E-mail", "email"],
          ["perfil", "Perfil", "select", ["Funcionário", "Gestor", "Auditor", "Órgão Regulador"]],
          ["senha", "Senha", "text"],
          ["status", "Status", "radio", ["ATIVO", "INATIVO"]]
        ]
      },
      alimentos: {
        title: "Alimentos",
        button: "Novo Alimento",
        id: "idAlimento",
        status: "status",
        columns: [["idAlimento", "ID"], ["nome", "Nome"], ["categoria", "Categoria"], ["fornecedor", "Fornecedor"], ["tempMin", "Temp. Min"], ["tempMax", "Temp. Max"], ["umidadeMax", "Umid. Max"], ["status", "Status"]],
        fields: [
          ["nome", "Nome", "text"],
          ["categoria", "Categoria", "select", ["Carnes", "Laticínios", "Hortifruti", "Grãos", "Bebidas", "Pronto consumo"]],
          ["fornecedor", "Fornecedor", "text"],
          ["tempMin", "Temperatura mínima", "number"],
          ["tempMax", "Temperatura máxima", "number"],
          ["umidadeMax", "Umidade máxima (%)", "number"],
          ["nutricao", "Informações nutricionais", "textarea"],
          ["status", "Status", "radio", ["ATIVO", "INATIVO"]]
        ]
      },
      lotes: {
        title: "Lotes",
        button: "Novo Lote",
        id: "idLote",
        status: "status",
        columns: [["idLote", "ID"], ["codigo", "Código"], ["alimento", "Alimento"], ["fabricacao", "Fabricação"], ["validade", "Validade"], ["quantidade", "Qtd."], ["localizacao", "Localização"], ["status", "Status"]],
        fields: [
          ["codigo", "Código do lote", "text"],
          ["alimento", "Alimento", "text"],
          ["fabricacao", "Data de fabricação", "date"],
          ["validade", "Data de validade", "date"],
          ["quantidade", "Quantidade", "number"],
          ["unidade", "Unidade", "select", ["kg", "g", "L", "un"]],
          ["localizacao", "Localização física", "text"],
          ["status", "Status", "radio", ["EM ESTOQUE", "CONSUMIDO", "DESCARTADO"]]
        ]
      },
      sensores: {
        title: "Sensores IoT",
        button: "Novo Sensor",
        id: "idSensor",
        status: "status",
        columns: [["idSensor", "ID"], ["codigo", "Código"], ["tipo", "Tipo"], ["equipamento", "Equipamento"], ["temperatura", "Temp."], ["umidade", "Umid."], ["porta", "Porta"], ["status", "Status"]],
        fields: [
          ["codigo", "Código do sensor", "text"],
          ["tipo", "Tipo", "select", ["DHT22", "DS18B20", "SHT31", "Reed Switch"]],
          ["equipamento", "Equipamento/área", "text"],
          ["temperatura", "Temperatura atual", "number"],
          ["umidade", "Umidade atual", "number"],
          ["porta", "Porta", "select", ["Fechada", "Aberta", "Não aplicável"]],
          ["status", "Status", "radio", ["ONLINE", "OFFLINE"]]
        ]
      },
      alertas: {
        title: "Alertas",
        button: "Novo Alerta",
        id: "idAlerta",
        status: "status",
        columns: [["idAlerta", "ID"], ["tipo", "Tipo"], ["criticidade", "Criticidade"], ["origem", "Origem"], ["mensagem", "Mensagem"], ["status", "Status"]],
        fields: [
          ["tipo", "Tipo", "select", ["Validade", "Temperatura", "Umidade", "Porta", "Inspeção"]],
          ["criticidade", "Criticidade", "select", ["Baixo", "Médio", "Alto", "Crítico"]],
          ["origem", "Origem", "text"],
          ["mensagem", "Mensagem", "textarea"],
          ["responsavel", "Responsável", "text"],
          ["status", "Status", "radio", ["ABERTO", "EM TRATAMENTO", "ENCERRADO"]]
        ]
      },
      inspecoes: {
        title: "Inspeções RDC 216",
        button: "Nova Inspeção",
        id: "idInspecao",
        status: "resultado",
        columns: [["idInspecao", "ID"], ["data", "Data"], ["responsavel", "Responsável"], ["area", "Área"], ["checklist", "Checklist"], ["naoConformidades", "Não conformidades"], ["resultado", "Resultado"]],
        fields: [
          ["data", "Data", "date"],
          ["hora", "Hora", "time"],
          ["responsavel", "Responsável", "text"],
          ["area", "Área inspecionada", "text"],
          ["checklist", "Checklist RDC 216", "select", ["Manipulação", "Armazenamento", "Higiene pessoal", "Controle de água", "Vetores e pragas", "Equipamentos"]],
          ["naoConformidades", "Não conformidades", "textarea"],
          ["resultado", "Resultado", "radio", ["CONFORME", "PARCIAL", "NÃO CONFORME"]]
        ]
      },
      ocorrencias: {
        title: "Ocorrências Sanitárias",
        button: "Nova Ocorrência",
        id: "idOcorrencia",
        status: "status",
        columns: [["idOcorrencia", "ID"], ["data", "Data"], ["severidade", "Severidade"], ["descricao", "Descrição"], ["responsavel", "Responsável"], ["prazo", "Prazo"], ["status", "Status"]],
        fields: [
          ["data", "Data", "date"],
          ["severidade", "Severidade", "select", ["Baixa", "Média", "Alta", "Crítica"]],
          ["descricao", "Descrição", "textarea"],
          ["responsavel", "Responsável", "text"],
          ["prazo", "Prazo de resolução", "date"],
          ["status", "Status", "radio", ["ABERTA", "EM TRATAMENTO", "ENCERRADA"]]
        ]
      },
      acoes: {
        title: "Planos de Ação Corretiva",
        button: "Novo Plano",
        id: "idAcao",
        status: "status",
        columns: [["idAcao", "ID"], ["naoConformidade", "Não conformidade"], ["acao", "Ação"], ["responsavel", "Responsável"], ["prazo", "Prazo"], ["evidencia", "Evidência"], ["status", "Status"]],
        fields: [
          ["naoConformidade", "Não conformidade", "textarea"],
          ["acao", "Ação corretiva", "textarea"],
          ["responsavel", "Responsável", "text"],
          ["prazo", "Prazo", "date"],
          ["evidencia", "Evidência/verificação", "text"],
          ["status", "Status", "radio", ["PLANEJADA", "EM EXECUÇÃO", "EFICAZ", "INEFICAZ"]]
        ]
      }
    };

    const seed = {
      usuarios: [
        { idUsuario: 1, nome: "Gestor SanusFood", email: "gestor@sanusfood.com", perfil: "Gestor", senha: "123456", status: "ATIVO" },
        { idUsuario: 2, nome: "Auditoria Externa", email: "auditor@sanusfood.com", perfil: "Auditor", senha: "123456", status: "ATIVO" }
      ],
      alimentos: [
        { idAlimento: 1, nome: "Frango resfriado", categoria: "Carnes", fornecedor: "Fornecedor Alfa", tempMin: 0, tempMax: 4, umidadeMax: 75, nutricao: "Proteína animal perecível", status: "ATIVO" },
        { idAlimento: 2, nome: "Queijo mussarela", categoria: "Laticínios", fornecedor: "Laticínios Beta", tempMin: 1, tempMax: 6, umidadeMax: 80, nutricao: "Laticínio refrigerado", status: "ATIVO" }
      ],
      lotes: [
        { idLote: 1, codigo: "FR-2026-0611", alimento: "Frango resfriado", fabricacao: "2026-06-09", validade: "2026-06-14", quantidade: 18, unidade: "kg", localizacao: "Câmara fria 01", status: "EM ESTOQUE" },
        { idLote: 2, codigo: "QJ-2026-0608", alimento: "Queijo mussarela", fabricacao: "2026-06-08", validade: "2026-06-12", quantidade: 12, unidade: "kg", localizacao: "Freezer 02", status: "EM ESTOQUE" }
      ],
      sensores: [
        { idSensor: 1, codigo: "DHT22-CF01", tipo: "DHT22", equipamento: "Câmara fria 01", temperatura: 3.2, umidade: 68, porta: "Fechada", status: "ONLINE" },
        { idSensor: 2, codigo: "SHT31-FZ02", tipo: "SHT31", equipamento: "Freezer 02", temperatura: 7.4, umidade: 83, porta: "Fechada", status: "ONLINE" }
      ],
      alertas: [
        { idAlerta: 1, tipo: "Validade", criticidade: "Alto", origem: "Lote QJ-2026-0608", mensagem: "Lote vence em 1 dia.", responsavel: "Gestor SanusFood", status: "ABERTO" },
        { idAlerta: 2, tipo: "Temperatura", criticidade: "Crítico", origem: "Freezer 02", mensagem: "Temperatura acima do parâmetro ideal para laticínios.", responsavel: "Equipe Operacional", status: "EM TRATAMENTO" }
      ],
      inspecoes: [
        { idInspecao: 1, data: "2026-06-11", hora: "10:00", responsavel: "Auditoria Externa", area: "Armazenamento", checklist: "Armazenamento", naoConformidades: "Freezer 02 acima da temperatura recomendada.", resultado: "PARCIAL" }
      ],
      ocorrencias: [
        { idOcorrencia: 1, data: "2026-06-11", severidade: "Alta", descricao: "Desvio de temperatura em equipamento refrigerado.", responsavel: "Gestor SanusFood", prazo: "2026-06-12", status: "EM TRATAMENTO" }
      ],
      acoes: [
        { idAcao: 1, naoConformidade: "Temperatura elevada no Freezer 02.", acao: "Revisar vedação, transferir lotes críticos e calibrar sensor.", responsavel: "Manutenção", prazo: "2026-06-12", evidencia: "Ordem de serviço aberta.", status: "EM EXECUÇÃO" }
      ],
      rastreabilidade: [
        { idRastro: 1, lote: "QJ-2026-0608", etapa: "Entrada", responsavel: "Funcionário", dataHora: "2026-06-08 08:20", detalhe: "Recebido do fornecedor Laticínios Beta." },
        { idRastro: 2, lote: "QJ-2026-0608", etapa: "Armazenamento", responsavel: "Gestor", dataHora: "2026-06-08 08:45", detalhe: "Armazenado no Freezer 02." },
        { idRastro: 3, lote: "QJ-2026-0608", etapa: "Alerta", responsavel: "Sistema", dataHora: "2026-06-11 09:00", detalhe: "Validade próxima e temperatura acima do limite." }
      ],
      auditoria: [],
      integracoes: [
        { orgao: "SINVISA/ANVISA", permissao: "Leitura de inspeções, ocorrências e lotes críticos", status: "Simulado" },
        { orgao: "ERP de fornecedores", permissao: "Consulta de fornecedor e lote", status: "Simulado" },
        { orgao: "Saúde pública", permissao: "Resumo anonimizado de ocorrências", status: "Simulado" }
      ]
    };

    let state = loadState();
    let currentPage = "dashboard";

    document.getElementById("loginForm").addEventListener("submit", event => {
      event.preventDefault();
      carregarLogin();
    });

    function carregarLogin() {
      const email = document.getElementById("email").value.trim();
      const senha = document.getElementById("senha").value.trim();
      const mfa = document.getElementById("mfa").value.trim();
      const usuario = state.usuarios.find(user => user.email === email && user.senha === senha && user.status === "ATIVO");

      if (((email === acessoPadrao.email && senha === acessoPadrao.senha) || usuario) && mfa === acessoPadrao.mfa) {
        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("adminShell").style.display = "grid";
        registrarAuditoria("Login", "Autenticação", `Usuário ${email} acessou o sistema`);
        buildMenu();
        render("dashboard");
        return;
      }

      document.getElementById("msgLogin").textContent = "Credenciais ou MFA inválidos.";
    }

    function loadState() {
      const saved = localStorage.getItem("sanusFoodAdmin");
      return saved ? JSON.parse(saved) : structuredClone(seed);
    }

    function saveState() {
      localStorage.setItem("sanusFoodAdmin", JSON.stringify(state));
    }

    function buildMenu() {
      document.getElementById("menuList").innerHTML = menu.map(([key, label, icon]) => `
        <button type="button" class="${key === currentPage ? "active" : ""}" onclick="render('${key}')">
          <i class="bi ${icon}"></i>${label}
        </button>
      `).join("");
    }

    function render(page) {
      currentPage = page;
      buildMenu();
      if (page === "dashboard") return renderDashboard();
      if (page === "rastreabilidade") return renderRastreabilidade();
      if (page === "relatorios") return renderRelatorios();
      if (page === "auditoria") return renderAuditoria();
      if (page === "integracoes") return renderIntegracoes();
      if (schemas[page]) return renderList(page);
    }

    function renderDashboard() {
      const lotesCriticos = state.lotes.filter(lote => diasParaVencer(lote.validade) <= 5 && lote.status === "EM ESTOQUE").length;
      const alertasAtivos = state.alertas.filter(alerta => alerta.status !== "ENCERRADO").length;
      const sensoresOnline = state.sensores.filter(sensor => sensor.status === "ONLINE").length;
      const conformes = state.inspecoes.filter(item => item.resultado === "CONFORME").length;
      const conformidade = state.inspecoes.length ? Math.round((conformes / state.inspecoes.length) * 100) : 100;

      document.getElementById("content").innerHTML = `
        <h2 class="page-title">Dashboard Gerencial</h2>
        <div class="row g-3 mb-3">
          ${metric("Conformidade sanitária", `${conformidade}%`, "bi-clipboard-check", "ok")}
          ${metric("Alertas ativos", alertasAtivos, "bi-bell", alertasAtivos ? "danger" : "ok")}
          ${metric("Sensores online", `${sensoresOnline}/${state.sensores.length}`, "bi-broadcast", "info")}
          ${metric("Lotes críticos", lotesCriticos, "bi-box-seam", lotesCriticos ? "warn" : "ok")}
        </div>
        <div class="panel">
          <div class="toolbar">
            <h3 class="h5 m-0">Mapa de risco</h3>
            <button class="btn btn-sm btn-outline-success" onclick="gerarAlertasAutomaticos()">Gerar alertas automáticos</button>
          </div>
          ${riskTable()}
        </div>
        <div class="panel">
          <h3 class="h5">Histórico recente de sensores</h3>
          ${simpleTable(["Sensor", "Equipamento", "Temperatura", "Umidade", "Porta", "Status"], state.sensores.map(s => [s.codigo, s.equipamento, `${s.temperatura} °C`, `${s.umidade}%`, s.porta, pill(s.status)]))}
        </div>
      `;
    }

    function renderList(type) {
      const schema = schemas[type];
      const rows = state[type];
      document.getElementById("content").innerHTML = `
        <h2 class="page-title">${schema.title}</h2>
        <div class="toolbar">
          <button class="btn btn-success" onclick="renderForm('${type}')"><i class="bi bi-plus-circle"></i> ${schema.button}</button>
          <input class="form-control" style="max-width: 280px" id="search" placeholder="Pesquisar" oninput="filterRows()">
        </div>
        <div class="table-responsive panel">
          <table class="table table-bordered table-striped" id="dataTable">
            <thead><tr>${schema.columns.map(([, label]) => `<th>${label}</th>`).join("")}<th>Ações</th></tr></thead>
            <tbody>${rows.map(row => tableRow(type, row)).join("") || emptyRow(schema.columns.length + 1)}</tbody>
          </table>
        </div>
      `;
    }

    function tableRow(type, row) {
      const schema = schemas[type];
      return `
        <tr>
          ${schema.columns.map(([key]) => `<td>${formatValue(row[key])}</td>`).join("")}
          <td>
            <div class="d-flex gap-1 justify-content-center">
              <button class="btn btn-sm btn-outline-primary" onclick="renderForm('${type}', ${row[schema.id]})"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-outline-danger" onclick="desativar('${type}', ${row[schema.id]})"><i class="bi bi-slash-circle"></i></button>
            </div>
          </td>
        </tr>
      `;
    }

    function renderForm(type, id = null) {
      const schema = schemas[type];
      const row = id ? state[type].find(item => Number(item[schema.id]) === Number(id)) : {};
      document.getElementById("content").innerHTML = `
        <h2 class="page-title">${id ? "Atualizar" : "Cadastrar"} ${schema.title}</h2>
        <form class="form-panel" id="crudForm">
          <div class="row">
            ${schema.fields.map(field => `<div class="col-md-6">${fieldInput(field, row)}</div>`).join("")}
          </div>
          <div class="d-flex justify-content-end gap-2">
            <button type="button" class="btn btn-outline-secondary" onclick="renderList('${type}')">Cancelar</button>
            <button type="submit" class="btn btn-success">${id ? "Atualizar" : "Cadastrar"}</button>
          </div>
        </form>
      `;
      document.getElementById("crudForm").addEventListener("submit", event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const payload = Object.fromEntries(form.entries());
        if (id) {
          const index = state[type].findIndex(item => Number(item[schema.id]) === Number(id));
          state[type][index] = { ...state[type][index], ...payload };
          registrarAuditoria("Atualização", schema.title, `Registro ${id} atualizado`);
        } else {
          payload[schema.id] = nextId(type, schema.id);
          state[type].push(payload);
          registrarAuditoria("Cadastro", schema.title, `Registro ${payload[schema.id]} cadastrado`);
        }
        saveState();
        renderList(type);
      });
    }

    function fieldInput([key, label, kind, options], row = {}) {
      const value = row[key] ?? "";
      if (kind === "select") {
        return `<div class="mb-3"><label class="form-label">${label}</label><select class="form-select" name="${key}" required><option value="">Selecione</option>${options.map(opt => `<option value="${opt}" ${value === opt ? "selected" : ""}>${opt}</option>`).join("")}</select></div>`;
      }
      if (kind === "radio") {
        return `<fieldset class="mb-3"><legend>${label}</legend>${options.map(opt => `<label class="form-check"><input class="form-check-input" type="radio" name="${key}" value="${opt}" ${(value || options[0]) === opt ? "checked" : ""}> <span>${opt}</span></label>`).join("")}</fieldset>`;
      }
      if (kind === "textarea") {
        return `<div class="mb-3"><label class="form-label">${label}</label><textarea class="form-control" name="${key}" rows="3" required>${value}</textarea></div>`;
      }
      return `<div class="mb-3"><label class="form-label">${label}</label><input class="form-control" type="${kind}" name="${key}" value="${value}" ${kind === "number" ? "step='0.01'" : ""} required></div>`;
    }

    function desativar(type, id) {
      const schema = schemas[type];
      if (!confirm("Tem certeza de que deseja alterar/desativar este registro?")) return;
      const row = state[type].find(item => Number(item[schema.id]) === Number(id));
      if (row && schema.status) {
        if (["status"].includes(schema.status)) row[schema.status] = row[schema.status] === "ATIVO" ? "INATIVO" : "ENCERRADO";
        else row[schema.status] = "ENCERRADO";
      }
      registrarAuditoria("Alteração de status", schema.title, `Registro ${id} alterado`);
      saveState();
      renderList(type);
    }

    function renderRastreabilidade() {
      const lotes = state.lotes.map(l => l.codigo);
      const loteSelecionado = lotes[0] || "";
      document.getElementById("content").innerHTML = `
        <h2 class="page-title">Rastreabilidade de Alimentos</h2>
        <div class="panel">
          <div class="toolbar">
            <select id="loteFiltro" class="form-select" style="max-width: 320px" onchange="renderRastroSelecionado()">
              ${lotes.map(lote => `<option value="${lote}">${lote}</option>`).join("")}
            </select>
            <button class="btn btn-success" onclick="registrarMovimentacao()"><i class="bi bi-plus-circle"></i> Registrar movimentação</button>
          </div>
          <div id="rastroView"></div>
        </div>
      `;
      document.getElementById("loteFiltro").value = loteSelecionado;
      renderRastroSelecionado();
    }

    function renderRastroSelecionado() {
      const lote = document.getElementById("loteFiltro").value;
      const eventos = state.rastreabilidade.filter(item => item.lote === lote);
      document.getElementById("rastroView").innerHTML = eventos.map(item => `
        <div class="trace-line">
          <strong>${item.etapa}</strong> <span class="text-muted">${item.dataHora}</span>
          <div>${item.detalhe}</div>
          <small>Responsável: ${item.responsavel}</small>
        </div>
      `).join("") || "<p class='text-muted'>Nenhuma movimentação registrada.</p>";
    }

    function registrarMovimentacao() {
      const lote = document.getElementById("loteFiltro").value;
      const etapa = prompt("Etapa da movimentação:");
      const detalhe = prompt("Detalhe da movimentação:");
      if (!etapa || !detalhe) return;
      state.rastreabilidade.push({ idRastro: nextId("rastreabilidade", "idRastro"), lote, etapa, responsavel: "Gestor", dataHora: new Date().toLocaleString("pt-BR"), detalhe });
      registrarAuditoria("Rastreabilidade", "Lotes", `Movimentação registrada para ${lote}`);
      saveState();
      renderRastroSelecionado();
    }

    function renderRelatorios() {
      document.getElementById("content").innerHTML = `
        <h2 class="page-title">Relatórios</h2>
        <div class="row g-3">
          ${reportCard("Inspeções", "inspecoes", "Checklist RDC 216 e resultados de inspeção.")}
          ${reportCard("Ocorrências", "ocorrencias", "Eventos sanitários, severidade e resolução.")}
          ${reportCard("Lotes", "lotes", "Validade, localização e status de estoque.")}
          ${reportCard("Histórico de sensores", "sensores", "Leituras atuais de temperatura, umidade e porta.")}
          ${reportCard("Auditoria", "auditoria", "Ações de usuários, módulo e conteúdo da ação.")}
        </div>
        <div class="panel mt-3">
          <h3 class="h5">Exportação em PDF</h3>
          <p class="text-muted mb-2">Use o botão abaixo para abrir a impressão do navegador e salvar como PDF.</p>
          <button class="btn btn-outline-primary" onclick="window.print()"><i class="bi bi-file-earmark-pdf"></i> Imprimir / Salvar PDF</button>
        </div>
      `;
    }

    function reportCard(title, key, description) {
      return `
        <div class="col-md-6 col-xl-4">
          <div class="panel h-100">
            <h3 class="h5">${title}</h3>
            <p class="text-muted">${description}</p>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-success" onclick="exportCSV('${key}')">CSV</button>
              <button class="btn btn-sm btn-outline-success" onclick="exportJSON('${key}')">JSON</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderAuditoria() {
      document.getElementById("content").innerHTML = `
        <h2 class="page-title">Logs de Auditoria</h2>
        <div class="panel">
          ${simpleTable(["Data/Hora", "Usuário", "Ação", "Módulo", "Conteúdo"], state.auditoria.map(log => [log.dataHora, log.usuario, log.acao, log.modulo, log.conteudo]))}
        </div>
      `;
    }

    function renderIntegracoes() {
      document.getElementById("content").innerHTML = `
        <h2 class="page-title">Integração com Órgãos Reguladores</h2>
        <div class="panel">
          <p class="text-muted">Simulação de APIs para auditores, fiscais externos, ERPs e sistemas de saúde pública com controle de permissão.</p>
          ${simpleTable(["Órgão/Sistema", "Permissão", "Status"], state.integracoes.map(item => [item.orgao, item.permissao, pill(item.status)]))}
          <button class="btn btn-success mt-2" onclick="registrarAuditoria('Integração', 'Órgãos Reguladores', 'Pacote de dados disponibilizado para auditoria externa'); alert('Pacote simulado disponibilizado com rastreabilidade.')">Disponibilizar pacote regulatório</button>
        </div>
      `;
    }

    function gerarAlertasAutomaticos() {
      state.lotes.forEach(lote => {
        const dias = diasParaVencer(lote.validade);
        if ([5, 3, 1].includes(dias) && !state.alertas.some(a => a.origem === `Lote ${lote.codigo}` && a.tipo === "Validade")) {
          state.alertas.push({ idAlerta: nextId("alertas", "idAlerta"), tipo: "Validade", criticidade: dias === 1 ? "Alto" : "Médio", origem: `Lote ${lote.codigo}`, mensagem: `Lote vence em ${dias} dia(s).`, responsavel: "Gestor", status: "ABERTO" });
        }
      });
      state.sensores.forEach(sensor => {
        const foraDoLimite = Number(sensor.temperatura) > 6 || Number(sensor.umidade) > 80 || sensor.porta === "Aberta";
        if (foraDoLimite && !state.alertas.some(a => a.origem === sensor.equipamento && a.status !== "ENCERRADO")) {
          state.alertas.push({ idAlerta: nextId("alertas", "idAlerta"), tipo: "Temperatura", criticidade: "Crítico", origem: sensor.equipamento, mensagem: "Parâmetros ambientais fora do limite configurado.", responsavel: "Equipe Operacional", status: "ABERTO" });
        }
      });
      registrarAuditoria("Alertas automáticos", "Dashboard", "Sistema verificou lotes e sensores");
      saveState();
      renderDashboard();
    }

    function simularLeituraSensor() {
      state.sensores = state.sensores.map(sensor => ({
        ...sensor,
        temperatura: Number((Number(sensor.temperatura) + (Math.random() * 4 - 1.5)).toFixed(1)),
        umidade: Math.max(40, Math.round(Number(sensor.umidade) + (Math.random() * 10 - 4))),
        porta: Math.random() > .88 ? "Aberta" : sensor.porta
      }));
      registrarAuditoria("Leitura IoT", "Sensores", "Leituras simuladas via MQTT");
      gerarAlertasAutomaticos();
    }

    function riskTable() {
      const rows = state.lotes.map(lote => {
        const dias = diasParaVencer(lote.validade);
        const risco = dias <= 1 ? "Crítico" : dias <= 3 ? "Alto" : dias <= 5 ? "Médio" : "Baixo";
        return [lote.codigo, lote.alimento, lote.localizacao, `${dias} dia(s)`, pill(risco)];
      });
      return simpleTable(["Lote", "Alimento", "Localização", "Validade", "Risco"], rows);
    }

    function metric(label, value, icon, type) {
      return `<div class="col-md-6 col-xl-3"><div class="metric"><div class="label"><i class="bi ${icon}"></i>${label}</div><strong>${value}</strong><span class="status-pill ${type}">${type.toUpperCase()}</span></div></div>`;
    }

    function simpleTable(headers, rows) {
      return `<div class="table-responsive"><table class="table table-bordered table-striped"><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c ?? "-"}</td>`).join("")}</tr>`).join("") || emptyRow(headers.length)}</tbody></table></div>`;
    }

    function filterRows() {
      const term = document.getElementById("search").value.toLowerCase();
      document.querySelectorAll("#dataTable tbody tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
      });
    }

    function exportCSV(key) {
      const rows = state[key] || [];
      if (!rows.length) return alert("Sem dados para exportar.");
      const headers = Object.keys(rows[0]);
      const csv = [headers.join(";"), ...rows.map(row => headers.map(h => `"${String(row[h] ?? "").replaceAll('"', '""')}"`).join(";"))].join("\n");
      download(`${key}.csv`, csv, "text/csv;charset=utf-8");
      registrarAuditoria("Exportação CSV", "Relatórios", `Relatório ${key} exportado`);
    }

    function exportJSON(key) {
      download(`${key}.json`, JSON.stringify(state[key] || [], null, 2), "application/json");
      registrarAuditoria("Exportação JSON", "Relatórios", `Relatório ${key} exportado`);
    }

    function download(filename, content, type) {
      const blob = new Blob([content], { type });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      URL.revokeObjectURL(link.href);
    }

    function registrarAuditoria(acao, modulo, conteudo) {
      state.auditoria.push({ idLog: nextId("auditoria", "idLog"), dataHora: new Date().toLocaleString("pt-BR"), usuario: document.getElementById("email").value || "Sistema", acao, modulo, conteudo });
      saveState();
    }

    function nextId(key, idKey) {
      return Math.max(0, ...(state[key] || []).map(item => Number(item[idKey] || 0))) + 1;
    }

    function diasParaVencer(dateText) {
      const valid = new Date(`${dateText}T12:00:00`);
      return Math.ceil((valid - today) / 86400000);
    }

    function formatValue(value) {
      if (["ATIVO", "ONLINE", "CONFORME", "EM ESTOQUE", "PAGO", "EFICAZ"].includes(value)) return pill(value);
      if (["INATIVO", "OFFLINE", "NÃO CONFORME", "DESCARTADO", "Crítico", "Alta"].includes(value)) return pill(value);
      if (["ABERTO", "ABERTA", "EM TRATAMENTO", "PARCIAL", "PLANEJADA", "EM EXECUÇÃO"].includes(value)) return pill(value);
      return value ?? "-";
    }

    function pill(value) {
      const text = String(value ?? "-");
      const lower = text.toLowerCase();
      const klass = lower.includes("crítico") || lower.includes("alta") || lower.includes("não") || lower.includes("inativo") || lower.includes("offline") || lower.includes("descartado") ? "danger" :
        lower.includes("médio") || lower.includes("parcial") || lower.includes("abert") || lower.includes("execução") || lower.includes("planejada") || lower.includes("tratamento") ? "warn" :
        lower.includes("simulado") || lower.includes("baixo") ? "info" : "ok";
      return `<span class="status-pill ${klass}">${text}</span>`;
    }

    function emptyRow(colspan) {
      return `<tr><td colspan="${colspan}" class="text-muted text-center">Nenhum registro cadastrado.</td></tr>`;
    }

    function sair() {
      document.getElementById("adminShell").style.display = "none";
      document.getElementById("loginScreen").style.display = "grid";
      document.getElementById("loginForm").reset();
    }
