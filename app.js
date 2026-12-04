/**
 * ============================================================================
 * PLANTILLA DE DATOS DEL DASHBOARD FINANCIERO (INGRESOS Y GASTOS)
 * ============================================================================
 * Instrucciones:
 * Reemplaza únicamente los valores dentro de `TEMPLATE_DATA` con tus propios
 * registros y textos. Todos los totales, balances netos, tasas de ahorro,
 * agrupaciones de la vista "General" y gráficas se calculan automáticamente.
 */
const TEMPLATE_DATA = {
  encabezado: {
    titulo: "Análisis Financiero Personal",
    subtitulo: "Septiembre, Octubre y Noviembre 2026 - Resumen de ingresos y gastos",
    footer: "Análisis Financiero Personal - Septiembre a Noviembre 2026 | Márquez Hernández Mario Gabriel",
  },

  meses: {
    mes1: {
      nombre: "Septiembre",
      // Formato ingresos: { categoria: "[Categoría / Fuente]", monto: 0.00, frecuencia: 1 }
      ingresos: [
        { categoria: "Rendimientos", monto: 3.12, frecuencia: 20 },
        { categoria: "Transporte", monto: 400.00, frecuencia: 3 },
        { categoria: "Mesada", monto: 1800.00, frecuencia: 4 },
        { categoria: "Comida", monto: 1050.00, frecuencia: 3 },
        { categoria: "Pago deuda", monto: 1843.00, frecuencia: 2 },
        { categoria: "Otros", monto: 1045.26, frecuencia: 2 },
      ],
      // Formato gastos: { categoria: "[Categoría]", tipo: "Fijo" | "Variable", monto: 0.00, frecuencia: 1 }
      gastos: [
        { categoria: "Transporte", tipo: "Fijo", monto: 649.47, frecuencia: 18 },
        { categoria: "Comida", tipo: "Fijo", monto: 869.00, frecuencia: 18 },
        { categoria: "Suscripciones", tipo: "Fijo", monto: 382.00, frecuencia: 2 },
        { categoria: "Gym", tipo: "Fijo", monto: 1000.00, frecuencia: 1 },
        { categoria: "Transporte", tipo: "Variable", monto: 918.69, frecuencia: 9 },
        { categoria: "Comida", tipo: "Variable", monto: 1242.00, frecuencia: 5 },
        { categoria: "Préstamo", tipo: "Variable", monto: 500.00, frecuencia: 1 },
        { categoria: "Otros", tipo: "Variable", monto: 1218.00, frecuencia: 5 },
      ],
    },

    mes2: {
      nombre: "Octubre",
      ingresos: [
        { categoria: "Rendimientos", monto: 3.01, frecuencia: 20 },
        { categoria: "Mesada", monto: 2400.00, frecuencia: 2 },
        { categoria: "Pago deuda", monto: 4264.42, frecuencia: 6 },
        { categoria: "Gym", monto: 500.00, frecuencia: 1 },
        { categoria: "Otros", monto: 25.24, frecuencia: 1 },
      ],
      gastos: [
        { categoria: "Transporte", tipo: "Fijo", monto: 610.46, frecuencia: 17 },
        { categoria: "Comida", tipo: "Fijo", monto: 865.00, frecuencia: 16 },
        { categoria: "Suscripciones", tipo: "Fijo", monto: 217.00, frecuencia: 2 },
        { categoria: "Gym", tipo: "Fijo", monto: 500.00, frecuencia: 1 },
        { categoria: "Pago deuda", tipo: "Fijo", monto: 327.76, frecuencia: 1 },
        { categoria: "Transporte", tipo: "Variable", monto: 519.70, frecuencia: 7 },
        { categoria: "Comida", tipo: "Variable", monto: 334.39, frecuencia: 1 },
        { categoria: "Préstamo", tipo: "Variable", monto: 815.00, frecuencia: 2 },
        { categoria: "Otros", tipo: "Variable", monto: 666.99, frecuencia: 4 },
      ],
    },

    mes3: {
      nombre: "Noviembre",
      ingresos: [
        { categoria: "Rendimientos", monto: 8.85, frecuencia: 15 },
        { categoria: "Mesada", monto: 2400.00, frecuencia: 2 },
        { categoria: "Pago deuda", monto: 5500.00, frecuencia: 2 },
        { categoria: "Beca", monto: 6600.00, frecuencia: 1 },
        { categoria: "Otros", monto: 160.00, frecuencia: 2 },
      ],
      gastos: [
        { categoria: "Transporte", tipo: "Fijo", monto: 664.72, frecuencia: 17 },
        { categoria: "Comida", tipo: "Fijo", monto: 637.00, frecuencia: 16 },
        { categoria: "Suscripciones", tipo: "Fijo", monto: 243.00, frecuencia: 2 },
        { categoria: "Transporte", tipo: "Variable", monto: 1120.72, frecuencia: 10 },
        { categoria: "Comida", tipo: "Variable", monto: 735.39, frecuencia: 4 },
        { categoria: "Préstamo", tipo: "Variable", monto: 2363.60, frecuencia: 4 },
        { categoria: "Otros", tipo: "Variable", monto: 5525.30, frecuencia: 5 },
      ],
    },
  },

  analisisPersonal: {
    descubrimientos:
      "Al analizar mis movimientos de septiembre a noviembre de 2026 (con ingresos totales de $28,002.90 y gastos de $22,925.19), descubrí que noviembre concentró tanto mi mayor flujo de entrada ($14,668.85) como mi mayor nivel de salida ($11,289.73). El repunte de ingresos se debió a la recepción de mi beca ($6,600.00), la recuperación de préstamos y gastos asumidos ($5,500.00) y mi mesada ($2,400.00). Por el lado de las salidas, aunque se reflejan $2,363.60 en préstamos otorgados a terceros —que son capital recuperable—, el verdadero pico de consumo ocurrió en la categoría Otros ($5,525.30) debido a compras aprovechando promociones de Black Friday.",
    preocupaciones:
      "Mi principal preocupación es la alta volatilidad de mis gastos variables, los cuales representaron el 69.6% de mis egresos del trimestre ($15,959.78 frente a $6,965.41 de gastos fijos). En septiembre, estos gastos variables ($3,878.69) provocaron un déficit de -$637.78; aunque logré contenerlos en octubre ($2,336.08), en noviembre se dispararon a $9,745.01 —más de 2.5 veces lo registrado en septiembre y el 86.3% del gasto de ese mes—. Este efecto de gastar más al disponer de mayor liquidez redujo mi capacidad de ahorro: de haber evitado las compras impulsivas de noviembre en Otros, mi ahorro acumulado habría pasado de $5,077.71 (18.1%) a $10,603.01.",
    patrones:
      "Mis entradas recurrentes dependen principalmente de mi mesada ($6,600.00 en el trimestre) y de la recuperación de pagos de deuda ($11,607.42), conceptos que en conjunto aportan exactamente el 65.0% de mis ingresos totales. En cuanto a egresos, mis necesidades básicas de transporte ($4,483.76) y comida ($4,682.78) —sumando sus componentes fijos y variables— mantienen un comportamiento estable y absorben el 40.0% de mi presupuesto, mientras que la categoría variable Otros concentra el 32.3% ($7,410.29). Como hábitos positivos, destaco mantener el ahorro del 50% de mi mesada y resguardar el 100% de los adeudos que me liquidan, aunque debo corregir la tendencia a relajar mi presupuesto ante descuentos temporales.",

    objetivos: [
      {
        titulo: "Blindar mi regla de ahorro (50% mesada / 100% cobros)",
        descripcion:
          "Mantener de forma disciplinada el ahorro del 50% de mi mesada y el 100% de los reembolsos de deuda que reciba, buscando sostener una tasa de ahorro global superior al 25% sin comprometer mi alimentación, estudios ni bienestar.",
      },
      {
        titulo: "Topar los gastos variables y préstamos a terceros",
        descripcion:
          "Establecer un límite mensual máximo de $1,200.00 para gastos no esenciales (categoría Otros) y acotar el monto destinado a préstamos personales, evitando que el exceso de liquidez en meses con beca se traduzca en compras impulsivas.",
      },
      {
        titulo: "Diversificar y escalar mis rendimientos financieros",
        descripcion:
          "Evitar mantener todo mi capital en una sola cuenta a la vista y canalizar mis excedentes hacia instrumentos de renta fija de bajo riesgo, logrando que los $14.98 obtenidos en rendimientos este trimestre crezcan de forma constante.",
      },
    ],

    aprendizaje: [
      "Este ejercicio me permitió contrastar mi percepción con los datos reales: aunque tengo una estructura de gastos fijos controlada ($2,321.80 mensuales en promedio), tiendo a flexibilizar demasiado mi presupuesto cuando recibo ingresos extraordinarios, lo cual quedó evidenciado en el salto de gastos variables durante noviembre.",
      "Al mismo tiempo, confirmé que cuento con una base sólida de disciplina financiera: logré revertir el déficit inicial de septiembre (-$637.78) mediante dos meses consecutivos de superávit en octubre (+$2,336.37) y noviembre (+$3,379.12), cerrando el periodo con un balance neto positivo de +$5,077.71.",
      "Finalmente, entendí que el siguiente paso natural es poner a trabajar ese ahorro. Aprovechar mi edad y horizonte de tiempo para construir un portafolio diversificado de bajo riesgo me permitirá proteger mi dinero contra compras impulsivas y generar ingresos pasivos cada vez más significativos.",
    ],
  },
};

/* ==========================================================================
   PALETAS AZULES / CIAN PARA GRÁFICAS
   ========================================================================== */
const EXPENSE_BLUE_PALETTE = [
  "#2563eb", // Azul cobalto
  "#1d4ed8", // Azul rey
  "#3b82f6", // Azul eléctrico
  "#60a5fa", // Azul claro
  "#1e40af", // Azul marino
  "#6366f1", // Índigo azulado
  "#818cf8", // Índigo claro
  "#1e3a8a", // Azul profundo
  "#93c5fd", // Azul cielo suave
];

const INCOME_CYAN_PALETTE = [
  "#38bdf8", // Cian luminoso
  "#2dd4bf", // Turquesa azulado
  "#0ea5e9", // Azul cielo
  "#0284c7", // Azul océano
  "#7dd3fc", // Cian claro
  "#06b6d4", // Cian profundo
  "#22d3ee", // Aqua brillante
];

let incomeVsExpenseMonthlyChart = null;
let evolutionChartInstance = null;
let dynamicComparisonChart = null;
let incomeDistributionChart = null;
let expenseDistributionChart = null;
let fixedVsVarChartInstance = null;

/* ==========================================================================
   UTILIDADES DE FORMATO Y CÁLCULO
   ========================================================================== */
function formatCurrency(value) {
  return value.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatFrequency(count) {
  return count === 1 ? "1 vez" : `${count} veces`;
}

function calculatePeriodStats(ingresos, gastos) {
  const totalIngresos = ingresos.reduce((acc, item) => acc + item.monto, 0);

  let totalGastos = 0;
  let fijos = 0;
  let variables = 0;

  gastos.forEach((item) => {
    totalGastos += item.monto;
    if (item.tipo.toLowerCase() === "fijo") {
      fijos += item.monto;
    } else {
      variables += item.monto;
    }
  });

  const balance = totalIngresos - totalGastos;
  const tasaAhorro = totalIngresos > 0 ? ((balance / totalIngresos) * 100).toFixed(1) : "0.0";
  const pctFijos = totalGastos > 0 ? ((fijos / totalGastos) * 100).toFixed(1) : "0.0";
  const pctVariables = totalGastos > 0 ? ((variables / totalGastos) * 100).toFixed(1) : "0.0";

  return {
    totalIngresos,
    totalGastos,
    balance,
    tasaAhorro,
    fijos,
    variables,
    pctFijos,
    pctVariables,
  };
}

/**
 * Agrupa ingresos por categoría/fuente sumando montos y frecuencias en una sola fila.
 */
function groupIncomeByCategory(ingresos) {
  const map = new Map();

  ingresos.forEach((item) => {
    const key = item.categoria.trim();
    if (!map.has(key)) {
      map.set(key, {
        categoria: key,
        monto: item.monto,
        frecuencia: item.frecuencia,
      });
    } else {
      const existing = map.get(key);
      existing.monto += item.monto;
      existing.frecuencia += item.frecuencia;
    }
  });

  return Array.from(map.values());
}

/**
 * Agrupa gastos por categoría sumando montos y frecuencias en una sola fila.
 */
function groupExpensesByCategory(gastos) {
  const map = new Map();

  gastos.forEach((item) => {
    const key = item.categoria.trim();
    if (!map.has(key)) {
      map.set(key, {
        categoria: key,
        tipos: new Set([item.tipo]),
        monto: item.monto,
        frecuencia: item.frecuencia,
      });
    } else {
      const existing = map.get(key);
      existing.tipos.add(item.tipo);
      existing.monto += item.monto;
      existing.frecuencia += item.frecuencia;
    }
  });

  return Array.from(map.values()).map((entry) => {
    const tiposArr = Array.from(entry.tipos);
    const tipoFinal = tiposArr.length > 1 ? "Mixto (Fijo / Variable)" : tiposArr[0];
    return {
      categoria: entry.categoria,
      tipo: tipoFinal,
      monto: entry.monto,
      frecuencia: entry.frecuencia,
    };
  });
}

function animateCounter(element, targetValue, duration = 850) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = targetValue * easeOut;

    element.textContent = formatCurrency(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = formatCurrency(targetValue);
    }
  }

  requestAnimationFrame(update);
}

/* ==========================================================================
   INICIALIZACIÓN DE CONTENIDO ESTÁTICO Y 4 TARJETAS DE RESUMEN
   ========================================================================== */
function renderStaticSections() {
  document.getElementById("dashboard-title").textContent = TEMPLATE_DATA.encabezado.titulo;
  document.getElementById("dashboard-subtitle").textContent = TEMPLATE_DATA.encabezado.subtitulo;
  document.getElementById("footer-text").textContent = TEMPLATE_DATA.encabezado.footer;

  const keys = ["mes1", "mes2", "mes3"];
  let allIngresos = [];
  let allGastos = [];

  keys.forEach((key) => {
    const monthObj = TEMPLATE_DATA.meses[key];
    allIngresos = allIngresos.concat(monthObj.ingresos);
    allGastos = allGastos.concat(monthObj.gastos);

    const stats = calculatePeriodStats(monthObj.ingresos, monthObj.gastos);

    document.getElementById(`btn-${key}`).textContent = monthObj.nombre;
    document.getElementById(`label-${key}`).textContent = `Resumen ${monthObj.nombre}`;

    animateCounter(document.getElementById(`ingresos-${key}`), stats.totalIngresos);
    animateCounter(document.getElementById(`gastos-${key}`), stats.totalGastos);

    const balEl = document.getElementById(`balance-${key}`);
    balEl.textContent = `${formatCurrency(stats.balance)} (${stats.tasaAhorro}%)`;
    balEl.classList.add(stats.balance >= 0 ? "balance-positive" : "balance-negative");

    document.getElementById(`fijos-${key}`).textContent =
      `Gastos fijos: ${formatCurrency(stats.fijos)} (${stats.pctFijos}%)`;
    document.getElementById(`variables-${key}`).textContent =
      `Gastos variables: ${formatCurrency(stats.variables)} (${stats.pctVariables}%)`;
  });

  // Tarjeta 4: Resumen General
  const genStats = calculatePeriodStats(allIngresos, allGastos);
  animateCounter(document.getElementById("ingresos-general"), genStats.totalIngresos);
  animateCounter(document.getElementById("gastos-general"), genStats.totalGastos);

  const genBalEl = document.getElementById("balance-general");
  genBalEl.textContent = `${formatCurrency(genStats.balance)} (${genStats.tasaAhorro}%)`;
  genBalEl.classList.add(genStats.balance >= 0 ? "balance-positive" : "balance-negative");

  document.getElementById("fijos-general").textContent =
    `Fijos acumulados: ${formatCurrency(genStats.fijos)} (${genStats.pctFijos}%)`;
  document.getElementById("variables-general").textContent =
    `Variables acumulados: ${formatCurrency(genStats.variables)} (${genStats.pctVariables}%)`;

  // Análisis personal
  const analisis = TEMPLATE_DATA.analisisPersonal;
  document.getElementById("text-descubrimientos").textContent = analisis.descubrimientos;
  document.getElementById("text-preocupaciones").textContent = analisis.preocupaciones;
  document.getElementById("text-patrones").textContent = analisis.patrones;

  // Objetivos financieros
  const goalIcons = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>`,
  ];

  document.getElementById("goals-container").innerHTML = analisis.objetivos
    .map(
      (obj, idx) => `
      <article class="goal-card">
        <div class="goal-card-title">
          ${goalIcons[idx % goalIcons.length]}
          <span>${obj.titulo}</span>
        </div>
        <p>${obj.descripcion}</p>
      </article>
    `
    )
    .join("");

  document.getElementById("text-aprendizaje").innerHTML = analisis.aprendizaje
    .map((p) => `<p>${p}</p>`)
    .join("");
}

/* ==========================================================================
   GRÁFICAS FIJAS COMPARATIVAS POR MES
   ========================================================================== */
function renderFixedCharts() {
  const keys = ["mes1", "mes2", "mes3"];
  const labels = keys.map((k) => TEMPLATE_DATA.meses[k].nombre);

  const ingresosData = keys.map((k) =>
    calculatePeriodStats(TEMPLATE_DATA.meses[k].ingresos, TEMPLATE_DATA.meses[k].gastos).totalIngresos
  );
  const gastosData = keys.map((k) =>
    calculatePeriodStats(TEMPLATE_DATA.meses[k].ingresos, TEMPLATE_DATA.meses[k].gastos).totalGastos
  );
  const fijosData = keys.map((k) =>
    calculatePeriodStats(TEMPLATE_DATA.meses[k].ingresos, TEMPLATE_DATA.meses[k].gastos).fijos
  );
  const variablesData = keys.map((k) =>
    calculatePeriodStats(TEMPLATE_DATA.meses[k].ingresos, TEMPLATE_DATA.meses[k].gastos).variables
  );

  const commonBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 850, easing: "easeOutQuart" },
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#e2e8f0",
          usePointStyle: true,
          pointStyle: "rectRounded",
          padding: 16,
          font: { family: "Plus Jakarta Sans", weight: "600", size: 12 },
        },
      },
      tooltip: {
        backgroundColor: "#04070d",
        titleColor: "#7dd3fc",
        bodyColor: "#f8fafc",
        borderColor: "rgba(56, 189, 248, 0.45)",
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)} MXN`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: "#cbd5e1",
          font: { family: "Plus Jakarta Sans", weight: "600", size: 12.5 },
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: "rgba(56, 189, 248, 0.08)" },
        ticks: {
          color: "#94a3b8",
          font: { family: "JetBrains Mono", size: 11 },
          callback: (value) => `$${value.toLocaleString("es-MX")}`,
        },
      },
    },
  };

  // Gráfica Fija 1: Ingresos vs. Gastos por Mes
  const ctx1 = document.getElementById("incomeVsExpenseMonthlyChart").getContext("2d");
  incomeVsExpenseMonthlyChart = new Chart(ctx1, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Ingresos",
          data: ingresosData,
          backgroundColor: "#38bdf8",
          hoverBackgroundColor: "#7dd3fc",
          borderRadius: 8,
          barPercentage: 0.72,
          categoryPercentage: 0.58,
        },
        {
          label: "Gastos",
          data: gastosData,
          backgroundColor: "#2563eb",
          hoverBackgroundColor: "#3b82f6",
          borderRadius: 8,
          barPercentage: 0.72,
          categoryPercentage: 0.58,
        },
      ],
    },
    options: commonBarOptions,
  });

  // Gráfica Fija 2: Evolución de Mis Gastos (Fijos vs Variables)
  const ctx2 = document.getElementById("evolutionChart").getContext("2d");
  evolutionChartInstance = new Chart(ctx2, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Gastos Fijos",
          data: fijosData,
          backgroundColor: "#1d4ed8",
          hoverBackgroundColor: "#3b82f6",
          borderRadius: 8,
          barPercentage: 0.72,
          categoryPercentage: 0.58,
        },
        {
          label: "Gastos Variables",
          data: variablesData,
          backgroundColor: "#60a5fa",
          hoverBackgroundColor: "#93c5fd",
          borderRadius: 8,
          barPercentage: 0.72,
          categoryPercentage: 0.58,
        },
      ],
    },
    options: commonBarOptions,
  });
}

/* ==========================================================================
   ACTUALIZACIÓN DINÁMICA (TABLAS + 4 GRÁFICAS DEL PERIODO SELECCIONADO)
   ========================================================================== */
function updateDynamicView(periodKey) {
  const isGeneral = periodKey === "general";

  let rawIngresos = [];
  let rawGastos = [];
  let periodLabel = "";

  if (isGeneral) {
    rawIngresos = [
      ...TEMPLATE_DATA.meses.mes1.ingresos,
      ...TEMPLATE_DATA.meses.mes2.ingresos,
      ...TEMPLATE_DATA.meses.mes3.ingresos,
    ];
    rawGastos = [
      ...TEMPLATE_DATA.meses.mes1.gastos,
      ...TEMPLATE_DATA.meses.mes2.gastos,
      ...TEMPLATE_DATA.meses.mes3.gastos,
    ];
    periodLabel = "General";

    document.getElementById("dynamic-section-title").textContent =
      "Detalle General (Acumulado por Categoría)";
    document.getElementById("filter-hint").textContent =
      "Vista consolidada de los montos y frecuencias por categoría de los tres meses (Septiembre-Noviembre).";
    document.getElementById("income-table-title").textContent = "Ingresos Generales";
    document.getElementById("expense-table-title").textContent = "Gastos Generales";
    document.getElementById("income-total-label").textContent = "Total ingresos generales";
    document.getElementById("expense-total-label").textContent = "Total gastos generales";
  } else {
    const monthObj = TEMPLATE_DATA.meses[periodKey];
    rawIngresos = monthObj.ingresos;
    rawGastos = monthObj.gastos;
    periodLabel = monthObj.nombre;

    document.getElementById("dynamic-section-title").textContent =
      `Detalle Financiero de ${monthObj.nombre}`;
    document.getElementById("filter-hint").textContent =
      `Desglose individual de entradas y salidas registradas en ${monthObj.nombre}.`;
    document.getElementById("income-table-title").textContent = `Ingresos de ${monthObj.nombre}`;
    document.getElementById("expense-table-title").textContent = `Gastos de ${monthObj.nombre}`;
    document.getElementById("income-total-label").textContent =
      `Total ingresos ${monthObj.nombre.toLowerCase()}`;
    document.getElementById("expense-total-label").textContent =
      `Total gastos ${monthObj.nombre.toLowerCase()}`;
  }

  document.getElementById("dynamic-comp-title").textContent =
    `Ingresos vs. Gastos (${periodLabel})`;

  // Agrupación en vista General; listado individual en vista por mes
  const incomeRows = isGeneral ? groupIncomeByCategory(rawIngresos) : rawIngresos;
  const expenseRows = isGeneral ? groupExpensesByCategory(rawGastos) : rawGastos;
  const stats = calculatePeriodStats(rawIngresos, rawGastos);

  // Actualizar franja superior de KPIs rápidos
  document.getElementById("strip-ingresos").textContent = `${formatCurrency(stats.totalIngresos)} MXN`;
  document.getElementById("strip-gastos").textContent = `${formatCurrency(stats.totalGastos)} MXN`;
  const stripBal = document.getElementById("strip-balance");
  stripBal.textContent = `${formatCurrency(stats.balance)} MXN (${stats.tasaAhorro}%)`;
  stripBal.className = `mono ${stats.balance >= 0 ? "balance-positive" : "balance-negative"}`;

  // Renderizar Tabla de Ingresos (Categoría / Fuente, Monto, Frecuencia)
  document.getElementById("income-table-body").innerHTML = incomeRows
    .map(
      (item, idx) => `
      <tr style="animation-delay: ${idx * 0.03}s">
        <td><strong>${item.categoria}</strong></td>
        <td class="mono income-text">${formatCurrency(item.monto)}</td>
        <td>${formatFrequency(item.frecuencia)}</td>
      </tr>
    `
    )
    .join("");

  const totalIncomeFreq = incomeRows.reduce((acc, item) => acc + item.frecuencia, 0);
  document.getElementById("income-total-amount").textContent = formatCurrency(stats.totalIngresos);
  document.getElementById("income-total-freq").textContent = formatFrequency(totalIncomeFreq);

  // Renderizar Tabla de Gastos (Categoría, Tipo, Monto, Frecuencia)
  document.getElementById("expense-table-body").innerHTML = expenseRows
    .map((item, idx) => {
      let badgeClass = "badge-variable";
      if (item.tipo.toLowerCase() === "fijo") badgeClass = "badge-fijo";
      if (item.tipo.toLowerCase().startsWith("mixto")) badgeClass = "badge-mixto";

      return `
        <tr style="animation-delay: ${idx * 0.03}s">
          <td><strong>${item.categoria}</strong></td>
          <td><span class="badge-type ${badgeClass}">${item.tipo}</span></td>
          <td class="mono">${formatCurrency(item.monto)}</td>
          <td>${formatFrequency(item.frecuencia)}</td>
        </tr>
      `;
    })
    .join("");

  const totalExpenseFreq = expenseRows.reduce((acc, item) => acc + item.frecuencia, 0);
  document.getElementById("expense-total-amount").textContent = formatCurrency(stats.totalGastos);
  document.getElementById("expense-total-freq").textContent = formatFrequency(totalExpenseFreq);

  // --------------------------------------------------------------------------
  // GRÁFICA DINÁMICA 1: Ingresos vs. Gastos vs. Balance Neto (Barras)
  // --------------------------------------------------------------------------
  const compData = [stats.totalIngresos, stats.totalGastos, Math.max(stats.balance, 0)];
  const compColors = ["#38bdf8", "#2563eb", "#2dd4bf"];

  if (dynamicComparisonChart) {
    dynamicComparisonChart.data.datasets[0].data = compData;
    dynamicComparisonChart.update();
  } else {
    const compCtx = document.getElementById("dynamicComparisonChart").getContext("2d");
    dynamicComparisonChart = new Chart(compCtx, {
      type: "bar",
      data: {
        labels: ["Ingresos", "Gastos", "Balance / Ahorro"],
        datasets: [
          {
            label: "Monto (MXN)",
            data: compData,
            backgroundColor: compColors,
            borderRadius: 8,
            barPercentage: 0.55,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 750, easing: "easeOutQuart" },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#04070d",
            titleColor: "#7dd3fc",
            bodyColor: "#f8fafc",
            borderColor: "rgba(56, 189, 248, 0.45)",
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: (ctx) => `${ctx.label}: ${formatCurrency(ctx.parsed.y)} MXN`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: "#cbd5e1",
              font: { family: "Plus Jakarta Sans", weight: "600", size: 12 },
            },
          },
          y: {
            beginAtZero: true,
            grid: { color: "rgba(56, 189, 248, 0.08)" },
            ticks: {
              color: "#94a3b8",
              font: { family: "JetBrains Mono", size: 11 },
              callback: (v) => `$${v.toLocaleString("es-MX")}`,
            },
          },
        },
      },
    });
  }

  // --------------------------------------------------------------------------
  // GRÁFICA DINÁMICA 2: Pastel de Ingresos por Categoría
  // --------------------------------------------------------------------------
  const groupedIncomes = groupIncomeByCategory(rawIngresos).sort((a, b) => b.monto - a.monto);
  const incLabels = groupedIncomes.map((g) => g.categoria);
  const incValues = groupedIncomes.map((g) => g.monto);
  const incColors = incLabels.map((_, i) => INCOME_CYAN_PALETTE[i % INCOME_CYAN_PALETTE.length]);

  if (incomeDistributionChart) {
    incomeDistributionChart.data.labels = incLabels;
    incomeDistributionChart.data.datasets[0].data = incValues;
    incomeDistributionChart.data.datasets[0].backgroundColor = incColors;
    incomeDistributionChart.update();
  } else {
    const incCtx = document.getElementById("incomeDistributionChart").getContext("2d");
    incomeDistributionChart = new Chart(incCtx, {
      type: "pie",
      data: {
        labels: incLabels,
        datasets: [
          {
            data: incValues,
            backgroundColor: incColors,
            borderColor: "#070d19",
            borderWidth: 2,
            hoverOffset: 10,
          },
        ],
      },
      options: buildPieOptions(),
    });
  }

  // --------------------------------------------------------------------------
  // GRÁFICA DINÁMICA 3: Pastel de Gastos por Categoría
  // --------------------------------------------------------------------------
  const groupedExpenses = groupExpensesByCategory(rawGastos).sort((a, b) => b.monto - a.monto);
  const expLabels = groupedExpenses.map((g) => g.categoria);
  const expValues = groupedExpenses.map((g) => g.monto);
  const expColors = expLabels.map((_, i) => EXPENSE_BLUE_PALETTE[i % EXPENSE_BLUE_PALETTE.length]);

  if (expenseDistributionChart) {
    expenseDistributionChart.data.labels = expLabels;
    expenseDistributionChart.data.datasets[0].data = expValues;
    expenseDistributionChart.data.datasets[0].backgroundColor = expColors;
    expenseDistributionChart.update();
  } else {
    const expCtx = document.getElementById("expenseDistributionChart").getContext("2d");
    expenseDistributionChart = new Chart(expCtx, {
      type: "pie",
      data: {
        labels: expLabels,
        datasets: [
          {
            data: expValues,
            backgroundColor: expColors,
            borderColor: "#070d19",
            borderWidth: 2,
            hoverOffset: 10,
          },
        ],
      },
      options: buildPieOptions(),
    });
  }

  // --------------------------------------------------------------------------
  // GRÁFICA DINÁMICA 4: Dona de Gastos Fijos vs. Variables
  // --------------------------------------------------------------------------
  const doughnutValues = [stats.fijos, stats.variables];

  if (fixedVsVarChartInstance) {
    fixedVsVarChartInstance.data.datasets[0].data = doughnutValues;
    fixedVsVarChartInstance.update();
  } else {
    const doughnutCtx = document.getElementById("fixedVsVarChart").getContext("2d");
    fixedVsVarChartInstance = new Chart(doughnutCtx, {
      type: "doughnut",
      data: {
        labels: ["Gastos Fijos", "Gastos Variables"],
        datasets: [
          {
            data: doughnutValues,
            backgroundColor: ["#2563eb", "#38bdf8"],
            hoverBackgroundColor: ["#3b82f6", "#7dd3fc"],
            borderColor: "#070d19",
            borderWidth: 3,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "58%",
        animation: { animateRotate: true, animateScale: true, duration: 750, easing: "easeOutQuart" },
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#e2e8f0",
              padding: 16,
              usePointStyle: true,
              pointStyle: "circle",
              font: { family: "Plus Jakarta Sans", size: 12, weight: "600" },
            },
          },
          tooltip: {
            backgroundColor: "#04070d",
            titleColor: "#7dd3fc",
            bodyColor: "#f8fafc",
            borderColor: "rgba(56, 189, 248, 0.45)",
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: (ctx) => {
                const val = ctx.parsed;
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                const pct = total > 0 ? ((val / total) * 100).toFixed(1) : "0.0";
                return `${ctx.label}: ${formatCurrency(val)} MXN (${pct}%)`;
              },
            },
          },
        },
      },
    });
  }
}

function buildPieOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { animateRotate: true, animateScale: true, duration: 750, easing: "easeOutQuart" },
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: "#cbd5e1",
          boxWidth: 12,
          padding: 10,
          font: { family: "Plus Jakarta Sans", size: 11, weight: "500" },
        },
      },
      tooltip: {
        backgroundColor: "#04070d",
        titleColor: "#7dd3fc",
        bodyColor: "#f8fafc",
        borderColor: "rgba(56, 189, 248, 0.45)",
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: (ctx) => {
            const val = ctx.parsed;
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = total > 0 ? ((val / total) * 100).toFixed(1) : "0.0";
            return `${ctx.label}: ${formatCurrency(val)} MXN (${pct}%)`;
          },
        },
      },
    },
  };
}

/* ==========================================================================
   EVENTOS DE BOTONES DE FILTRO Y ARRANQUE
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderStaticSections();
  renderFixedCharts();
  updateDynamicView("general");

  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      updateDynamicView(btn.getAttribute("data-period"));
    });
  });
});
