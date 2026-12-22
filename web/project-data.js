// Fictional project data for the interactive atlas.
const projectProfiles = {
 cobre: {
  region:'Sonora, México', coordinates:'29.08° N · 110.96° O', operator:'Sierra Mineral Demo',
  summary:['Operación de cobre a cielo abierto con infraestructura de procesamiento. La oportunidad contempla ampliar capacidad de beneficio y sostener el capital de trabajo.','Open-pit copper operation with processing infrastructure. The opportunity covers expanded beneficiation capacity and working capital.'],
  deposit:['Pórfido cuprífero','Copper porphyry'], area:'1.240 ha', evidence:'Informe técnico de muestra · 2026',
  geology:[['Recurso indicado','Indicated resource','18,4 Mt · 0,62% Cu'],['Reserva probable','Probable reserve','7,2 Mt · 0,58% Cu'],['Estudio de referencia','Reference study','Prefactibilidad · 2026']],
  operations:[['Método','Method','Cielo abierto / Open pit'],['Capacidad instalada','Installed capacity','2.400 t/día'],['Procesamiento','Processing','Trituración y flotación'],['Infraestructura','Infrastructure','Planta, caminos y almacenamiento'],['Comercialización','Commercial offtake','Contrato de muestra sujeto a revisión']],
  legal:[['Concesión','Concession','Declarada · expediente DEMO-01'],['Permiso ambiental','Environmental permit','Documento de muestra'],['Acceso al terreno','Land access','Pendiente de revisión']],
  economics:[['Capital requerido','Capital sought','USD 2.400.000'],['Precio de referencia','Reference price','USD 4,10/lb Cu'],['Costo operativo','Operating cost','USD 2,35/lb Cu'],['Horizonte del proyecto','Project horizon','8 años / years']],
  terms:[['Uso de fondos','Use of proceeds','Ampliación de planta y capital de trabajo'],['Plazo propuesto','Proposed term','36 meses / months'],['Ticket mínimo','Minimum ticket','USD 10.000'],['Retorno objetivo ilustrativo','Illustrative target return','12% anual / year'],['Distribución propuesta','Proposed distribution','Trimestral / Quarterly']],
  risks:['Precio del cobre / Copper price','Ejecución de ampliación / Expansion execution','Permisos y agua / Permits and water']
 },
 litio: {
  region:'México · Argentina', coordinates:'24.10° N · 101.25° O', operator:'Cuenca Andina Demo',
  summary:['Proyecto transfronterizo de litio en desarrollo. La propuesta financia estudios y la etapa piloto en dos jurisdicciones.','Cross-border lithium development project. The proposal funds studies and pilot work across two jurisdictions.'],
  deposit:['Salmuera','Brine'],area:'2.100 ha',evidence:'Estudio piloto de muestra · 2026',
  geology:[['Resultados de exploración','Exploration results','Muestreo preliminar'],['Recurso','Resource','Estimación en evaluación'],['Reserva','Reserve','Sin declaración']],
  operations:[['Etapa','Stage','Desarrollo / Development'],['Proceso propuesto','Proposed process','Planta piloto'],['Infraestructura','Infrastructure','Acceso vial y energía en estudio']],
  legal:[['Derechos','Rights','Declarados en revisión'],['Permisos','Permits','Estudios ambientales pendientes']],
  economics:[['Capital requerido','Capital sought','USD 1.800.000'],['Precio de referencia','Reference price','Escenario pendiente'],['Horizonte','Horizon','6 años / years']],
  terms:[['Uso de fondos','Use of proceeds','Estudios y planta piloto'],['Plazo propuesto','Proposed term','60 meses / months'],['Ticket mínimo','Minimum ticket','USD 5.000'],['Retorno objetivo ilustrativo','Illustrative target return','15% anual / year']],
  risks:['Incertidumbre geológica / Geological uncertainty','Agua y permisos / Water and permits','Tecnología de extracción / Extraction technology']
 },
 oro: {
  region:'Andes, Perú',coordinates:'14.20° S · 72.40° O',operator:'Altiplano Demo',
  summary:['Campaña de exploración de oro con financiamiento por hitos para ampliar el conocimiento geológico.','Gold exploration campaign seeking milestone funding to improve geological knowledge.'],
  deposit:['Vetas auríferas','Gold veins'],area:'820 ha',evidence:'Informe de exploración de muestra · 2026',
  geology:[['Resultados','Results','Campaña inicial'],['Recurso','Resource','Sin declaración'],['Reserva','Reserve','Sin declaración']],
  operations:[['Etapa','Stage','Exploración / Exploration'],['Infraestructura','Infrastructure','Acceso de campaña']],
  legal:[['Concesión','Concession','Declarada · DEMO-03'],['Permisos','Permits','En revisión']],
  economics:[['Capital requerido','Capital sought','USD 950.000'],['Horizonte','Horizon','Por hitos / Milestones']],
  terms:[['Uso de fondos','Use of proceeds','Perforación y análisis'],['Plazo propuesto','Proposed term','24 meses / months'],['Ticket mínimo','Minimum ticket','USD 5.000'],['Retorno','Return','Sin estimación / Not estimated']],
  risks:['Resultado de perforación / Drilling results','Financiamiento futuro / Future funding','Liquidez limitada / Limited liquidity']
 }
};

// Additional illustrative assumptions, kept separate from verified evidence.
const projectEconomics = {
 cobre: {scenarios:[['Adverso / Downside','USD 3,30/lb','8%'],['Base','USD 4,10/lb','12%'],['Favorable / Upside','USD 4,80/lb','16%']], production:'1.800 t/día', investment:'USD 6.800.000', cashflow:'Proyección trimestral pendiente de revisión', instrument:'Participación contractual de muestra'},
 litio: {scenarios:[['Adverso / Downside','USD 9.000/t','—'],['Base','USD 12.000/t','15%'],['Favorable / Upside','USD 15.000/t','—']],production:'Piloto / Pilot',investment:'USD 3.100.000',cashflow:'Por hitos / Milestones',instrument:'Token de proyecto propuesto / Proposed project token'},
 oro: {scenarios:[],production:'Sin producción / No production',investment:'USD 420.000',cashflow:'Sin flujo operativo / No operating cash flow',instrument:'Por definir / To be defined'}
};
