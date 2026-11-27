const MUNICIPIOS_AM = [
  { nome: "Alvarães", lat: -3.2166, lon: -64.8135 },
  { nome: "Amaturá", lat: -3.3668, lon: -68.2096 },
  { nome: "Anamã", lat: -3.5750, lon: -61.3978 },
  { nome: "Anori", lat: -3.7728, lon: -61.6442 },
  { nome: "Apuí", lat: -7.1969, lon: -59.8914 },
  { nome: "Atalaia do Norte", lat: -4.3747, lon: -70.1933 },
  { nome: "Autazes", lat: -3.5797, lon: -59.1306 },
  { nome: "Barcelos", lat: -0.9834, lon: -62.9311 },
  { nome: "Barreirinha", lat: -2.7989, lon: -57.0679 },
  { nome: "Benjamin Constant", lat: -4.3777, lon: -70.0342 },
  { nome: "Beruri", lat: -3.9006, lon: -61.3742 },
  { nome: "Boa Vista do Ramos", lat: -2.9742, lon: -57.5906 },
  { nome: "Boca do Acre", lat: -8.7522, lon: -67.3978 },
  { nome: "Borba", lat: -4.3878, lon: -59.5939 },
  { nome: "Caapiranga", lat: -3.3301, lon: -61.2113 },
  { nome: "Canutama", lat: -6.5291, lon: -64.3942 },
  { nome: "Carauari", lat: -4.8828, lon: -66.8958 },
  { nome: "Careiro", lat: -3.7667, lon: -60.3667 },
  { nome: "Careiro da Várzea", lat: -3.2042, lon: -59.8264 },
  { nome: "Coari", lat: -4.0850, lon: -63.1414 },
  { nome: "Codajás", lat: -3.8361, lon: -62.0569 },
  { nome: "Eirunepé", lat: -6.6603, lon: -69.8736 },
  { nome: "Envira", lat: -7.4300, lon: -70.0233 },
  { nome: "Fonte Boa", lat: -2.5111, lon: -66.0933 },
  { nome: "Guajará", lat: -7.5472, lon: -72.5833 },
  { nome: "Humaitá", lat: -7.5061, lon: -63.0208 },
  { nome: "Ipixuna", lat: -7.0500, lon: -71.7917 },
  { nome: "Iranduba", lat: -3.2847, lon: -60.1861 },
  { nome: "Itacoatiara", lat: -3.1431, lon: -58.4442 },
  { nome: "Itamarati", lat: -6.4333, lon: -68.2500 },
  { nome: "Itapiranga", lat: -2.7492, lon: -58.0222 },
  { nome: "Japurá", lat: -1.8833, lon: -66.5833 },
  { nome: "Juruá", lat: -3.4750, lon: -66.0667 },
  { nome: "Jutaí", lat: -2.7417, lon: -66.7667 },
  { nome: "Lábrea", lat: -7.2586, lon: -64.7981 },
  { nome: "Manacapuru", lat: -3.2997, lon: -60.6206 },
  { nome: "Manaquiri", lat: -3.4250, lon: -60.4611 },
  { nome: "Manaus", lat: -3.1190, lon: -60.0217 },
  { nome: "Manicoré", lat: -5.8092, lon: -61.3003 },
  { nome: "Maraã", lat: -1.8550, lon: -65.5750 },
  { nome: "Maués", lat: -3.3836, lon: -57.7186 },
  { nome: "Nhamundá", lat: -2.1890, lon: -56.7168 },
  { nome: "Nova Olinda do Norte", lat: -3.8861, lon: -59.0942 },
  { nome: "Novo Airão", lat: -2.6234, lon: -60.9488 },
  { nome: "Novo Aripuanã", lat: -5.1208, lon: -60.3797 },
  { nome: "Parintins", lat: -2.6283, lon: -56.7358 },
  { nome: "Pauini", lat: -7.7167, lon: -66.9764 },
  { nome: "Presidente Figueiredo", lat: -2.0342, lon: -60.0250 },
  { nome: "Rio Preto da Eva", lat: -2.6933, lon: -59.7047 },
  { nome: "Santa Isabel do Rio Negro", lat: -0.4167, lon: -65.0192 },
  { nome: "Santo Antônio do Içá", lat: -3.1075, lon: -67.9397 },
  { nome: "São Gabriel da Cachoeira", lat: -0.1308, lon: -67.0892 },
  { nome: "São Paulo de Olivença", lat: -3.4665, lon: -68.9449 },
  { nome: "São Sebastião do Uatumã", lat: -2.5714, lon: -57.8700 },
  { nome: "Silves", lat: -2.8364, lon: -58.2025 },
  { nome: "Tabatinga", lat: -4.2525, lon: -69.9383 },
  { nome: "Tapauá", lat: -5.6278, lon: -63.1897 },
  { nome: "Tefé", lat: -3.3544, lon: -64.7114 },
  { nome: "Tonantins", lat: -2.8722, lon: -67.8028 },
  { nome: "Uarini", lat: -2.9889, lon: -65.1083 },
  { nome: "Urucará", lat: -2.5364, lon: -57.7600 },
  { nome: "Urucurituba", lat: -3.1333, lon: -57.7333 }
];

// Cole aqui a chave gratuita obtida em https://firms.modaps.eosdis.nasa.gov/api/map_key/
const FIRMS_MAP_KEY = "SUA_MAP_KEY_AQUI";
const FIRMS_BBOX_AM = "-73.8,-9.9,-56.0,2.3"; // oeste,sul,leste,norte
const RAIO_FOCO_KM = 100;
const TAMANHO_LOTE = 20;

const CACHE_KEY = "alerta_fumaca_am_cache_v14";
const CACHE_TTL_MS = 15 * 60 * 1000;

const inputBusca = document.getElementById("busca-municipio");
const btnLimparBusca = document.getElementById("btn-limpar-busca");
const listaSugestoes = document.getElementById("sugestoes-municipio");
const selectMunicipio = document.getElementById("municipio-select");
const btnAtualizar = document.getElementById("btn-atualizar");
const btnWhatsapp = document.getElementById("btn-whatsapp");
const statusFeedback = document.getElementById("status-feedback");
const painelPrincipal = document.getElementById("painel-principal");
const rankingLista = document.getElementById("ranking-lista");

let leiturasPorMunicipio = {};
let climaPorMunicipio = {};
let focosAtivosAM = null;
let municipioSelecionadoNome = "Manaus";
let perfilAtivo = "geral";

// Instâncias do mapa Leaflet
let mapaLeaflet = null;
let camadaFocos = null;
let camadaCalorClima = null;
let marcadorMunicipio = null;
let circuloRaio = null;

function inicializarMapa() {
  const elMapa = document.getElementById("mapa-focos");
  if (typeof L === "undefined" || !elMapa || mapaLeaflet) return;

  const inicial = MUNICIPIOS_AM.find((m) => m.nome === municipioSelecionadoNome) || MUNICIPIOS_AM[0];
  mapaLeaflet = L.map("mapa-focos", { zoomControl: true }).setView([inicial.lat, inicial.lon], 7);

  L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri",
      maxZoom: 18
    }
  ).addTo(mapaLeaflet);

  camadaCalorClima = L.layerGroup().addTo(mapaLeaflet);
  camadaFocos = L.layerGroup().addTo(mapaLeaflet);
  atualizarMapaMunicipioEFocos();

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (mapaLeaflet) mapaLeaflet.invalidateSize();
    });
    ro.observe(elMapa);
  }
}

function corPorTemperatura(tempC) {
  if (tempC >= 35) return "#dc2626";
  if (tempC >= 31) return "#f97316";
  if (tempC >= 27) return "#facc15";
  return "#38bdf8";
}

function grauParaDirecao(graus) {
  if (typeof graus !== "number" || Number.isNaN(graus)) return "--";
  const dirs = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
  return dirs[Math.round(graus / 45) % 8];
}

function corPorFrp(frp) {
  if (frp >= 80) return "#ef4444";
  if (frp >= 20) return "#f97316";
  return "#facc15";
}

function atualizarMapaMunicipioEFocos() {
  if (!mapaLeaflet || !camadaFocos || !camadaCalorClima) return;

  const munObj = MUNICIPIOS_AM.find((m) => m.nome === municipioSelecionadoNome);
  if (!munObj) return;

  mapaLeaflet.panTo([munObj.lat, munObj.lon]);
  mapaLeaflet.invalidateSize();

  if (marcadorMunicipio) mapaLeaflet.removeLayer(marcadorMunicipio);
  if (circuloRaio) mapaLeaflet.removeLayer(circuloRaio);

  const climaAtual = climaPorMunicipio[munObj.nome];
  const infoClimaPopup = climaAtual
    ? `<br>Temp: <strong>${climaAtual.temp.toFixed(1)}°C</strong> • Vento: ${climaAtual.vento.toFixed(0)} km/h (${grauParaDirecao(climaAtual.dirVento)})`
    : "";

  marcadorMunicipio = L.circleMarker([munObj.lat, munObj.lon], {
    radius: 7,
    color: "#ffffff",
    weight: 2,
    fillColor: "#0284c7",
    fillOpacity: 1
  })
    .bindPopup(`<strong>${munObj.nome} - AM</strong>${infoClimaPopup}`)
    .addTo(mapaLeaflet);

  circuloRaio = L.circle([munObj.lat, munObj.lon], {
    radius: RAIO_FOCO_KM * 1000,
    color: "#0284c7",
    weight: 2,
    dashArray: "6 6",
    fillColor: climaAtual ? corPorTemperatura(climaAtual.temp) : "#38bdf8",
    fillOpacity: 0.12
  }).addTo(mapaLeaflet);

  camadaCalorClima.clearLayers();
  MUNICIPIOS_AM.forEach((m) => {
    const c = climaPorMunicipio[m.nome];
    if (!c) return;
    const dist = distanciaKm(munObj.lat, munObj.lon, m.lat, m.lon);
    if (dist > 350) return;

    const corTemp = corPorTemperatura(c.temp);
    L.circle([m.lat, m.lon], {
      radius: 28000,
      color: corTemp,
      weight: 1,
      fillColor: corTemp,
      fillOpacity: 0.25
    })
      .bindPopup(
        `<strong>${m.nome}</strong><br>` +
        `Temperatura: <strong>${c.temp.toFixed(1)}°C</strong><br>` +
        `Vento: ${c.vento.toFixed(0)} km/h (de ${grauParaDirecao(c.dirVento)})`
      )
      .addTo(camadaCalorClima);
  });

  camadaFocos.clearLayers();
  if (!Array.isArray(focosAtivosAM) || focosAtivosAM.length === 0) return;

  focosAtivosAM.forEach((foco) => {
    const dist = distanciaKm(munObj.lat, munObj.lon, foco.lat, foco.lon);
    if (dist > 350) return;

    const cor = corPorFrp(foco.frp);
    const raioPx = foco.frp >= 80 ? 8 : foco.frp >= 20 ? 6 : 4.5;

    L.circleMarker([foco.lat, foco.lon], {
      radius: raioPx,
      color: "#111827",
      weight: 1,
      fillColor: cor,
      fillOpacity: 0.92
    })
      .bindPopup(
        `<strong>Foco de Calor (FIRMS)</strong><br>` +
        `Distância: ~${dist.toFixed(0)} km de ${munObj.nome}<br>` +
        `Potência térmica (FRP): ${foco.frp.toFixed(1)} MW`
      )
      .addTo(camadaFocos);
  });
}

function popularSelect() {
  selectMunicipio.innerHTML = "";
  MUNICIPIOS_AM.forEach((mun) => {
    const option = document.createElement("option");
    option.value = mun.nome;
    option.textContent = `${mun.nome} - AM`;
    if (mun.nome === municipioSelecionadoNome) {
      option.selected = true;
    }
    selectMunicipio.appendChild(option);
  });
}

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function atualizarSugestoesBusca() {
  const termo = normalizarTexto(inputBusca.value);
  btnLimparBusca.classList.toggle("hidden", inputBusca.value.length === 0);

  if (!termo) {
    listaSugestoes.classList.add("hidden");
    listaSugestoes.innerHTML = "";
    return;
  }

  const encontrados = MUNICIPIOS_AM.filter((m) =>
    normalizarTexto(m.nome).includes(termo)
  ).slice(0, 8);

  if (encontrados.length === 0) {
    listaSugestoes.innerHTML = `<div class="sugestao-item">Nenhum município encontrado</div>`;
    listaSugestoes.classList.remove("hidden");
    return;
  }

  listaSugestoes.innerHTML = encontrados
    .map((m) => {
      const dado = leiturasPorMunicipio[m.nome];
      const badge = dado ? `<span>${dado.pm25} µg/m³</span>` : `<span>AM</span>`;
      return `
        <button type="button" class="sugestao-item" data-nome="${m.nome}">
          <strong>${m.nome}</strong>
          ${badge}
        </button>
      `;
    })
    .join("");

  listaSugestoes.classList.remove("hidden");

  listaSugestoes.querySelectorAll(".sugestao-item[data-nome]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selecionarMunicipio(btn.dataset.nome);
      inputBusca.value = btn.dataset.nome;
      listaSugestoes.classList.add("hidden");
    });
  });
}

function selecionarMunicipio(nome) {
  if (!nome) return;
  municipioSelecionadoNome = nome;
  selectMunicipio.value = nome;
  renderizarPainelPrincipal();
}

function calcularPosicaoEscalaPercentual(pm25) {
  const v = Math.max(0, Number(pm25) || 0);
  if (v <= 15) return Math.min(20, (v / 15) * 20);
  if (v <= 35) return 20 + ((v - 15) / 20) * 20;
  if (v <= 55) return 40 + ((v - 35) / 20) * 20;
  if (v <= 150) return 60 + ((v - 55) / 95) * 20;
  return Math.min(98, 80 + ((v - 150) / 150) * 18);
}

function descreverMetricasSimples(pm25, pm10, co) {
  const explicaPm25 =
    pm25 <= 15
      ? "Pouquíssimas partículas finas — ar limpo e sem fumaça acumulada."
      : pm25 <= 35
      ? "Fumaça fina leve — pode incomodar pessoas alérgicas ou sensíveis."
      : pm25 <= 55
      ? "Fumaça fina elevada — pode causar ardor nos olhos, nariz e garganta."
      : "Fumaça fina alta — risco aumentado de falta de ar e crise respiratória.";

  const explicaPm10 =
    pm10 <= 50
      ? "Poeira, poeira de solo e fuligem em nível baixo ou moderado."
      : "Poeira e fuligem em alta — partículas maiores que irritam as vias aéreas.";

  const explicaCo =
    co < 400
      ? "Gás de queima (monóxido de carbono) em nível baixo."
      : "Gás de queima elevado — sinal frequente de fumaça de queimadas próxima.";

  return { explicaPm25, explicaPm10, explicaCo };
}

function classificarAr(pm25) {
  if (pm25 <= 15) {
    return {
      classe: "nivel-bom",
      corDot: "bom",
      titulo: "Qualidade Boa",
      resumoSimples: "Ar limpo e seguro para atividades diárias",
      descricao: "Sem acúmulo relevante de fumaça. Condições favoráveis para circular ao ar livre.",
      cuidados: {
        geral: [
          "Atividades físicas ao ar livre estão liberadas normalmente.",
          "Mantenha janelas abertas para ventilação natural da casa."
        ],
        sensiveis: [
          "Rotina normal para crianças, gestantes e idosos.",
          "Mantenha a hidratação regular ao longo do dia."
        ],
        respiratorio: [
          "Baixo risco de irritação nas vias aéreas.",
          "Mantenha sua medicação de uso contínuo conforme orientação médica."
        ],
        externo: [
          "Condições normais para trabalho externo.",
          "Beba água com frequência por causa do calor."
        ]
      }
    };
  }

  if (pm25 <= 35) {
    return {
      classe: "nivel-moderado",
      corDot: "moderado",
      titulo: "Moderado (Atenção)",
      resumoSimples: "Leve fumaça no ar — atenção para sensíveis",
      descricao: "Partículas começam a aparecer. Pessoas alérgicas ou com sensibilidade podem sentir desconforto.",
      cuidados: {
        geral: [
          "Beba bastante água ao longo do dia para manter as vias aéreas hidratadas.",
          "Evite queimar lixo, folhas ou entulhos no quintal."
        ],
        sensiveis: [
          "Pegue leve em esforços ao ar livre nos horários mais quentes e secos.",
          "Observe tosse seca ou ardência nos olhos em crianças."
        ],
        respiratorio: [
          "Tenha sua medicação/bombinha sempre por perto.",
          "Lave o nariz com soro fisiológico 0,9% ao voltar da rua."
        ],
        externo: [
          "Aumente a ingestão de água durante o expediente.",
          "Faça pausas na sombra e em locais ventilados."
        ]
      }
    };
  }

  if (pm25 <= 55) {
    return {
      classe: "nivel-ruim",
      corDot: "ruim",
      titulo: "Ruim (Alerta de Fumaça)",
      resumoSimples: "Fumaça perceptível — pode irritar garganta e olhos",
      descricao: "Concentração elevada de fumaça. Toda a população pode sentir desconforto respiratório leve a moderado.",
      cuidados: {
        geral: [
          "Evite corridas, caminhadas longas ou esportes ao ar livre.",
          "Feche janelas onde entra fumaça e use pano úmido ou umidificador nos quartos."
        ],
        sensiveis: [
          "Prefira manter crianças, idosos e gestantes em locais fechados e protegidos.",
          "Reforce a hidratação com água e soro nasal."
        ],
        respiratorio: [
          "Use máscara PFF2/N95 se precisar ficar exposto à fumaça.",
          "Evite esforço físico e siga o plano preventivo indicado pelo médico."
        ],
        externo: [
          "Recomenda-se máscara PFF2/N95 em deslocamentos e trabalho na rua.",
          "Evite fumar ou somar outras fontes de fumaça."
        ]
      }
    };
  }

  if (pm25 <= 150) {
    return {
      classe: "nivel-pessimo",
      corDot: "pessimo",
      titulo: "Péssimo (Risco à Saúde)",
      resumoSimples: "Fumaça densa — risco real para respiração",
      descricao: "Alta concentração de partículas finas. Eleva o risco de crises respiratórias e cardiovasculares.",
      cuidados: {
        geral: [
          "Suspenda exercícios e atividades físicas ao ar livre.",
          "Use máscara PFF2 ou N95 ao sair (máscaras de pano ou cirúrgicas comuns não filtram bem a fumaça fina).",
          "Feche portas e janelas; vedar frestas com pano úmido ajuda a reduzir a fumaça dentro de casa."
        ],
        sensiveis: [
          "Mantenha crianças, idosos e gestantes em ambiente interno o máximo possível.",
          "Procure atendimento médico imediato se houver chiado no peito, febre ou falta de ar."
        ],
        respiratorio: [
          "Faça lavagem nasal com soro fisiológico várias vezes ao dia.",
          "Não espere piorar para procurar uma UBS ou SPA/UPA."
        ],
        externo: [
          "Uso indispensável de respirador PFF2/N95 bem ajustado ao rosto.",
          "Reduza esforços pesados sob fumaça direta."
        ]
      }
    };
  }

  return {
    classe: "nivel-critico",
    corDot: "critico",
    titulo: "Crítico (Emergência)",
    resumoSimples: "Nível extremo — evite sair de casa",
    descricao: "Poluição severa por fumaça. Risco imediato para toda a população.",
    cuidados: {
      geral: [
        "Só saia de casa se for realmente necessário.",
        "Se sair, use máscara PFF2/N95 bem vedada.",
        "Se usar ar-condicionado, prefira modo de recirculação do ar interno."
      ],
      sensiveis: [
        "Acompanhe de perto crianças, idosos e pessoas acamadas.",
        "Em caso de cansaço ao falar ou respirar, procure urgência médica."
      ],
      respiratorio: [
        "Deixe medicações de resgate à mão e evite ficar sozinho.",
        "Use soro fisiológico para aliviar olhos e vias aéreas."
      ],
      externo: [
        "Evite tarefas externas que não sejam essenciais.",
        "Profissionais em atividade externa devem usar proteção PFF2/N95 continuamente."
      ]
    }
  };
}

function calcularTendencia(pmAtual, hourlySlice) {
  if (!Array.isArray(hourlySlice) || hourlySlice.length < 7) {
    return "Estável";
  }
  const pmFuturo = hourlySlice[6] ?? pmAtual;
  const diferenca = pmFuturo - pmAtual;

  if (diferenca > 5) return `Piora (+${diferenca.toFixed(0)} µg/m³)`;
  if (diferenca < -5) return `Melhora (${diferenca.toFixed(0)} µg/m³)`;
  return "Estável";
}

function distanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const paraRad = (deg) => (deg * Math.PI) / 180;
  const dLat = paraRad(lat2 - lat1);
  const dLon = paraRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(paraRad(lat1)) *
      Math.cos(paraRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function parsearCsvFirms(csvTexto) {
  const linhas = csvTexto.trim().split(/\r?\n/);
  if (linhas.length < 2) return [];

  const cabecalhos = linhas[0].split(",");
  const idxLat = cabecalhos.indexOf("latitude");
  const idxLon = cabecalhos.indexOf("longitude");
  const idxFrp = cabecalhos.indexOf("frp");
  if (idxLat === -1 || idxLon === -1) return [];

  return linhas
    .slice(1)
    .map((linha) => {
      const cols = linha.split(",");
      const lat = parseFloat(cols[idxLat]);
      const lon = parseFloat(cols[idxLon]);
      const frp = idxFrp >= 0 ? parseFloat(cols[idxFrp]) || 0 : 0;
      if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
      return { lat, lon, frp };
    })
    .filter(Boolean);
}

async function carregarFocosFirms() {
  if (!FIRMS_MAP_KEY || FIRMS_MAP_KEY === "SUA_MAP_KEY_AQUI") {
    focosAtivosAM = null;
    atualizarResumoFocos();
    atualizarMapaMunicipioEFocos();
    return;
  }

  const url = `https://firms.modaps.eosdis.nasa.gov/api/area/csv/${FIRMS_MAP_KEY}/VIIRS_NOAA20_NRT/${FIRMS_BBOX_AM}/1`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const csv = await resp.text();
    focosAtivosAM = parsearCsvFirms(csv);
  } catch {
    focosAtivosAM = [];
  }

  atualizarResumoFocos();
  atualizarMapaMunicipioEFocos();
}

async function carregarClimaEVentoLotes() {
  try {
    const lotes = dividirEmLotes(MUNICIPIOS_AM, TAMANHO_LOTE);
    const resultados = await Promise.all(
      lotes.map(async (lote) => {
        const lats = lote.map((m) => m.lat).join(",");
        const lons = lote.map((m) => m.lon).join(",");
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,wind_speed_10m,wind_direction_10m&timezone=America%2FManaus`;
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        return Array.isArray(json) ? json : [json];
      })
    );

    const mapaClima = {};
    lotes.forEach((lote, idxLote) => {
      const lista = resultados[idxLote] || [];
      lote.forEach((mun, idxMun) => {
        const item = lista[idxMun];
        if (!item || !item.current) return;
        mapaClima[mun.nome] = {
          temp: Number(item.current.temperature_2m ?? 0),
          vento: Number(item.current.wind_speed_10m ?? 0),
          dirVento: Number(item.current.wind_direction_10m ?? 0)
        };
      });
    });

    climaPorMunicipio = mapaClima;
    atualizarResumoFocos();
    atualizarMapaMunicipioEFocos();
  } catch {
    // Mantém mapa funcional mesmo se o endpoint meteorológico falhar
  }
}

function obterEstatisticasFocos(munObj) {
  if (!munObj || focosAtivosAM === null || focosAtivosAM.length === 0) {
    return { dentroDoRaio: 0, menorDistancia: null, frpTotal: 0 };
  }

  let dentroDoRaio = 0;
  let menorDistancia = Infinity;
  let frpTotal = 0;

  for (const foco of focosAtivosAM) {
    const dist = distanciaKm(munObj.lat, munObj.lon, foco.lat, foco.lon);
    if (dist <= RAIO_FOCO_KM) {
      dentroDoRaio++;
      frpTotal += foco.frp || 0;
    }
    if (dist < menorDistancia) menorDistancia = dist;
  }

  return {
    dentroDoRaio,
    menorDistancia: Number.isFinite(menorDistancia) ? menorDistancia : null,
    frpTotal
  };
}

function atualizarResumoFocos() {
  const elResumo = document.getElementById("resumo-focos");
  if (!elResumo) return;

  const munObj = MUNICIPIOS_AM.find((m) => m.nome === municipioSelecionadoNome);
  if (!munObj) return;

  const clima = climaPorMunicipio[munObj.nome];
  const trechoClima = clima
    ? ` • ${clima.temp.toFixed(1)}°C, vento ${clima.vento.toFixed(0)} km/h (${grauParaDirecao(clima.dirVento)})`
    : "";

  if (focosAtivosAM === null) {
    elResumo.textContent = `Queimadas a ${RAIO_FOCO_KM} km: adicione sua MAP_KEY no app.js${trechoClima}.`;
    return;
  }

  if (focosAtivosAM.length === 0) {
    elResumo.textContent = `Queimadas a ${RAIO_FOCO_KM} km de ${munObj.nome}: nenhum foco recente${trechoClima}.`;
    return;
  }

  const { dentroDoRaio, menorDistancia, frpTotal } = obterEstatisticasFocos(munObj);
  const distTexto = menorDistancia !== null ? `${menorDistancia.toFixed(0)} km` : "--";
  const frpTexto = dentroDoRaio > 0 ? ` • FRP: ${frpTotal.toFixed(0)} MW` : "";

  elResumo.textContent =
    `Queimadas a ${RAIO_FOCO_KM} km de ${munObj.nome}: ${dentroDoRaio} ` +
    `(mais perto ~${distTexto})${frpTexto}${trechoClima}.`;
}

function lerCache(ignorarExpiracao = false) {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const expirado = Date.now() - parsed.timestamp > CACHE_TTL_MS;
    if (expirado && !ignorarExpiracao) return null;
    return parsed;
  } catch {
    return null;
  }
}

function salvarCache(dadosMapa) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), dados: dadosMapa })
    );
  } catch {
    // Ignora falha de armazenamento
  }
}

function dividirEmLotes(array, tamanho) {
  const lotes = [];
  for (let i = 0; i < array.length; i += tamanho) {
    lotes.push(array.slice(i, i + tamanho));
  }
  return lotes;
}

async function consultarLoteOpenMeteo(lote) {
  const lats = lote.map((m) => m.lat).join(",");
  const lons = lote.map((m) => m.lon).join(",");
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=pm2_5,pm10,carbon_monoxide&hourly=pm2_5&forecast_days=1&timezone=America%2FManaus`;

  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }
  const json = await resposta.json();
  return Array.isArray(json) ? json : [json];
}

async function carregarTodosMunicipios(forcarRede = false) {
  statusFeedback.classList.add("hidden");

  if (!forcarRede) {
    const cacheValido = lerCache(false);
    if (cacheValido && cacheValido.dados && Object.keys(cacheValido.dados).length > 0) {
      leiturasPorMunicipio = cacheValido.dados;
      renderizarTudo(cacheValido.timestamp, true);
      return;
    }
  }

  document.getElementById("ultima-atualizacao").textContent = "Atualizando...";

  try {
    const lotes = dividirEmLotes(MUNICIPIOS_AM, TAMANHO_LOTE);
    const resultadosLotes = await Promise.all(lotes.map(consultarLoteOpenMeteo));
    const mapa = {};
    const agora = new Date();

    lotes.forEach((lote, idxLote) => {
      const respostas = resultadosLotes[idxLote] || [];
      lote.forEach((mun, idxMun) => {
        const item = respostas[idxMun];
        if (!item || !item.current) return;

        const pm25 = Number(item.current.pm2_5.toFixed(1));
        const pm10 = Number(item.current.pm10.toFixed(1));
        const co = Number(item.current.carbon_monoxide.toFixed(0));
        const classificacao = classificarAr(pm25);

        let sliceFuturo = [];
        if (item.hourly && Array.isArray(item.hourly.time) && Array.isArray(item.hourly.pm2_5)) {
          const iAtual = item.hourly.time.findIndex((t) => new Date(t) >= agora);
          const base = iAtual >= 0 ? iAtual : 0;
          sliceFuturo = item.hourly.pm2_5.slice(base, base + 7);
        }

        mapa[mun.nome] = {
          nome: mun.nome,
          pm25,
          pm10,
          co,
          classificacao,
          tendencia: calcularTendencia(pm25, sliceFuturo)
        };
      });
    });

    leiturasPorMunicipio = mapa;
    const agoraTs = Date.now();
    salvarCache(leiturasPorMunicipio);
    renderizarTudo(agoraTs, false);
  } catch {
    const cacheFallback = lerCache(true);
    if (cacheFallback && cacheFallback.dados && Object.keys(cacheFallback.dados).length > 0) {
      leiturasPorMunicipio = cacheFallback.dados;
      renderizarTudo(cacheFallback.timestamp, true);
      statusFeedback.textContent = "Sem nova resposta da rede agora — exibindo última leitura salva.";
      statusFeedback.classList.remove("hidden");
    } else {
      statusFeedback.textContent = "Não foi possível carregar os dados agora. Verifique sua conexão e tente novamente.";
      statusFeedback.classList.remove("hidden");
      document.getElementById("ultima-atualizacao").textContent = "Falha";
    }
  }
}

function renderizarRanking() {
  const ordenado = Object.values(leiturasPorMunicipio).sort((a, b) => b.pm25 - a.pm25);
  const top3 = ordenado.slice(0, 3);

  if (top3.length === 0) {
    rankingLista.innerHTML = `<span class="timestamp">Sem dados para o ranking.</span>`;
    return;
  }

  rankingLista.innerHTML = top3
    .map(
      (item, pos) => `
      <button type="button" class="ranking-item" data-municipio="${item.nome}">
        <span class="ranking-cidade">
          <span>#${pos + 1}</span>
          <span class="dot ${item.classificacao.corDot}"></span>
          <span>${item.nome}</span>
        </span>
        <span class="ranking-valor">${item.pm25} µg/m³</span>
      </button>
    `
    )
    .join("");

  rankingLista.querySelectorAll(".ranking-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      selecionarMunicipio(btn.dataset.municipio);
      painelPrincipal.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

function renderizarPainelPrincipal() {
  const dado = leiturasPorMunicipio[municipioSelecionadoNome];
  if (!dado) return;

  painelPrincipal.className = `status-card ${dado.classificacao.classe}`;
  document.getElementById("subtitulo-municipio").textContent = `${dado.nome.toUpperCase()} • AMAZONAS`;
  document.getElementById("nivel-titulo").textContent = dado.classificacao.titulo;
  document.getElementById("nivel-resumo-simples").textContent = dado.classificacao.resumoSimples;
  document.getElementById("valor-pm25").textContent = dado.pm25;
  document.getElementById("nivel-descricao").textContent = dado.classificacao.descricao;

  const ponteiro = document.getElementById("escala-ponteiro");
  if (ponteiro) {
    ponteiro.style.left = `${calcularPosicaoEscalaPercentual(dado.pm25)}%`;
  }

  document.getElementById("detalhe-pm25").textContent = `${dado.pm25} µg/m³`;
  document.getElementById("detalhe-pm10").textContent = `${dado.pm10} µg/m³`;
  document.getElementById("detalhe-co").textContent = `${dado.co} µg/m³`;
  document.getElementById("detalhe-tendencia").textContent = dado.tendencia;

  const { explicaPm25, explicaPm10, explicaCo } = descreverMetricasSimples(
    dado.pm25,
    dado.pm10,
    dado.co
  );
  document.getElementById("explica-pm25").textContent = explicaPm25;
  document.getElementById("explica-pm10").textContent = explicaPm10;
  document.getElementById("explica-co").textContent = explicaCo;

  atualizarResumoFocos();
  atualizarMapaMunicipioEFocos();
  renderizarCuidados(dado.classificacao);
}

function renderizarCuidados(classificacaoAtual) {
  const dado = classificacaoAtual || leiturasPorMunicipio[municipioSelecionadoNome]?.classificacao;
  if (!dado) return;

  const lista = dado.cuidados[perfilAtivo] || [];
  document.getElementById("lista-cuidados").innerHTML =
    `<ul>${lista.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderizarTudo(timestamp, veioDoCache) {
  const hora = new Date(timestamp).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });
  const sufixo = veioDoCache ? " (cache)" : "";
  document.getElementById("ultima-atualizacao").textContent = `${hora}${sufixo}`;

  renderizarRanking();
  renderizarPainelPrincipal();
}

// Eventos
inputBusca.addEventListener("input", atualizarSugestoesBusca);
inputBusca.addEventListener("focus", atualizarSugestoesBusca);

btnLimparBusca.addEventListener("click", () => {
  inputBusca.value = "";
  listaSugestoes.classList.add("hidden");
  btnLimparBusca.classList.add("hidden");
  inputBusca.focus();
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    listaSugestoes.classList.add("hidden");
  }
});

selectMunicipio.addEventListener("change", (e) => {
  if (!e.target.value) return;
  selecionarMunicipio(e.target.value);
});

btnAtualizar.addEventListener("click", () => {
  carregarTodosMunicipios(true);
  carregarFocosFirms();
  carregarClimaEVentoLotes();
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    perfilAtivo = btn.dataset.perfil;
    renderizarCuidados();
  });
});

btnWhatsapp.addEventListener("click", () => {
  const dado = leiturasPorMunicipio[municipioSelecionadoNome];
  if (!dado) return;

  const munObj = MUNICIPIOS_AM.find((m) => m.nome === municipioSelecionadoNome);
  const { dentroDoRaio } = obterEstatisticasFocos(munObj);
  const linhaFocos =
    focosAtivosAM && focosAtivosAM.length > 0
      ? `🔥 *Queimadas (100 km):* ${dentroDoRaio}\n`
      : "";

  const recomendacaoPrincipal = dado.classificacao.cuidados.geral[0];
  const texto =
    `🚨 *Alerta Qualidade do Ar — ${dado.nome}/AM*\n` +
    `📊 *Status:* ${dado.classificacao.titulo} (${dado.classificacao.resumoSimples})\n` +
    `🌫️ *Fumaça fina (PM2.5):* ${dado.pm25} µg/m³\n` +
    `📈 *Tendência (6h):* ${dado.tendencia}\n` +
    linhaFocos +
    `\n💡 *O que fazer:* ${recomendacaoPrincipal}\n\n` +
    `Acompanhe em tempo real no Alerta Fumaça AM.`;

  window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(texto)}`, "_blank");
});

// Inicialização
inicializarMapa();
popularSelect();
carregarTodosMunicipios(false);
carregarFocosFirms();
carregarClimaEVentoLotes();