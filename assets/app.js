/* La Pizarra de Alfonso · catálogo (cursos, temas, vídeos y PDF) y aplicación.
   Tras cambiar temas o materiales, regenera las páginas: node tools/generar-paginas.mjs */
{
/* ===================== CATÁLOGO DE VÍDEOS Y TEMAS ===================== */
const P = s => 'PLFb-Qy9krgM' + s;
const L = {
  q2b:[P('gOdHtJGHz6-yHTeAybv1PA'),'_RMy0oiSo_k',253,'Química 2º Bachillerato (curso completo)'],
  f2b:[P('gqmS3tzVNvZeRIZv2unS9C'),'OaUdNBfLoaM',142,'Física 2º Bachillerato (curso completo)'],
  q1b:[P('ia4ZyAEnkH8QZ4mEb9iIvX'),'DcWkwXvwEqg',244,'Química 1º Bachillerato (curso completo)'],
  f1b:[P('iAUED5lL2zzFUb0BuysXSW'),'S_lAcpf5oRE',91,'Física 1º Bachillerato (curso completo)'],
  e4:[P('jbCC5ip99WXFghfNhzGRj0'),'0bjv2qG1Wfw',93,'Física y Química 4º ESO (curso completo)'],
  e3:[P('imRcK4aTRdGczanV4OX8eB'),'DcWkwXvwEqg',82,'Física y Química 3º ESO (curso completo)'],
  estr:[P('hhGmVt1KlDMYJlbjL3_qN1'),'y2XrrY4ne_o',8,'Estructura atómica. Teoría atómica 1º y 2º Bach'],
  tabla:[P('gE_ws1HH-ZxeBk_PMwpgZ3'),'806RDr20SOQ',3,'Tabla periódica'],
  enlace:[P('iehIR4Z7adUby6WI7F-1rw'),'7WtUgJrF4qA',31,'Enlace químico: Lewis, geometría y fuerzas intermoleculares'],
  termo:[P('iFEcxwBA_jfbFd0gyhtAs4'),'CN6mMrySkBc',3,'Termoquímica y termodinámica: entalpía, entropía y Gibbs'],
  cin:[P('hcBVSJs2QNzOucmtrkkpss'),'Iom5AgfPvvo',7,'Cinética'],
  equi:[P('jBbwC6b_VlqLJLgiM5qOtZ'),'k1Rgs67IMAU',15,'Equilibrio químico: Kc, Kp y Le Chatelier'],
  acb:[P('h-w3nnvu9AuilartveWQwE'),'3jwhvpUiFWU',25,'Ácido-base 2º Bach: pH, neutralización y valoraciones'],
  acbEn:[P('gml1dzZbGbBk7OHxXej7TI'),'kpxslnX0fh4',3,'Acid-base (en inglés)'],
  redox:[P('gqb8HQV1RQCg637Tj6vHCP'),'zKslvcOf6Xw',41,'Reacciones redox: ion-electrón y pilas'],
  org:[P('hvq_0Lz4jDKirfvzTTS2s8'),'2KtZIpDSIE0',23,'Curso de química orgánica'],
  grav:[P('g9uynbWc0ZixR5RFLA0Tb1'),'XUA54yUreu0',41,'Campo gravitatorio: ley de gravitación y satélites'],
  elec:[P('hW-uH5qK3qdcWm9QZmquN0'),'Mr3i-Ift3N4',12,'Campo eléctrico: problemas resueltos EBAU'],
  mag:[P('hPwPTKzFnhkPldKpkWN4Pp'),'U0Zfjudg1k0',5,'Campo magnético: ejercicios y teoría EBAU'],
  ind:[P('gQc6RfHztWIIGJvzJeo9O-'),'ICgRv4nD4dQ',1,'Inducción electromagnética: Faraday y Lenz'],
  mas:[P('jPIqAnPM1mGGL14GAvSsRD'),'uTQeiD9mkdY',7,'Movimiento armónico simple: teoría y problemas'],
  ondas:[P('h7Z2zyEJw042HZiue64kvb'),'MUuq3QQoTao',1,'Ondas y movimiento ondulatorio: ejercicios EBAU'],
  opt:[P('hX1xB_6KMVHiEe5zua8XU5'),'OZwmCnqkOdI',23,'Óptica física y geométrica: ejercicios resueltos'],
  optg:[P('iLrulxYLeVaWdu0I0CuaJo'),'7QrwXUNf4s0',9,'Óptica geométrica'],
  rel:[P('i5OTpja2VupgS_e_1weZv0'),'shs3R4VPYSI',2,'Física relativista: relatividad especial'],
  cuant:[P('j0Y6o2WfHkaZkLOmzNeJ_8'),'4lpUnrOPXxc',14,'Física cuántica: dualidad y efecto fotoeléctrico'],
  nuc:[P('gLF7Gru0WqT-pjd0qJOcwg'),'RgOlAa5Ptik',27,'Física nuclear: defecto de masa y desintegración'],
  tam:[P('jephza8iOpz8vBZzoWryYK'),'ki_gpNnLqTk',8,'Teoría atómico-molecular'],
  cc:[P('gjJq1HL2y_rVqyA3uG_URh'),'fdob7cip1uw',10,'Composición centesimal'],
  fem:[P('jGc4eyTLJHIhYLbHiLfzTh'),'sFEtiNhcJ4k',24,'Fórmula empírica y molecular'],
  gases:[P('gEguoyn220aNb4UUKENjic'),'RuRpjmOz3oI',14,'Gases'],
  leyg:[P('gPtjTJwxDxRMGtUcorA-ET'),'uX1An-oOcZk',23,'Leyes de los gases: Boyle, Charles, Gay-Lussac'],
  dis:[P('jc3eXzX83InRHwCRYJSt9T'),'P0ohOGPxQfo',52,'Disoluciones'],
  esteq:[P('h4VpdWT8yLJNAW3PSgs-t9'),'55Lw2TBmACk',62,'Estequiometría: moles, gramos y reactivo limitante'],
  tiro:[P('hnMJ0sBS3xipSQ99NcFP0L'),'6ZYDffgQ9y8',14,'Movimiento en dos dimensiones. Tiro parabólico'],
  newton:[P('i0a3O60RjHvs8Z3xDsIxRa'),'QtEK1z3jt2k',41,'Leyes de Newton. Dinámica'],
  trab:[P('jgYA67OVatD-0ySh-uktc8'),'IYGUc3Af_Oo',8,'Trabajo y energía mecánica'],
  mru:[P('gg8EIjef2VS3pW1oUZ6MTR'),'MReRJieHha0',26,'Cinemática: MRU y MRUA'],
  mcu:[P('gGTuJcHEMIS5waTHCbal5A'),'KwVM4PEge0Q',4,'MCU y gravitación 4º ESO'],
  pres:[P('h07i7wfvwj0-xrOpuRK6ih'),'i6wCwCyRplk',25,'Presiones'],
  calor:[P('jYC3g-9wKPcaQmjQi7pFRb'),'BX1mbBnoO-Y',18,'Energía calorífica'],
  form:[P('gjqrdCkXEoG37mNdNZjWHt'),'LL3i53FJ9vA',10,'Formulación inorgánica desde cero'],
  fact:[P('g2uxvkS5BK8euEH_zWypGc'),'0bjv2qG1Wfw',8,'Factores de conversión y densidad'],
  graf:[P('hKktfLz7f2FK82o03g7YVh'),'zqH5hZX678s',4,'Gráficas. Ecuación de la recta'],
  atomo:[P('iMrmU56GuzSt785LhOXCNF'),'MozcgfOypqs',21,'El átomo. Modelos atómicos'],
  curio:[P('jYePd5z7ZkBIvFl-35IslC'),'_hE5fTjSRQE',27,'Curiosidades científicas'],
  mist:[P('j6fcdTUi3XYCHVXjEYC3vt'),'9xaKwaogg_g',14,'Misterios de la ciencia'],
  shorts:[P('jV01SNa3An49qhj8-RB-sP'),'vythlfoTImE',72,'Shorts'],
  chorr:[P('gsRt2tZOxsIDXZvNmmcife'),'cl5QmGdcTe0',7,'Chorradas que me encantan'],
  opos:[P('gJKZdg95shegJBcTIHQZtU'),'hPdY4Yy-1J8',2,'Oposiciones FyQ: problemas de examen'],
  blog:[P('jAtI5_ouBDkPZelESkSe9D'),'RrqF_88ZOws',10,'Blog educativo con WordPress y vídeos educativos']
};

const COURSES = [
 {id:'2-eso', name:'2 ESO', full:'Física y Química 2º ESO', color:'emerald', course:null,
  topics:[
   {s:'tema-1-magnitudes-unidades', d:'Qué es medir, las magnitudes y unidades del Sistema Internacional y cómo pasar de una unidad a otra con factores de conversión. Incluye la densidad.', t:'La medida: magnitudes, unidades y factores de conversión', pl:['fact'], k:'densidad SI cambio de unidades'},
   {s:'tema-2-graficas-tablas', d:'Cómo organizar datos en una tabla, representarlos en una gráfica e interpretar la recta y su pendiente.', t:'Gráficas y tablas de datos', pl:['graf'], k:'recta pendiente'},
   {s:'tema-3-materia-gases', d:'Los estados de agregación de la materia, la teoría cinética y el comportamiento de los gases (ley de Boyle).', t:'La materia y los gases', pl:['leyg'], k:'estados de agregación Boyle'},
   {s:'tema-4-energia-calor-temperatura', d:'Diferencia entre calor y temperatura, calor específico, cambios de estado y otras formas de energía como la luz y el sonido.', t:'Energía, calor y temperatura', pl:['calor'], k:'calor específico cambios de estado luz sonido'},
   {s:'tema-5-atomo', d:'Las partículas del átomo (protones, neutrones y electrones) y los primeros modelos atómicos.', t:'El átomo', pl:['atomo'], k:'partículas protones neutrones electrones modelos atómicos'},
   {s:'tema-6-movimiento-fuerzas', d:'Posición, trayectoria y velocidad, y las fuerzas: la ley de Hooke y la fuerza de la gravedad.', t:'Movimiento y fuerzas', pl:[], k:'velocidad posición trayectoria Hooke gravedad'},
   {s:'tema-7-examenes-finales', d:'Exámenes finales y de recuperación de Física y Química de 2º ESO para preparar la evaluación.', t:'Exámenes finales y recuperaciones', pl:[], k:'examen final julio recuperación'}
  ]},
 {id:'3-eso', name:'3 ESO', full:'Física y Química 3º ESO', color:'cyan', course:'e3',
  topics:[
   {s:'tema-1-magnitudes-unidades-densidad', d:'Magnitudes y unidades del Sistema Internacional, factores de conversión y cálculo de densidades.', t:'Magnitudes, unidades y densidad', pl:['fact'], k:'factores de conversión'},
   {s:'tema-2-graficas', d:'Representación e interpretación de gráficas en Física y Química, con la ecuación de la recta.', t:'Gráficas en Física y Química', pl:['graf'], k:'ecuación de la recta'},
   {s:'tema-3-leyes-gases', d:'Leyes de Boyle, Charles y Gay-Lussac y la ley combinada de los gases, con problemas resueltos.', t:'Leyes de los gases', pl:['leyg'], k:'Boyle Charles Gay-Lussac ley combinada'},
   {s:'tema-4-atomo-modelos-atomicos', d:'Los modelos atómicos de Thomson, Rutherford y Bohr, número atómico, número másico e isótopos.', t:'El átomo y los modelos atómicos', pl:['atomo'], k:'Thomson Rutherford Bohr isótopos'},
   {s:'tema-5-tabla-periodica', d:'Cómo se organizan los elementos en la tabla periódica: grupos, periodos y propiedades.', t:'La tabla periódica', pl:['tabla'], k:'elementos grupos periodos'},
   {s:'tema-6-formulacion-inorganica', d:'Nomenclatura y formulación de compuestos inorgánicos según las normas de la IUPAC.', t:'Formulación inorgánica', pl:['form'], k:'óxidos hidruros sales nomenclatura'},
   {s:'tema-7-mezclas-disoluciones', d:'Sustancias puras y mezclas, métodos de separación y concentración de las disoluciones.', t:'La diversidad de la materia: mezclas y disoluciones', pl:[], k:'sustancias puras mezclas separación concentración solubilidad'},
   {s:'tema-8-enlace-quimico', d:'Enlace iónico, covalente y metálico, y las propiedades de los compuestos que forman.', t:'El enlace químico y los compuestos', pl:[], k:'iónico covalente metálico masa molecular composición centesimal'},
   {s:'tema-9-reacciones-quimicas', d:'Qué es una reacción química, cómo se ajusta y cálculos con el mol y la conservación de la masa.', t:'Reacciones químicas', pl:[], k:'ajuste ecuaciones exotérmico endotérmico'},
   {s:'tema-10-examenes-finales', d:'Exámenes finales y de recuperación de Física y Química de 3º ESO.', t:'Exámenes finales y recuperaciones', pl:[], k:'examen final junio septiembre extraordinario recuperación pendientes prueba inicial'}
  ]},
 {id:'4-eso', name:'4 ESO', full:'Física y Química 4º ESO', color:'sky', course:'e4',
  topics:[
   {s:'tema-1-cinematica-mru-mrua', d:'Movimiento rectilíneo uniforme y uniformemente acelerado: ecuaciones, gráficas, caída libre y problemas resueltos.', t:'Cinemática: MRU y MRUA', pl:['mru'], k:'velocidad aceleración caída libre'},
   {s:'tema-2-dinamica-leyes-newton', d:'Las tres leyes de Newton, el rozamiento y la resolución de problemas de fuerzas.', t:'Dinámica: leyes de Newton', pl:['newton'], k:'fuerzas rozamiento plano inclinado'},
   {s:'tema-3-mcu-gravitacion', d:'Movimiento circular uniforme y la ley de gravitación universal.', t:'MCU y gravitación', pl:['mcu'], k:'movimiento circular satélites'},
   {s:'tema-4-presion-fluidos', d:'Presión, principio de Pascal, principio de Arquímedes y presión atmosférica.', t:'Presión y fluidos', pl:['pres'], k:'hidrostática Pascal Arquímedes'},
   {s:'tema-5-trabajo-energia-mecanica', d:'Trabajo, potencia y conservación de la energía mecánica.', t:'Trabajo y energía mecánica', pl:['trab'], k:'potencia conservación energía'},
   {s:'tema-6-energia-calorifica', d:'Calor, temperatura, calor específico, cambios de estado y equilibrio térmico.', t:'Energía calorífica', pl:['calor'], k:'calor específico latente'},
   {s:'tema-7-formulacion-inorganica', d:'Formulación y nomenclatura de compuestos inorgánicos para 4º ESO.', t:'Formulación inorgánica', pl:['form'], k:'óxidos sales nomenclatura'},
   {s:'tema-8-mol-disoluciones-reacciones', d:'El mol, la concentración de las disoluciones y los cálculos estequiométricos en las reacciones químicas.', t:'Química: el mol, disoluciones y reacciones', pl:[], k:'mol masa molar concentración ajuste estequiometría reacciones químicas'},
   {s:'tema-9-examenes-finales', d:'Exámenes finales y de recuperación de Física y Química de 4º ESO.', t:'Exámenes finales y recuperaciones', pl:[], k:'examen final junio julio septiembre extraordinario recuperación prueba inicial'}
  ]},
 {id:'1-bach', name:'1 Bachillerato', full:'Física y Química 1º Bachillerato', color:'violet', course:'q1b', course2:'f1b',
  topics:[
   {s:'tema-1-teoria-atomico-molecular', d:'Leyes ponderales, teoría atómica de Dalton, el mol y la masa molar.', t:'Teoría atómico-molecular', pl:['tam'], k:'leyes ponderales proporciones definidas mol'},
   {s:'tema-2-composicion-centesimal-formulas', d:'Cálculo de la composición centesimal y determinación de fórmulas empíricas y moleculares.', t:'Composición centesimal y fórmulas', pl:['cc','fem'], k:'fórmula empírica molecular'},
   {s:'tema-3-gases', d:'Ecuación de los gases ideales, presiones parciales de Dalton y problemas resueltos.', t:'Gases', pl:['gases','leyg'], k:'gases ideales PV=nRT Dalton presiones parciales'},
   {s:'tema-4-disoluciones', d:'Formas de expresar la concentración (molaridad, molalidad, fracción molar, % en masa) y preparación de disoluciones.', t:'Disoluciones', pl:['dis'], k:'molaridad riqueza densidad dilución', sim:[['disoluciones','Disoluciones']]},
   {s:'tema-5-estequiometria', d:'Cálculos estequiométricos con reactivo limitante, pureza, rendimiento y disoluciones.', t:'Estequiometría', pl:['esteq'], k:'reactivo limitante rendimiento moles', sim:[['estequiometria','Estequiometría']]},
   {s:'tema-6-estructura-atomica', d:'Modelos atómicos, números cuánticos y configuraciones electrónicas.', t:'Estructura atómica', pl:['estr'], k:'configuración electrónica'},
   {s:'tema-7-cinematica-dos-dimensiones', d:'Movimiento en el plano: tiro parabólico, movimiento circular y composición de movimientos.', t:'Cinemática en dos dimensiones', pl:['tiro'], k:'tiro parabólico horizontal vectores'},
   {s:'tema-8-dinamica', d:'Leyes de Newton, rozamiento, planos inclinados, poleas y dinámica del movimiento circular.', t:'Dinámica', pl:['newton'], k:'leyes de Newton rozamiento'},
   {s:'tema-9-trabajo-energia', d:'Trabajo, energía cinética y potencial, conservación de la energía y potencia.', t:'Trabajo y energía', pl:['trab'], k:'energía mecánica conservación'},
   {s:'tema-10-termoquimica', d:'Primer principio de la termodinámica, entalpía de reacción y ley de Hess.', t:'Termoquímica', pl:['termo'], k:'entalpía Hess calor de reacción energía de enlace espontaneidad', sim:[['termoquimica','Termoquímica']]},
   {s:'tema-11-formulacion-inorganica-organica', d:'Formulación y nomenclatura inorgánica y orgánica según la IUPAC.', t:'Formulación: inorgánica y orgánica', pl:['org'], k:'formulación nomenclatura inorgánica óxidos hidruros sales ácidos orgánica hidrocarburos grupos funcionales isomería química del carbono'},
   {s:'tema-12-examenes-recuperacion', d:'Exámenes de recuperación y de pendientes de Física y Química de 1º Bachillerato.', t:'Exámenes de recuperación y pendientes', pl:[], k:'recuperación pendientes extraordinario global repaso'}
  ]},
 {id:'quimica-2-bach', name:'Química 2 Bach', full:'Química 2º Bachillerato', color:'amber', course:'q2b',
  topics:[
   {s:'tema-1-estructura-atomica-sistema-periodico', d:'Modelo cuántico del átomo, números cuánticos, configuraciones electrónicas y propiedades periódicas, con preguntas tipo PAU.', t:'Estructura atómica y sistema periódico', pl:['estr','tabla'], k:'números cuánticos configuración electrónica propiedades periódicas'},
   {s:'tema-2-enlace-quimico', d:'Estructuras de Lewis, geometría molecular (RPECV), hibridación, polaridad y fuerzas intermoleculares.', t:'Enlace químico y fuerzas intermoleculares', pl:['enlace'], k:'Lewis TRPECV geometría polaridad Born-Haber'},
   {s:'tema-3-termoquimica', d:'Entalpía, ley de Hess, entropía y energía libre de Gibbs: cuándo una reacción es espontánea.', t:'Termoquímica', pl:['termo'], k:'entalpía Hess entropía Gibbs espontaneidad', sim:[['termoquimica','Termoquímica']]},
   {s:'tema-4-cinetica-quimica', d:'Velocidad de reacción, ecuación de velocidad, orden de reacción, energía de activación y catalizadores.', t:'Cinética química', pl:['cin'], k:'velocidad de reacción orden energía de activación catalizador', sim:[['cinetica','Cinética química']]},
   {s:'tema-5-equilibrio-quimico-solubilidad', d:'Constantes Kc y Kp, principio de Le Châtelier, producto de solubilidad y precipitación.', t:'Equilibrio químico y solubilidad', pl:['equi'], k:'Kc Kp Le Chatelier Ks precipitación', sim:[['equilibrio','Equilibrio químico'],['solubilidad','Equilibrios de solubilidad']]},
   {s:'tema-6-acido-base', d:'Teorías de Arrhenius y Brønsted-Lowry, pH, fuerza de ácidos y bases, hidrólisis, disoluciones reguladoras y valoraciones.', t:'Reacciones ácido-base', pl:['acb','acbEn'], k:'pH Ka Kb hidrólisis valoraciones tampón', sim:[['acidobase','Ácidos y bases']]},
   {s:'tema-7-redox', d:'Número de oxidación, ajuste por el método del ion-electrón, pilas, potenciales estándar y electrólisis.', t:'Reacciones redox', pl:['redox'], k:'ion-electrón pilas electrólisis Faraday', sim:[['redox','Reacciones redox']]},
   {s:'tema-8-quimica-organica', d:'Formulación orgánica, isomería y tipos de reacciones orgánicas.', t:'Química orgánica', pl:['org'], k:'formulación isomería reacciones polímeros'},
   {s:'tema-9-examenes-globales-finales', d:'Exámenes globales, finales y de recuperación de Química de 2º Bachillerato.', t:'Exámenes globales, finales y recuperaciones', pl:[], k:'global final recuperación extraordinario repaso PAU'}
  ]},
 {id:'fisica-2-bach', name:'Física 2 Bach', full:'Física 2º Bachillerato', color:'rose', course:'f2b',
  topics:[
   {s:'tema-1-campo-gravitatorio', d:'Ley de gravitación, campo y potencial gravitatorio, energía, satélites y leyes de Kepler, con problemas PAU.', t:'Campo gravitatorio', pl:['grav'], k:'satélites Kepler energía potencial órbitas'},
   {s:'tema-2-campo-electrico', d:'Ley de Coulomb, campo y potencial eléctrico, energía potencial y teorema de Gauss.', t:'Campo eléctrico', pl:['elec'], k:'Coulomb potencial cargas'},
   {s:'tema-3-campo-magnetico-induccion', d:'Fuerza de Lorentz, campos creados por corrientes, inducción electromagnética, leyes de Faraday y Lenz.', t:'Campo magnético e inducción', pl:['mag','ind'], k:'Lorentz Faraday Lenz', sim:[['oersted','Experiencia de Oersted'],['selector','Selector de velocidades y ciclotrón'],['cern','Los aceleradores del CERN']]},
   {s:'tema-4-vibraciones-ondas', d:'Movimiento armónico simple, ondas mecánicas, ecuación de onda, sonido, efecto Doppler y ondas estacionarias.', t:'Vibraciones y ondas', pl:['mas','ondas'], k:'MAS ondas sonido Doppler intensidad'},
   {s:'tema-5-optica', d:'Reflexión y refracción, ley de Snell, reflexión total, espejos, lentes e instrumentos ópticos.', t:'Óptica', pl:['opt','optg'], k:'espejos lentes refracción Snell lámina'},
   {s:'tema-6-relatividad-especial', d:'Postulados de Einstein, dilatación del tiempo, contracción de la longitud y equivalencia masa-energía.', t:'Relatividad especial', pl:['rel'], k:'dilatación del tiempo contracción longitud', sim:[['cern','Los aceleradores del CERN']]},
   {s:'tema-7-fisica-cuantica', d:'Efecto fotoeléctrico, hipótesis de De Broglie, dualidad onda-partícula y principio de incertidumbre.', t:'Física cuántica', pl:['cuant'], k:'efecto fotoeléctrico De Broglie dualidad', sim:[['fotoelectrico','Efecto fotoeléctrico']]},
   {s:'tema-8-fisica-nuclear', d:'Radiactividad, ley de desintegración, energía de enlace, fisión y fusión nuclear.', t:'Física nuclear', pl:['nuc'], k:'defecto de masa desintegración radiactividad'},
   {s:'tema-9-examenes-finales-pau', d:'Exámenes finales y PAU completas de Física de 2º Bachillerato.', t:'Exámenes finales y PAU completas', pl:[], k:'examen final global recuperación extraordinario selectividad PAU completa'}
  ]}
];
const EXTRA = ['e3','e4','f1b','q1b','f2b','q2b'];
const TABS = [['videos','Vídeos'],['apuntes','Apuntes'],['problemas','Problemas'],['examenes','Exámenes y PAU']];


/* MATERIALES PDF por tema: 'curso/tema': [...] */
const MATS = {
  '2-eso/7':[
    {code:"E2_T07_REC09",tipo:'examenes',title:"Examen final de recuperación (2009, en valencià)",url:"materiales/2-eso/e2_t07_rec09_examen-final-2009.pdf",pages:1,kb:50},
    {code:"E2_T07_FIN17",tipo:'examenes',title:"Examen final 2017",url:"materiales/2-eso/e2_t07_fin17_examen-final-2017.pdf",pages:2,kb:63},
    {code:"E2_T07_JUL17",tipo:'examenes',title:"Examen de julio 2017",url:"materiales/2-eso/e2_t07_jul17_examen-julio-2017.pdf",pages:2,kb:131},
    {code:"E2_T07_REC18",tipo:'examenes',title:"Recuperación global 2018",url:"materiales/2-eso/e2_t07_rec18_recuperacion-global-2018.pdf",pages:2,kb:53},
    {code:"E2_T07_FIN18",tipo:'examenes',title:"Examen final 2018 (en valencià)",url:"materiales/2-eso/e2_t07_fin18_examen-final-2018.pdf",pages:2,kb:91}],
  '2-eso/6':[
    {code:"E2_T06_PRO1",tipo:'problemas',title:"Elasticitat d’un moll: llei de Hooke (en valencià)",url:"materiales/2-eso/e2_t06_pro1_elasticitat-llei-de-hooke.pdf",pages:3,kb:173},
    {code:"E2_T06_EX04A",tipo:'examenes',title:"Examen de canvis de posició, 2004 (model A)",url:"materiales/2-eso/e2_t06_ex04a_examen-canvis-de-posicio-2004-a.pdf",pages:3,kb:69},
    {code:"E2_T06_EX04B",tipo:'examenes',title:"Examen de canvis de posició, 2004 (model B)",url:"materiales/2-eso/e2_t06_ex04b_examen-canvis-de-posicio-2004-b.pdf",pages:2,kb:62},
    {code:"E2_T06_EX09",tipo:'examenes',title:"Examen de forces i energia (2009, en valencià)",url:"materiales/2-eso/e2_t06_ex09_examen-forces-i-energia-2009.pdf",pages:1,kb:43},
    {code:"E2_T06_EX11",tipo:'examenes',title:"Examen del moviment (2011, en valencià)",url:"materiales/2-eso/e2_t06_ex11_examen-moviment-2011.pdf",pages:2,kb:69},
    {code:"E2_T06_EX18A",tipo:'examenes',title:"Examen del moviment (2018, en valencià)",url:"materiales/2-eso/e2_t06_ex18a_examen-moviment-2018.pdf",pages:2,kb:64},
    {code:"E2_T06_EX18B",tipo:'examenes',title:"Examen de forces i gravitació (2018, en valencià)",url:"materiales/2-eso/e2_t06_ex18b_examen-forces-i-gravitacio-2018.pdf",pages:3,kb:63}],
  '2-eso/5':[
    {code:"E2_T05_PRO1",tipo:'problemas',title:"Activitats de l’àtom (en valencià)",url:"materiales/2-eso/e2_t05_pro1_activitats-atom.pdf",pages:2,kb:154},
    {code:"E2_T05_EX16",tipo:'examenes',title:"Examen de l’àtom (2016, en valencià)",url:"materiales/2-eso/e2_t05_ex16_examen-atom-2016.pdf",pages:3,kb:111}],
  '2-eso/4':[
    {code:"E2_T04_APU1",tipo:'apuntes',title:"Presentación: transmisión de la energía térmica",url:"materiales/2-eso/e2_t04_apu1_presentacion-transmision-del-calor.pdf",pages:7,kb:341},
    {code:"E2_T04_PRO1",tipo:'problemas',title:"Activitats de Nadal: so, calor i temperatura (en valencià)",url:"materiales/2-eso/e2_t04_pro1_activitats-so-calor-temperatura.pdf",pages:2,kb:50},
    {code:"E2_T04_EX05",tipo:'examenes',title:"Examen de llum, so, calor i temperatura (2005)",url:"materiales/2-eso/e2_t04_ex05_examen-llum-so-calor-2005.pdf",pages:3,kb:203},
    {code:"E2_T04_EX15A",tipo:'examenes',title:"Examen de l’energia (2015, en valencià)",url:"materiales/2-eso/e2_t04_ex15a_examen-energia-2015.pdf",pages:3,kb:76},
    {code:"E2_T04_EX15B",tipo:'examenes',title:"Examen de calor i temperatura (2015, en valencià)",url:"materiales/2-eso/e2_t04_ex15b_examen-calor-i-temperatura-2015.pdf",pages:3,kb:438},
    {code:"E2_T04_EX15C",tipo:'examenes',title:"Examen de llum i so, temes 12 i 13 (2015)",url:"materiales/2-eso/e2_t04_ex15c_examen-llum-i-so-2015.pdf",pages:2,kb:53},
    {code:"E2_T04_EX17A",tipo:'examenes',title:"Examen de canvis químics i energia (2017, en valencià)",url:"materiales/2-eso/e2_t04_ex17a_examen-canvis-i-energia-2017.pdf",pages:2,kb:86},
    {code:"E2_T04_EX17B",tipo:'examenes',title:"Examen de calor, temperatura, moviments i forces (2017)",url:"materiales/2-eso/e2_t04_ex17b_examen-calor-i-moviments-2017.pdf",pages:1,kb:56},
    {code:"E2_T04_EX18A",tipo:'examenes',title:"Examen de calor y temperatura 2018 (modelo A)",url:"materiales/2-eso/e2_t04_ex18a_examen-calor-y-temperatura-2018-a.pdf",pages:1,kb:54},
    {code:"E2_T04_EX18B",tipo:'examenes',title:"Examen de calor y temperatura 2018 (modelo B)",url:"materiales/2-eso/e2_t04_ex18b_examen-calor-y-temperatura-2018-b.pdf",pages:2,kb:97}],
  '2-eso/3':[
    {code:"E2_T03_APU1",tipo:'apuntes',title:"Pràctica: fabrica la teua pròpia estalactita (en valencià)",url:"materiales/2-eso/e2_t03_apu1_practica-estalactita.pdf",pages:1,kb:18},
    {code:"E2_T03_EX04",tipo:'examenes',title:"Examen de sistemes materials i energia (2004, en valencià)",url:"materiales/2-eso/e2_t03_ex04_examen-sistemes-materials-2004.pdf",pages:2,kb:297},
    {code:"E2_T03_REC05A",tipo:'examenes',title:"Recuperació del tema 1: estats de la matèria (2005)",url:"materiales/2-eso/e2_t03_rec05a_recuperacio-tema-1-2005.pdf",pages:2,kb:66},
    {code:"E2_T03_REC05B",tipo:'examenes',title:"Recuperació dels temes 1 i 2 (2005)",url:"materiales/2-eso/e2_t03_rec05b_recuperacio-temes-1-i-2-2005.pdf",pages:2,kb:71},
    {code:"E2_T03_EX16",tipo:'examenes',title:"Examen de la materia (2016)",url:"materiales/2-eso/e2_t03_ex16_examen-la-materia-2016.pdf",pages:2,kb:62},
    {code:"E2_T03_EX17A",tipo:'examenes',title:"Examen de estados de la materia (2017)",url:"materiales/2-eso/e2_t03_ex17a_examen-estados-de-la-materia-2017.pdf",pages:2,kb:74},
    {code:"E2_T03_EX17B",tipo:'examenes',title:"Examen de la materia y disoluciones (2017)",url:"materiales/2-eso/e2_t03_ex17b_examen-materia-y-disoluciones-2017.pdf",pages:4,kb:88}],
  '2-eso/1':[
    {code:"E2_T01_APU1",tipo:'apuntes',title:"Presentación: ¿qué estudian la física y la química?",url:"materiales/2-eso/e2_t01_apu1_presentacion-que-es-la-fisica-y-quimica.pdf",pages:6,kb:1339},
    {code:"E2_T01_EX17",tipo:'examenes',title:"Examen del tema 2: magnituds i densitat (2017, en valencià)",url:"materiales/2-eso/e2_t01_ex17_examen-densitat-2017.pdf",pages:1,kb:46}],
  '3-eso/10':[
    {code:"E3_T10_SEP04",tipo:'examenes',title:"Examen de septiembre 2004",url:"materiales/3-eso/e3_t10_sep04_examen-septiembre-2004.pdf",pages:2,kb:88},
    {code:"E3_T10_INI05",tipo:'examenes',title:"Prueba inicial de 3º ESO (2005)",url:"materiales/3-eso/e3_t10_ini05_prueba-inicial-2005.pdf",pages:2,kb:54},
    {code:"E3_T10_PEN06",tipo:'examenes',title:"Examen de pendientes (2006)",url:"materiales/3-eso/e3_t10_pen06_examen-pendientes-2006.pdf",pages:1,kb:70},
    {code:"E3_T10_SEP06",tipo:'examenes',title:"Examen de septiembre (curso 2005-06)",url:"materiales/3-eso/e3_t10_sep06_examen-septiembre-2006.pdf",pages:1,kb:78},
    {code:"E3_T10_LAB06",tipo:'examenes',title:"Examen de material de laboratorio (septiembre 2006)",url:"materiales/3-eso/e3_t10_lab06_examen-material-de-laboratorio-2006.pdf",pages:2,kb:278},
    {code:"E3_T10_REC09",tipo:'examenes',title:"Recuperación de la 1ª evaluación (2009)",url:"materiales/3-eso/e3_t10_rec09_recuperacion-1a-evaluacion-2009.pdf",pages:1,kb:59},
    {code:"E3_T10_FIN15",tipo:'examenes',title:"Examen final de recuperación 2015",url:"materiales/3-eso/e3_t10_fin15_examen-final-2015.pdf",pages:2,kb:74},
    {code:"E3_T10_FIN16",tipo:'examenes',title:"Examen final de juny 2016 (en valencià)",url:"materiales/3-eso/e3_t10_fin16_examen-final-junio-2016.pdf",pages:1,kb:49},
    {code:"E3_T10_EXT21",tipo:'examenes',title:"Examen extraordinari 2021 (en valencià)",url:"materiales/3-eso/e3_t10_ext21_examen-extraordinario-2021.pdf",pages:1,kb:54},
    {code:"E3_T10_REC22A",tipo:'examenes',title:"Recuperación de la 1ª evaluación (2022)",url:"materiales/3-eso/e3_t10_rec22a_recuperacion-1a-evaluacion-2022.pdf",pages:2,kb:98},
    {code:"E3_T10_REC22B",tipo:'examenes',title:"Recuperación de la 2ª evaluación (2022)",url:"materiales/3-eso/e3_t10_rec22b_recuperacion-2a-evaluacion-2022.pdf",pages:3,kb:204},
    {code:"E3_T10_REC22C",tipo:'examenes',title:"Recuperación de la 1ª y 2ª evaluación (2022)",url:"materiales/3-eso/e3_t10_rec22c_recuperacion-1a-y-2a-evaluacion-2022.pdf",pages:3,kb:212},
    {code:"E3_T10_PEN22",tipo:'examenes',title:"Examen de pendientes 2022",url:"materiales/3-eso/e3_t10_pen22_examen-pendientes-2022.pdf",pages:2,kb:198},
    {code:"E3_T10_FIN22",tipo:'examenes',title:"Examen final 2022",url:"materiales/3-eso/e3_t10_fin22_examen-final-2022.pdf",pages:3,kb:171},
    {code:"E3_T10_FIN23",tipo:'examenes',title:"Examen final de recuperación 2023",url:"materiales/3-eso/e3_t10_fin23_examen-final-recuperacion-2023.pdf",pages:2,kb:77}],
  '3-eso/9':[
    {code:"E3_T09_APU1",tipo:'apuntes',title:"Práctica: procesos exotérmicos y endotérmicos",url:"materiales/3-eso/e3_t09_apu1_practica-procesos-exotermicos-y-endotermicos.pdf",pages:1,kb:37},
    {code:"E3_T09_APU2",tipo:'apuntes',title:"Práctica: fabricación de jabón con aceite usado",url:"materiales/3-eso/e3_t09_apu2_practica-fabricacion-de-jabon.pdf",pages:1,kb:36},
    {code:"E3_T09_PRO1",tipo:'problemas',title:"Actividades de ajuste de ecuaciones químicas",url:"materiales/3-eso/e3_t09_pro1_actividades-ajuste-de-ecuaciones.pdf",pages:1,kb:64},
    {code:"E3_T09_EX04",tipo:'examenes',title:"Examen de reacciones químicas (2004)",url:"materiales/3-eso/e3_t09_ex04_examen-reacciones-quimicas-2004.pdf",pages:2,kb:53}],
  '3-eso/8':[
    {code:"E3_T08_APU1",tipo:'apuntes',title:"Tema 6: el enlace químico (21 diapositivas)",url:"materiales/3-eso/e3_t08_apu1_tema-enlace-quimico.pdf",pages:21,kb:3443},
    {code:"E3_T08_APU2",tipo:'apuntes',title:"Presentación: el enlace químico (34 diapositivas)",url:"materiales/3-eso/e3_t08_apu2_presentacion-enlace-quimico.pdf",pages:34,kb:4080},
    {code:"E3_T08_PRO1",tipo:'problemas',title:"Cuestiones de enlace químico",url:"materiales/3-eso/e3_t08_pro1_preguntas-enlace-quimico.pdf",pages:2,kb:84},
    {code:"E3_T08_PRO2",tipo:'problemas',title:"Ejercicios de masa molecular y composición centesimal",url:"materiales/3-eso/e3_t08_pro2_ejercicios-composicion-centesimal.pdf",pages:1,kb:64},
    {code:"E3_T08_EX04",tipo:'examenes',title:"Examen de enlace químico (2004)",url:"materiales/3-eso/e3_t08_ex04_examen-enlace-2004.pdf",pages:1,kb:59},
    {code:"E3_T08_EX06",tipo:'examenes',title:"Examen de enlace químico (2006)",url:"materiales/3-eso/e3_t08_ex06_examen-enlace-2006.pdf",pages:1,kb:55},
    {code:"E3_T08_EX15",tipo:'examenes',title:"Examen de enlace químico (2015)",url:"materiales/3-eso/e3_t08_ex15_examen-enlace-2015.pdf",pages:1,kb:54},
    {code:"E3_T08_EX22",tipo:'examenes',title:"Examen de enlace químico 2022",url:"materiales/3-eso/e3_t08_ex22_examen-enlace-2022.pdf",pages:3,kb:99},
    {code:"E3_T08_EX23",tipo:'examenes',title:"Examen de enlace químico 2023",url:"materiales/3-eso/e3_t08_ex23_examen-enlace-2023.pdf",pages:2,kb:86}],
  '3-eso/7':[
    {code:"E3_T07_APU1",tipo:'apuntes',title:"Métodos físicos de separación de mezclas (con vídeos)",url:"materiales/3-eso/e3_t07_apu1_metodos-de-separacion.pdf",pages:3,kb:234},
    {code:"E3_T07_APU2",tipo:'apuntes',title:"Pràctica: preparació de dissolucions (en valencià)",url:"materiales/3-eso/e3_t07_apu2_practica-preparacio-dissolucions.pdf",pages:2,kb:298},
    {code:"E3_T07_APU3",tipo:'apuntes',title:"Práctica: un líquido suspendido en otro (emulsiones)",url:"materiales/3-eso/e3_t07_apu3_practica-emulsiones.pdf",pages:1,kb:46},
    {code:"E3_T07_APU4",tipo:'apuntes',title:"Práctica: determinación cualitativa de la dureza del agua",url:"materiales/3-eso/e3_t07_apu4_practica-dureza-del-agua-cualitativa.pdf",pages:1,kb:53},
    {code:"E3_T07_APU5",tipo:'apuntes',title:"Práctica: determinación cuantitativa de la dureza del agua",url:"materiales/3-eso/e3_t07_apu5_practica-dureza-del-agua-cuantitativa.pdf",pages:1,kb:77},
    {code:"E3_T07_PRO1",tipo:'problemas',title:"Ejercicios de disoluciones y solubilidad",url:"materiales/3-eso/e3_t07_pro1_ejercicios-disoluciones-y-solubilidad.pdf",pages:2,kb:78},
    {code:"E3_T07_EX03",tipo:'examenes',title:"Examen de los sistemas materiales (2003)",url:"materiales/3-eso/e3_t07_ex03_examen-sistemas-materiales-2003.pdf",pages:1,kb:41},
    {code:"E3_T07_EX05",tipo:'examenes',title:"Examen de clasificación de la materia (2005)",url:"materiales/3-eso/e3_t07_ex05_examen-clasificacion-materia-2005.pdf",pages:2,kb:719},
    {code:"E3_T07_EX07A",tipo:'examenes',title:"Examen de la diversidad de la materia, 2007 (modelo A)",url:"materiales/3-eso/e3_t07_ex07a_examen-diversidad-materia-2007-a.pdf",pages:2,kb:711},
    {code:"E3_T07_EX07B",tipo:'examenes',title:"Examen de la diversidad de la materia, 2007 (modelo B)",url:"materiales/3-eso/e3_t07_ex07b_examen-diversidad-materia-2007-b.pdf",pages:2,kb:72},
    {code:"E3_T07_EX09A",tipo:'examenes',title:"Examen del tema 2: la materia (2009)",url:"materiales/3-eso/e3_t07_ex09a_examen-tema-2-2009.pdf",pages:2,kb:57},
    {code:"E3_T07_EX09B",tipo:'examenes',title:"Examen de la diversidad de la materia (2009)",url:"materiales/3-eso/e3_t07_ex09b_examen-diversidad-materia-2009.pdf",pages:2,kb:704},
    {code:"E3_T07_EX14A",tipo:'examenes',title:"Examen de la diversidad de la materia (2014)",url:"materiales/3-eso/e3_t07_ex14a_examen-diversidad-materia-2014.pdf",pages:3,kb:396},
    {code:"E3_T07_EX14B",tipo:'examenes',title:"Examen de disoluciones y solubilidad (2014)",url:"materiales/3-eso/e3_t07_ex14b_examen-disoluciones-y-solubilidad-2014.pdf",pages:2,kb:702},
    {code:"E3_T07_EX14C",tipo:'examenes',title:"Examen de los sistemas materiales (2014)",url:"materiales/3-eso/e3_t07_ex14c_examen-sistemas-materiales-2014.pdf",pages:1,kb:56},
    {code:"E3_T07_EX15",tipo:'examenes',title:"Examen de la diversidad de la materia (curso 2014-15)",url:"materiales/3-eso/e3_t07_ex15_examen-diversidad-materia-2015.pdf",pages:2,kb:388},
    {code:"E3_T07_EX16",tipo:'examenes',title:"Examen de la diversidad de la materia 2016",url:"materiales/3-eso/e3_t07_ex16_examen-diversidad-materia-2016.pdf",pages:2,kb:395},
    {code:"E3_T07_EX19",tipo:'examenes',title:"Examen de disoluciones 2019",url:"materiales/3-eso/e3_t07_ex19_examen-disoluciones-2019.pdf",pages:3,kb:141},
    {code:"E3_T07_EX20",tipo:'examenes',title:"Examen de la diversidad de la materia 2020",url:"materiales/3-eso/e3_t07_ex20_examen-diversidad-materia-2020.pdf",pages:3,kb:173},
    {code:"E3_T07_EX21",tipo:'examenes',title:"Examen de la diversidad de la materia 2021",url:"materiales/3-eso/e3_t07_ex21_examen-diversidad-materia-2021.pdf",pages:2,kb:163},
    {code:"E3_T07_EX22",tipo:'examenes',title:"Examen de disoluciones y solubilidad (2022)",url:"materiales/3-eso/e3_t07_ex22_examen-disoluciones-y-solubilidad-2022.pdf",pages:2,kb:152}],
  '3-eso/6':[
    {code:"E3_T06_APU1",tipo:'apuntes',title:"Apuntes de formulación inorgánica",url:"materiales/3-eso/e3_t06_apu1_apuntes-formulacion-inorganica.pdf",pages:5,kb:174},
    {code:"E3_T06_APU2",tipo:'apuntes',title:"Tabla de estados de oxidación",url:"materiales/3-eso/e3_t06_apu2_tabla-estados-de-oxidacion.pdf",pages:1,kb:50},
    {code:"E3_T06_APU3",tipo:'apuntes',title:"Tabla de valencias (2022)",url:"materiales/3-eso/e3_t06_apu3_tabla-de-valencias.pdf",pages:1,kb:52},
    {code:"E3_T06_PRO1",tipo:'problemas',title:"Ejercicios de hidruros",url:"materiales/3-eso/e3_t06_pro1_ejercicios-hidruros.pdf",pages:9,kb:526},
    {code:"E3_T06_PRO2",tipo:'problemas',title:"Ejercicios de hidruros resueltos",url:"materiales/3-eso/e3_t06_pro2_ejercicios-hidruros-resueltos.pdf",pages:10,kb:570},
    {code:"E3_T06_PRO3",tipo:'problemas',title:"Ejercicios de peróxidos",url:"materiales/3-eso/e3_t06_pro3_ejercicios-peroxidos.pdf",pages:1,kb:66},
    {code:"E3_T06_PRO4",tipo:'problemas',title:"Ejercicios de peróxidos resueltos",url:"materiales/3-eso/e3_t06_pro4_ejercicios-peroxidos-resueltos.pdf",pages:1,kb:71},
    {code:"E3_T06_PRO5",tipo:'problemas',title:"Tablas para practicar formulación inorgánica",url:"materiales/3-eso/e3_t06_pro5_tablas-formulacion-inorganica.pdf",pages:5,kb:316},
    {code:"E3_T06_PRO6",tipo:'problemas',title:"Ejercicios de oxoácidos y oxisales",url:"materiales/3-eso/e3_t06_pro6_ejercicios-oxoacidos-y-oxisales.pdf",pages:1,kb:51},
    {code:"E3_T06_EX05",tipo:'examenes',title:"Examen de formulación y reacciones químicas (2005)",url:"materiales/3-eso/e3_t06_ex05_examen-formulacion-2005.pdf",pages:1,kb:58},
    {code:"E3_T06_EX16",tipo:'examenes',title:"Examen de formulación y nomenclatura (2016)",url:"materiales/3-eso/e3_t06_ex16_examen-formulacion-2016.pdf",pages:2,kb:65},
    {code:"E3_T06_EX22",tipo:'examenes',title:"Examen de formulación inorgánica 2022",url:"materiales/3-eso/e3_t06_ex22_examen-formulacion-2022.pdf",pages:2,kb:102},
    {code:"E3_T06_EX18",tipo:'examenes',title:"Examen de formulación y nomenclatura (2018)",url:"materiales/3-eso/e3_t06_ex18_examen-formulacion-2018.pdf",pages:2,kb:62}],
  '3-eso/5':[
    {code:"E3_T05_PRO1",tipo:'problemas',title:"Ejercicios: los elementos químicos e isótopos",url:"materiales/3-eso/e3_t05_pro1_ejercicios-isotopos.pdf",pages:1,kb:48},
    {code:"E3_T05_EX05",tipo:'examenes',title:"Examen de tabla periódica y enlace (2005)",url:"materiales/3-eso/e3_t05_ex05_examen-tabla-y-enlace-2005.pdf",pages:2,kb:50},
    {code:"E3_T05_EX14",tipo:'examenes',title:"Examen de tabla periódica y enlace (2014)",url:"materiales/3-eso/e3_t05_ex14_examen-tabla-y-enlace-2014.pdf",pages:1,kb:39},
    {code:"E3_T05_EX16",tipo:'examenes',title:"Examen de tabla periódica y enlace 2016",url:"materiales/3-eso/e3_t05_ex16_examen-tabla-y-enlace-2016.pdf",pages:2,kb:61},
    {code:"E3_T05_EX19",tipo:'examenes',title:"Examen de tabla, enlace y formulación (2019)",url:"materiales/3-eso/e3_t05_ex19_examen-tabla-enlace-y-formulacion-2019.pdf",pages:3,kb:64},
    {code:"E3_T05_EX21",tipo:'examenes',title:"Examen de los elementos químicos (2021)",url:"materiales/3-eso/e3_t05_ex21_examen-elementos-quimicos-2021.pdf",pages:2,kb:122},
    {code:"E3_T05_EX22",tipo:'examenes',title:"Examen de los elementos químicos 2022",url:"materiales/3-eso/e3_t05_ex22_examen-elementos-quimicos-2022.pdf",pages:5,kb:198}],
  '3-eso/4':[
    {code:"E3_T04_APU1",tipo:'apuntes',title:"Presentación: estructura atómica",url:"materiales/3-eso/e3_t04_apu1_presentacion-estructura-atomica.pdf",pages:21,kb:1322},
    {code:"E3_T04_APU2",tipo:'apuntes',title:"Trabajo sobre los modelos atómicos",url:"materiales/3-eso/e3_t04_apu2_trabajo-modelos-atomicos.pdf",pages:1,kb:33},
    {code:"E3_T04_PRO1",tipo:'problemas',title:"Tablas para completar: partículas del átomo",url:"materiales/3-eso/e3_t04_pro1_tablas-particulas-del-atomo.pdf",pages:2,kb:150},
    {code:"E3_T04_PRO2",tipo:'problemas',title:"Tablas del átomo resueltas",url:"materiales/3-eso/e3_t04_pro2_tablas-particulas-del-atomo-resueltas.pdf",pages:2,kb:162},
    {code:"E3_T04_EX05",tipo:'examenes',title:"Examen de estructura atómica (2005)",url:"materiales/3-eso/e3_t04_ex05_examen-estructura-atomica-2005.pdf",pages:1,kb:54},
    {code:"E3_T04_EX06",tipo:'examenes',title:"Examen del átomo y la tabla periódica (2006)",url:"materiales/3-eso/e3_t04_ex06_examen-atomo-y-tabla-2006.pdf",pages:2,kb:99},
    {code:"E3_T04_REC06",tipo:'examenes',title:"Recuperación del átomo y la tabla periódica (2006)",url:"materiales/3-eso/e3_t04_rec06_recuperacion-atomo-y-tabla-2006.pdf",pages:2,kb:83},
    {code:"E3_T04_EX09",tipo:'examenes',title:"Examen de estructura atómica (2009)",url:"materiales/3-eso/e3_t04_ex09_examen-estructura-atomica-2009.pdf",pages:1,kb:54},
    {code:"E3_T04_EX15",tipo:'examenes',title:"Examen del átomo y la tabla periódica (2015)",url:"materiales/3-eso/e3_t04_ex15_examen-atomo-2015.pdf",pages:1,kb:58},
    {code:"E3_T04_EX16",tipo:'examenes',title:"Examen de estructura atómica 2016",url:"materiales/3-eso/e3_t04_ex16_examen-estructura-atomica-2016.pdf",pages:2,kb:83},
    {code:"E3_T04_EX21",tipo:'examenes',title:"Examen del átomo 2021",url:"materiales/3-eso/e3_t04_ex21_examen-el-atomo-2021.pdf",pages:2,kb:154},
    {code:"E3_T04_EX23",tipo:'examenes',title:"Examen del átomo y la tabla 2023",url:"materiales/3-eso/e3_t04_ex23_examen-atomo-y-tabla-2023.pdf",pages:2,kb:150},
    {code:"E3_T04_EX18",tipo:'examenes',title:"Examen del átomo (2018)",url:"materiales/3-eso/e3_t04_ex18_examen-el-atomo-2018.pdf",pages:2,kb:109}],
  '3-eso/3':[
    {code:"E3_T03_APU1",tipo:'apuntes',title:"Presentación: modelo cinético-molecular de los gases",url:"materiales/3-eso/e3_t03_apu1_presentacion-modelo-cinetico-molecular.pdf",pages:9,kb:574},
    {code:"E3_T03_PRO1",tipo:'problemas',title:"Actividades de las leyes de los gases (con vídeos)",url:"materiales/3-eso/e3_t03_pro1_actividades-leyes-de-los-gases.pdf",pages:2,kb:74},
    {code:"E3_T03_PRO2",tipo:'problemas',title:"Actividades de las leyes de los gases resueltas",url:"materiales/3-eso/e3_t03_pro2_actividades-leyes-de-los-gases-resueltas.pdf",pages:4,kb:189},
    {code:"E3_T03_PRO3",tipo:'problemas',title:"Problemas de leyes de los gases",url:"materiales/3-eso/e3_t03_pro3_problemas-leyes-de-los-gases.pdf",pages:3,kb:90},
    {code:"E3_T03_EX04",tipo:'examenes',title:"Examen dels estats d’agregació (2004, en valencià)",url:"materiales/3-eso/e3_t03_ex04_examen-estats-agregacio-2004.pdf",pages:2,kb:87},
    {code:"E3_T03_EX09",tipo:'examenes',title:"Examen de teoria cinètica (2009, en valencià)",url:"materiales/3-eso/e3_t03_ex09_examen-teoria-cinetica-2009.pdf",pages:1,kb:41},
    {code:"E3_T03_EX19",tipo:'examenes',title:"Examen de la matèria i els seus estats 2019 (en valencià)",url:"materiales/3-eso/e3_t03_ex19_examen-la-materia-2019.pdf",pages:5,kb:171},
    {code:"E3_T03_EX20A",tipo:'examenes',title:"Examen de gasos 2020 (model A, en valencià)",url:"materiales/3-eso/e3_t03_ex20a_examen-gasos-2020-a.pdf",pages:2,kb:180},
    {code:"E3_T03_EX20B",tipo:'examenes',title:"Examen de gasos 2020 (model B, en valencià)",url:"materiales/3-eso/e3_t03_ex20b_examen-gasos-2020-b.pdf",pages:2,kb:126},
    {code:"E3_T03_EX20C",tipo:'examenes',title:"Examen de gasos 2020 (model C, en valencià)",url:"materiales/3-eso/e3_t03_ex20c_examen-gasos-2020-c.pdf",pages:2,kb:100},
    {code:"E3_T03_EX21",tipo:'examenes',title:"Examen dels estats de la matèria 2021",url:"materiales/3-eso/e3_t03_ex21_examen-estados-de-la-materia-2021.pdf",pages:6,kb:169},
    {code:"E3_T03_EX22",tipo:'examenes',title:"Examen del bloque 1: medida, densidad y gases (2022)",url:"materiales/3-eso/e3_t03_ex22_examen-bloque-1-2022.pdf",pages:4,kb:117}],
  '3-eso/2':[
    {code:"E3_T02_PRO1",tipo:'problemas',title:"Actividades: gráficas, ecuación de la recta y método científico",url:"materiales/3-eso/e3_t02_pro1_actividades-ecuacion-de-la-recta.pdf",pages:2,kb:95},
    {code:"E3_T02_PRO2",tipo:'problemas',title:"Problemas de gráficas y ecuación de la recta",url:"materiales/3-eso/e3_t02_pro2_problemas-graficas-ecuacion-recta.pdf",pages:2,kb:110},
    {code:"E3_T02_PRO3",tipo:'problemas',title:"Ejercicio: gráfica masa-volumen y ecuación de la recta",url:"materiales/3-eso/e3_t02_pro3_ejercicio-grafica-masa-volumen.pdf",pages:1,kb:43}],
  '3-eso/1':[
    {code:"E3_T01_APU1",tipo:'apuntes',title:"Presentación: la densidad",url:"materiales/3-eso/e3_t01_apu1_presentacion-densidad.pdf",pages:12,kb:1008},
    {code:"E3_T01_APU2",tipo:'apuntes',title:"Apuntes: la densidad (2021)",url:"materiales/3-eso/e3_t01_apu2_apuntes-densidad.pdf",pages:3,kb:184},
    {code:"E3_T01_APU3",tipo:'apuntes',title:"Apuntes: la medida",url:"materiales/3-eso/e3_t01_apu3_apuntes-la-medida.pdf",pages:2,kb:55},
    {code:"E3_T01_PRO1",tipo:'problemas',title:"Ejercicios de factores de conversión",url:"materiales/3-eso/e3_t01_pro1_ejercicios-factores-de-conversion.pdf",pages:2,kb:115},
    {code:"E3_T01_PRO2",tipo:'problemas',title:"Ejercicios de factores de conversión resueltos",url:"materiales/3-eso/e3_t01_pro2_resolucion-factores-de-conversion.pdf",pages:12,kb:2376},
    {code:"E3_T01_PRO3",tipo:'problemas',title:"Ejercicios de densidad (con soluciones)",url:"materiales/3-eso/e3_t01_pro3_ejercicios-densidad.pdf",pages:2,kb:122},
    {code:"E3_T01_PRO4",tipo:'problemas',title:"Exercicis de densitat (en valencià)",url:"materiales/3-eso/e3_t01_pro4_exercicis-densitat.pdf",pages:2,kb:109},
    {code:"E3_T01_PRO5",tipo:'problemas',title:"Actividades del método científico (2020)",url:"materiales/3-eso/e3_t01_pro5_actividades-metodo-cientifico.pdf",pages:1,kb:60},
    {code:"E3_T01_PRO6",tipo:'problemas',title:"Actividades: notación científica y método científico",url:"materiales/3-eso/e3_t01_pro6_actividades-metodo-cientifico-2005.pdf",pages:2,kb:61},
    {code:"E3_T01_PRO7",tipo:'problemas',title:"Actividades: errores en la medida",url:"materiales/3-eso/e3_t01_pro7_ejercicios-errores-de-medida.pdf",pages:1,kb:40},
    {code:"E3_T01_EX03",tipo:'examenes',title:"Examen del trabajo científico (2003)",url:"materiales/3-eso/e3_t01_ex03_examen-trabajo-cientifico-2003.pdf",pages:1,kb:49},
    {code:"E3_T01_EX05",tipo:'examenes',title:"Examen del trabajo científico (2005)",url:"materiales/3-eso/e3_t01_ex05_examen-trabajo-cientifico-2005.pdf",pages:2,kb:70},
    {code:"E3_T01_REC05",tipo:'examenes',title:"Recuperación de los temas 1 y 2 (2005)",url:"materiales/3-eso/e3_t01_rec05_recuperacion-temas-1-y-2-2005.pdf",pages:1,kb:47},
    {code:"E3_T01_EX14",tipo:'examenes',title:"Examen de medida y método científico (2014)",url:"materiales/3-eso/e3_t01_ex14_examen-medida-y-metodo-cientifico-2014.pdf",pages:1,kb:67},
    {code:"E3_T01_EX15",tipo:'examenes',title:"Examen del tema 1, 2015 (en valencià)",url:"materiales/3-eso/e3_t01_ex15_examen-tema-1-2015.pdf",pages:1,kb:51},
    {code:"E3_T01_EX18",tipo:'examenes',title:"Examen de medida y método científico (2018)",url:"materiales/3-eso/e3_t01_ex18_examen-medida-y-metodo-cientifico-2018.pdf",pages:2,kb:82},
    {code:"E3_T01_EX19",tipo:'examenes',title:"Examen de medida y método científico (2019)",url:"materiales/3-eso/e3_t01_ex19_examen-medida-y-metodo-cientifico-2019.pdf",pages:1,kb:65},
    {code:"E3_T01_EX20A",tipo:'examenes',title:"Examen del tema 1, 2020 (modelo A)",url:"materiales/3-eso/e3_t01_ex20a_examen-tema-1-2020-a.pdf",pages:2,kb:88},
    {code:"E3_T01_EX20B",tipo:'examenes',title:"Examen del tema 1, 2020 (modelo B)",url:"materiales/3-eso/e3_t01_ex20b_examen-tema-1-2020-b.pdf",pages:2,kb:89}],
  '4-eso/9':[
    {code:"E4_T09_INI05",tipo:'examenes',title:"Prueba inicial de 4º ESO (2005)",url:"materiales/4-eso/e4_t09_ini05_prueba-inicial-2005.pdf",pages:2,kb:55},
    {code:"E4_T09_INI06",tipo:'examenes',title:"Prueba inicial de 4º ESO (2006)",url:"materiales/4-eso/e4_t09_ini06_prueba-inicial-2006.pdf",pages:1,kb:42},
    {code:"E4_T09_SEP06",tipo:'examenes',title:"Examen de septiembre (curso 2005-06)",url:"materiales/4-eso/e4_t09_sep06_examen-septiembre-2006.pdf",pages:1,kb:51},
    {code:"E4_T09_REC07A",tipo:'examenes',title:"Recuperación de la 2ª evaluación: energía (2007)",url:"materiales/4-eso/e4_t09_rec07a_recuperacion-2a-evaluacion-2007.pdf",pages:1,kb:54},
    {code:"E4_T09_REC07B",tipo:'examenes',title:"Recuperación de dinámica e hidrostática (2007)",url:"materiales/4-eso/e4_t09_rec07b_recuperacion-dinamica-e-hidrostatica-2007.pdf",pages:1,kb:41},
    {code:"E4_T09_REC07C",tipo:'examenes',title:"Recuperación de dinámica, hidrostática y energía (2007)",url:"materiales/4-eso/e4_t09_rec07c_recuperacion-dinamica-hidrostatica-y-energia-2007.pdf",pages:1,kb:39},
    {code:"E4_T09_SEP07",tipo:'examenes',title:"Examen de septiembre 2007",url:"materiales/4-eso/e4_t09_sep07_examen-septiembre-2007.pdf",pages:1,kb:36},
    {code:"E4_T09_FIN09",tipo:'examenes',title:"Examen final (2009)",url:"materiales/4-eso/e4_t09_fin09_examen-final-2009.pdf",pages:1,kb:49},
    {code:"E4_T09_REC12",tipo:'examenes',title:"Examen de recuperación (2012)",url:"materiales/4-eso/e4_t09_rec12_recuperacion-2012.pdf",pages:1,kb:55},
    {code:"E4_T09_FIN14",tipo:'examenes',title:"Examen final de junio 2014",url:"materiales/4-eso/e4_t09_fin14_examen-final-junio-2014.pdf",pages:1,kb:59},
    {code:"E4_T09_JUL14",tipo:'examenes',title:"Examen de julio 2014",url:"materiales/4-eso/e4_t09_jul14_examen-julio-2014.pdf",pages:1,kb:66},
    {code:"E4_T09_FIN16",tipo:'examenes',title:"Examen final 2016",url:"materiales/4-eso/e4_t09_fin16_examen-final-2016.pdf",pages:1,kb:62},
    {code:"E4_T09_FIN17",tipo:'examenes',title:"Examen final 2017",url:"materiales/4-eso/e4_t09_fin17_examen-final-2017.pdf",pages:2,kb:61},
    {code:"E4_T09_JUL17",tipo:'examenes',title:"Examen de física de julio 2017",url:"materiales/4-eso/e4_t09_jul17_examen-julio-2017.pdf",pages:1,kb:45},
    {code:"E4_T09_FIN19",tipo:'examenes',title:"Examen final 2019",url:"materiales/4-eso/e4_t09_fin19_examen-final-2019.pdf",pages:1,kb:63},
    {code:"E4_T09_REC19",tipo:'examenes',title:"Examen de recuperación (2019)",url:"materiales/4-eso/e4_t09_rec19_recuperacion-2019.pdf",pages:2,kb:53},
    {code:"E4_T09_JUL19",tipo:'examenes',title:"Examen de julio 2019",url:"materiales/4-eso/e4_t09_jul19_examen-julio-2019.pdf",pages:1,kb:65},
    {code:"E4_T09_EXT21",tipo:'examenes',title:"Examen extraordinario 2021",url:"materiales/4-eso/e4_t09_ext21_examen-extraordinario-2021.pdf",pages:1,kb:77}],
  '4-eso/8':[
    {code:"E4_T08_APU1",tipo:'apuntes',title:"Apuntes: reacciones químicas y ajuste de ecuaciones",url:"materiales/4-eso/e4_t08_apu1_apuntes-reacciones-quimicas-ajuste.pdf",pages:2,kb:49},
    {code:"E4_T08_EX12",tipo:'examenes',title:"Examen de estequiometría (2012)",url:"materiales/4-eso/e4_t08_ex12_examen-estequiometria-2012.pdf",pages:1,kb:52},
    {code:"E4_T08_EX19",tipo:'examenes',title:"Examen del mol y disoluciones 2019",url:"materiales/4-eso/e4_t08_ex19_examen-mol-y-disoluciones-2019.pdf",pages:1,kb:36}],
  '4-eso/7':[
    {code:"E4_T07_APU1",tipo:'apuntes',title:"Apuntes de formulación y nomenclatura inorgánica (14 páginas)",url:"materiales/4-eso/e4_t07_apu1_apuntes-formulacion-inorganica.pdf",pages:14,kb:509},
    {code:"E4_T07_PRO1",tipo:'problemas',title:"Actividades de formulación inorgánica",url:"materiales/4-eso/e4_t07_pro1_actividades-formulacion-inorganica.pdf",pages:11,kb:699},
    {code:"E4_T07_PRO2",tipo:'problemas',title:"Soluciones de las actividades de formulación",url:"materiales/4-eso/e4_t07_pro2_soluciones-actividades-formulacion.pdf",pages:9,kb:516},
    {code:"E4_T07_EX14",tipo:'examenes',title:"Examen de formulación inorgánica (2014)",url:"materiales/4-eso/e4_t07_ex14_examen-formulacion-2014.pdf",pages:2,kb:172}],
  '4-eso/6':[
    {code:"E4_T06_APU1",tipo:'apuntes',title:"Presentación: transmisión de energía térmica",url:"materiales/4-eso/e4_t06_apu1_presentacion-transmision-de-energia-termica.pdf",pages:9,kb:359},
    {code:"E4_T06_PRO1",tipo:'problemas',title:"Actividades de energía calorífica (2016)",url:"materiales/4-eso/e4_t06_pro1_actividades-energia-calorifica.pdf",pages:2,kb:44},
    {code:"E4_T06_PRO2",tipo:'problemas',title:"Actividades de energía térmica (2012)",url:"materiales/4-eso/e4_t06_pro2_actividades-energia-termica-2012.pdf",pages:1,kb:43},
    {code:"E4_T06_PRO3",tipo:'problemas',title:"Actividades de energía térmica: lectura sobre las máquinas",url:"materiales/4-eso/e4_t06_pro3_actividades-energia-termica-lectura.pdf",pages:1,kb:51},
    {code:"E4_T06_PRO4",tipo:'problemas',title:"Actividades de energía térmica (2007)",url:"materiales/4-eso/e4_t06_pro4_actividades-energia-termica-2007.pdf",pages:1,kb:41},
    {code:"E4_T06_EX07",tipo:'examenes',title:"Examen de energía térmica (2007)",url:"materiales/4-eso/e4_t06_ex07_examen-energia-termica-2007.pdf",pages:1,kb:50},
    {code:"E4_T06_EX09",tipo:'examenes',title:"Examen de calor y temperatura (2009)",url:"materiales/4-eso/e4_t06_ex09_examen-calor-y-temperatura-2009.pdf",pages:1,kb:41},
    {code:"E4_T06_EX12A",tipo:'examenes',title:"Examen de calor y temperatura, 2012 (modelo A)",url:"materiales/4-eso/e4_t06_ex12a_examen-calor-y-temperatura-2012-a.pdf",pages:2,kb:47},
    {code:"E4_T06_EX12B",tipo:'examenes',title:"Examen de calor y temperatura, 2012 (modelo B)",url:"materiales/4-eso/e4_t06_ex12b_examen-calor-y-temperatura-2012-b.pdf",pages:1,kb:51},
    {code:"E4_T06_EX14",tipo:'examenes',title:"Examen de calor y temperatura (2014)",url:"materiales/4-eso/e4_t06_ex14_examen-calor-y-temperatura-2014.pdf",pages:1,kb:45},
    {code:"E4_T06_EX19",tipo:'examenes',title:"Examen de energía térmica 2019",url:"materiales/4-eso/e4_t06_ex19_examen-energia-termica-2019.pdf",pages:1,kb:50}],
  '4-eso/5':[
    {code:"E4_T05_PRO1",tipo:'problemas',title:"Actividades de trabajo y energía",url:"materiales/4-eso/e4_t05_pro1_actividades-trabajo-y-energia.pdf",pages:1,kb:45},
    {code:"E4_T05_PRO2",tipo:'problemas',title:"Actividades de trabajo y energía: lectura de Galileo",url:"materiales/4-eso/e4_t05_pro2_actividades-trabajo-y-energia-galileo.pdf",pages:2,kb:332},
    {code:"E4_T05_EX06",tipo:'examenes',title:"Examen de energía, trabajo y calor (2006)",url:"materiales/4-eso/e4_t05_ex06_examen-energia-trabajo-y-calor-2006.pdf",pages:1,kb:50},
    {code:"E4_T05_EX07",tipo:'examenes',title:"Examen de trabajo y energía (2007)",url:"materiales/4-eso/e4_t05_ex07_examen-trabajo-y-energia-2007.pdf",pages:2,kb:103},
    {code:"E4_T05_REC07",tipo:'examenes',title:"Recuperación de trabajo y energía (2007)",url:"materiales/4-eso/e4_t05_rec07_recuperacion-trabajo-y-energia-2007.pdf",pages:1,kb:39},
    {code:"E4_T05_EX10",tipo:'examenes',title:"Examen de energía y trabajo (2010)",url:"materiales/4-eso/e4_t05_ex10_examen-energia-y-trabajo-2010.pdf",pages:2,kb:101},
    {code:"E4_T05_EX12",tipo:'examenes',title:"Examen de trabajo y energía (2012)",url:"materiales/4-eso/e4_t05_ex12_examen-trabajo-y-energia-2012.pdf",pages:1,kb:53},
    {code:"E4_T05_EX14",tipo:'examenes',title:"Examen de trabajo y energía (2014)",url:"materiales/4-eso/e4_t05_ex14_examen-trabajo-y-energia-2014.pdf",pages:2,kb:77},
    {code:"E4_T05_EX16",tipo:'examenes',title:"Examen de trabajo y energía mecánica 2016",url:"materiales/4-eso/e4_t05_ex16_examen-trabajo-y-energia-2016.pdf",pages:1,kb:73},
    {code:"E4_T05_EX17A",tipo:'examenes',title:"Examen de energía y trabajo 2017 (modelo A)",url:"materiales/4-eso/e4_t05_ex17a_examen-energia-y-trabajo-2017-a.pdf",pages:2,kb:68},
    {code:"E4_T05_EX17B",tipo:'examenes',title:"Examen de energía y trabajo 2017 (modelo B)",url:"materiales/4-eso/e4_t05_ex17b_examen-energia-y-trabajo-2017-b.pdf",pages:2,kb:89},
    {code:"E4_T05_EX19",tipo:'examenes',title:"Examen de treball i energia mecànica 2019 (en valencià)",url:"materiales/4-eso/e4_t05_ex19_examen-treball-i-energia-2019.pdf",pages:2,kb:80},
    {code:"E4_T05_EX21",tipo:'examenes',title:"Examen de trabajo y energía mecánica 2021",url:"materiales/4-eso/e4_t05_ex21_examen-trabajo-y-energia-2021.pdf",pages:1,kb:82}],
  '4-eso/4':[
    {code:"E4_T04_APU1",tipo:'apuntes',title:"Presentación: fuerzas en los fluidos. Presión",url:"materiales/4-eso/e4_t04_apu1_presentacion-fuerzas-en-fluidos.pdf",pages:6,kb:420},
    {code:"E4_T04_APU2",tipo:'apuntes',title:"Práctica: comprobación del principio de Arquímedes",url:"materiales/4-eso/e4_t04_apu2_practica-principio-de-arquimedes.pdf",pages:2,kb:90},
    {code:"E4_T04_PRO1",tipo:'problemas',title:"Ejercicios de presión y fuerzas en fluidos (resueltos en el canal)",url:"materiales/4-eso/e4_t04_pro1_ejercicios-presion-resueltos-en-video.pdf",pages:3,kb:108},
    {code:"E4_T04_PRO2",tipo:'problemas',title:"Actividades de fuerzas y presiones en fluidos (2014)",url:"materiales/4-eso/e4_t04_pro2_actividades-presiones-2014.pdf",pages:2,kb:52},
    {code:"E4_T04_EX06",tipo:'examenes',title:"Examen de hidrostática (2006)",url:"materiales/4-eso/e4_t04_ex06_examen-hidrostatica-2006.pdf",pages:1,kb:49},
    {code:"E4_T04_EX07A",tipo:'examenes',title:"Examen de hidrostática, 2007 (modelo A)",url:"materiales/4-eso/e4_t04_ex07a_examen-hidrostatica-2007-a.pdf",pages:1,kb:55},
    {code:"E4_T04_EX07B",tipo:'examenes',title:"Examen de hidrostática, 2007 (modelo B)",url:"materiales/4-eso/e4_t04_ex07b_examen-hidrostatica-2007-b.pdf",pages:1,kb:55},
    {code:"E4_T04_EX09",tipo:'examenes',title:"Examen de hidrostática (2009)",url:"materiales/4-eso/e4_t04_ex09_examen-hidrostatica-2009.pdf",pages:1,kb:45},
    {code:"E4_T04_EX10",tipo:'examenes',title:"Examen de hidrostática (2010)",url:"materiales/4-eso/e4_t04_ex10_examen-hidrostatica-2010.pdf",pages:1,kb:47},
    {code:"E4_T04_EX14",tipo:'examenes',title:"Examen de presiones en fluidos (2014)",url:"materiales/4-eso/e4_t04_ex14_examen-presiones-en-fluidos-2014.pdf",pages:2,kb:63},
    {code:"E4_T04_EX16A",tipo:'examenes',title:"Examen de hidrostática 2016 (modelo A)",url:"materiales/4-eso/e4_t04_ex16a_examen-hidrostatica-2016-a.pdf",pages:1,kb:95},
    {code:"E4_T04_EX16B",tipo:'examenes',title:"Examen de hidrostática 2016 (modelo B)",url:"materiales/4-eso/e4_t04_ex16b_examen-hidrostatica-2016-b.pdf",pages:1,kb:36},
    {code:"E4_T04_EX17",tipo:'examenes',title:"Examen de fuerzas en fluidos 2017",url:"materiales/4-eso/e4_t04_ex17_examen-fuerzas-en-fluidos-2017.pdf",pages:1,kb:41},
    {code:"E4_T04_EX19A",tipo:'examenes',title:"Examen «friki» de hidrostática 2019 (modelo A)",url:"materiales/4-eso/e4_t04_ex19a_examen-friki-hidrostatica-2019-a.pdf",pages:2,kb:372},
    {code:"E4_T04_EX19B",tipo:'examenes',title:"Examen «friki» de hidrostática 2019 (modelo B)",url:"materiales/4-eso/e4_t04_ex19b_examen-friki-hidrostatica-2019-b.pdf",pages:1,kb:250},
    {code:"E4_T04_EX19C",tipo:'examenes',title:"Examen de presión y fuerzas en fluidos: el Titanic (2019)",url:"materiales/4-eso/e4_t04_ex19c_examen-presion-titanic-2019.pdf",pages:2,kb:297},
    {code:"E4_T04_EX20",tipo:'examenes',title:"Examen de fuerzas en fluidos y presiones 2020",url:"materiales/4-eso/e4_t04_ex20_examen-fuerzas-en-fluidos-2020.pdf",pages:1,kb:65},
    {code:"E4_T04_EX21A",tipo:'examenes',title:"Examen de hidrostática: el Titanic (2021)",url:"materiales/4-eso/e4_t04_ex21a_examen-hidrostatica-titanic-2021.pdf",pages:1,kb:113},
    {code:"E4_T04_EX21B",tipo:'examenes',title:"Examen de hidrostática 2021",url:"materiales/4-eso/e4_t04_ex21b_examen-hidrostatica-2021.pdf",pages:1,kb:55}],
  '4-eso/3':[
    {code:"E4_T03_APU1",tipo:'apuntes',title:"Presentación: el movimiento de los planetas a través de la historia",url:"materiales/4-eso/e4_t03_apu1_presentacion-movimiento-de-los-planetas.pdf",pages:21,kb:875},
    {code:"E4_T03_EX05",tipo:'examenes',title:"Examen de MRUA y MCU (2005)",url:"materiales/4-eso/e4_t03_ex05_examen-mrua-y-mcu-2005.pdf",pages:1,kb:63},
    {code:"E4_T03_EX06",tipo:'examenes',title:"Examen de MCU (2006)",url:"materiales/4-eso/e4_t03_ex06_examen-mcu-2006.pdf",pages:1,kb:43},
    {code:"E4_T03_EX09",tipo:'examenes',title:"Examen de gravitación (2009)",url:"materiales/4-eso/e4_t03_ex09_examen-gravitacion-2009.pdf",pages:1,kb:42},
    {code:"E4_T03_EX10",tipo:'examenes',title:"Examen de MCU y gravitación (2010)",url:"materiales/4-eso/e4_t03_ex10_examen-mcu-y-gravitacion-2010.pdf",pages:1,kb:55},
    {code:"E4_T03_EX14A",tipo:'examenes',title:"Examen de MCU (2014)",url:"materiales/4-eso/e4_t03_ex14a_examen-mcu-2014.pdf",pages:1,kb:50},
    {code:"E4_T03_EX14B",tipo:'examenes',title:"Examen de movimiento circular (2014)",url:"materiales/4-eso/e4_t03_ex14b_examen-movimiento-circular-2014.pdf",pages:1,kb:38},
    {code:"E4_T03_EX16",tipo:'examenes',title:"Examen de MCU y gravitación (2016)",url:"materiales/4-eso/e4_t03_ex16_examen-mcu-y-gravitacion-2016.pdf",pages:1,kb:50}],
  '4-eso/2':[
    {code:"E4_T02_APU1",tipo:'apuntes',title:"Práctica: cuerpos elásticos y ley de Hooke",url:"materiales/4-eso/e4_t02_apu1_practica-cuerpos-elasticos-ley-de-hooke.pdf",pages:2,kb:134},
    {code:"E4_T02_PRO1",tipo:'problemas',title:"Problemas de dinámica (2020)",url:"materiales/4-eso/e4_t02_pro1_problemas-dinamica.pdf",pages:4,kb:110},
    {code:"E4_T02_EX06",tipo:'examenes',title:"Examen de dinámica (2006)",url:"materiales/4-eso/e4_t02_ex06_examen-dinamica-2006.pdf",pages:1,kb:52},
    {code:"E4_T02_EX07",tipo:'examenes',title:"Examen de dinámica (2007)",url:"materiales/4-eso/e4_t02_ex07_examen-dinamica-2007.pdf",pages:1,kb:52},
    {code:"E4_T02_REC07",tipo:'examenes',title:"Recuperación de MCU y dinámica (2007)",url:"materiales/4-eso/e4_t02_rec07_recuperacion-mcu-y-dinamica-2007.pdf",pages:1,kb:52},
    {code:"E4_T02_REC08",tipo:'examenes',title:"Recuperación de cinemática y dinámica (2008)",url:"materiales/4-eso/e4_t02_rec08_recuperacion-cinematica-y-dinamica-2008.pdf",pages:2,kb:55},
    {code:"E4_T02_EX09",tipo:'examenes',title:"Examen de dinámica (2009)",url:"materiales/4-eso/e4_t02_ex09_examen-dinamica-2009.pdf",pages:1,kb:53},
    {code:"E4_T02_EX11",tipo:'examenes',title:"Examen de interacciones entre los cuerpos (2011)",url:"materiales/4-eso/e4_t02_ex11_examen-interacciones-2011.pdf",pages:1,kb:42},
    {code:"E4_T02_EX13",tipo:'examenes',title:"Examen de dinámica (2013)",url:"materiales/4-eso/e4_t02_ex13_examen-dinamica-2013.pdf",pages:1,kb:58},
    {code:"E4_T02_EX16",tipo:'examenes',title:"Examen de dinámica 2016",url:"materiales/4-eso/e4_t02_ex16_examen-dinamica-2016.pdf",pages:1,kb:63},
    {code:"E4_T02_EX18",tipo:'examenes',title:"Examen de dinámica 2018",url:"materiales/4-eso/e4_t02_ex18_examen-dinamica-2018.pdf",pages:3,kb:84},
    {code:"E4_T02_EX19",tipo:'examenes',title:"Examen de dinámica 2019",url:"materiales/4-eso/e4_t02_ex19_examen-dinamica-2019.pdf",pages:2,kb:85},
    {code:"E4_T02_EX21",tipo:'examenes',title:"Examen de fuerzas y dinámica 2021",url:"materiales/4-eso/e4_t02_ex21_examen-dinamica-2021.pdf",pages:1,kb:69}],
  '4-eso/1':[
    {code:"E4_T01_PRO1",tipo:'problemas',title:"Problemas de cinemática (MRU, MRUA y caída libre)",url:"materiales/4-eso/e4_t01_pro1_problemas-cinematica.pdf",pages:2,kb:70},
    {code:"E4_T01_PRO2",tipo:'problemas',title:"Problemas de MRU y MRUA (2020)",url:"materiales/4-eso/e4_t01_pro2_problemas-mru-y-mrua.pdf",pages:1,kb:47},
    {code:"E4_T01_PRO3",tipo:'problemas',title:"Problemas de MRUA y movimiento vertical (2018)",url:"materiales/4-eso/e4_t01_pro3_problemas-mrua-y-movimiento-vertical.pdf",pages:1,kb:30},
    {code:"E4_T01_PRO4",tipo:'problemas',title:"Actividades de movimiento vertical (2016)",url:"materiales/4-eso/e4_t01_pro4_actividades-movimiento-vertical.pdf",pages:2,kb:12},
    {code:"E4_T01_PRO5",tipo:'problemas',title:"Actividades de MRU y MRUA (2015)",url:"materiales/4-eso/e4_t01_pro5_actividades-mru-y-mrua-2015.pdf",pages:1,kb:57},
    {code:"E4_T01_PRO6",tipo:'problemas',title:"Problemas de cinemática (2015)",url:"materiales/4-eso/e4_t01_pro6_problemas-cinematica-2015.pdf",pages:1,kb:58},
    {code:"E4_T01_EX06",tipo:'examenes',title:"Examen de cinemática, temas 1 y 2 (2006)",url:"materiales/4-eso/e4_t01_ex06_examen-cinematica-2006.pdf",pages:1,kb:60},
    {code:"E4_T01_EX09",tipo:'examenes',title:"Examen de cinemática (2009)",url:"materiales/4-eso/e4_t01_ex09_examen-cinematica-2009.pdf",pages:2,kb:63},
    {code:"E4_T01_REC09",tipo:'examenes',title:"Recuperación de cinemática (2009)",url:"materiales/4-eso/e4_t01_rec09_recuperacion-cinematica-2009.pdf",pages:1,kb:34},
    {code:"E4_T01_EX11A",tipo:'examenes',title:"Examen de cinemática, 2011 (modelo A)",url:"materiales/4-eso/e4_t01_ex11a_examen-cinematica-2011-a.pdf",pages:1,kb:52},
    {code:"E4_T01_EX11B",tipo:'examenes',title:"Examen de cinemática, 2011 (modelo B)",url:"materiales/4-eso/e4_t01_ex11b_examen-cinematica-2011-b.pdf",pages:1,kb:58},
    {code:"E4_T01_EX13",tipo:'examenes',title:"Examen de cinemática (2013)",url:"materiales/4-eso/e4_t01_ex13_examen-cinematica-2013.pdf",pages:1,kb:73},
    {code:"E4_T01_EX15",tipo:'examenes',title:"Examen de cinemática 2015",url:"materiales/4-eso/e4_t01_ex15_examen-cinematica-2015.pdf",pages:1,kb:60},
    {code:"E4_T01_EX16",tipo:'examenes',title:"Examen de cinemática 2016",url:"materiales/4-eso/e4_t01_ex16_examen-cinematica-2016.pdf",pages:1,kb:41},
    {code:"E4_T01_CTRL1",tipo:'examenes',title:"Control de movimiento vertical (2016)",url:"materiales/4-eso/e4_t01_ctrl1_control-movimiento-vertical-2016.pdf",pages:1,kb:32},
    {code:"E4_T01_EX18",tipo:'examenes',title:"Examen de cinemática 2018",url:"materiales/4-eso/e4_t01_ex18_examen-cinematica-2018.pdf",pages:1,kb:220},
    {code:"E4_T01_EX19A",tipo:'examenes',title:"Examen de cinemática 2019 (modelo A)",url:"materiales/4-eso/e4_t01_ex19a_examen-cinematica-2019-a.pdf",pages:2,kb:161},
    {code:"E4_T01_EX19B",tipo:'examenes',title:"Examen de cinemática 2019 (modelo B)",url:"materiales/4-eso/e4_t01_ex19b_examen-cinematica-2019-b.pdf",pages:2,kb:143},
    {code:"E4_T01_EX20",tipo:'examenes',title:"Examen de cinemática 2020",url:"materiales/4-eso/e4_t01_ex20_examen-cinematica-2020.pdf",pages:1,kb:81}],
  '1-bach/9':[
    {code:"B1_T09_APU1",tipo:'apuntes',title:"Presentación: trabajo y energía mecánica",url:"materiales/1-bach/b1_t09_apu1_presentacion-trabajo-y-energia.pdf",pages:12,kb:1041},
    {code:"B1_T09_APU2",tipo:'apuntes',title:"Apuntes: energía potencial y fuerzas conservativas",url:"materiales/1-bach/b1_t09_apu2_apuntes-energia-potencial-y-fuerzas-conservativas.pdf",pages:4,kb:99},
    {code:"B1_T09_PRO1",tipo:'problemas',title:"Problemas de trabajo y energía mecánica",url:"materiales/1-bach/b1_t09_pro1_problemas-trabajo-y-energia.pdf",pages:7,kb:185},
    {code:"B1_T09_PRO2",tipo:'problemas',title:"Problema: velocidad de un sistema de bloques",url:"materiales/1-bach/b1_t09_pro2_problema-sistema-de-bloques.pdf",pages:1,kb:34},
    {code:"B1_T09_EX99",tipo:'examenes',title:"Examen de treball i energia (1999, valencià/castellano)",url:"materiales/1-bach/b1_t09_ex99_examen-treball-i-energia-1999.pdf",pages:1,kb:36},
    {code:"B1_T09_EX00",tipo:'examenes',title:"Examen de trabajo y energía (2000)",url:"materiales/1-bach/b1_t09_ex00_examen-trabajo-y-energia-2000.pdf",pages:1,kb:45},
    {code:"B1_T09_EX12A",tipo:'examenes',title:"Examen de trabajo y energía, 2012 (modelo A)",url:"materiales/1-bach/b1_t09_ex12a_examen-trabajo-y-energia-2012-a.pdf",pages:1,kb:89},
    {code:"B1_T09_EX12B",tipo:'examenes',title:"Examen de trabajo y energía, 2012 (modelo B)",url:"materiales/1-bach/b1_t09_ex12b_examen-trabajo-y-energia-2012-b.pdf",pages:1,kb:47},
    {code:"B1_T09_EX12C",tipo:'examenes',title:"Examen de trabajo y energía, 2012 (modelo C)",url:"materiales/1-bach/b1_t09_ex12c_examen-trabajo-y-energia-2012-c.pdf",pages:1,kb:95},
    {code:"B1_T09_EX13",tipo:'examenes',title:"Examen de trabajo y energía (2013)",url:"materiales/1-bach/b1_t09_ex13_examen-trabajo-y-energia-2013.pdf",pages:1,kb:41},
    {code:"B1_T09_EX14",tipo:'examenes',title:"Examen de trabajo y energía (2014)",url:"materiales/1-bach/b1_t09_ex14_examen-trabajo-y-energia-2014.pdf",pages:2,kb:101},
    {code:"B1_T09_EX15",tipo:'examenes',title:"Examen de trabajo y energía 2015",url:"materiales/1-bach/b1_t09_ex15_examen-trabajo-y-energia-2015.pdf",pages:1,kb:52},
    {code:"B1_T09_EX22",tipo:'examenes',title:"Examen de trabajo y energía 2022",url:"materiales/1-bach/b1_t09_ex22_examen-trabajo-y-energia-2022.pdf",pages:1,kb:96},
    {code:"B1_T09_CTRL1",tipo:'examenes',title:"Control de trabajo y energía 2024",url:"materiales/1-bach/b1_t09_ctrl1_control-trabajo-y-energia-2024.pdf",pages:2,kb:46},
    {code:"B1_T09_EX24",tipo:'examenes',title:"Examen de trabajo y energía 2024",url:"materiales/1-bach/b1_t09_ex24_examen-trabajo-y-energia-2024.pdf",pages:5,kb:542},
    {code:"B1_T09_EX24B",tipo:'examenes',title:"Examen de dinámica y energía 2024 (problemas en contexto)",url:"materiales/1-bach/b1_t09_ex24b_examen-dinamica-y-energia-2024.pdf",pages:5,kb:292}],
  '1-bach/8':[
    {code:"B1_T08_APU1",tipo:'apuntes',title:"Presentación: leyes de la dinámica, momento lineal y aplicaciones (36 diapositivas)",url:"materiales/1-bach/b1_t08_apu1_presentacion-dinamica.pdf",pages:36,kb:2372},
    {code:"B1_T08_APU2",tipo:'apuntes',title:"Apuntes: fuerza elástica y ley de Hooke",url:"materiales/1-bach/b1_t08_apu2_apuntes-fuerza-elastica-ley-de-hooke.pdf",pages:2,kb:90},
    {code:"B1_T08_APU3",tipo:'apuntes',title:"Apuntes: sistemas de referencia no inerciales",url:"materiales/1-bach/b1_t08_apu3_apuntes-sistemas-no-inerciales.pdf",pages:3,kb:48},
    {code:"B1_T08_PRO1",tipo:'problemas',title:"Problemas de dinámica",url:"materiales/1-bach/b1_t08_pro1_problemas-dinamica.pdf",pages:8,kb:276},
    {code:"B1_T08_PRO2",tipo:'problemas',title:"Problemas de dinámica resueltos en el canal de YouTube",url:"materiales/1-bach/b1_t08_pro2_problemas-dinamica-resueltos-en-video.pdf",pages:6,kb:149},
    {code:"B1_T08_PRO3",tipo:'problemas',title:"Problemas de momento lineal",url:"materiales/1-bach/b1_t08_pro3_problemas-momento-lineal.pdf",pages:1,kb:57},
    {code:"B1_T08_PRO4",tipo:'problemas',title:"Problemas de momento lineal (2025)",url:"materiales/1-bach/b1_t08_pro4_problemas-momento-lineal-2025.pdf",pages:1,kb:53},
    {code:"B1_T08_PRO5",tipo:'problemas',title:"Problemas de dinámica (2011)",url:"materiales/1-bach/b1_t08_pro5_problemas-dinamica-2011.pdf",pages:4,kb:146},
    {code:"B1_T08_PRO6",tipo:'problemas',title:"Ejercicios de dinámica (2014)",url:"materiales/1-bach/b1_t08_pro6_ejercicios-dinamica-2014.pdf",pages:2,kb:106},
    {code:"B1_T08_PRO7",tipo:'problemas',title:"Actividades de dinámica",url:"materiales/1-bach/b1_t08_pro7_actividades-dinamica.pdf",pages:2,kb:55},
    {code:"B1_T08_PRO8",tipo:'problemas',title:"Problemas de dinámica: péndulos, vehículos acelerados…",url:"materiales/1-bach/b1_t08_pro8_problemas-dinamica-serie-0.pdf",pages:2,kb:64},
    {code:"B1_T08_PRO9",tipo:'problemas',title:"Problemas de dinámica, serie 1",url:"materiales/1-bach/b1_t08_pro9_problemas-dinamica-serie-1.pdf",pages:4,kb:113},
    {code:"B1_T08_PRO10",tipo:'problemas',title:"Problemas de dinámica, serie 3",url:"materiales/1-bach/b1_t08_pro10_problemas-dinamica-serie-3.pdf",pages:2,kb:94},
    {code:"B1_T08_PRO11",tipo:'problemas',title:"Problemas de dinámica, serie 4 (muelles y planos)",url:"materiales/1-bach/b1_t08_pro11_problemas-dinamica-serie-4.pdf",pages:3,kb:104},
    {code:"B1_T08_PRO12",tipo:'problemas',title:"Problemas de dinámica, serie 5",url:"materiales/1-bach/b1_t08_pro12_problemas-dinamica-serie-5.pdf",pages:3,kb:63},
    {code:"B1_T08_PRO13",tipo:'problemas',title:"Problemas de dinámica, serie 6",url:"materiales/1-bach/b1_t08_pro13_problemas-dinamica-serie-6.pdf",pages:4,kb:160},
    {code:"B1_T08_PRO14",tipo:'problemas',title:"Problemas de cantidad de movimiento",url:"materiales/1-bach/b1_t08_pro14_problemas-cantidad-de-movimiento.pdf",pages:1,kb:35},
    {code:"B1_T08_PRO15",tipo:'problemas',title:"Problemas de cantidad de movimiento, serie 2",url:"materiales/1-bach/b1_t08_pro15_problemas-cantidad-de-movimiento-2.pdf",pages:1,kb:32},
    {code:"B1_T08_PRO16",tipo:'problemas',title:"Exercicis de dinàmica (en valencià)",url:"materiales/1-bach/b1_t08_pro16_exercicis-dinamica-valencia.pdf",pages:3,kb:72},
    {code:"B1_T08_PRO17",tipo:'problemas',title:"Exercicis de dinàmica, recull ampli (en valencià)",url:"materiales/1-bach/b1_t08_pro17_exercicis-dinamica-valencia-2.pdf",pages:9,kb:250},
    {code:"B1_T08_PRO18",tipo:'problemas',title:"Problemes de quantitat de moviment (en valencià)",url:"materiales/1-bach/b1_t08_pro18_problemes-quantitat-de-moviment.pdf",pages:2,kb:31},
    {code:"B1_T08_EX02",tipo:'examenes',title:"Examen de cinemática y dinámica del punto (COU, 2002)",url:"materiales/1-bach/b1_t08_ex02_examen-cinematica-y-dinamica-cou.pdf",pages:1,kb:44},
    {code:"B1_T08_EX04",tipo:'examenes',title:"Examen de dinámica (2004)",url:"materiales/1-bach/b1_t08_ex04_examen-dinamica-2004.pdf",pages:2,kb:82},
    {code:"B1_T08_EX11",tipo:'examenes',title:"Examen de dinámica (2011)",url:"materiales/1-bach/b1_t08_ex11_examen-dinamica-2011.pdf",pages:3,kb:126},
    {code:"B1_T08_EX12",tipo:'examenes',title:"Examen de dinámica (2012)",url:"materiales/1-bach/b1_t08_ex12_examen-dinamica-2012.pdf",pages:1,kb:40},
    {code:"B1_T08_EX13A",tipo:'examenes',title:"Examen de dinámica, 2013 (modelo A)",url:"materiales/1-bach/b1_t08_ex13a_examen-dinamica-2013-a.pdf",pages:2,kb:162},
    {code:"B1_T08_EX13B",tipo:'examenes',title:"Examen de dinámica, 2013 (modelo B)",url:"materiales/1-bach/b1_t08_ex13b_examen-dinamica-2013-b.pdf",pages:1,kb:56},
    {code:"B1_T08_EX14",tipo:'examenes',title:"Examen de dinámica (2014)",url:"materiales/1-bach/b1_t08_ex14_examen-dinamica-2014.pdf",pages:1,kb:87},
    {code:"B1_T08_EX15A",tipo:'examenes',title:"Examen de dinámica, 2015 (modelo A)",url:"materiales/1-bach/b1_t08_ex15a_examen-dinamica-2015-a.pdf",pages:2,kb:60},
    {code:"B1_T08_EX15B",tipo:'examenes',title:"Examen de dinámica, 2015 (modelo B)",url:"materiales/1-bach/b1_t08_ex15b_examen-dinamica-2015-b.pdf",pages:1,kb:104},
    {code:"B1_T08_EX21",tipo:'examenes',title:"Examen de dinámica 2021",url:"materiales/1-bach/b1_t08_ex21_examen-dinamica-2021.pdf",pages:1,kb:82},
    {code:"B1_T08_EX22A",tipo:'examenes',title:"Examen de dinámica 2022 (parte 1)",url:"materiales/1-bach/b1_t08_ex22a_examen-dinamica-2022-parte-1.pdf",pages:1,kb:62},
    {code:"B1_T08_EX22B",tipo:'examenes',title:"Examen de dinámica 2022 (parte 2)",url:"materiales/1-bach/b1_t08_ex22b_examen-dinamica-2022-parte-2.pdf",pages:1,kb:73},
    {code:"B1_T08_EX23",tipo:'examenes',title:"Examen de dinámica 2023",url:"materiales/1-bach/b1_t08_ex23_examen-dinamica-2023.pdf",pages:2,kb:91},
    {code:"B1_T08_CTRL1",tipo:'examenes',title:"Control de dinámica 2024 (1)",url:"materiales/1-bach/b1_t08_ctrl1_control-dinamica-2024-1.pdf",pages:5,kb:146},
    {code:"B1_T08_CTRL2",tipo:'examenes',title:"Control de dinámica 2024 (2)",url:"materiales/1-bach/b1_t08_ctrl2_control-dinamica-2024-2.pdf",pages:2,kb:95},
    {code:"B1_T08_EX25",tipo:'examenes',title:"Examen de dinámica 2025",url:"materiales/1-bach/b1_t08_ex25_examen-dinamica-2025.pdf",pages:3,kb:98},
    {code:"B1_T08_PEN26",tipo:'examenes',title:"Examen de pendientes de dinámica (curso 2025-26)",url:"materiales/1-bach/b1_t08_pen26_examen-pendientes-dinamica-2026.pdf",pages:2,kb:182}],
  '1-bach/5':[
    {code:"B1_T05_PRO1",tipo:'problemas',title:"Problemas de estequiometría (ajuste, reactivo limitante, rendimiento…)",url:"materiales/1-bach/b1_t05_pro1_problemas-estequiometria.pdf",pages:9,kb:275},
    {code:"B1_T05_PRO2",tipo:'problemas',title:"Problemas de estequiometría (2019)",url:"materiales/1-bach/b1_t05_pro2_problemas-estequiometria-2019.pdf",pages:4,kb:107},
    {code:"B1_T05_PRO3",tipo:'problemas',title:"Ejercicios de estequiometría con disoluciones",url:"materiales/1-bach/b1_t05_pro3_ejercicios-estequiometria.pdf",pages:2,kb:58},
    {code:"B1_T05_PRO4",tipo:'problemas',title:"Actividades de disoluciones, solubilidad y estequiometría",url:"materiales/1-bach/b1_t05_pro4_actividades-disoluciones-y-estequiometria.pdf",pages:5,kb:211},
    {code:"B1_T05_PRO5",tipo:'problemas',title:"Actividades de estequiometría (con soluciones)",url:"materiales/1-bach/b1_t05_pro5_actividades-estequiometria-con-soluciones.pdf",pages:2,kb:57},
    {code:"B1_T05_PAU1",tipo:'problemas',title:"Cálculos estequiométricos: ejercicios de la PAU",url:"materiales/1-bach/b1_t05_pau1_ejercicios-pau-estequiometria.pdf",pages:2,kb:151},
    {code:"B1_T05_DEM1",tipo:'apuntes',title:"Demostración: clorato de potasio y sacarosa",url:"materiales/1-bach/b1_t05_dem1_demostracion-clorato-de-potasio-y-sacarosa.pdf",pages:1,kb:46},
    {code:"B1_T05_DEM2",tipo:'apuntes',title:"Demostración: descomposición catalítica del agua oxigenada",url:"materiales/1-bach/b1_t05_dem2_demostracion-descomposicion-agua-oxigenada.pdf",pages:1,kb:44},
    {code:"B1_T05_DEM3",tipo:'apuntes',title:"Demostración: globo de hidrógeno",url:"materiales/1-bach/b1_t05_dem3_demostracion-globo-de-hidrogeno.pdf",pages:1,kb:42},
    {code:"B1_T05_DEM4",tipo:'apuntes',title:"Demostración: ácido sulfúrico y azúcar",url:"materiales/1-bach/b1_t05_dem4_demostracion-acido-sulfurico-y-azucar.pdf",pages:1,kb:45},
    {code:"B1_T05_CTRL1",tipo:'examenes',title:"Control: ajuste de ecuaciones por el método algebraico",url:"materiales/1-bach/b1_t05_ctrl1_control-ajuste-metodo-algebraico.pdf",pages:1,kb:39},
    {code:"B1_T05_CTRL2",tipo:'examenes',title:"Control de estequiometría (2021)",url:"materiales/1-bach/b1_t05_ctrl2_control-estequiometria-2021.pdf",pages:1,kb:54},
    {code:"B1_T05_CTRL3",tipo:'examenes',title:"Control de estequiometría (2025)",url:"materiales/1-bach/b1_t05_ctrl3_control-estequiometria-2025.pdf",pages:1,kb:54},
    {code:"B1_T05_CTRL4",tipo:'examenes',title:"Control de disoluciones y estequiometría (2014)",url:"materiales/1-bach/b1_t05_ctrl4_control-disoluciones-y-estequiometria-2014.pdf",pages:1,kb:24},
    {code:"B1_T05_EX07",tipo:'examenes',title:"Examen de gases, disoluciones y estequiometría (2007)",url:"materiales/1-bach/b1_t05_ex07_examen-gases-disoluciones-estequiometria-2007.pdf",pages:1,kb:20},
    {code:"B1_T05_EX11",tipo:'examenes',title:"Examen de enlace químico y estequiometría (2011)",url:"materiales/1-bach/b1_t05_ex11_examen-enlace-y-estequiometria-2011.pdf",pages:2,kb:89},
    {code:"B1_T05_EX11B",tipo:'examenes',title:"Examen de estequiometría (2011)",url:"materiales/1-bach/b1_t05_ex11b_examen-estequiometria-2011.pdf",pages:1,kb:46},
    {code:"B1_T05_EX12",tipo:'examenes',title:"Examen de gases, disoluciones y estequiometría (2012)",url:"materiales/1-bach/b1_t05_ex12_examen-gases-disoluciones-estequiometria-2012.pdf",pages:1,kb:52},
    {code:"B1_T05_EX13",tipo:'examenes',title:"Examen de disoluciones y estequiometría (2013)",url:"materiales/1-bach/b1_t05_ex13_examen-disoluciones-y-estequiometria-2013.pdf",pages:1,kb:58},
    {code:"B1_T05_EX14A",tipo:'examenes',title:"Examen de disoluciones y estequiometría, 2014 (modelo A)",url:"materiales/1-bach/b1_t05_ex14a_examen-disoluciones-y-estequiometria-2014-a.pdf",pages:1,kb:45},
    {code:"B1_T05_EX14B",tipo:'examenes',title:"Examen de disoluciones y estequiometría, 2014 (modelo B)",url:"materiales/1-bach/b1_t05_ex14b_examen-disoluciones-y-estequiometria-2014-b.pdf",pages:1,kb:66},
    {code:"B1_T05_EX19",tipo:'examenes',title:"Examen de disoluciones y estequiometría 2019",url:"materiales/1-bach/b1_t05_ex19_examen-disoluciones-y-estequiometria-2019.pdf",pages:2,kb:168},
    {code:"B1_T05_EX20",tipo:'examenes',title:"Examen de disoluciones y estequiometría 2020",url:"materiales/1-bach/b1_t05_ex20_examen-disoluciones-y-estequiometria-2020.pdf",pages:1,kb:59},
    {code:"B1_T05_EX23A",tipo:'examenes',title:"Examen sorpresa de estequiometría (2023)",url:"materiales/1-bach/b1_t05_ex23a_examen-sorpresa-2023.pdf",pages:1,kb:57},
    {code:"B1_T05_EX23",tipo:'examenes',title:"Examen de estequiometría 2023",url:"materiales/1-bach/b1_t05_ex23_examen-estequiometria-2023.pdf",pages:1,kb:56},
    {code:"B1_T05_EX25",tipo:'examenes',title:"Examen de estequiometría 2025",url:"materiales/1-bach/b1_t05_ex25_examen-estequiometria-2025.pdf",pages:2,kb:89}],
  '1-bach/2':[
    {code:"B1_T02_PRO1",tipo:'problemas',title:"Ejercicios de fórmula empírica y molecular",url:"materiales/1-bach/b1_t02_pro1_ejercicios-formula-empirica-y-molecular.pdf",pages:1,kb:58},
    {code:"B1_T02_EX13",tipo:'examenes',title:"Examen de los temas 1 y 2 (2013)",url:"materiales/1-bach/b1_t02_ex13_examen-temas-1-y-2-2013.pdf",pages:1,kb:44},
    {code:"B1_T02_EX14",tipo:'examenes',title:"Examen de los temas 1 y 2 (2014)",url:"materiales/1-bach/b1_t02_ex14_examen-temas-1-y-2-2014.pdf",pages:2,kb:60},
    {code:"B1_T02_EX19",tipo:'examenes',title:"Examen de los temas 1 y 2 (2019)",url:"materiales/1-bach/b1_t02_ex19_examen-temas-1-y-2-2019.pdf",pages:2,kb:78},
    {code:"B1_T02_EX20A",tipo:'examenes',title:"Examen de los temas 1 y 2, 2020 (examen 1)",url:"materiales/1-bach/b1_t02_ex20a_examen-temas-1-y-2-2020-a.pdf",pages:2,kb:74},
    {code:"B1_T02_EX20B",tipo:'examenes',title:"Examen de los temas 1 y 2, 2020 (examen 2)",url:"materiales/1-bach/b1_t02_ex20b_examen-temas-1-y-2-2020-b.pdf",pages:2,kb:73},
    {code:"B1_T02_EX22",tipo:'examenes',title:"Examen de los temas 1 y 2 (2022)",url:"materiales/1-bach/b1_t02_ex22_examen-temas-1-y-2-2022.pdf",pages:2,kb:70}],
  'quimica-2-bach/1':[
    {code:"Q2B_T01_APU1",tipo:'apuntes',title:"Apuntes: estructura de la materia (desarrollo completo)",url:"materiales/quimica-2bach/q2b_t01_apu1_estructura-atomica-desarrollo.pdf",pages:36,kb:700},
    {code:"Q2B_T01_APU2",tipo:'apuntes',title:"Apuntes: estructura electrónica de los átomos",url:"materiales/quimica-2bach/q2b_t01_apu2_estructura-electronica-de-los-atomos.pdf",pages:49,kb:993},
    {code:"Q2B_T01_APU3",tipo:'apuntes',title:"Resumen: estructura electrónica y sistema periódico",url:"materiales/quimica-2bach/q2b_t01_apu3_resumen-estructura-electronica-y-sistema-periodico.pdf",pages:29,kb:575},
    {code:"Q2B_T01_APU4",tipo:'apuntes',title:"Apuntes: el sistema periódico",url:"materiales/quimica-2bach/q2b_t01_apu4_sistema-periodico.pdf",pages:20,kb:535},
    {code:"Q2B_T01_APU5",tipo:'apuntes',title:"Apuntes: propiedades periódicas",url:"materiales/quimica-2bach/q2b_t01_apu5_propiedades-periodicas.pdf",pages:5,kb:108},
    {code:"Q2B_T01_APU6",tipo:'apuntes',title:"Esquema: carga nuclear efectiva y variación de las propiedades periódicas",url:"materiales/quimica-2bach/q2b_t01_apu6_variacion-propiedades-periodicas.pdf",pages:4,kb:199},
    {code:"Q2B_T01_APU7",tipo:'apuntes',title:"Presentación de clase: estructura atómica",url:"materiales/quimica-2bach/q2b_t01_apu7_presentacion-estructura-atomica.pdf",pages:64,kb:2645},
    {code:"Q2B_T01_APU8",tipo:'apuntes',title:"Presentación de clase: sistema periódico",url:"materiales/quimica-2bach/q2b_t01_apu8_presentacion-sistema-periodico.pdf",pages:68,kb:2605},
    {code:"Q2B_T01_PRO1",tipo:'problemas',title:"Problemas de estructura atómica (Planck, efecto fotoeléctrico, Bohr)",url:"materiales/quimica-2bach/q2b_t01_pro1_estructura-atomica-planck-bohr.pdf",pages:4,kb:136},
    {code:"Q2B_T01_PRO2",tipo:'problemas',title:"Ejercicios de teoría atómica y sistema periódico: enunciados",url:"materiales/quimica-2bach/q2b_t01_pro2_ejercicios-atomo-y-tabla.pdf",pages:11,kb:257},
    {code:"Q2B_T01_SOL2",tipo:'problemas',title:"Ejercicios de teoría atómica y sistema periódico: resueltos paso a paso",url:"materiales/quimica-2bach/q2b_t01_sol2_ejercicios-atomo-y-tabla-resueltos.pdf",pages:35,kb:366},
    {code:"Q2B_T01_PRO3",tipo:'problemas',title:"Teoría atómica: colección de problemas",url:"materiales/quimica-2bach/q2b_t01_pro3_teoria-atomica-problemas.pdf",pages:11,kb:302},
    {code:"Q2B_T01_PRO4",tipo:'problemas',title:"Configuraciones electrónicas y sistema periódico",url:"materiales/quimica-2bach/q2b_t01_pro4_configuraciones-electronicas.pdf",pages:4,kb:70},
    {code:"Q2B_T01_PRO5",tipo:'problemas',title:"Sistema periódico: cuestiones y problemas",url:"materiales/quimica-2bach/q2b_t01_pro5_sistema-periodico-problemas.pdf",pages:3,kb:97},
    {code:"Q2B_T01_PRO6",tipo:'problemas',title:"El átomo y el sistema periódico: problemas",url:"materiales/quimica-2bach/q2b_t01_pro6_atomo-y-tabla-periodica.pdf",pages:3,kb:90},
    {code:"Q2B_T01_SOL6",tipo:'problemas',title:"Ejercicios de átomo y tabla periódica resueltos (Aules)",url:"materiales/quimica-2bach/q2b_t01_sol6_atomo-y-tabla-resueltos-aules.pdf",pages:21,kb:4155},
    {code:"Q2B_T01_PRO7",tipo:'problemas',title:"Propiedades periódicas: enunciados",url:"materiales/quimica-2bach/q2b_t01_pro7_propiedades-periodicas-ejercicios.pdf",pages:1,kb:78},
    {code:"Q2B_T01_SOL7",tipo:'problemas',title:"Propiedades periódicas: resueltos",url:"materiales/quimica-2bach/q2b_t01_sol7_propiedades-periodicas-resueltos.pdf",pages:7,kb:141},
    {code:"Q2B_T01_TEST",tipo:'problemas',title:"Cuestionario tipo test: átomo y sistema periódico",url:"materiales/quimica-2bach/q2b_t01_test_cuestionario-atomo-y-tabla.pdf",pages:8,kb:104},
    {code:"Q2B_T01_SOLT",tipo:'problemas',title:"Cuestionario tipo test: soluciones",url:"materiales/quimica-2bach/q2b_t01_solt_cuestionario-atomo-y-tabla-resuelto.pdf",pages:9,kb:110},
    {code:"Q2B_T01_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana 2020–2023: configuración electrónica y propiedades (enunciados)",url:"materiales/quimica-2bach/q2b_t01_pau1_pau-cv-2020-2023-enunciados.pdf",pages:3,kb:172},
    {code:"Q2B_T01_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana 2020–2023: configuración electrónica y propiedades (resueltas)",url:"materiales/quimica-2bach/q2b_t01_pau2_pau-cv-2020-2023-resueltas.pdf",pages:17,kb:656},
    {code:"Q2B_T01_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana 2004–2021: estructura atómica y propiedades periódicas",url:"materiales/quimica-2bach/q2b_t01_pau3_pau-cv-2004-2021-propiedades-periodicas.pdf",pages:8,kb:182},
    {code:"Q2B_T01_EX14",tipo:'examenes',title:"Examen de estructura atómica y sistema periódico 2014",url:"materiales/quimica-2bach/q2b_t01_ex14_examen-2014.pdf",pages:2,kb:90},
    {code:"Q2B_T01_EX17",tipo:'examenes',title:"Examen de estructura atómica y sistema periódico 2017",url:"materiales/quimica-2bach/q2b_t01_ex17_examen-2017.pdf",pages:2,kb:63},
    {code:"Q2B_T01_EX20",tipo:'examenes',title:"Examen de estructura atómica 2020",url:"materiales/quimica-2bach/q2b_t01_ex20_examen-2020.pdf",pages:1,kb:78},
    {code:"Q2B_T01_EX21",tipo:'examenes',title:"Examen de los temas 1 y 2, 2021",url:"materiales/quimica-2bach/q2b_t01_ex21_examen-2021.pdf",pages:4,kb:127},
    {code:"Q2B_T01_EX24",tipo:'examenes',title:"Examen de los temas 1 y 2, 2024",url:"materiales/quimica-2bach/q2b_t01_ex24_examen-2024.pdf",pages:1,kb:175},
    {code:"Q2B_T01_EXA",tipo:'examenes',title:"Examen: estructura de la materia (modelo sin fecha)",url:"materiales/quimica-2bach/q2b_t01_exa_examen-estructura-de-la-materia.pdf",pages:1,kb:54},
    {code:"Q2B_T01_EXB",tipo:'examenes',title:"Examen de los temas 1 y 2 (modelo sin fecha)",url:"materiales/quimica-2bach/q2b_t01_exb_examen-temas-1-y-2.pdf",pages:1,kb:60}],
  '1-bach/6':[
    {code:"B1_T06_APU1",tipo:'apuntes',title:"Apuntes: propiedades periódicas (1º Bach)",url:"materiales/1-bach/b1_t06_apu1_propiedades-periodicas.pdf",pages:5,kb:38},
    {code:"B1_T06_PRO1",tipo:'problemas',title:"Problemas de estructura atómica (1º Bach)",url:"materiales/1-bach/b1_t06_pro1_problemas-estructura-atomica.pdf",pages:3,kb:299},
    {code:"B1_T06_EX1",tipo:'examenes',title:"Examen de estructura atómica, modelo 1",url:"materiales/1-bach/b1_t06_ex1_examen-estructura-atomica-1.pdf",pages:2,kb:84},
    {code:"B1_T06_EX2",tipo:'examenes',title:"Examen de estructura atómica, modelo 2",url:"materiales/1-bach/b1_t06_ex2_examen-estructura-atomica-2.pdf",pages:2,kb:86},
    {code:"B1_T06_APU2",tipo:'apuntes',title:"Apuntes de estructura atómica (20 páginas)",url:"materiales/1-bach/b1_t06_apu2_apuntes-estructura-atomica.pdf",pages:20,kb:187},
    {code:"B1_T06_PRO2",tipo:'problemas',title:"Ejercicios de números cuánticos y tabla periódica (2024)",url:"materiales/1-bach/b1_t06_pro2_ejercicios-numeros-cuanticos-y-tabla-periodica.pdf",pages:5,kb:113},
    {code:"B1_T06_PRO3",tipo:'problemas',title:"Problemes de models atòmics (en valencià, amb solucions)",url:"materiales/1-bach/b1_t06_pro3_problemes-models-atomics.pdf",pages:5,kb:65},
    {code:"B1_T06_EX07",tipo:'examenes',title:"Examen de estructura electrónica y tabla periódica (2007)",url:"materiales/1-bach/b1_t06_ex07_examen-estructura-electronica-y-tabla-2007.pdf",pages:3,kb:100},
    {code:"B1_T06_EX12",tipo:'examenes',title:"Examen de estructura electrónica y enlace (2012)",url:"materiales/1-bach/b1_t06_ex12_examen-estructura-electronica-y-enlace-2012.pdf",pages:1,kb:99},
    {code:"B1_T06_EX13A",tipo:'examenes',title:"Examen de estructura electrónica y tabla periódica (2013)",url:"materiales/1-bach/b1_t06_ex13a_examen-estructura-electronica-y-tabla-2013.pdf",pages:2,kb:84},
    {code:"B1_T06_EX13B",tipo:'examenes',title:"Examen de estructura electrónica y enlace (2013)",url:"materiales/1-bach/b1_t06_ex13b_examen-estructura-electronica-y-enlace-2013.pdf",pages:1,kb:69},
    {code:"B1_T06_EX14",tipo:'examenes',title:"Examen de estructura atómica 2014",url:"materiales/1-bach/b1_t06_ex14_examen-estructura-atomica-2014.pdf",pages:5,kb:200},
    {code:"B1_T06_EX15A",tipo:'examenes',title:"Examen de estructura atómica 2015 (modelo A)",url:"materiales/1-bach/b1_t06_ex15a_examen-estructura-atomica-2015-a.pdf",pages:5,kb:168},
    {code:"B1_T06_EX15B",tipo:'examenes',title:"Examen de estructura atómica 2015 (modelo B)",url:"materiales/1-bach/b1_t06_ex15b_examen-estructura-atomica-2015-b.pdf",pages:5,kb:167},
    {code:"B1_T06_EX22A",tipo:'examenes',title:"Examen del átomo, curso 2022-23 (parte 1)",url:"materiales/1-bach/b1_t06_ex22a_examen-atomo-2022-parte-1.pdf",pages:1,kb:76},
    {code:"B1_T06_EX22B",tipo:'examenes',title:"Examen de tabla periódica, curso 2022-23",url:"materiales/1-bach/b1_t06_ex22b_examen-tabla-periodica-2022.pdf",pages:2,kb:78},
    {code:"B1_T06_EX23",tipo:'examenes',title:"Examen de estructura atómica y tabla periódica, curso 2023-24",url:"materiales/1-bach/b1_t06_ex23_examen-estructura-atomica-y-tabla-2023.pdf",pages:1,kb:65},
    {code:"B1_T06_EX24",tipo:'examenes',title:"Examen del átomo y la tabla periódica, curso 2024-25",url:"materiales/1-bach/b1_t06_ex24_examen-atomo-y-tabla-2024.pdf",pages:3,kb:118}],
  '1-bach/1':[
    {code:"B1_T01_EX1",tipo:'examenes',title:"Examen: la materia (1º Bach)",url:"materiales/1-bach/b1_t01_ex1_examen-la-materia.pdf",pages:1,kb:68},
    {code:"B1_T01_PRO1",tipo:'problemas',title:"Actividades: leyes ponderales y gases ideales",url:"materiales/1-bach/b1_t01_pro1_actividades-leyes-ponderales-y-gases.pdf",pages:2,kb:77},
    {code:"B1_T01_APU1",tipo:'apuntes',title:"Presentación: teoría atómico-molecular",url:"materiales/1-bach/b1_t01_apu1_presentacion-teoria-atomico-molecular.pdf",pages:16,kb:1406},
    {code:"B1_T01_EX07",tipo:'examenes',title:"Examen del tema 1: la materia (2007)",url:"materiales/1-bach/b1_t01_ex07_examen-tema-1-2007.pdf",pages:1,kb:65},
    {code:"B1_T01_EX11A",tipo:'examenes',title:"Examen del tema 1, 2011 (modelo A)",url:"materiales/1-bach/b1_t01_ex11a_examen-tema-1-2011-a.pdf",pages:1,kb:56},
    {code:"B1_T01_EX11B",tipo:'examenes',title:"Examen del tema 1, 2011 (modelo B)",url:"materiales/1-bach/b1_t01_ex11b_examen-tema-1-2011-b.pdf",pages:1,kb:57},
    {code:"B1_T01_EX12",tipo:'examenes',title:"Examen del tema 1: la materia (2012)",url:"materiales/1-bach/b1_t01_ex12_examen-tema-1-2012.pdf",pages:1,kb:56}],
  'quimica-2-bach/2':[
    {code:"Q2B_T02_APU1",tipo:'apuntes',title:"Apuntes completos de enlace químico (58 págs.)",url:"materiales/quimica-2bach/q2b_t02_apu1_apuntes-enlace-quimico.pdf",pages:58,kb:1840},
    {code:"Q2B_T02_APU2",tipo:'apuntes',title:"Presentación de clase: enlace químico (108 diapositivas)",url:"materiales/quimica-2bach/q2b_t02_apu2_presentacion-enlace-quimico.pdf",pages:108,kb:6502},
    {code:"Q2B_T02_APU3",tipo:'apuntes',title:"Presentación: hibridación de orbitales",url:"materiales/quimica-2bach/q2b_t02_apu3_hibridacion.pdf",pages:16,kb:1220},
    {code:"Q2B_T02_APU4",tipo:'apuntes',title:"Presentación: TRPECV, geometría y polaridad",url:"materiales/quimica-2bach/q2b_t02_apu4_trpecv-y-polaridad.pdf",pages:16,kb:859},
    {code:"Q2B_T02_APU5",tipo:'apuntes',title:"Tabla resumen: tipos de sustancias según su enlace",url:"materiales/quimica-2bach/q2b_t02_apu5_tabla-tipos-de-sustancias.pdf",pages:1,kb:53},
    {code:"Q2B_T02_PRO1",tipo:'problemas',title:"Boletín de problemas de enlace químico",url:"materiales/quimica-2bach/q2b_t02_pro1_boletin-enlace-quimico.pdf",pages:6,kb:173},
    {code:"Q2B_T02_PRO2",tipo:'problemas',title:"Actividades del ciclo de Born-Haber",url:"materiales/quimica-2bach/q2b_t02_pro2_ciclo-de-born-haber.pdf",pages:2,kb:83},
    {code:"Q2B_T02_PRO3",tipo:'problemas',title:"Problemas de TEV e hibridación",url:"materiales/quimica-2bach/q2b_t02_pro3_teoria-enlace-valencia-hibridacion.pdf",pages:3,kb:112},
    {code:"Q2B_T02_PRO4",tipo:'problemas',title:"Fuerzas intermoleculares: enunciados",url:"materiales/quimica-2bach/q2b_t02_pro4_fuerzas-intermoleculares.pdf",pages:1,kb:63},
    {code:"Q2B_T02_SOL4",tipo:'problemas',title:"Fuerzas intermoleculares: resueltos",url:"materiales/quimica-2bach/q2b_t02_sol4_fuerzas-intermoleculares-resuelto.pdf",pages:3,kb:78},
    {code:"Q2B_T02_PRO5",tipo:'problemas',title:"Fuerzas intermoleculares y temperaturas de ebullición",url:"materiales/quimica-2bach/q2b_t02_pro5_temperaturas-de-ebullicion.pdf",pages:1,kb:65},
    {code:"Q2B_T02_PRO6",tipo:'problemas',title:"Actividades de enlace químico: enunciados",url:"materiales/quimica-2bach/q2b_t02_pro6_actividades-enlace.pdf",pages:1,kb:51},
    {code:"Q2B_T02_SOL6",tipo:'problemas',title:"Actividades de enlace químico resueltas (desde la 28)",url:"materiales/quimica-2bach/q2b_t02_sol6_actividades-enlace-resueltas.pdf",pages:4,kb:118},
    {code:"Q2B_T02_PRO7",tipo:'problemas',title:"Estructuras de Lewis, geometría y polaridad: 47 especies de la PAU resueltas",url:"materiales/quimica-2bach/q2b_t02_pro7_estructuras-de-lewis-pau.pdf",pages:113,kb:2630},
    {code:"Q2B_T02_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana: preguntas de enlace (enunciados)",url:"materiales/quimica-2bach/q2b_t02_pau1_pau-comunitat-valenciana-enunciados.pdf",pages:6,kb:141},
    {code:"Q2B_T02_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana 2012–2026: preguntas de enlace resueltas paso a paso",url:"materiales/quimica-2bach/q2b_t02_pau2_pau-comunitat-valenciana-resueltas.pdf",pages:42,kb:2764},
    {code:"Q2B_T02_EX14",tipo:'examenes',title:"Examen de enlace químico 2014",url:"materiales/quimica-2bach/q2b_t02_ex14_examen-2014.pdf",pages:1,kb:68},
    {code:"Q2B_T02_EX18",tipo:'examenes',title:"Examen de enlace químico 2018",url:"materiales/quimica-2bach/q2b_t02_ex18_examen-2018.pdf",pages:2,kb:70},
    {code:"Q2B_T02_EX20",tipo:'examenes',title:"Examen de enlace químico 2020",url:"materiales/quimica-2bach/q2b_t02_ex20_examen-2020.pdf",pages:3,kb:105},
    {code:"Q2B_T02_EX21",tipo:'examenes',title:"Examen de enlace químico 2021",url:"materiales/quimica-2bach/q2b_t02_ex21_examen-2021.pdf",pages:3,kb:112},
    {code:"Q2B_T02_EX22",tipo:'examenes',title:"Examen de enlace químico 2022",url:"materiales/quimica-2bach/q2b_t02_ex22_examen-2022.pdf",pages:3,kb:102},
    {code:"Q2B_T02_EX23",tipo:'examenes',title:"Examen de enlace químico 2023",url:"materiales/quimica-2bach/q2b_t02_ex23_examen-2023.pdf",pages:1,kb:73},
    {code:"Q2B_T02_EX24",tipo:'examenes',title:"Examen de enlace químico 2024",url:"materiales/quimica-2bach/q2b_t02_ex24_examen-2024.pdf",pages:1,kb:79},
    {code:"Q2B_T02_EX00",tipo:'examenes',title:"Examen de enlace químico (modelo sin fecha)",url:"materiales/quimica-2bach/q2b_t02_ex00_examen-modelo.pdf",pages:2,kb:52}],
  'quimica-2-bach/3':[
    {code:"Q2B_T03_APU1",tipo:'apuntes',title:"Resumen de termoquímica",url:"materiales/quimica-2bach/q2b_t03_apu1_resumen-termoquimica.pdf",pages:5,kb:286},
    {code:"Q2B_T03_APU2",tipo:'apuntes',title:"Presentación visual: descifrando el código de las reacciones (ΔH, T, ΔS)",url:"materiales/quimica-2bach/q2b_t03_apu2_presentacion-descifrando-la-termoquimica.pdf",pages:15,kb:2912},
    {code:"Q2B_T03_APU3",tipo:'apuntes',title:"Presentación visual: energía y espontaneidad",url:"materiales/quimica-2bach/q2b_t03_apu3_presentacion-energia-y-espontaneidad.pdf",pages:15,kb:2398},
    {code:"Q2B_T03_APU4",tipo:'apuntes',title:"Presentación visual: termoquímica, dominio práctico",url:"materiales/quimica-2bach/q2b_t03_apu4_presentacion-dominio-practico.pdf",pages:14,kb:2044},
    {code:"Q2B_T03_APU5",tipo:'apuntes',title:"Infografía: termoquímica",url:"materiales/quimica-2bach/q2b_t03_apu5_infografia-termoquimica.pdf",pages:1,kb:512},
    {code:"Q2B_T03_APU6",tipo:'apuntes',title:"Infografía: termoquímica en una página",url:"materiales/quimica-2bach/q2b_t03_apu6_infografia-termoquimica-resumen-total.pdf",pages:1,kb:489},
    {code:"Q2B_T03_APU7",tipo:'apuntes',title:"Infografía: la ley de Hess (práctica de laboratorio)",url:"materiales/quimica-2bach/q2b_t03_apu7_infografia-ley-de-hess.pdf",pages:1,kb:475},
    {code:"Q2B_T03_LAB1",tipo:'apuntes',title:"Práctica de laboratorio: comprobación de la ley de Hess",url:"materiales/quimica-2bach/q2b_t03_lab1_practica-ley-de-hess.pdf",pages:4,kb:206},
    {code:"Q2B_T03_PRO1",tipo:'problemas',title:"Colección de 20 ejercicios de la ley de Hess",url:"materiales/quimica-2bach/q2b_t03_pro1_ley-de-hess-20-ejercicios.pdf",pages:5,kb:102},
    {code:"Q2B_T03_PRO2",tipo:'problemas',title:"Ejercicios: ley de Hess y energías de enlace",url:"materiales/quimica-2bach/q2b_t03_pro2_hess-y-energias-de-enlace.pdf",pages:3,kb:919},
    {code:"Q2B_T03_PRO3",tipo:'problemas',title:"Problemas de termoquímica (colección de clase)",url:"materiales/quimica-2bach/q2b_t03_pro3_problemas-termoquimica.pdf",pages:2,kb:84},
    {code:"Q2B_T03_SOL3",tipo:'problemas',title:"Colección de 16 problemas de termoquímica: resolución detallada",url:"materiales/quimica-2bach/q2b_t03_sol3_problemas-termoquimica-resueltos.pdf",pages:12,kb:161},
    {code:"Q2B_T03_PRO4",tipo:'problemas',title:"Problemas contextualizados de termoquímica (autoclave de propano…)",url:"materiales/quimica-2bach/q2b_t03_pro4_problemas-contextualizados.pdf",pages:2,kb:94},
    {code:"Q2B_T03_PRO5",tipo:'problemas',title:"Ejercicios de termoquímica (agua oxigenada y otros)",url:"materiales/quimica-2bach/q2b_t03_pro5_agua-oxigenada-y-otros.pdf",pages:2,kb:38},
    {code:"Q2B_T03_PRO6",tipo:'problemas',title:"Termodinámica: problemas de calor y temperatura",url:"materiales/quimica-2bach/q2b_t03_pro6_termodinamica-problemas.pdf",pages:3,kb:99},
    {code:"Q2B_T03_PAU1",tipo:'examenes',title:"PAU de termoquímica: enunciados",url:"materiales/quimica-2bach/q2b_t03_pau1_pau-termoquimica-enunciados.pdf",pages:10,kb:291},
    {code:"Q2B_T03_PAU2",tipo:'examenes',title:"Problemas de PAU de termoquímica resueltos paso a paso, parte 1 de 2",url:"materiales/quimica-2bach/q2b_t03_pau2_pau-termoquimica-resueltos-parte1.pdf",pages:219,kb:5480},
    {code:"Q2B_T03_PAU3",tipo:'examenes',title:"Problemas de PAU de termoquímica resueltos paso a paso, parte 2 de 2",url:"materiales/quimica-2bach/q2b_t03_pau3_pau-termoquimica-resueltos-parte2.pdf",pages:221,kb:6075},
    {code:"Q2B_T03_EX00A",tipo:'examenes',title:"Examen de termoquímica, modelo 1",url:"materiales/quimica-2bach/q2b_t03_ex00a_examen-termoquimica-modelo-1.pdf",pages:1,kb:39},
    {code:"Q2B_T03_EX00B",tipo:'examenes',title:"Examen de termoquímica, modelo 2",url:"materiales/quimica-2bach/q2b_t03_ex00b_examen-termoquimica-modelo-2.pdf",pages:1,kb:54},
    {code:"Q2B_T03_EX00C",tipo:'examenes',title:"Examen de termodinámica, modelo 3",url:"materiales/quimica-2bach/q2b_t03_ex00c_examen-termodinamica-modelo-3.pdf",pages:1,kb:33},
    {code:"Q2B_T03_EX24",tipo:'examenes',title:"Examen de termoquímica y cinética 2024",url:"materiales/quimica-2bach/q2b_t03_ex24_examen-termoquimica-y-cinetica-2024.pdf",pages:2,kb:116},
    {code:"Q2B_T03_CTRL24",tipo:'examenes',title:"Control de termoquímica (curso 2024-25)",url:"materiales/quimica-2bach/q2b_t03_ctrl24_control-termoquimica-2024.pdf",pages:4,kb:61}],
  '1-bach/10':[
    {code:"B1_T10_PRO1",tipo:'problemas',title:"Problemas de termoquímica (1º Bach)",url:"materiales/1-bach/b1_t10_pro1_problemas-termoquimica.pdf",pages:2,kb:160},
    {code:"B1_T10_PRO2",tipo:'problemas',title:"Problemas de termoquímica tipo PAU (1º Bach)",url:"materiales/1-bach/b1_t10_pro2_problemas-termoquimica-pau.pdf",pages:4,kb:112},
    {code:"B1_T10_PRO3",tipo:'problemas',title:"Problemas de termodinámica de la PAU de Madrid",url:"materiales/1-bach/b1_t10_pro3_problemas-pau-madrid.pdf",pages:5,kb:592},
    {code:"B1_T10_PRO4",tipo:'problemas',title:"Problema de espontaneidad (cloruro de nitrosilo)",url:"materiales/1-bach/b1_t10_pro4_problema-de-espontaneidad.pdf",pages:1,kb:52},
    {code:"B1_T10_EX20",tipo:'examenes',title:"Examen de termodinámica 2020",url:"materiales/1-bach/b1_t10_ex20_examen-termodinamica-2020.pdf",pages:2,kb:75},
    {code:"B1_T10_EX21A",tipo:'examenes',title:"Examen de termoquímica 2021 (modelo A)",url:"materiales/1-bach/b1_t10_ex21a_examen-termoquimica-2021-a.pdf",pages:1,kb:76},
    {code:"B1_T10_EX21B",tipo:'examenes',title:"Examen de termoquímica 2021 (modelo B)",url:"materiales/1-bach/b1_t10_ex21b_examen-termoquimica-2021-b.pdf",pages:1,kb:79},
    {code:"B1_T10_EX22",tipo:'examenes',title:"Examen de termoquímica 2022",url:"materiales/1-bach/b1_t10_ex22_examen-termoquimica-2022.pdf",pages:1,kb:92},
    {code:"B1_T10_EX24",tipo:'examenes',title:"Examen de termoquímica 2024",url:"materiales/1-bach/b1_t10_ex24_examen-termoquimica-2024.pdf",pages:2,kb:74},
    {code:"B1_T10_EX25",tipo:'examenes',title:"Examen de termoquímica 2025",url:"materiales/1-bach/b1_t10_ex25_examen-termoquimica-2025.pdf",pages:2,kb:75}],
  'quimica-2-bach/4':[
    {code:"Q2B_T04_APU1",tipo:'apuntes',title:"Apuntes completos de cinética química (43 págs.)",url:"materiales/quimica-2bach/q2b_t04_apu1_apuntes-cinetica-quimica.pdf",pages:43,kb:1546},
    {code:"Q2B_T04_APU2",tipo:'apuntes',title:"Cinética química: apuntes para el alumno (26 págs.)",url:"materiales/quimica-2bach/q2b_t04_apu2_cinetica-quimica-alumnos.pdf",pages:26,kb:427},
    {code:"Q2B_T04_APU3",tipo:'apuntes',title:"Presentación de clase: cinética química (53 diapositivas)",url:"materiales/quimica-2bach/q2b_t04_apu3_presentacion-cinetica.pdf",pages:53,kb:2102},
    {code:"Q2B_T04_APU4",tipo:'apuntes',title:"Presentación: factores que afectan a la velocidad de reacción",url:"materiales/quimica-2bach/q2b_t04_apu4_presentacion-factores-velocidad.pdf",pages:20,kb:955},
    {code:"Q2B_T04_APU5",tipo:'apuntes',title:"Presentación visual: el código de la velocidad",url:"materiales/quimica-2bach/q2b_t04_apu5_presentacion-el-codigo-de-la-velocidad.pdf",pages:14,kb:2795},
    {code:"Q2B_T04_APU6",tipo:'apuntes',title:"Infografía: cinética química",url:"materiales/quimica-2bach/q2b_t04_apu6_infografia-cinetica.pdf",pages:1,kb:538},
    {code:"Q2B_T04_LAB1",tipo:'apuntes',title:"Práctica de laboratorio: efecto de la concentración en la velocidad de reacción",url:"materiales/quimica-2bach/q2b_t04_lab1_practica-factores-velocidad.pdf",pages:4,kb:77},
    {code:"Q2B_T04_PRO1",tipo:'problemas',title:"Dosier de 49 ejercicios de cinética resueltos paso a paso (20 págs.)",url:"materiales/quimica-2bach/q2b_t04_pro1_ejercicios-cinetica_resuelto.pdf",pages:20,kb:220},
    {code:"Q2B_T04_PRO2",tipo:'problemas',title:"Reacciones elementales y ecuación de velocidad: ejercicios resueltos",url:"materiales/quimica-2bach/q2b_t04_pro2_reacciones-elementales_resuelto.pdf",pages:2,kb:105},
    {code:"Q2B_T04_PRO3",tipo:'problemas',title:"Ejercicio 6 del dosier resuelto (síntesis del amoníaco)",url:"materiales/quimica-2bach/q2b_t04_pro3_ejercicio-6-dossier_resuelto.pdf",pages:1,kb:108},
    {code:"Q2B_T04_PRO4",tipo:'problemas',title:"Determinación gráfica de la energía de activación (Arrhenius)",url:"materiales/quimica-2bach/q2b_t04_pro4_energia-de-activacion-grafica.pdf",pages:2,kb:170},
    {code:"Q2B_T04_PRO5",tipo:'problemas',title:"Actividades de cinética química: ecuación de velocidad y más",url:"materiales/quimica-2bach/q2b_t04_pro5_actividades-cinetica.pdf",pages:8,kb:409},
    {code:"Q2B_T04_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana 2014–2025: cuestiones de cinética resueltas",url:"materiales/quimica-2bach/q2b_t04_pau1_pau-cv-cinetica_resuelto.pdf",pages:10,kb:175},
    {code:"Q2B_T04_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana 2022–2024: cuestiones de cinética (enunciados)",url:"materiales/quimica-2bach/q2b_t04_pau2_pau-cv-2022-2024-enunciados.pdf",pages:2,kb:458},
    {code:"Q2B_T04_EX14",tipo:'examenes',title:"Examen de termoquímica y cinética 2014: resuelto",url:"materiales/quimica-2bach/q2b_t04_ex14_examen-termoquimica-y-cinetica-2014_resuelto.pdf",pages:3,kb:128},
    {code:"Q2B_T04_EX20",tipo:'examenes',title:"Examen de cinética química 2020: resuelto",url:"materiales/quimica-2bach/q2b_t04_ex20_examen-cinetica-2020_resuelto.pdf",pages:4,kb:143},
    {code:"Q2B_T04_EX22",tipo:'examenes',title:"Examen de cinética química 2022: resuelto",url:"materiales/quimica-2bach/q2b_t04_ex22_examen-cinetica-2022_resuelto.pdf",pages:4,kb:143},
    {code:"Q2B_T04_EX24A",tipo:'examenes',title:"Examen de cinética y termoquímica 2024: resuelto",url:"materiales/quimica-2bach/q2b_t04_ex24a_examen-cinetica-y-termoquimica-2024_resuelto.pdf",pages:5,kb:151},
    {code:"Q2B_T04_EX24B",tipo:'examenes',title:"Examen de cinética química (curso 2024-25): resuelto",url:"materiales/quimica-2bach/q2b_t04_ex24b_examen-cinetica-2024-25_resuelto.pdf",pages:3,kb:138},
    {code:"Q2B_T04_EX25",tipo:'examenes',title:"Examen de cinética química (curso 2025-26): resuelto",url:"materiales/quimica-2bach/q2b_t04_ex25_examen-cinetica-2025-26_resuelto.pdf",pages:4,kb:146},
    {code:"Q2B_T04_CTRL26",tipo:'examenes',title:"Control de cinética química (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t04_ctrl26_control-cinetica-2025-26.pdf",pages:2,kb:211},
    {code:"Q2B_T04_CTRL26R",tipo:'examenes',title:"Control de cinética 2025-26: resuelto",url:"materiales/quimica-2bach/q2b_t04_ctrl26r_control-cinetica-resuelto.pdf",pages:16,kb:513},
    {code:"Q2B_T04_CTRL26S",tipo:'examenes',title:"Control de cinética 2025-26: soluciones detalladas",url:"materiales/quimica-2bach/q2b_t04_ctrl26s_control-cinetica-soluciones-detalladas.pdf",pages:14,kb:307}],
  '1-bach/4':[
    {code:"B1_T04_APU1",tipo:'apuntes',title:"Presentación: solubilidad y propiedades coligativas",url:"materiales/1-bach/b1_t04_apu1_solubilidad-y-propiedades-coligativas.pdf",pages:24,kb:1348},
    {code:"B1_T04_EX10",tipo:'examenes',title:"Examen de gases y disoluciones (2010)",url:"materiales/1-bach/b1_t04_ex10_examen-gases-y-disoluciones-2010.pdf",pages:1,kb:47},
    {code:"B1_T04_APU2",tipo:'apuntes',title:"Presentación: disoluciones y formas de expresar la concentración",url:"materiales/1-bach/b1_t04_apu2_presentacion-disoluciones.pdf",pages:5,kb:318},
    {code:"B1_T04_APU3",tipo:'apuntes',title:"Práctica de laboratorio: preparación de disoluciones",url:"materiales/1-bach/b1_t04_apu3_practica-preparacion-de-disoluciones.pdf",pages:3,kb:85},
    {code:"B1_T04_PRO1",tipo:'problemas',title:"Problemas de disoluciones (con soluciones)",url:"materiales/1-bach/b1_t04_pro1_problemas-disoluciones.pdf",pages:6,kb:133},
    {code:"B1_T04_PRO2",tipo:'problemas',title:"Actividades de solubilidad",url:"materiales/1-bach/b1_t04_pro2_actividades-solubilidad.pdf",pages:3,kb:114},
    {code:"B1_T04_PRO3",tipo:'problemas',title:"Cuestiones de solubilidad y curvas de solubilidad (2021)",url:"materiales/1-bach/b1_t04_pro3_cuestiones-solubilidad-2021.pdf",pages:1,kb:70},
    {code:"B1_T04_EX22",tipo:'examenes',title:"Examen de disoluciones (curso 2022-23)",url:"materiales/1-bach/b1_t04_ex22_examen-disoluciones-2022.pdf",pages:1,kb:63},
    {code:"B1_T04_CTRL1",tipo:'examenes',title:"Control de disoluciones (2025)",url:"materiales/1-bach/b1_t04_ctrl1_control-disoluciones-2025.pdf",pages:1,kb:51},
    {code:"B1_T04_EX25",tipo:'examenes',title:"Examen de disoluciones (curso 2024-25)",url:"materiales/1-bach/b1_t04_ex25_examen-disoluciones-2025.pdf",pages:2,kb:116}],
  'quimica-2-bach/5':[
    {code:"Q2B_T05_APU1",tipo:'apuntes',title:"Apuntes: factores que modifican el equilibrio. Principio de Le Châtelier",url:"materiales/quimica-2bach/q2b_t05_apu1_principio-de-le-chatelier.pdf",pages:5,kb:112},
    {code:"Q2B_T05_APU2",tipo:'apuntes',title:"Presentación de clase: equilibrio químico",url:"materiales/quimica-2bach/q2b_t05_apu2_presentacion-equilibrio-quimico.pdf",pages:35,kb:3191},
    {code:"Q2B_T05_APU3",tipo:'apuntes',title:"Presentación de clase: precipitados y equilibrios de solubilidad",url:"materiales/quimica-2bach/q2b_t05_apu3_presentacion-equilibrios-solubilidad.pdf",pages:14,kb:1028},
    {code:"Q2B_T05_APU4",tipo:'apuntes',title:"Presentación visual: el equilibrio químico, reacciones reversibles y estabilidad",url:"materiales/quimica-2bach/q2b_t05_apu4_presentacion-visual-equilibrio-1.pdf",pages:15,kb:2509},
    {code:"Q2B_T05_APU5",tipo:'apuntes',title:"Presentación visual: equilibrio químico (2)",url:"materiales/quimica-2bach/q2b_t05_apu5_presentacion-visual-equilibrio-2.pdf",pages:15,kb:2082},
    {code:"Q2B_T05_APU6",tipo:'apuntes',title:"Presentación visual: equilibrio químico heterogéneo",url:"materiales/quimica-2bach/q2b_t05_apu6_presentacion-visual-equilibrio-heterogeneo.pdf",pages:12,kb:1769},
    {code:"Q2B_T05_APU7",tipo:'apuntes',title:"Presentación visual: el principio de Le Châtelier",url:"materiales/quimica-2bach/q2b_t05_apu7_presentacion-visual-le-chatelier.pdf",pages:15,kb:2983},
    {code:"Q2B_T05_APU8",tipo:'apuntes',title:"Presentación visual (en inglés): equilibrium dynamics and industrial mastery",url:"materiales/quimica-2bach/q2b_t05_apu8_presentacion-visual-equilibrium-dynamics-en.pdf",pages:15,kb:3885},
    {code:"Q2B_T05_APU9",tipo:'apuntes',title:"Infografías: equilibrio químico (3 láminas)",url:"materiales/quimica-2bach/q2b_t05_apu9_infografias-equilibrio-quimico.pdf",pages:3,kb:904},
    {code:"Q2B_T05_APU10",tipo:'apuntes',title:"Infografías: el principio de Le Châtelier (2 láminas)",url:"materiales/quimica-2bach/q2b_t05_apu10_infografias-le-chatelier.pdf",pages:2,kb:894},
    {code:"Q2B_T05_APU11",tipo:'apuntes',title:"Lectura: el mal de altura y la solubilidad de los gases",url:"materiales/quimica-2bach/q2b_t05_apu11_lectura-mal-de-altura-solubilidad.pdf",pages:1,kb:37},
    {code:"Q2B_T05_PRO1",tipo:'problemas',title:"Colección de 58 problemas de equilibrio químico resueltos (23 págs.)",url:"materiales/quimica-2bach/q2b_t05_pro1_coleccion-problemas-equilibrio_resuelto.pdf",pages:23,kb:245},
    {code:"Q2B_T05_PRO2",tipo:'problemas',title:"Problemas de constantes de equilibrio resueltos",url:"materiales/quimica-2bach/q2b_t05_pro2_problemas-equilibrio-con-soluciones_resuelto.pdf",pages:5,kb:143},
    {code:"Q2B_T05_PRO3",tipo:'problemas',title:"Problemas de equilibrio: constante de equilibrio y grado de disociación",url:"materiales/quimica-2bach/q2b_t05_pro3_problemas-equilibrio-2.pdf",pages:3,kb:71},
    {code:"Q2B_T05_PRO4",tipo:'problemas',title:"Problemes d'equilibri (en valencià)",url:"materiales/quimica-2bach/q2b_t05_pro4_problemes-equilibri-valencia.pdf",pages:3,kb:90},
    {code:"Q2B_T05_PRO5",tipo:'problemas',title:"Problemas de termoquímica y equilibrio químico (repaso)",url:"materiales/quimica-2bach/q2b_t05_pro5_problemas-termoquimica-y-equilibrio.pdf",pages:5,kb:147},
    {code:"Q2B_T05_PRO6",tipo:'problemas',title:"Cuestiones sobre el principio de Le Châtelier",url:"materiales/quimica-2bach/q2b_t05_pro6_cuestiones-le-chatelier.pdf",pages:2,kb:65},
    {code:"Q2B_T05_SOL6",tipo:'problemas',title:"Cuestiones sobre el principio de Le Châtelier: soluciones",url:"materiales/quimica-2bach/q2b_t05_sol6_cuestiones-le-chatelier-soluciones.pdf",pages:10,kb:313},
    {code:"Q2B_T05_PRO7",tipo:'problemas',title:"Problemas de equilibrio químico (PAU Madrid): enunciados",url:"materiales/quimica-2bach/q2b_t05_pro7_problemas-equilibrio-pau-madrid.pdf",pages:2,kb:304},
    {code:"Q2B_T05_SOL7A",tipo:'problemas',title:"Problemas de equilibrio químico (PAU Madrid): soluciones",url:"materiales/quimica-2bach/q2b_t05_sol7a_problemas-equilibrio-pau-madrid-soluciones.pdf",pages:7,kb:150},
    {code:"Q2B_T05_SOL7B",tipo:'problemas',title:"Problemas de equilibrio químico (PAU Madrid): resolución detallada paso a paso",url:"materiales/quimica-2bach/q2b_t05_sol7b_problemas-equilibrio-pau-madrid-resolucion-detallada.pdf",pages:10,kb:327},
    {code:"Q2B_T05_PRO8",tipo:'problemas',title:"Problemas de solubilidad y producto de solubilidad (Ks)",url:"materiales/quimica-2bach/q2b_t05_pro8_problemas-solubilidad.pdf",pages:2,kb:79},
    {code:"Q2B_T05_PRO9",tipo:'problemas',title:"Precipitación: problemas de Ks y solubilidad",url:"materiales/quimica-2bach/q2b_t05_pro9_precipitacion-problemas-ks.pdf",pages:4,kb:129},
    {code:"Q2B_T05_PRO10",tipo:'problemas',title:"Equilibrios de solubilidad: colección de problemas",url:"materiales/quimica-2bach/q2b_t05_pro10_equilibrios-solubilidad-problemas.pdf",pages:3,kb:89},
    {code:"Q2B_T05_PRO11",tipo:'problemas',title:"Reacciones de precipitación: cuestiones y problemas",url:"materiales/quimica-2bach/q2b_t05_pro11_reacciones-precipitacion.pdf",pages:4,kb:116},
    {code:"Q2B_T05_PRO12",tipo:'problemas',title:"Precipitación: problemas contextualizados (mármol, efecto del ion común…)",url:"materiales/quimica-2bach/q2b_t05_pro12_precipitacion-problemas-contextualizados.pdf",pages:2,kb:67},
    {code:"Q2B_T05_PAU1",tipo:'examenes',title:"Selectividad: 58 problemas y cuestiones de equilibrio y solubilidad resueltos (21 págs.)",url:"materiales/quimica-2bach/q2b_t05_pau1_pau-equilibrio_resuelto.pdf",pages:21,kb:231},
    {code:"Q2B_T05_PAU2",tipo:'examenes',title:"Selectividad: 16 problemas de equilibrio en fase gas resueltos",url:"materiales/quimica-2bach/q2b_t05_pau2_pau-equilibrio-seleccion_resuelto.pdf",pages:8,kb:162},
    {code:"Q2B_T05_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana 2007–2025: equilibrio químico, resuelta paso a paso (22 págs.)",url:"materiales/quimica-2bach/q2b_t05_pau3_pau-cv-equilibrio_resuelto.pdf",pages:22,kb:266},
    {code:"Q2B_T05_EX00A",tipo:'examenes',title:"Examen de equilibrio químico, modelo 1: resuelto",url:"materiales/quimica-2bach/q2b_t05_ex00a_examen-equilibrio-modelo-1_resuelto.pdf",pages:3,kb:136},
    {code:"Q2B_T05_EX00B",tipo:'examenes',title:"Examen de equilibrio químico, modelo 2 (2ª evaluación): resuelto",url:"materiales/quimica-2bach/q2b_t05_ex00b_examen-equilibrio-modelo-2_resuelto.pdf",pages:3,kb:131},
    {code:"Q2B_T05_EX00C",tipo:'examenes',title:"Examen de equilibrio químico, modelo 3: resuelto",url:"materiales/quimica-2bach/q2b_t05_ex00c_examen-equilibrio-modelo-3_resuelto.pdf",pages:3,kb:136},
    {code:"Q2B_T05_EX15",tipo:'examenes',title:"Examen de equilibrio químico 2015: resuelto",url:"materiales/quimica-2bach/q2b_t05_ex15_examen-equilibrio-2015_resuelto.pdf",pages:4,kb:144},
    {code:"Q2B_T05_EX18",tipo:'examenes',title:"Examen de equilibrio químico 2018: resuelto",url:"materiales/quimica-2bach/q2b_t05_ex18_examen-equilibrio-2018_resuelto.pdf",pages:3,kb:145},
    {code:"Q2B_T05_EX20",tipo:'examenes',title:"Examen de equilibrio químico 2020: resuelto",url:"materiales/quimica-2bach/q2b_t05_ex20_examen-equilibrio-2020_resuelto.pdf",pages:4,kb:144},
    {code:"Q2B_T05_EX25",tipo:'examenes',title:"Examen de equilibrio químico (curso 2024-25): resuelto",url:"materiales/quimica-2bach/q2b_t05_ex25_examen-equilibrio-2025_resuelto.pdf",pages:4,kb:143},
    {code:"Q2B_T05_EX26",tipo:'examenes',title:"Examen de equilibrio químico (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t05_ex26_examen-equilibrio-2026.pdf",pages:6,kb:102},
    {code:"Q2B_T05_EX26S",tipo:'examenes',title:"Examen de equilibrio químico 2025-26: resolución",url:"materiales/quimica-2bach/q2b_t05_ex26s_examen-equilibrio-2026-resolucion.pdf",pages:8,kb:204},
    {code:"Q2B_T05_APU12",tipo:'apuntes',title:"Apuntes completos de equilibrio químico (34 págs.)",url:"materiales/quimica-2bach/q2b_t05_apu12_apuntes-completos-equilibrio-quimico.pdf",pages:34,kb:909},
    {code:"Q2B_T05_SOL8A",tipo:'problemas',title:"Problemas de equilibrio resueltos a mano, parte 1 de 2",url:"materiales/quimica-2bach/q2b_t05_sol8a_problemas-equilibrio-resueltos-a-mano-1.pdf",pages:34,kb:6158},
    {code:"Q2B_T05_SOL8B",tipo:'problemas',title:"Problemas de equilibrio resueltos a mano, parte 2 de 2",url:"materiales/quimica-2bach/q2b_t05_sol8b_problemas-equilibrio-resueltos-a-mano-2.pdf",pages:34,kb:5809}],
  'quimica-2-bach/6':[
    {code:"Q2B_T06_APU1",tipo:'apuntes',title:"Apuntes: valoraciones ácido-base (indicadores y curvas de valoración)",url:"materiales/quimica-2bach/q2b_t06_apu1_apuntes-valoraciones-acido-base.pdf",pages:7,kb:412},
    {code:"Q2B_T06_APU2",tipo:'apuntes',title:"Apuntes: curvas de valoración e indicadores ácido-base (versión ampliada)",url:"materiales/quimica-2bach/q2b_t06_apu2_curvas-valoracion-indicadores.pdf",pages:7,kb:752},
    {code:"Q2B_T06_APU3",tipo:'apuntes',title:"Apuntes: disoluciones reguladoras (tampón)",url:"materiales/quimica-2bach/q2b_t06_apu3_apuntes-disoluciones-reguladoras.pdf",pages:4,kb:183},
    {code:"Q2B_T06_APU4",tipo:'apuntes',title:"Apuntes: disoluciones reguladoras (versión de clase)",url:"materiales/quimica-2bach/q2b_t06_apu4_disoluciones-reguladoras-clase.pdf",pages:4,kb:102},
    {code:"Q2B_T06_APU5",tipo:'apuntes',title:"Apuntes: reacciones de neutralización e hidrólisis",url:"materiales/quimica-2bach/q2b_t06_apu5_neutralizacion-e-hidrolisis.pdf",pages:1,kb:105},
    {code:"Q2B_T06_APU6",tipo:'apuntes',title:"Efecto del ion común: ejemplos resueltos",url:"materiales/quimica-2bach/q2b_t06_apu6_ejemplos-ion-comun.pdf",pages:2,kb:130},
    {code:"Q2B_T06_APU7",tipo:'apuntes',title:"Presentación visual: equilibrio ácido-base, de la teoría al cálculo",url:"materiales/quimica-2bach/q2b_t06_apu7_presentacion-visual-acido-base-fundamentos.pdf",pages:13,kb:1590},
    {code:"Q2B_T06_APU8",tipo:'apuntes',title:"Presentación visual: hidrólisis, tampones y valoraciones",url:"materiales/quimica-2bach/q2b_t06_apu8_presentacion-visual-acido-base-avanzado.pdf",pages:14,kb:1810},
    {code:"Q2B_T06_APU9",tipo:'apuntes',title:"Infografía: equilibrio ácido-base",url:"materiales/quimica-2bach/q2b_t06_apu9_infografia-acido-base.pdf",pages:1,kb:253},
    {code:"Q2B_T06_APU10",tipo:'apuntes',title:"Lectura: ácidos y bases en la vida diaria",url:"materiales/quimica-2bach/q2b_t06_apu10_lectura-acidos-bases-vida-diaria.pdf",pages:2,kb:47},
    {code:"Q2B_T06_LAB1",tipo:'apuntes',title:"Práctica de laboratorio: hidrólisis de sales y disoluciones tampón",url:"materiales/quimica-2bach/q2b_t06_lab1_practica-hidrolisis-y-tampones.pdf",pages:8,kb:198},
    {code:"Q2B_T06_LAB2",tipo:'apuntes',title:"Montaje experimental de una valoración ácido-base",url:"materiales/quimica-2bach/q2b_t06_lab2_montaje-valoracion-acido-base.pdf",pages:3,kb:252},
    {code:"Q2B_T06_PRO1",tipo:'problemas',title:"Colección de problemas ácido-base (15 págs.)",url:"materiales/quimica-2bach/q2b_t06_pro1_coleccion-problemas-acido-base.pdf",pages:15,kb:442},
    {code:"Q2B_T06_PRO2",tipo:'problemas',title:"Problemas para practicar: enunciados con resultado final",url:"materiales/quimica-2bach/q2b_t06_pro2_problemas-para-practicar.pdf",pages:20,kb:192},
    {code:"Q2B_T06_SOL2A",tipo:'problemas',title:"Problemas para practicar: soluciones con desarrollo completo",url:"materiales/quimica-2bach/q2b_t06_sol2a_problemas-para-practicar-soluciones.pdf",pages:23,kb:239},
    {code:"Q2B_T06_SOL2B",tipo:'problemas',title:"Problemas para practicar resueltos: estudio comparativo de aproximaciones",url:"materiales/quimica-2bach/q2b_t06_sol2b_problemas-para-practicar-resueltos-aproximaciones.pdf",pages:32,kb:330},
    {code:"Q2B_T06_PRO3",tipo:'problemas',title:"Deberes de ácido-base: enunciados",url:"materiales/quimica-2bach/q2b_t06_pro3_deberes-acido-base.pdf",pages:5,kb:246},
    {code:"Q2B_T06_SOL3",tipo:'problemas',title:"Deberes de ácido-base: resueltos",url:"materiales/quimica-2bach/q2b_t06_sol3_deberes-acido-base-resueltos.pdf",pages:11,kb:1006},
    {code:"Q2B_T06_PRO4",tipo:'problemas',title:"Ácido-base: disoluciones de ácidos y bases y cálculo de pH",url:"materiales/quimica-2bach/q2b_t06_pro4_calculo-de-ph.pdf",pages:5,kb:144},
    {code:"Q2B_T06_PRO5",tipo:'problemas',title:"Problemas de ácidos débiles (Ka, grado de disociación, pH)",url:"materiales/quimica-2bach/q2b_t06_pro5_problemas-acidos-debiles.pdf",pages:3,kb:110},
    {code:"Q2B_T06_PRO6",tipo:'problemas',title:"Actividades de ácido-base",url:"materiales/quimica-2bach/q2b_t06_pro6_actividades-acido-base.pdf",pages:1,kb:56},
    {code:"Q2B_T06_PRO7",tipo:'problemas',title:"Actividades: constantes de ionización Ka y Kb",url:"materiales/quimica-2bach/q2b_t06_pro7_actividades-constantes-ionizacion.pdf",pages:1,kb:42},
    {code:"Q2B_T06_PRO8",tipo:'problemas',title:"Problemas ácido-base: hidrólisis, tampones y valoraciones",url:"materiales/quimica-2bach/q2b_t06_pro8_problemas-acido-base-hidrolisis-tampones.pdf",pages:6,kb:159},
    {code:"Q2B_T06_PRO9",tipo:'problemas',title:"Problemas ácido-base (colección clásica)",url:"materiales/quimica-2bach/q2b_t06_pro9_problemas-acido-base-clasicos.pdf",pages:5,kb:108},
    {code:"Q2B_T06_PRO10",tipo:'problemas',title:"Cuestionario: disoluciones reguladoras",url:"materiales/quimica-2bach/q2b_t06_pro10_cuestionario-disoluciones-reguladoras.pdf",pages:1,kb:47},
    {code:"Q2B_T06_PRO11",tipo:'problemas',title:"Problemas resueltos en vídeo en mi canal (con enlaces)",url:"materiales/quimica-2bach/q2b_t06_pro11_problemas-resueltos-en-video.pdf",pages:2,kb:70},
    {code:"Q2B_T06_PRO12",tipo:'problemas',title:"Curva de valoración: ácido fuerte con base fuerte (cálculos)",url:"materiales/quimica-2bach/q2b_t06_pro12_curva-valoracion-acido-fuerte-base-fuerte.pdf",pages:8,kb:457},
    {code:"Q2B_T06_PRO13",tipo:'problemas',title:"Ejercicio: curva de valoración de un ácido fuerte por una base fuerte",url:"materiales/quimica-2bach/q2b_t06_pro13_ejercicio-valoracion-acido-fuerte.pdf",pages:3,kb:105},
    {code:"Q2B_T06_PRO14",tipo:'problemas',title:"Ejercicio: curva de valoración de una base fuerte por un ácido fuerte",url:"materiales/quimica-2bach/q2b_t06_pro14_ejercicio-valoracion-base-fuerte.pdf",pages:3,kb:195},
    {code:"Q2B_T06_PRO15",tipo:'problemas',title:"Curva de valoración: base fuerte con ácido fuerte (cálculos)",url:"materiales/quimica-2bach/q2b_t06_pro15_calculos-valoracion-base-fuerte.pdf",pages:6,kb:128},
    {code:"Q2B_T06_PRO16",tipo:'problemas',title:"Ejercicio: curva de valoración de un ácido débil por una base fuerte",url:"materiales/quimica-2bach/q2b_t06_pro16_ejercicio-valoracion-acido-debil.pdf",pages:1,kb:59},
    {code:"Q2B_T06_PRO17",tipo:'problemas',title:"Problema global de ácido-base (valoración del ácido acético): enunciado",url:"materiales/quimica-2bach/q2b_t06_pro17_problema-global-enunciado.pdf",pages:2,kb:220},
    {code:"Q2B_T06_SOL17A",tipo:'problemas',title:"Problema global de ácido-base: resolución completa",url:"materiales/quimica-2bach/q2b_t06_sol17a_problema-global-resuelto.pdf",pages:15,kb:2140},
    {code:"Q2B_T06_SOL17B",tipo:'problemas',title:"Problema global de ácido-base: resolución manuscrita",url:"materiales/quimica-2bach/q2b_t06_sol17b_problema-global-resolucion-manuscrita.pdf",pages:10,kb:2017},
    {code:"Q2B_T06_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana: problemas de ácido-base (hasta junio 2026)",url:"materiales/quimica-2bach/q2b_t06_pau1_pau-cv-acido-base.pdf",pages:12,kb:231},
    {code:"Q2B_T06_PAU2",tipo:'examenes',title:"PAU Valencia y Madrid: problemas de ácido-base",url:"materiales/quimica-2bach/q2b_t06_pau2_pau-valencia-y-madrid.pdf",pages:8,kb:160},
    {code:"Q2B_T06_PAU3",tipo:'examenes',title:"PAU Madrid: problemas de ácido-base",url:"materiales/quimica-2bach/q2b_t06_pau3_pau-madrid-acido-base.pdf",pages:3,kb:529},
    {code:"Q2B_T06_PAU4",tipo:'examenes',title:"Selectividad: problemas de ácido-base",url:"materiales/quimica-2bach/q2b_t06_pau4_selectividad-acido-base.pdf",pages:3,kb:101},
    {code:"Q2B_T06_PAU5",tipo:'examenes',title:"Selectividad Valencia: actividades de ácido-base y redox",url:"materiales/quimica-2bach/q2b_t06_pau5_selectividad-valencia-acido-base-redox.pdf",pages:9,kb:51},
    {code:"Q2B_T06_PAU6",tipo:'examenes',title:"Selectividad: problemas de ácido-base (colección clásica)",url:"materiales/quimica-2bach/q2b_t06_pau6_selectividad-acido-base-clasica.pdf",pages:4,kb:104},
    {code:"Q2B_T06_EX00A",tipo:'examenes',title:"Examen de ácido-base y redox, modelo 1",url:"materiales/quimica-2bach/q2b_t06_ex00a_examen-acido-base-redox-modelo-1.pdf",pages:1,kb:41},
    {code:"Q2B_T06_EX00B",tipo:'examenes',title:"Examen de ácido-base, modelo 2",url:"materiales/quimica-2bach/q2b_t06_ex00b_examen-acido-base-modelo-2.pdf",pages:1,kb:33},
    {code:"Q2B_T06_EX15",tipo:'examenes',title:"Examen de ácido-base 2015",url:"materiales/quimica-2bach/q2b_t06_ex15_examen-acido-base-2015.pdf",pages:1,kb:58},
    {code:"Q2B_T06_EX18",tipo:'examenes',title:"Examen de ácido-base y redox 2018",url:"materiales/quimica-2bach/q2b_t06_ex18_examen-acido-base-redox-2018.pdf",pages:2,kb:61},
    {code:"Q2B_T06_EX20",tipo:'examenes',title:"Examen de ácido-base 2020",url:"materiales/quimica-2bach/q2b_t06_ex20_examen-acido-base-2020.pdf",pages:1,kb:88},
    {code:"Q2B_T06_EX21",tipo:'examenes',title:"Examen de ácido-base 2021",url:"materiales/quimica-2bach/q2b_t06_ex21_examen-acido-base-2021.pdf",pages:2,kb:69},
    {code:"Q2B_T06_EX22A",tipo:'examenes',title:"Examen de ácido-base 2022",url:"materiales/quimica-2bach/q2b_t06_ex22a_examen-acido-base-2022.pdf",pages:1,kb:62},
    {code:"Q2B_T06_EX22B",tipo:'examenes',title:"Examen de ácido-base 2022 (2)",url:"materiales/quimica-2bach/q2b_t06_ex22b_examen-acido-base-2022-b.pdf",pages:1,kb:69},
    {code:"Q2B_T06_EX23",tipo:'examenes',title:"Examen de ácido-base 2023",url:"materiales/quimica-2bach/q2b_t06_ex23_examen-acido-base-2023.pdf",pages:1,kb:70},
    {code:"Q2B_T06_EX24",tipo:'examenes',title:"Examen de ácido-base (curso 2023-24)",url:"materiales/quimica-2bach/q2b_t06_ex24_examen-acido-base-2024.pdf",pages:1,kb:73},
    {code:"Q2B_T06_CTRL25",tipo:'examenes',title:"Control de ácido-base (curso 2024-25)",url:"materiales/quimica-2bach/q2b_t06_ctrl25_control-acido-base-2025.pdf",pages:1,kb:53},
    {code:"Q2B_T06_EX25",tipo:'examenes',title:"Examen de ácido-base (curso 2024-25)",url:"materiales/quimica-2bach/q2b_t06_ex25_examen-acido-base-2025.pdf",pages:1,kb:65},
    {code:"Q2B_T06_EX26A",tipo:'examenes',title:"Examen de ácido-base (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t06_ex26a_examen-acido-base-2026.pdf",pages:2,kb:67},
    {code:"Q2B_T06_EX26AS",tipo:'examenes',title:"Examen de ácido-base 2025-26: solución detallada",url:"materiales/quimica-2bach/q2b_t06_ex26as_examen-acido-base-2026-solucion.pdf",pages:7,kb:24},
    {code:"Q2B_T06_EX26B",tipo:'examenes',title:"Examen de ácido-base (curso 2025-26, modelo B)",url:"materiales/quimica-2bach/q2b_t06_ex26b_examen-acido-base-2026-b.pdf",pages:2,kb:58},
    {code:"Q2B_T06_APU11",tipo:'apuntes',title:"Apuntes completos de reacciones de transferencia de protones (31 págs.)",url:"materiales/quimica-2bach/q2b_t06_apu11_apuntes-completos-acido-base.pdf",pages:31,kb:833},
    {code:"Q2B_T06_PAU7",tipo:'examenes',title:"PAU de ácido-base resueltas a mano (152 págs.)",url:"materiales/quimica-2bach/q2b_t06_pau7_pau-acido-base-resueltas-a-mano.pdf",pages:152,kb:7613}],
  'quimica-2-bach/7':[
    {code:"Q2B_T07_APU1",tipo:'apuntes',title:"Apuntes de reacciones redox, 1ª parte: número de oxidación y ajuste",url:"materiales/quimica-2bach/q2b_t07_apu1_apuntes-redox-1a-parte.pdf",pages:9,kb:138},
    {code:"Q2B_T07_APU2",tipo:'apuntes',title:"Apuntes de reacciones redox, 2ª parte: electroquímica, pilas y electrólisis (33 págs.)",url:"materiales/quimica-2bach/q2b_t07_apu2_apuntes-redox-2a-parte.pdf",pages:33,kb:1578},
    {code:"Q2B_T07_APU3",tipo:'apuntes',title:"El número de oxidación: reglas para calcularlo",url:"materiales/quimica-2bach/q2b_t07_apu3_numero-de-oxidacion.pdf",pages:1,kb:41},
    {code:"Q2B_T07_APU4",tipo:'apuntes',title:"Apuntes: electrólisis",url:"materiales/quimica-2bach/q2b_t07_apu4_apuntes-electrolisis.pdf",pages:5,kb:161},
    {code:"Q2B_T07_APU5",tipo:'apuntes',title:"Presentación de clase: pilas galvánicas y cubas electrolíticas",url:"materiales/quimica-2bach/q2b_t07_apu5_presentacion-pilas-y-cubas.pdf",pages:14,kb:724},
    {code:"Q2B_T07_APU6",tipo:'apuntes',title:"Presentación visual: reacciones de oxidación-reducción (33 diapositivas)",url:"materiales/quimica-2bach/q2b_t07_apu6_presentacion-visual-redox.pdf",pages:33,kb:4505},
    {code:"Q2B_T07_APU7",tipo:'apuntes',title:"Infografías: reacciones redox (4 láminas)",url:"materiales/quimica-2bach/q2b_t07_apu7_infografias-redox.pdf",pages:4,kb:1159},
    {code:"Q2B_T07_APU8",tipo:'apuntes',title:"Ajuste de reacciones redox en medio básico: 20 reacciones resueltas paso a paso",url:"materiales/quimica-2bach/q2b_t07_apu8_ajuste-redox-medio-basico.pdf",pages:20,kb:276},
    {code:"Q2B_T07_PRO1",tipo:'problemas',title:"Actividades de inicio: reacciones de transferencia de electrones",url:"materiales/quimica-2bach/q2b_t07_pro1_actividades-redox.pdf",pages:3,kb:113},
    {code:"Q2B_T07_PRO2",tipo:'problemas',title:"Ajuste de ecuaciones redox: ejercicios (número de oxidación y ion-electrón)",url:"materiales/quimica-2bach/q2b_t07_pro2_ajuste-ecuaciones-redox.pdf",pages:6,kb:187},
    {code:"Q2B_T07_PRO3",tipo:'problemas',title:"Ajusta estas ecuaciones redox en medio ácido",url:"materiales/quimica-2bach/q2b_t07_pro3_ajusta-ecuaciones-medio-acido.pdf",pages:1,kb:25},
    {code:"Q2B_T07_PRO4",tipo:'problemas',title:"Ejercicios para entregar: ajuste redox",url:"materiales/quimica-2bach/q2b_t07_pro4_ejercicios-para-entregar.pdf",pages:1,kb:83},
    {code:"Q2B_T07_PRO5",tipo:'problemas',title:"Ejercicios de ajuste redox (colección clásica)",url:"materiales/quimica-2bach/q2b_t07_pro5_ejercicios-ajuste-redox-clasicos.pdf",pages:6,kb:292},
    {code:"Q2B_T07_PRO6",tipo:'problemas',title:"Problemas de oxidación-reducción: pilas y potenciales (1)",url:"materiales/quimica-2bach/q2b_t07_pro6_problemas-redox-1.pdf",pages:1,kb:89},
    {code:"Q2B_T07_PRO7",tipo:'problemas',title:"Problemas de oxidación-reducción: pilas y potenciales (2)",url:"materiales/quimica-2bach/q2b_t07_pro7_problemas-redox-2.pdf",pages:1,kb:79},
    {code:"Q2B_T07_PRO8",tipo:'problemas',title:"Problemas de redox: estequiometría y valoraciones",url:"materiales/quimica-2bach/q2b_t07_pro8_problemas-redox-estequiometria.pdf",pages:2,kb:55},
    {code:"Q2B_T07_PRO9",tipo:'problemas',title:"Problemas de redox para entregar (1)",url:"materiales/quimica-2bach/q2b_t07_pro9_problemas-redox-entrega-1.pdf",pages:1,kb:50},
    {code:"Q2B_T07_PRO10",tipo:'problemas',title:"Problemas de redox para entregar (2)",url:"materiales/quimica-2bach/q2b_t07_pro10_problemas-redox-entrega-2.pdf",pages:1,kb:51},
    {code:"Q2B_T07_PRO11",tipo:'problemas',title:"Valoraciones redox: ejercicios",url:"materiales/quimica-2bach/q2b_t07_pro11_valoraciones-redox.pdf",pages:1,kb:27},
    {code:"Q2B_T07_PRO12",tipo:'problemas',title:"Problemas de redox (colección clásica 1)",url:"materiales/quimica-2bach/q2b_t07_pro12_problemas-redox-clasicos-1.pdf",pages:4,kb:129},
    {code:"Q2B_T07_PRO13",tipo:'problemas',title:"Problemas de redox (colección clásica 2)",url:"materiales/quimica-2bach/q2b_t07_pro13_problemas-redox-clasicos-2.pdf",pages:3,kb:138},
    {code:"Q2B_T07_PRO14",tipo:'problemas',title:"Ejercicios de cubas electrolíticas",url:"materiales/quimica-2bach/q2b_t07_pro14_ejercicios-cubas-electroliticas.pdf",pages:2,kb:89},
    {code:"Q2B_T07_PRO15",tipo:'problemas',title:"Problemas de electrólisis",url:"materiales/quimica-2bach/q2b_t07_pro15_problemas-electrolisis.pdf",pages:4,kb:100},
    {code:"Q2B_T07_PRO16",tipo:'problemas',title:"Problemas de oxidación-reducción (colección para alumnos)",url:"materiales/quimica-2bach/q2b_t07_pro16_problemas-redox-alumnos.pdf",pages:11,kb:126},
    {code:"Q2B_T07_SOL16",tipo:'problemas',title:"Problemas de oxidación-reducción: resueltos (32 págs.)",url:"materiales/quimica-2bach/q2b_t07_sol16_problemas-redox-alumnos-resueltos.pdf",pages:32,kb:343},
    {code:"Q2B_T07_PRO17",tipo:'problemas',title:"Ajuste redox resuelto en vídeo en mi canal (con enlaces)",url:"materiales/quimica-2bach/q2b_t07_pro17_ajuste-redox-en-video.pdf",pages:2,kb:64},
    {code:"Q2B_T07_PRO18",tipo:'problemas',title:"Vídeos de mi canal: volumetrías, potenciales, pilas y electrólisis (enlaces)",url:"materiales/quimica-2bach/q2b_t07_pro18_videos-redox-enlaces.pdf",pages:1,kb:17},
    {code:"Q2B_T07_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana: problemas de redox (hasta 2026)",url:"materiales/quimica-2bach/q2b_t07_pau1_pau-cv-redox.pdf",pages:10,kb:235},
    {code:"Q2B_T07_PAU2",tipo:'examenes',title:"Selectividad de redox resuelta 2014–2025: enunciados y resoluciones completas (57 págs.)",url:"materiales/quimica-2bach/q2b_t07_pau2_selectividad-redox-resuelta-2014-2025.pdf",pages:57,kb:391},
    {code:"Q2B_T07_EX00A",tipo:'examenes',title:"Examen de ajuste redox, modelo 1",url:"materiales/quimica-2bach/q2b_t07_ex00a_examen-ajuste-redox-modelo-1.pdf",pages:2,kb:33},
    {code:"Q2B_T07_EX00B",tipo:'examenes',title:"Examen de ajuste redox, modelo 2",url:"materiales/quimica-2bach/q2b_t07_ex00b_examen-ajuste-redox-modelo-2.pdf",pages:2,kb:30},
    {code:"Q2B_T07_EX15",tipo:'examenes',title:"Examen de redox 2015",url:"materiales/quimica-2bach/q2b_t07_ex15_examen-redox-2015.pdf",pages:2,kb:52},
    {code:"Q2B_T07_EX21A",tipo:'examenes',title:"Examen de redox 2021",url:"materiales/quimica-2bach/q2b_t07_ex21a_examen-redox-2021.pdf",pages:2,kb:161},
    {code:"Q2B_T07_EX21B",tipo:'examenes',title:"Examen de redox 2021 (2)",url:"materiales/quimica-2bach/q2b_t07_ex21b_examen-redox-2021-b.pdf",pages:1,kb:66},
    {code:"Q2B_T07_EX22",tipo:'examenes',title:"Examen de redox 2022",url:"materiales/quimica-2bach/q2b_t07_ex22_examen-redox-2022.pdf",pages:2,kb:79},
    {code:"Q2B_T07_EX23",tipo:'examenes',title:"Examen de redox (curso 2023-24)",url:"materiales/quimica-2bach/q2b_t07_ex23_examen-redox-2023.pdf",pages:2,kb:84},
    {code:"Q2B_T07_EX25",tipo:'examenes',title:"Examen de redox (curso 2024-25)",url:"materiales/quimica-2bach/q2b_t07_ex25_examen-redox-2025.pdf",pages:1,kb:67},
    {code:"Q2B_T07_EX26",tipo:'examenes',title:"Examen de redox (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t07_ex26_examen-redox-2026.pdf",pages:2,kb:109}],
  'quimica-2-bach/8':[
    {code:"Q2B_T08_APU1",tipo:'apuntes',title:"Apuntes: reacciones de los compuestos orgánicos",url:"materiales/quimica-2bach/q2b_t08_apu1_apuntes-reacciones-organicas.pdf",pages:12,kb:324},
    {code:"Q2B_T08_APU2",tipo:'apuntes',title:"Apuntes: isomería, estereoisomería y reactividad orgánica",url:"materiales/quimica-2bach/q2b_t08_apu2_isomeria-estereoisomeria-reactividad.pdf",pages:10,kb:880},
    {code:"Q2B_T08_APU3",tipo:'apuntes',title:"Apuntes: polímeros",url:"materiales/quimica-2bach/q2b_t08_apu3_apuntes-polimeros.pdf",pages:4,kb:264},
    {code:"Q2B_T08_APU4",tipo:'apuntes',title:"Presentación: isomería",url:"materiales/quimica-2bach/q2b_t08_apu4_presentacion-isomeria.pdf",pages:8,kb:462},
    {code:"Q2B_T08_APU5",tipo:'apuntes',title:"Presentación: reactividad orgánica (26 diapositivas)",url:"materiales/quimica-2bach/q2b_t08_apu5_presentacion-reactividad-organica.pdf",pages:26,kb:3168},
    {code:"Q2B_T08_APU6",tipo:'apuntes',title:"Presentación: tipos de reacciones orgánicas",url:"materiales/quimica-2bach/q2b_t08_apu6_presentacion-reacciones-organicas.pdf",pages:7,kb:1309},
    {code:"Q2B_T08_APU7",tipo:'apuntes',title:"Presentación: polímeros, del ADN a la ropa",url:"materiales/quimica-2bach/q2b_t08_apu7_presentacion-polimeros.pdf",pages:14,kb:1860},
    {code:"Q2B_T08_APU8",tipo:'apuntes',title:"Presentación: compuestos con varios grupos funcionales",url:"materiales/quimica-2bach/q2b_t08_apu8_varios-grupos-funcionales.pdf",pages:15,kb:670},
    {code:"Q2B_T08_PRO1",tipo:'problemas',title:"Ejercicios de formulación orgánica (11 págs.)",url:"materiales/quimica-2bach/q2b_t08_pro1_ejercicios-formulacion-organica.pdf",pages:11,kb:590},
    {code:"Q2B_T08_PRO2",tipo:'problemas',title:"Actividades PAU: formulación, nomenclatura y reacciones orgánicas",url:"materiales/quimica-2bach/q2b_t08_pro2_actividades-pau-organica.pdf",pages:3,kb:156},
    {code:"Q2B_T08_SOL3",tipo:'problemas',title:"Ejercicios de orgánica resueltos a mano",url:"materiales/quimica-2bach/q2b_t08_sol3_ejercicios-organica-resueltos-a-mano.pdf",pages:9,kb:2543},
    {code:"Q2B_T08_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana: orgánica, enunciados 2023–2025",url:"materiales/quimica-2bach/q2b_t08_pau1_pau-cv-organica-enunciados.pdf",pages:5,kb:936},
    {code:"Q2B_T08_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: ejercicios de química orgánica",url:"materiales/quimica-2bach/q2b_t08_pau2_pau-cv-organica-ejercicios.pdf",pages:9,kb:164},
    {code:"Q2B_T08_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana: orgánica, resolución detallada",url:"materiales/quimica-2bach/q2b_t08_pau3_pau-cv-organica-resolucion.pdf",pages:10,kb:231},
    {code:"Q2B_T08_PAU4",tipo:'examenes',title:"PAU Valencia de orgánica e inorgánica resueltas a mano",url:"materiales/quimica-2bach/q2b_t08_pau4_pau-organica-inorganica-resueltas-a-mano.pdf",pages:22,kb:4480},
    {code:"Q2B_T08_SOL4",tipo:'problemas',title:"Ejercicios del libro de Oxford resueltos (química orgánica)",url:"materiales/quimica-2bach/q2b_t08_sol4_ejercicios-libro-oxford-resueltos.pdf",pages:15,kb:628}],
  '1-bach/11':[
    {code:"B1_T11_APU1",tipo:'apuntes',title:"Introducción a la química orgánica (63 diapositivas)",url:"materiales/1-bach/b1_t11_apu1_introduccion-quimica-organica.pdf",pages:63,kb:2173},
    {code:"B1_T11_APU2",tipo:'apuntes',title:"Reglas IUPAC de formulación y nomenclatura orgánica",url:"materiales/1-bach/b1_t11_apu2_reglas-iupac-formulacion-organica.pdf",pages:15,kb:227},
    {code:"B1_T11_APU3",tipo:'apuntes',title:"Esquema: clasificación de los compuestos orgánicos",url:"materiales/1-bach/b1_t11_apu3_esquema-compuestos-organicos.pdf",pages:1,kb:30},
    {code:"B1_T11_APU4",tipo:'apuntes',title:"Reglas para nombrar hidrocarburos",url:"materiales/1-bach/b1_t11_apu4_reglas-hidrocarburos.pdf",pages:2,kb:61},
    {code:"B1_T11_EX04",tipo:'examenes',title:"Examen de recuperación de química orgánica",url:"materiales/1-bach/b1_t11_ex04_examen-recuperacion-organica.pdf",pages:3,kb:59},
    {code:"B1_T11_EX22",tipo:'examenes',title:"Examen de formulación orgánica 2022",url:"materiales/1-bach/b1_t11_ex22_examen-formulacion-organica-2022.pdf",pages:7,kb:168},
    {code:"B1_T11_EX23",tipo:'examenes',title:"Examen de formulación orgánica 2023",url:"materiales/1-bach/b1_t11_ex23_examen-formulacion-organica-2023.pdf",pages:9,kb:203},
    {code:"B1_T11_EX25",tipo:'examenes',title:"Examen de formulación orgánica (curso 2024-25)",url:"materiales/1-bach/b1_t11_ex25_examen-formulacion-organica-2025.pdf",pages:8,kb:165},
    {code:"B1_T11_APU5",tipo:'apuntes',title:"Presentación: nomenclatura orgánica (31 diapositivas)",url:"materiales/1-bach/b1_t11_apu5_presentacion-nomenclatura-organica.pdf",pages:31,kb:2458},
    {code:"B1_T11_EX11",tipo:'examenes',title:"Examen de formulación orgánica, junio 2011 (ciclo formativo)",url:"materiales/1-bach/b1_t11_ex11_examen-formulacion-2011-ciclos.pdf",pages:4,kb:173},
    {code:"B1_T11_EX11S",tipo:'examenes',title:"Examen de formulación orgánica, junio 2011: corregido",url:"materiales/1-bach/b1_t11_ex11s_examen-formulacion-2011-corregido.pdf",pages:4,kb:190},
    {code:"B1_T11_EX12A",tipo:'examenes',title:"Examen de formulación orgánica, junio 2012 (ciclo formativo)",url:"materiales/1-bach/b1_t11_ex12a_examen-formulacion-2012.pdf",pages:5,kb:91},
    {code:"B1_T11_EX12B",tipo:'examenes',title:"Examen de formulación orgánica, junio 2012, grupo L (ciclo formativo)",url:"materiales/1-bach/b1_t11_ex12b_examen-formulacion-2012-grupo-l.pdf",pages:6,kb:107},
    {code:"B1_T11_EX17",tipo:'examenes',title:"Recuperación de formulación orgánica 2017 (ciclo formativo)",url:"materiales/1-bach/b1_t11_ex17_recuperacion-formulacion-2017.pdf",pages:3,kb:94},
    {code:"B1_T11_EX21",tipo:'examenes',title:"Control de formulación orgánica 2020-21 (ciclo formativo)",url:"materiales/1-bach/b1_t11_ex21_control-formulacion-2021.pdf",pages:5,kb:115},
    {code:"B1_T11_CTRL1",tipo:'examenes',title:"Control de formulación: hidrocarburos (con corrector)",url:"materiales/1-bach/b1_t11_ctrl1_control-formulacion-hidrocarburos.pdf",pages:2,kb:95},
    {code:"B1_T11_TEST1",tipo:'examenes',title:"Cuestionario final de formulación orgánica (tipo test)",url:"materiales/1-bach/b1_t11_test1_cuestionario-formulacion-organica.pdf",pages:4,kb:107},
    {code:"B1_T11_INO1",tipo:'apuntes',title:"Formulación inorgánica: prefijos meta, orto y piro; casos del manganeso y del cromo",url:"materiales/1-bach/b1_t11_ino1_apuntes-inorganica-meta-orto-piro.pdf",pages:2,kb:106},
    {code:"B1_T11_INO10",tipo:'examenes',title:"Examen de formulación inorgánica (2010)",url:"materiales/1-bach/b1_t11_ino10_examen-formulacion-inorganica-2010.pdf",pages:2,kb:95},
    {code:"B1_T11_INO12",tipo:'examenes',title:"Examen de formulación inorgánica (2012)",url:"materiales/1-bach/b1_t11_ino12_examen-formulacion-inorganica-2012.pdf",pages:1,kb:56},
    {code:"B1_T11_INO14",tipo:'examenes',title:"Examen de formulación inorgánica (2014)",url:"materiales/1-bach/b1_t11_ino14_examen-formulacion-inorganica-2014.pdf",pages:2,kb:99},
    {code:"B1_T11_INO24",tipo:'examenes',title:"Examen de formulación inorgánica (cursos 2022-23 y 2024-25)",url:"materiales/1-bach/b1_t11_ino24_examen-formulacion-inorganica-2024.pdf",pages:2,kb:86}],
  'quimica-2-bach/9':[
    {code:"Q2B_T09_EX18",tipo:'examenes',title:"Examen final de química, junio 2018",url:"materiales/quimica-2bach/q2b_t09_ex18_examen-final-2018.pdf",pages:1,kb:58},
    {code:"Q2B_T09_EX19",tipo:'examenes',title:"Examen de química 2019: repaso y temas 1 y 2",url:"materiales/quimica-2bach/q2b_t09_ex19_examen-repaso-temas-1-2-2019.pdf",pages:2,kb:84},
    {code:"Q2B_T09_REC22",tipo:'examenes',title:"Recuperación de junio (elige 5 de 10 preguntas)",url:"materiales/quimica-2bach/q2b_t09_rec22_recuperacion-junio-2022.pdf",pages:2,kb:99},
    {code:"Q2B_T09_EXT22",tipo:'examenes',title:"Examen extraordinario de química 2022",url:"materiales/quimica-2bach/q2b_t09_ext22_examen-extraordinario-2022.pdf",pages:2,kb:71},
    {code:"Q2B_T09_FIN23",tipo:'examenes',title:"Examen final de química 2023",url:"materiales/quimica-2bach/q2b_t09_fin23_examen-final-2023.pdf",pages:1,kb:77},
    {code:"Q2B_T09_PAU23",tipo:'examenes',title:"PAU junio 2023: química (selección de preguntas)",url:"materiales/quimica-2bach/q2b_t09_pau23_pau-junio-2023.pdf",pages:2,kb:50},
    {code:"Q2B_T09_REC24",tipo:'examenes',title:"Recuperación de química, junio 2024",url:"materiales/quimica-2bach/q2b_t09_rec24_recuperacion-junio-2024.pdf",pages:1,kb:65},
    {code:"Q2B_T09_REC26A",tipo:'examenes',title:"Recuperación 1ª y 3ª evaluación (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t09_rec26a_recuperacion-1a-3a-evaluacion-2026.pdf",pages:2,kb:66},
    {code:"Q2B_T09_REC26AS",tipo:'examenes',title:"Recuperación 1ª y 3ª evaluación 2025-26: resolución completa",url:"materiales/quimica-2bach/q2b_t09_rec26as_recuperacion-1a-3a-evaluacion-2026-resolucion.pdf",pages:8,kb:381},
    {code:"Q2B_T09_REC26B",tipo:'examenes',title:"Recuperación 2ª y 3ª evaluación (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t09_rec26b_recuperacion-2a-3a-evaluacion-2026.pdf",pages:2,kb:223},
    {code:"Q2B_T09_REC26C",tipo:'examenes',title:"Recuperación de ácido-base y redox (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t09_rec26c_recuperacion-acido-base-redox-2026.pdf",pages:2,kb:65},
    {code:"Q2B_T09_GLO26",tipo:'examenes',title:"Examen global de recuperación de química (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t09_glo26_examen-global-recuperacion-2026.pdf",pages:2,kb:87},
    {code:"Q2B_T09_GLO26S",tipo:'examenes',title:"Examen global de recuperación 2025-26: resuelto",url:"materiales/quimica-2bach/q2b_t09_glo26s_examen-global-recuperacion-2026-resuelto.pdf",pages:10,kb:244},
    {code:"Q2B_T09_EXT26",tipo:'examenes',title:"Examen extraordinario de química (curso 2025-26)",url:"materiales/quimica-2bach/q2b_t09_ext26_examen-extraordinario-2026.pdf",pages:1,kb:69}],
  '1-bach/12':[
    {code:"B1_T12_REC22A",tipo:'examenes',title:"Recuperación de pendientes de 1º Bach: química (examen 1)",url:"materiales/1-bach/b1_t12_rec22a_recuperacion-pendientes-quimica-1.pdf",pages:2,kb:74},
    {code:"B1_T12_REC22B",tipo:'examenes',title:"Recuperación de pendientes de 1º Bach: estequiometría (examen 2)",url:"materiales/1-bach/b1_t12_rec22b_recuperacion-pendientes-estequiometria-2.pdf",pages:3,kb:113},
    {code:"B1_T12_REC22C",tipo:'examenes',title:"Recuperación de pendientes: termodinámica y química orgánica",url:"materiales/1-bach/b1_t12_rec22c_recuperacion-pendientes-termodinamica-organica.pdf",pages:2,kb:110},
    {code:"B1_T12_REC23",tipo:'examenes',title:"Recuperación de química de 1º Bach 2023",url:"materiales/1-bach/b1_t12_rec23_recuperacion-quimica-2023.pdf",pages:3,kb:120},
    {code:"B1_T12_PEN24",tipo:'examenes',title:"Examen de pendientes de química 2024",url:"materiales/1-bach/b1_t12_pen24_examen-pendientes-quimica-2024.pdf",pages:9,kb:142},
    {code:"B1_T12_EXT25",tipo:'examenes',title:"Recuperación extraordinaria de 1º Bach 2025",url:"materiales/1-bach/b1_t12_ext25_recuperacion-extraordinaria-2025.pdf",pages:2,kb:88},
    {code:"B1_T12_PEN26",tipo:'examenes',title:"Examen de pendientes de química (curso 2025-26)",url:"materiales/1-bach/b1_t12_pen26_examen-pendientes-quimica-2026.pdf",pages:8,kb:168},
    {code:"B1_T12_INI03",tipo:'examenes',title:"Prueba inicial de 1º Bach (2003)",url:"materiales/1-bach/b1_t12_ini03_prueba-inicial-2003.pdf",pages:1,kb:39},
    {code:"B1_T12_INI06",tipo:'examenes',title:"Prueba inicial de 1º Bach (2006)",url:"materiales/1-bach/b1_t12_ini06_prueba-inicial-2006.pdf",pages:1,kb:47},
    {code:"B1_T12_REC02",tipo:'examenes',title:"Examen de recuperación de 1º Bach (2002)",url:"materiales/1-bach/b1_t12_rec02_recuperacion-2002.pdf",pages:1,kb:44},
    {code:"B1_T12_PEN02A",tipo:'examenes',title:"Examen final de pendientes de 1º Bach (2002)",url:"materiales/1-bach/b1_t12_pen02a_pendientes-final-2002.pdf",pages:1,kb:48},
    {code:"B1_T12_PEN02B",tipo:'examenes',title:"Pendientes: cinemática y dinámica (2002)",url:"materiales/1-bach/b1_t12_pen02b_pendientes-cinematica-dinamica-2002.pdf",pages:1,kb:33},
    {code:"B1_T12_SEP04",tipo:'examenes',title:"Examen de septiembre 2004",url:"materiales/1-bach/b1_t12_sep04_septiembre-2004.pdf",pages:1,kb:62},
    {code:"B1_T12_SEP06",tipo:'examenes',title:"Examen de septiembre (curso 2005-06)",url:"materiales/1-bach/b1_t12_sep06_septiembre-2006.pdf",pages:1,kb:53},
    {code:"B1_T12_REC07",tipo:'examenes',title:"Recuperación de la 1ª evaluación (2007)",url:"materiales/1-bach/b1_t12_rec07_recuperacion-1a-evaluacion-2007.pdf",pages:1,kb:51},
    {code:"B1_T12_SEP07",tipo:'examenes',title:"Examen de recuperación de septiembre 2007",url:"materiales/1-bach/b1_t12_sep07_septiembre-2007.pdf",pages:1,kb:44},
    {code:"B1_T12_EV08",tipo:'examenes',title:"Examen de la 1ª evaluación: leyes ponderales, disoluciones y estequiometría (2008)",url:"materiales/1-bach/b1_t12_ev08_examen-1a-evaluacion-2008.pdf",pages:1,kb:45},
    {code:"B1_T12_FIN08",tipo:'examenes',title:"Examen final de 1º Bach (2008)",url:"materiales/1-bach/b1_t12_fin08_examen-final-2008.pdf",pages:1,kb:145},
    {code:"B1_T12_PEN10",tipo:'examenes',title:"Primer examen de pendientes (2010)",url:"materiales/1-bach/b1_t12_pen10_pendientes-2010.pdf",pages:1,kb:75},
    {code:"B1_T12_FIN10",tipo:'examenes',title:"Examen final de junio 2010",url:"materiales/1-bach/b1_t12_fin10_examen-final-junio-2010.pdf",pages:1,kb:41},
    {code:"B1_T12_FIN13",tipo:'examenes',title:"Examen final de junio 2013",url:"materiales/1-bach/b1_t12_fin13_examen-final-junio-2013.pdf",pages:1,kb:53},
    {code:"B1_T12_FIN14",tipo:'examenes',title:"Examen final de junio 2014 (física y química)",url:"materiales/1-bach/b1_t12_fin14_examen-final-junio-2014.pdf",pages:2,kb:56},
    {code:"B1_T12_FIN14F",tipo:'examenes',title:"Examen final de física, junio 2014",url:"materiales/1-bach/b1_t12_fin14f_examen-final-fisica-junio-2014.pdf",pages:1,kb:46},
    {code:"B1_T12_FIN14Q",tipo:'examenes',title:"Examen final de química, junio 2014",url:"materiales/1-bach/b1_t12_fin14q_examen-final-quimica-junio-2014.pdf",pages:1,kb:48},
    {code:"B1_T12_REC20",tipo:'examenes',title:"Examen de recuperación de 1º Bach (2020)",url:"materiales/1-bach/b1_t12_rec20_recuperacion-2020.pdf",pages:2,kb:81},
    {code:"B1_T12_REC21F",tipo:'examenes',title:"Recuperación de física (2021)",url:"materiales/1-bach/b1_t12_rec21f_recuperacion-fisica-2021.pdf",pages:1,kb:49},
    {code:"B1_T12_JUL21",tipo:'examenes',title:"Examen de julio 2021 (física y química)",url:"materiales/1-bach/b1_t12_jul21_examen-julio-2021.pdf",pages:2,kb:86},
    {code:"B1_T12_JUL21F",tipo:'examenes',title:"Examen de julio 2021: física",url:"materiales/1-bach/b1_t12_jul21f_examen-julio-2021-fisica.pdf",pages:1,kb:69},
    {code:"B1_T12_REC21Q",tipo:'examenes',title:"Recuperación de pendientes: química, examen 1 (2021)",url:"materiales/1-bach/b1_t12_rec21q_recuperacion-pendientes-quimica-2021.pdf",pages:2,kb:71},
    {code:"B1_T12_PEN21",tipo:'examenes',title:"Examen de pendientes de física y química (curso 2021-22)",url:"materiales/1-bach/b1_t12_pen21_pendientes-2021.pdf",pages:2,kb:95},
    {code:"B1_T12_PEN22F",tipo:'examenes',title:"Examen de pendientes de física 2022",url:"materiales/1-bach/b1_t12_pen22f_pendientes-fisica-2022.pdf",pages:1,kb:64},
    {code:"B1_T12_REC22F",tipo:'examenes',title:"Recuperación de física 2022",url:"materiales/1-bach/b1_t12_rec22f_recuperacion-fisica-2022.pdf",pages:1,kb:71},
    {code:"B1_T12_EXT22",tipo:'examenes',title:"Examen extraordinario de física y química 2022",url:"materiales/1-bach/b1_t12_ext22_extraordinario-2022.pdf",pages:2,kb:567},
    {code:"B1_T12_PEN23F",tipo:'examenes',title:"Examen de pendientes de física 2023",url:"materiales/1-bach/b1_t12_pen23f_pendientes-fisica-2023.pdf",pages:1,kb:62},
    {code:"B1_T12_REC23F",tipo:'examenes',title:"Recuperación de física 2023",url:"materiales/1-bach/b1_t12_rec23f_recuperacion-fisica-2023.pdf",pages:1,kb:77},
    {code:"B1_T12_REC23J",tipo:'examenes',title:"Recuperación de junio 2023 (física y química)",url:"materiales/1-bach/b1_t12_rec23j_recuperacion-junio-2023.pdf",pages:3,kb:126},
    {code:"B1_T12_EXT23",tipo:'examenes',title:"Modelo de examen extraordinario 2023",url:"materiales/1-bach/b1_t12_ext23_modelo-extraordinario-2023.pdf",pages:4,kb:103},
    {code:"B1_T12_PEN24B",tipo:'examenes',title:"Examen de pendientes de física y química 2024",url:"materiales/1-bach/b1_t12_pen24b_pendientes-fyq-2024.pdf",pages:6,kb:106},
    {code:"B1_T12_FIN24",tipo:'examenes',title:"Examen final de 1º Bach 2024",url:"materiales/1-bach/b1_t12_fin24_examen-final-2024.pdf",pages:3,kb:108},
    {code:"B1_T12_REC24",tipo:'examenes',title:"Examen de recuperación 2024",url:"materiales/1-bach/b1_t12_rec24_recuperacion-2024.pdf",pages:3,kb:122},
    {code:"B1_T12_FIN25",tipo:'examenes',title:"Examen final de 1º Bach 2025",url:"materiales/1-bach/b1_t12_fin25_examen-final-2025.pdf",pages:2,kb:89},
    {code:"B1_T12_EXT25F",tipo:'examenes',title:"Examen extraordinario de física 2025",url:"materiales/1-bach/b1_t12_ext25f_extraordinario-fisica-2025.pdf",pages:2,kb:94},
    {code:"B1_T12_EXT25F2",tipo:'examenes',title:"Recuperación extraordinaria de física 2025 (modelo 2)",url:"materiales/1-bach/b1_t12_ext25f2_recuperacion-extraordinaria-fisica-2025.pdf",pages:3,kb:169},
    {code:"B1_T12_PEN26Q1",tipo:'examenes',title:"Recuperación de pendientes: química, examen 1 (curso 2025-26)",url:"materiales/1-bach/b1_t12_pen26q1_pendientes-quimica-examen-1-2026.pdf",pages:2,kb:95},
    {code:"B1_T12_REC26",tipo:'examenes',title:"Examen de recuperación 2026",url:"materiales/1-bach/b1_t12_rec26_recuperacion-2026.pdf",pages:3,kb:134}],
  '1-bach/7':[
    {code:"B1_T07_PEN26",tipo:'examenes',title:"Examen de pendientes de cinemática (curso 2025-26)",url:"materiales/1-bach/b1_t07_pen26_examen-pendientes-cinematica-2026.pdf",pages:2,kb:63},
    {code:"B1_T07_APU1",tipo:'apuntes',title:"Presentación: cinemática del punto",url:"materiales/1-bach/b1_t07_apu1_presentacion-cinematica-del-punto.pdf",pages:14,kb:943},
    {code:"B1_T07_APU2",tipo:'apuntes',title:"Situación de aprendizaje: tiro parabólico con Tracker",url:"materiales/1-bach/b1_t07_apu2_situacion-aprendizaje-tiro-parabolico-tracker.pdf",pages:3,kb:152},
    {code:"B1_T07_PRO1",tipo:'problemas',title:"Problemas: cinemática de la partícula material",url:"materiales/1-bach/b1_t07_pro1_problemas-cinematica-particula-material.pdf",pages:3,kb:82},
    {code:"B1_T07_PRO2",tipo:'problemas',title:"Problemas de MRU, MRUA y composición de movimientos",url:"materiales/1-bach/b1_t07_pro2_problemas-mru-mrua-composicion.pdf",pages:4,kb:105},
    {code:"B1_T07_PRO3",tipo:'problemas',title:"Problemas de cinemática con soluciones en vídeo",url:"materiales/1-bach/b1_t07_pro3_problemas-cinematica-soluciones-en-video.pdf",pages:4,kb:81},
    {code:"B1_T07_PRO4",tipo:'problemas',title:"Problemas de movimiento circular",url:"materiales/1-bach/b1_t07_pro4_problemas-movimiento-circular.pdf",pages:3,kb:93},
    {code:"B1_T07_PRO5",tipo:'problemas',title:"Problemas de tiro parabólico y movimiento circular",url:"materiales/1-bach/b1_t07_pro5_problemas-tiro-parabolico-y-circular.pdf",pages:7,kb:166},
    {code:"B1_T07_PRO6",tipo:'problemas',title:"Problemas de cinemática (2000)",url:"materiales/1-bach/b1_t07_pro6_problemas-cinematica-2000.pdf",pages:5,kb:101},
    {code:"B1_T07_PRO7",tipo:'problemas',title:"Problemas de cinemática de la partícula material (2001)",url:"materiales/1-bach/b1_t07_pro7_problemas-cinematica-particula-material-2001.pdf",pages:3,kb:100},
    {code:"B1_T07_PRO8",tipo:'problemas',title:"Problemas de movimiento circular (2001)",url:"materiales/1-bach/b1_t07_pro8_problemas-movimiento-circular-2001.pdf",pages:2,kb:61},
    {code:"B1_T07_PRO9",tipo:'problemas',title:"Problemas de cinemática (2015)",url:"materiales/1-bach/b1_t07_pro9_problemas-cinematica-2015.pdf",pages:2,kb:65},
    {code:"B1_T07_REC04",tipo:'examenes',title:"Recuperación de cinemática (2004)",url:"materiales/1-bach/b1_t07_rec04_recuperacion-cinematica-2004.pdf",pages:1,kb:35},
    {code:"B1_T07_REC06",tipo:'examenes',title:"Recuperación de cinemática (2006)",url:"materiales/1-bach/b1_t07_rec06_recuperacion-cinematica-2006.pdf",pages:1,kb:51},
    {code:"B1_T07_EX07A",tipo:'examenes',title:"Examen de cinemática, 2007 (modelo A)",url:"materiales/1-bach/b1_t07_ex07a_examen-cinematica-2007-a.pdf",pages:1,kb:233},
    {code:"B1_T07_EX07B",tipo:'examenes',title:"Examen de cinemática, 2007 (modelo B)",url:"materiales/1-bach/b1_t07_ex07b_examen-cinematica-2007-b.pdf",pages:1,kb:46},
    {code:"B1_T07_EX08",tipo:'examenes',title:"Examen de cinemática (2008)",url:"materiales/1-bach/b1_t07_ex08_examen-cinematica-2008.pdf",pages:1,kb:28},
    {code:"B1_T07_EX12",tipo:'examenes',title:"Examen de cinemática (2012)",url:"materiales/1-bach/b1_t07_ex12_examen-cinematica-2012.pdf",pages:1,kb:43},
    {code:"B1_T07_EX14",tipo:'examenes',title:"Examen de cinemática (2014)",url:"materiales/1-bach/b1_t07_ex14_examen-cinematica-2014.pdf",pages:1,kb:40},
    {code:"B1_T07_EX15",tipo:'examenes',title:"Examen de cinemática 2015",url:"materiales/1-bach/b1_t07_ex15_examen-cinematica-2015.pdf",pages:1,kb:72},
    {code:"B1_T07_EX18",tipo:'examenes',title:"Examen de cinemática (2018)",url:"materiales/1-bach/b1_t07_ex18_examen-cinematica-2018.pdf",pages:1,kb:46},
    {code:"B1_T07_EX21",tipo:'examenes',title:"Examen de cinemática 2021",url:"materiales/1-bach/b1_t07_ex21_examen-cinematica-2021.pdf",pages:1,kb:258},
    {code:"B1_T07_EX23",tipo:'examenes',title:"Examen de cinemática 2023",url:"materiales/1-bach/b1_t07_ex23_examen-cinematica-2023.pdf",pages:2,kb:310},
    {code:"B1_T07_EX24",tipo:'examenes',title:"Examen de cinemática 2024 (problemas en contexto)",url:"materiales/1-bach/b1_t07_ex24_examen-cinematica-2024.pdf",pages:5,kb:508},
    {code:"B1_T07_CTRL1",tipo:'examenes',title:"Control de cinemática (2025)",url:"materiales/1-bach/b1_t07_ctrl1_control-cinematica-2025.pdf",pages:1,kb:59},
    {code:"B1_T07_EX25",tipo:'examenes',title:"Examen de cinemática 2025",url:"materiales/1-bach/b1_t07_ex25_examen-cinematica-2025.pdf",pages:1,kb:54}],
  '1-bach/3':[
    {code:"B1_T03_APU1",tipo:'apuntes',title:"Apuntes: el principio de Avogadro",url:"materiales/1-bach/b1_t03_apu1_principio-de-avogadro.pdf",pages:3,kb:77},
    {code:"B1_T03_EX23",tipo:'examenes',title:"Examen de leyes ponderales y gases 2023",url:"materiales/1-bach/b1_t03_ex23_examen-leyes-ponderales-y-gases-2023.pdf",pages:1,kb:59},
    {code:"B1_T03_APU2",tipo:'apuntes',title:"Presentación: teoría cinética y leyes de los gases",url:"materiales/1-bach/b1_t03_apu2_presentacion-teoria-cinetica-y-leyes-de-los-gases.pdf",pages:10,kb:344},
    {code:"B1_T03_APU3",tipo:'apuntes',title:"Apuntes: leyes volumétricas (Gay-Lussac y Avogadro)",url:"materiales/1-bach/b1_t03_apu3_apuntes-leyes-volumetricas.pdf",pages:1,kb:27},
    {code:"B1_T03_PRO1",tipo:'problemas',title:"Problemas de leyes de los gases",url:"materiales/1-bach/b1_t03_pro1_problemas-leyes-de-los-gases.pdf",pages:3,kb:90},
    {code:"B1_T03_PRO2",tipo:'problemas',title:"Problemas: ley de Dalton de las presiones parciales",url:"materiales/1-bach/b1_t03_pro2_problemas-ley-de-dalton.pdf",pages:1,kb:59},
    {code:"B1_T03_EX11A",tipo:'examenes',title:"Examen de leyes de los gases y disoluciones, 2011 (modelo A)",url:"materiales/1-bach/b1_t03_ex11a_examen-gases-y-disoluciones-2011-a.pdf",pages:1,kb:35},
    {code:"B1_T03_EX11B",tipo:'examenes',title:"Examen de gases y disoluciones, 2011 (modelo B)",url:"materiales/1-bach/b1_t03_ex11b_examen-gases-y-disoluciones-2011-b.pdf",pages:1,kb:49}],
  'fisica-2-bach/1':[
    {code:"F2B_T01_APU1",tipo:'apuntes',title:"Apuntes: gravitación (27 págs.)",url:"materiales/fisica-2bach/f2b_t01_apu1_apuntes-gravitacion.pdf",pages:27,kb:741},
    {code:"F2B_T01_PAU1",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: gravitación y electromagnetismo (parte 1 de 2)",url:"materiales/fisica-2bach/f2b_t01_pau1_pau-cv-gravitacion-electromagnetismo-resueltas-1.pdf",pages:85,kb:6323},
    {code:"F2B_T01_APU2",tipo:'apuntes',title:"Teoría de la gravitación universal (apuntes clásicos, 17 págs.)",url:"materiales/fisica-2bach/f2b_t01_apu2_teoria-gravitacion-universal.pdf",pages:17,kb:629},
    {code:"F2B_T01_APU3",tipo:'apuntes',title:"Presentación: el movimiento de los planetas a través de la historia",url:"materiales/fisica-2bach/f2b_t01_apu3_presentacion-movimiento-planetas.pdf",pages:15,kb:812},
    {code:"F2B_T01_APU4",tipo:'apuntes',title:"Presentación visual: gravitación (22 diapositivas)",url:"materiales/fisica-2bach/f2b_t01_apu4_presentacion-visual-gravitacion.pdf",pages:22,kb:4406},
    {code:"F2B_T01_APU5",tipo:'apuntes',title:"Presentación visual: arquitectura celeste, órbitas y momento angular",url:"materiales/fisica-2bach/f2b_t01_apu5_presentacion-visual-arquitectura-celeste.pdf",pages:12,kb:1859},
    {code:"F2B_T01_APU6",tipo:'apuntes',title:"Infografías: leyes de Kepler y momento angular (3 láminas)",url:"materiales/fisica-2bach/f2b_t01_apu6_infografias-kepler-momento-angular.pdf",pages:3,kb:761},
    {code:"F2B_T01_APU7",tipo:'apuntes',title:"Lectura: estrellas, novas y supernovas",url:"materiales/fisica-2bach/f2b_t01_apu7_lectura-estrellas-novas-supernovas.pdf",pages:16,kb:156},
    {code:"F2B_T01_PRO1",tipo:'problemas',title:"Problemas de gravitación (con enlaces a los vídeos de resolución)",url:"materiales/fisica-2bach/f2b_t01_pro1_problemas-gravitacion-videos.pdf",pages:6,kb:86},
    {code:"F2B_T01_PRO2",tipo:'problemas',title:"Gravitación universal: enunciados de los problemas resueltos en mi canal",url:"materiales/fisica-2bach/f2b_t01_pro2_enunciados-gravitacion-mi-canal.pdf",pages:8,kb:99},
    {code:"F2B_T01_PRO3",tipo:'problemas',title:"Problemas de gravitación: momento angular, fuerzas y órbitas",url:"materiales/fisica-2bach/f2b_t01_pro3_problemas-fuerzas-gravitacion.pdf",pages:2,kb:320},
    {code:"F2B_T01_SOL3",tipo:'problemas',title:"Problemas de gravitación: soluciones",url:"materiales/fisica-2bach/f2b_t01_sol3_problemas-fuerzas-gravitacion-soluciones.pdf",pages:6,kb:671},
    {code:"F2B_T01_SOL4",tipo:'problemas',title:"Problemas de campo gravitatorio resueltos (11 págs.)",url:"materiales/fisica-2bach/f2b_t01_sol4_problemas-campo-gravitatorio-resueltos.pdf",pages:11,kb:1438},
    {code:"F2B_T01_PRO6",tipo:'problemas',title:"Interacción gravitatoria: actividades del tema",url:"materiales/fisica-2bach/f2b_t01_pro6_actividades-interaccion-gravitatoria.pdf",pages:2,kb:60},
    {code:"F2B_T01_PRO7",tipo:'problemas',title:"Interacción gravitatoria: actividades del tema (versión anterior)",url:"materiales/fisica-2bach/f2b_t01_pro7_actividades-interaccion-gravitatoria-anterior.pdf",pages:2,kb:64},
    {code:"F2B_T01_PRO8",tipo:'problemas',title:"Campo gravitatorio: problemas (colección clásica)",url:"materiales/fisica-2bach/f2b_t01_pro8_problemas-campo-gravitatorio-clasicos.pdf",pages:3,kb:101},
    {code:"F2B_T01_PRO9",tipo:'problemas',title:"Campo gravitatorio: problemas de peso y gravedad en otros planetas",url:"materiales/fisica-2bach/f2b_t01_pro9_problemas-peso-otros-planetas.pdf",pages:1,kb:40},
    {code:"F2B_T01_PRO10",tipo:'problemas',title:"Problemes de camp gravitatori (en valencià)",url:"materiales/fisica-2bach/f2b_t01_pro10_problemes-camp-gravitatori-valencia.pdf",pages:5,kb:97},
    {code:"F2B_T01_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: gravitación, enunciados hasta julio 2026",url:"materiales/fisica-2bach/f2b_t01_pau2_pau-cv-gravitacion-enunciados.pdf",pages:16,kb:278},
    {code:"F2B_T01_EX99A",tipo:'examenes',title:"Examen de campos gravitatorio y eléctrico: teoría (1999)",url:"materiales/fisica-2bach/f2b_t01_ex99a_examen-campos-teoria-1999.pdf",pages:1,kb:33},
    {code:"F2B_T01_EX99B",tipo:'examenes',title:"Examen de campos gravitatorio y eléctrico (1999)",url:"materiales/fisica-2bach/f2b_t01_ex99b_examen-campos-gravitatorio-electrico-1999.pdf",pages:1,kb:38},
    {code:"F2B_T01_EX00",tipo:'examenes',title:"Examen de campos gravitatorio y eléctrico (2000)",url:"materiales/fisica-2bach/f2b_t01_ex00_examen-campos-gravitatorio-electrico-2000.pdf",pages:1,kb:27},
    {code:"F2B_T01_EX06",tipo:'examenes',title:"Examen de gravitación (2006)",url:"materiales/fisica-2bach/f2b_t01_ex06_examen-gravitacion-2006.pdf",pages:6,kb:134},
    {code:"F2B_T01_EX07A",tipo:'examenes',title:"Examen de gravitación (2007)",url:"materiales/fisica-2bach/f2b_t01_ex07a_examen-gravitacion-2007.pdf",pages:2,kb:55},
    {code:"F2B_T01_EX07B",tipo:'examenes',title:"Examen de gravitación (2007, modelo 2)",url:"materiales/fisica-2bach/f2b_t01_ex07b_examen-gravitacion-2007-b.pdf",pages:3,kb:83},
    {code:"F2B_T01_REC07",tipo:'examenes',title:"Recuperación de gravitación (2007)",url:"materiales/fisica-2bach/f2b_t01_rec07_recuperacion-gravitacion-2007.pdf",pages:1,kb:53},
    {code:"F2B_T01_REC08",tipo:'examenes',title:"Recuperación de gravitación (2008)",url:"materiales/fisica-2bach/f2b_t01_rec08_recuperacion-gravitacion-2008.pdf",pages:1,kb:52},
    {code:"F2B_T01_EX09A",tipo:'examenes',title:"Examen de campo gravitatorio (2009)",url:"materiales/fisica-2bach/f2b_t01_ex09a_examen-campo-gravitatorio-2009.pdf",pages:2,kb:48},
    {code:"F2B_T01_EX09B",tipo:'examenes',title:"Examen de gravitación (2009, modelo 2)",url:"materiales/fisica-2bach/f2b_t01_ex09b_examen-gravitacion-2009-b.pdf",pages:2,kb:60},
    {code:"F2B_T01_REC10",tipo:'examenes',title:"Recuperación de campo gravitatorio (2010)",url:"materiales/fisica-2bach/f2b_t01_rec10_recuperacion-campo-gravitatorio-2010.pdf",pages:1,kb:47},
    {code:"F2B_T01_EX10A",tipo:'examenes',title:"Examen de gravitación (2010)",url:"materiales/fisica-2bach/f2b_t01_ex10a_examen-gravitacion-2010.pdf",pages:1,kb:41},
    {code:"F2B_T01_EX10B",tipo:'examenes',title:"Examen de gravitación (2010, modelo 2)",url:"materiales/fisica-2bach/f2b_t01_ex10b_examen-gravitacion-2010-b.pdf",pages:1,kb:54},
    {code:"F2B_T01_EX10C",tipo:'examenes',title:"Examen de campo gravitatorio (2010, modelo 3)",url:"materiales/fisica-2bach/f2b_t01_ex10c_examen-campo-gravitatorio-2010-c.pdf",pages:2,kb:62},
    {code:"F2B_T01_REC11",tipo:'examenes',title:"Recuperación de gravitación (2011)",url:"materiales/fisica-2bach/f2b_t01_rec11_recuperacion-gravitacion-2011.pdf",pages:1,kb:50},
    {code:"F2B_T01_EX12",tipo:'examenes',title:"Examen de gravitación (2012)",url:"materiales/fisica-2bach/f2b_t01_ex12_examen-gravitacion-2012.pdf",pages:2,kb:53},
    {code:"F2B_T01_REC12",tipo:'examenes',title:"Recuperación de gravitación (2012)",url:"materiales/fisica-2bach/f2b_t01_rec12_recuperacion-gravitacion-2012.pdf",pages:1,kb:51},
    {code:"F2B_T01_EX14A",tipo:'examenes',title:"Examen de gravitación 2014",url:"materiales/fisica-2bach/f2b_t01_ex14a_examen-gravitacion-2014.pdf",pages:2,kb:62},
    {code:"F2B_T01_EX14B",tipo:'examenes',title:"Examen de gravitación 2014 (modelo 2)",url:"materiales/fisica-2bach/f2b_t01_ex14b_examen-gravitacion-2014-b.pdf",pages:2,kb:83},
    {code:"F2B_T01_EX16",tipo:'examenes',title:"Examen de campo gravitatorio 2016",url:"materiales/fisica-2bach/f2b_t01_ex16_examen-campo-gravitatorio-2016.pdf",pages:1,kb:46},
    {code:"F2B_T01_CTRL16",tipo:'examenes',title:"Control de gravitación 2016",url:"materiales/fisica-2bach/f2b_t01_ctrl16_control-gravitacion-2016.pdf",pages:1,kb:35},
    {code:"F2B_T01_EX18",tipo:'examenes',title:"Examen de gravitación 2018",url:"materiales/fisica-2bach/f2b_t01_ex18_examen-gravitacion-2018.pdf",pages:2,kb:70},
    {code:"F2B_T01_EX21",tipo:'examenes',title:"Examen de gravitación 2021",url:"materiales/fisica-2bach/f2b_t01_ex21_examen-gravitacion-2021.pdf",pages:1,kb:67},
    {code:"F2B_T01_EX22A",tipo:'examenes',title:"Examen de gravitación 2022 (parte 1)",url:"materiales/fisica-2bach/f2b_t01_ex22a_examen-gravitacion-2022-parte-1.pdf",pages:1,kb:54},
    {code:"F2B_T01_EX22B",tipo:'examenes',title:"Examen de gravitación 2022 (parte 2)",url:"materiales/fisica-2bach/f2b_t01_ex22b_examen-gravitacion-2022-parte-2.pdf",pages:1,kb:58},
    {code:"F2B_T01_EX23",tipo:'examenes',title:"Examen de gravitación (curso 2023-24)",url:"materiales/fisica-2bach/f2b_t01_ex23_examen-gravitacion-2023.pdf",pages:2,kb:75},
    {code:"F2B_T01_EX25A",tipo:'examenes',title:"Examen de gravitación (curso 2025-26)",url:"materiales/fisica-2bach/f2b_t01_ex25a_examen-gravitacion-2025.pdf",pages:2,kb:76},
    {code:"F2B_T01_EX25B",tipo:'examenes',title:"Examen de gravitación (curso 2025-26, modelo 2)",url:"materiales/fisica-2bach/f2b_t01_ex25b_examen-gravitacion-2025-b.pdf",pages:2,kb:62},
    {code:"F2B_T01_CTRL25",tipo:'examenes',title:"Control de gravitación (curso 2025-26)",url:"materiales/fisica-2bach/f2b_t01_ctrl25_control-gravitacion-2025.pdf",pages:1,kb:56},
    {code:"F2B_T01_PAU3",tipo:'examenes',title:"PAU Madrid: gravitación (enunciados por convocatoria)",url:"materiales/fisica-2bach/f2b_t01_pau3_pau-madrid-gravitacion.pdf",pages:16,kb:235},
    {code:"F2B_T01_PAU4",tipo:'examenes',title:"PAU Castilla-La Mancha: gravitación (enunciados por convocatoria)",url:"materiales/fisica-2bach/f2b_t01_pau4_pau-castilla-la-mancha-gravitacion.pdf",pages:14,kb:207},
    {code:"F2B_T01_PAU5",tipo:'examenes',title:"PAU Castilla y León: gravitación (enunciados por convocatoria)",url:"materiales/fisica-2bach/f2b_t01_pau5_pau-castilla-leon-gravitacion.pdf",pages:9,kb:157},
    {code:"F2B_T01_PAU6",tipo:'examenes',title:"PAU Extremadura: gravitación (enunciados por convocatoria)",url:"materiales/fisica-2bach/f2b_t01_pau6_pau-extremadura-gravitacion.pdf",pages:11,kb:162},
    {code:"F2B_T01_EX18B",tipo:'examenes',title:"Examen de gravitación y campo eléctrico (2018)",url:"materiales/fisica-2bach/f2b_t01_ex18b_examen-gravitacion-campo-electrico-2018.pdf",pages:2,kb:72},
    {code:"F2B_T01_REC16",tipo:'examenes',title:"Recuperación de campo gravitatorio y campo eléctrico (2016)",url:"materiales/fisica-2bach/f2b_t01_rec16_recuperacion-gravitacion-campo-electrico-2016.pdf",pages:1,kb:48}],
  'fisica-2-bach/2':[
    {code:"F2B_T02_APU1",tipo:'apuntes',title:"Apuntes: campo eléctrico (17 págs.)",url:"materiales/fisica-2bach/f2b_t02_apu1_apuntes-campo-electrico.pdf",pages:17,kb:503},
    {code:"F2B_T01_PAU1",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: gravitación y electromagnetismo (parte 1 de 2)",url:"materiales/fisica-2bach/f2b_t01_pau1_pau-cv-gravitacion-electromagnetismo-resueltas-1.pdf",pages:85,kb:6323},
    {code:"F2B_T03_PAU2",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: gravitación y electromagnetismo (parte 2 de 2)",url:"materiales/fisica-2bach/f2b_t03_pau2_pau-cv-gravitacion-electromagnetismo-resueltas-2.pdf",pages:85,kb:5587},
    {code:"F2B_T02_APU2",tipo:'apuntes',title:"Apuntes clásicos: campo eléctrico (27 págs.)",url:"materiales/fisica-2bach/f2b_t02_apu2_apuntes-campo-electrico-clasicos.pdf",pages:27,kb:591},
    {code:"F2B_T02_APU3",tipo:'apuntes',title:"Presentación: campo eléctrico (21 diapositivas)",url:"materiales/fisica-2bach/f2b_t02_apu3_presentacion-campo-electrico.pdf",pages:21,kb:2056},
    {code:"F2B_T02_APU4",tipo:'apuntes',title:"Analogías y diferencias entre campo gravitatorio y eléctrico",url:"materiales/fisica-2bach/f2b_t02_apu4_analogias-campo-gravitatorio-electrico.pdf",pages:1,kb:90},
    {code:"F2B_T02_APU5",tipo:'apuntes',title:"Apuntes: energía potencial eléctrica y gravitatoria",url:"materiales/fisica-2bach/f2b_t02_apu5_apuntes-energia-potencial-electrica.pdf",pages:6,kb:229},
    {code:"F2B_T02_APU6",tipo:'apuntes',title:"Presentación visual: de Gauss a Faraday, un escudo invisible",url:"materiales/fisica-2bach/f2b_t02_apu6_presentacion-visual-gauss-faraday.pdf",pages:15,kb:2256},
    {code:"F2B_T02_APU7",tipo:'apuntes',title:"Infografía: ley de Gauss",url:"materiales/fisica-2bach/f2b_t02_apu7_infografia-ley-de-gauss.pdf",pages:1,kb:337},
    {code:"F2B_T02_PRO1",tipo:'problemas',title:"Problemas de campo eléctrico (IES Miralcamp)",url:"materiales/fisica-2bach/f2b_t02_pro1_problemas-campo-electrico-miralcamp.pdf",pages:5,kb:138},
    {code:"F2B_T02_PRO2",tipo:'problemas',title:"Problemas de campo eléctrico: placas paralelas y partículas",url:"materiales/fisica-2bach/f2b_t02_pro2_problemas-campo-electrico-placas.pdf",pages:2,kb:193},
    {code:"F2B_T02_PRO3",tipo:'problemas',title:"Problemas de campo eléctrico (colección 2017)",url:"materiales/fisica-2bach/f2b_t02_pro3_problemas-campo-electrico-2017.pdf",pages:3,kb:81},
    {code:"F2B_T02_PRO4",tipo:'problemas',title:"Campo eléctrico: problemas (colección clásica)",url:"materiales/fisica-2bach/f2b_t02_pro4_problemas-campo-electrico-clasicos.pdf",pages:4,kb:110},
    {code:"F2B_T02_PRO5",tipo:'problemas',title:"Exercicis de camp elèctric (en valencià)",url:"materiales/fisica-2bach/f2b_t02_pro5_exercicis-camp-electric-valencia.pdf",pages:1,kb:43},
    {code:"F2B_T02_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana: campo eléctrico y ley de Gauss",url:"materiales/fisica-2bach/f2b_t02_pau3_pau-cv-gauss-campo-electrico.pdf",pages:1,kb:58},
    {code:"F2B_T02_EX02",tipo:'examenes',title:"Examen de campos gravitatorio y eléctrico (2002)",url:"materiales/fisica-2bach/f2b_t02_ex02_examen-campos-gravitatorio-electrico-2002.pdf",pages:1,kb:35},
    {code:"F2B_T02_EX16",tipo:'examenes',title:"Examen de campo eléctrico (2016)",url:"materiales/fisica-2bach/f2b_t02_ex16_examen-campo-electrico-2016.pdf",pages:1,kb:40},
    {code:"F2B_T02_CTRL17",tipo:'examenes',title:"Control de campo eléctrico (2017)",url:"materiales/fisica-2bach/f2b_t02_ctrl17_control-campo-electrico-2017.pdf",pages:1,kb:36},
    {code:"F2B_T02_EX22",tipo:'examenes',title:"Examen de campo eléctrico 2022",url:"materiales/fisica-2bach/f2b_t02_ex22_examen-campo-electrico-2022.pdf",pages:1,kb:57},
    {code:"F2B_T02_EX24",tipo:'examenes',title:"Examen de campo eléctrico 2024",url:"materiales/fisica-2bach/f2b_t02_ex24_examen-campo-electrico-2024.pdf",pages:1,kb:61},
    {code:"F2B_T02_CTRL24",tipo:'examenes',title:"Control de campo eléctrico (curso 2024-25)",url:"materiales/fisica-2bach/f2b_t02_ctrl24_control-campo-electrico-2024.pdf",pages:3,kb:89},
    {code:"F2B_T02_APU8",tipo:'apuntes',title:"Presentación: equilibrio electrostático y jaula de Faraday",url:"materiales/fisica-2bach/f2b_t02_apu8_presentacion-jaula-de-faraday.pdf",pages:13,kb:1538}],
  'fisica-2-bach/3':[
    {code:"F2B_T03_APU1",tipo:'apuntes',title:"Apuntes: campo magnético (26 págs.)",url:"materiales/fisica-2bach/f2b_t03_apu1_apuntes-campo-magnetico.pdf",pages:26,kb:876},
    {code:"F2B_T03_APU2",tipo:'apuntes',title:"Apuntes: inducción electromagnética (13 págs.)",url:"materiales/fisica-2bach/f2b_t03_apu2_apuntes-induccion-electromagnetica.pdf",pages:13,kb:571},
    {code:"F2B_T03_PAU2",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: gravitación y electromagnetismo (parte 2 de 2)",url:"materiales/fisica-2bach/f2b_t03_pau2_pau-cv-gravitacion-electromagnetismo-resueltas-2.pdf",pages:85,kb:5587},
    {code:"F2B_T03_APU3",tipo:'apuntes',title:"Presentación: electromagnetismo, campo magnético e inducción (56 diapositivas)",url:"materiales/fisica-2bach/f2b_t03_apu3_presentacion-electromagnetismo.pdf",pages:56,kb:4024},
    {code:"F2B_T03_APU4",tipo:'apuntes',title:"Apuntes clásicos: electromagnetismo (25 págs.)",url:"materiales/fisica-2bach/f2b_t03_apu4_apuntes-electromagnetismo-clasicos.pdf",pages:25,kb:469},
    {code:"F2B_T03_APU5",tipo:'apuntes',title:"Presentación: inducción electromagnética (34 diapositivas)",url:"materiales/fisica-2bach/f2b_t03_apu5_presentacion-induccion.pdf",pages:34,kb:2288},
    {code:"F2B_T03_APU6",tipo:'apuntes',title:"Presentación: inducción electromagnética (versión 2022)",url:"materiales/fisica-2bach/f2b_t03_apu6_presentacion-induccion-2022.pdf",pages:17,kb:1300},
    {code:"F2B_T03_APU7",tipo:'apuntes',title:"Inducción electromagnética: formas de inducir la corriente (con fotos)",url:"materiales/fisica-2bach/f2b_t03_apu7_induccion-formas-fotos.pdf",pages:3,kb:135},
    {code:"F2B_T03_APU8",tipo:'apuntes',title:"Campo magnético creado por un conductor rectilíneo (Biot-Savart y Ampère)",url:"materiales/fisica-2bach/f2b_t03_apu8_campo-magnetico-conductor-rectilineo.pdf",pages:4,kb:58},
    {code:"F2B_T03_APU9",tipo:'apuntes',title:"Ecuaciones de Maxwell (resumen)",url:"materiales/fisica-2bach/f2b_t03_apu9_ecuaciones-de-maxwell.pdf",pages:1,kb:90},
    {code:"F2B_T03_APU10",tipo:'apuntes',title:"Características y espectro de las ondas electromagnéticas",url:"materiales/fisica-2bach/f2b_t03_apu10_caracteristicas-ondas-electromagneticas.pdf",pages:1,kb:51},
    {code:"F2B_T03_APU11",tipo:'apuntes',title:"Trabajo en grupo: presentación sobre inducción (instrucciones)",url:"materiales/fisica-2bach/f2b_t03_apu11_trabajo-presentacion-induccion.pdf",pages:2,kb:56},
    {code:"F2B_T03_APU12",tipo:'apuntes',title:"Trabajo en grupo: rúbrica de la presentación sobre inducción",url:"materiales/fisica-2bach/f2b_t03_apu12_rubrica-presentacion-induccion.pdf",pages:2,kb:73},
    {code:"F2B_T03_PRO1",tipo:'problemas',title:"Problemas de campo magnético (IES Miralcamp)",url:"materiales/fisica-2bach/f2b_t03_pro1_problemas-campo-magnetico-miralcamp.pdf",pages:4,kb:128},
    {code:"F2B_T03_PRO2",tipo:'problemas',title:"Problemas de inducción electromagnética (IES Miralcamp)",url:"materiales/fisica-2bach/f2b_t03_pro2_problemas-induccion-miralcamp.pdf",pages:6,kb:156},
    {code:"F2B_T03_PRO3",tipo:'problemas',title:"Problemas de campo magnético (colección 2017)",url:"materiales/fisica-2bach/f2b_t03_pro3_problemas-campo-magnetico-2017.pdf",pages:4,kb:82},
    {code:"F2B_T03_PRO4",tipo:'problemas',title:"Problemas de inducción magnética (colección 2017)",url:"materiales/fisica-2bach/f2b_t03_pro4_problemas-induccion-2017.pdf",pages:4,kb:93},
    {code:"F2B_T03_PRO5",tipo:'problemas',title:"Campo magnético: problemas y cuestiones (colección clásica)",url:"materiales/fisica-2bach/f2b_t03_pro5_problemas-campo-magnetico-clasicos.pdf",pages:3,kb:73},
    {code:"F2B_T03_PRO6",tipo:'problemas',title:"Inducción magnética: problemas (colección clásica)",url:"materiales/fisica-2bach/f2b_t03_pro6_problemas-induccion-clasicos.pdf",pages:1,kb:33},
    {code:"F2B_T03_EX00",tipo:'examenes',title:"Examen d'electromagnetisme (2000)",url:"materiales/fisica-2bach/f2b_t03_ex00_examen-electromagnetismo-2000.pdf",pages:2,kb:31},
    {code:"F2B_T03_EX02",tipo:'examenes',title:"Examen de campo electromagnético y relatividad (2002)",url:"materiales/fisica-2bach/f2b_t03_ex02_examen-campo-electromagnetico-2002.pdf",pages:1,kb:35},
    {code:"F2B_T03_EX07",tipo:'examenes',title:"Examen de electromagnetismo (2007)",url:"materiales/fisica-2bach/f2b_t03_ex07_examen-electromagnetismo-2007.pdf",pages:4,kb:100},
    {code:"F2B_T03_EX10",tipo:'examenes',title:"Examen de electromagnetismo (2010)",url:"materiales/fisica-2bach/f2b_t03_ex10_examen-electromagnetismo-2010.pdf",pages:3,kb:95},
    {code:"F2B_T03_EX12",tipo:'examenes',title:"Examen de electromagnetismo (2012)",url:"materiales/fisica-2bach/f2b_t03_ex12_examen-electromagnetismo-2012.pdf",pages:2,kb:122},
    {code:"F2B_T03_EX13A",tipo:'examenes',title:"Examen de electromagnetismo (2013)",url:"materiales/fisica-2bach/f2b_t03_ex13a_examen-electromagnetismo-2013.pdf",pages:2,kb:80},
    {code:"F2B_T03_EX13B",tipo:'examenes',title:"Examen de electromagnetismo (2013, modelo 2)",url:"materiales/fisica-2bach/f2b_t03_ex13b_examen-electromagnetismo-2013-b.pdf",pages:2,kb:59},
    {code:"F2B_T03_EX14A",tipo:'examenes',title:"Examen de electromagnetismo (2014)",url:"materiales/fisica-2bach/f2b_t03_ex14a_examen-electromagnetismo-2014.pdf",pages:2,kb:78},
    {code:"F2B_T03_EX14B",tipo:'examenes',title:"Examen de electromagnetismo 2014 (bloque III)",url:"materiales/fisica-2bach/f2b_t03_ex14b_examen-electromagnetismo-2014-b.pdf",pages:2,kb:99},
    {code:"F2B_T03_EX15",tipo:'examenes',title:"Examen de electromagnetismo 2015 (bloque III)",url:"materiales/fisica-2bach/f2b_t03_ex15_examen-electromagnetismo-2015.pdf",pages:2,kb:129},
    {code:"F2B_T03_EX16",tipo:'examenes',title:"Examen de electromagnetismo 2016 (bloque III)",url:"materiales/fisica-2bach/f2b_t03_ex16_examen-electromagnetismo-2016.pdf",pages:2,kb:70},
    {code:"F2B_T03_EX17A",tipo:'examenes',title:"Examen de campos eléctrico y magnético 2017",url:"materiales/fisica-2bach/f2b_t03_ex17a_examen-campos-electrico-magnetico-2017.pdf",pages:2,kb:56},
    {code:"F2B_T03_EX17B",tipo:'examenes',title:"Examen de electromagnetismo 2017",url:"materiales/fisica-2bach/f2b_t03_ex17b_examen-electromagnetismo-2017.pdf",pages:2,kb:131},
    {code:"F2B_T03_EX17C",tipo:'examenes',title:"Examen de electromagnetismo 2017 (modelo 2)",url:"materiales/fisica-2bach/f2b_t03_ex17c_examen-electromagnetismo-2017-b.pdf",pages:2,kb:108},
    {code:"F2B_T03_EX18A",tipo:'examenes',title:"Examen de electromagnetismo 2018",url:"materiales/fisica-2bach/f2b_t03_ex18a_examen-electromagnetismo-2018.pdf",pages:2,kb:76},
    {code:"F2B_T03_EX18B",tipo:'examenes',title:"Examen de electromagnetismo 2018 (modelo 2)",url:"materiales/fisica-2bach/f2b_t03_ex18b_examen-electromagnetismo-2018-b.pdf",pages:2,kb:45},
    {code:"F2B_T03_EX22",tipo:'examenes',title:"Examen de electromagnetismo 2022",url:"materiales/fisica-2bach/f2b_t03_ex22_examen-electromagnetismo-2022.pdf",pages:2,kb:94},
    {code:"F2B_T03_EX23",tipo:'examenes',title:"Examen de electromagnetismo 2023",url:"materiales/fisica-2bach/f2b_t03_ex23_examen-electromagnetismo-2023.pdf",pages:2,kb:96},
    {code:"F2B_T03_EX24A",tipo:'examenes',title:"Examen de electromagnetismo (curso 2023-24)",url:"materiales/fisica-2bach/f2b_t03_ex24a_examen-electromagnetismo-2024.pdf",pages:2,kb:104},
    {code:"F2B_T03_CTRL25",tipo:'examenes',title:"Control de electromagnetismo (curso 2024-25)",url:"materiales/fisica-2bach/f2b_t03_ctrl25_control-electromagnetismo-2025.pdf",pages:2,kb:72},
    {code:"F2B_T03_EX24B",tipo:'examenes',title:"Examen de electromagnetismo (curso 2024-25)",url:"materiales/fisica-2bach/f2b_t03_ex24b_examen-electromagnetismo-2024-25.pdf",pages:6,kb:127},
    {code:"F2B_T03_EX24C",tipo:'examenes',title:"Examen de inducción electromagnética (curso 2024-25)",url:"materiales/fisica-2bach/f2b_t03_ex24c_examen-induccion-2024-25.pdf",pages:1,kb:76},
    {code:"F2B_T03_EX26",tipo:'examenes',title:"Examen de electromagnetismo (curso 2025-26)",url:"materiales/fisica-2bach/f2b_t03_ex26_examen-electromagnetismo-2026.pdf",pages:2,kb:105},
    {code:"F2B_T03_REC26",tipo:'examenes',title:"Recuperación de electromagnetismo (curso 2025-26)",url:"materiales/fisica-2bach/f2b_t03_rec26_recuperacion-electromagnetismo-2026.pdf",pages:9,kb:199},
    {code:"F2B_T03_SOL26",tipo:'examenes',title:"Recuperación de electromagnetismo (curso 2025-26): soluciones",url:"materiales/fisica-2bach/f2b_t03_sol26_recuperacion-electromagnetismo-2026-soluciones.pdf",pages:7,kb:60}],
  'fisica-2-bach/4':[
    {code:"F2B_T04_APU1",tipo:'apuntes',title:"Apuntes: movimiento armónico simple (14 págs.)",url:"materiales/fisica-2bach/f2b_t04_apu1_apuntes-mas.pdf",pages:14,kb:350},
    {code:"F2B_T04_APU2",tipo:'apuntes',title:"Apuntes: movimiento ondulatorio (24 págs.)",url:"materiales/fisica-2bach/f2b_t04_apu2_apuntes-movimiento-ondulatorio.pdf",pages:24,kb:754},
    {code:"F2B_T04_PAU1",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: MAS y ondas",url:"materiales/fisica-2bach/f2b_t04_pau1_pau-cv-ondas-resueltas.pdf",pages:111,kb:7061},
    {code:"F2B_T04_APU3",tipo:'apuntes',title:"Apuntes: el péndulo simple",url:"materiales/fisica-2bach/f2b_t04_apu3_apuntes-pendulo-simple.pdf",pages:12,kb:949},
    {code:"F2B_T04_APU4",tipo:'apuntes',title:"Presentación: movimiento ondulatorio, ondas mecánicas y sonoras (75 diapositivas)",url:"materiales/fisica-2bach/f2b_t04_apu4_presentacion-movimiento-ondulatorio.pdf",pages:75,kb:4716},
    {code:"F2B_T04_APU5",tipo:'apuntes',title:"Apuntes: ondas estacionarias",url:"materiales/fisica-2bach/f2b_t04_apu5_apuntes-ondas-estacionarias.pdf",pages:13,kb:828},
    {code:"F2B_T04_APU6",tipo:'apuntes',title:"Apuntes: efecto Doppler",url:"materiales/fisica-2bach/f2b_t04_apu6_apuntes-efecto-doppler.pdf",pages:4,kb:134},
    {code:"F2B_T04_APU7",tipo:'apuntes',title:"Demostración del efecto Doppler",url:"materiales/fisica-2bach/f2b_t04_apu7_demostracion-efecto-doppler.pdf",pages:4,kb:312},
    {code:"F2B_T04_APU8",tipo:'apuntes',title:"Apuntes: el péndulo simple (versión breve)",url:"materiales/fisica-2bach/f2b_t04_apu8_apuntes-pendulo-simple-breve.pdf",pages:2,kb:52},
    {code:"F2B_T04_APU9",tipo:'apuntes',title:"Recursos: applets y vídeos de ondas, interferencia y difracción",url:"materiales/fisica-2bach/f2b_t04_apu9_recursos-applets-videos-ondas.pdf",pages:10,kb:389},
    {code:"F2B_T04_APU10",tipo:'apuntes',title:"Recursos: vídeos de efecto Doppler y ondas estacionarias",url:"materiales/fisica-2bach/f2b_t04_apu10_recursos-videos-doppler-estacionarias.pdf",pages:2,kb:26},
    {code:"F2B_T04_PRO1",tipo:'problemas',title:"Actividades de movimiento armónico simple",url:"materiales/fisica-2bach/f2b_t04_pro1_actividades-mas.pdf",pages:3,kb:672},
    {code:"F2B_T04_SOL1",tipo:'problemas',title:"Actividades de movimiento armónico simple resueltas (21 págs.)",url:"materiales/fisica-2bach/f2b_t04_sol1_actividades-mas-resueltas.pdf",pages:21,kb:1972},
    {code:"F2B_T04_PRO2",tipo:'problemas',title:"Ejercicios de ondas",url:"materiales/fisica-2bach/f2b_t04_pro2_ejercicios-ondas.pdf",pages:2,kb:72},
    {code:"F2B_T04_PRO3",tipo:'problemas',title:"Problemas de efecto Doppler e intensidad sonora",url:"materiales/fisica-2bach/f2b_t04_pro3_problemas-doppler-intensidad-sonora.pdf",pages:2,kb:68},
    {code:"F2B_T04_PRO4",tipo:'problemas',title:"Cuestionario: principio de Huygens y difracción (con vídeo)",url:"materiales/fisica-2bach/f2b_t04_pro4_cuestionario-huygens-difraccion.pdf",pages:2,kb:162},
    {code:"F2B_T04_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: MAS y ondas, enunciados hasta julio 2026",url:"materiales/fisica-2bach/f2b_t04_pau2_pau-cv-mas-ondas-enunciados.pdf",pages:16,kb:456},
    {code:"F2B_T04_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana: ejercicios de MAS",url:"materiales/fisica-2bach/f2b_t04_pau3_pau-cv-ejercicios-mas.pdf",pages:4,kb:138},
    {code:"F2B_T04_PAU4",tipo:'examenes',title:"PAU Comunitat Valenciana: MAS (2005-2015, recopilación clásica)",url:"materiales/fisica-2bach/f2b_t04_pau4_pau-cv-mas-clasica.pdf",pages:2,kb:128},
    {code:"F2B_T04_PAU5",tipo:'examenes',title:"PAU Comunitat Valenciana: MAS y ondas (recopilación 2014)",url:"materiales/fisica-2bach/f2b_t04_pau5_pau-cv-mas-ondas-2014.pdf",pages:2,kb:391},
    {code:"F2B_T04_PAU6",tipo:'examenes',title:"PAU Madrid: movimiento ondulatorio (enunciados por convocatoria)",url:"materiales/fisica-2bach/f2b_t04_pau6_pau-madrid-ondas.pdf",pages:12,kb:181},
    {code:"F2B_T04_PAU7",tipo:'examenes',title:"PAU Castilla-La Mancha: movimiento ondulatorio",url:"materiales/fisica-2bach/f2b_t04_pau7_pau-castilla-la-mancha-ondas.pdf",pages:10,kb:157},
    {code:"F2B_T04_PAU8",tipo:'examenes',title:"PAU Castilla y León: movimiento ondulatorio",url:"materiales/fisica-2bach/f2b_t04_pau8_pau-castilla-leon-ondas.pdf",pages:10,kb:140},
    {code:"F2B_T04_PAU9",tipo:'examenes',title:"PAU Extremadura: movimiento ondulatorio",url:"materiales/fisica-2bach/f2b_t04_pau9_pau-extremadura-ondas.pdf",pages:8,kb:135},
    {code:"F2B_T04_EX07",tipo:'examenes',title:"Examen de vibraciones y ondas (2007)",url:"materiales/fisica-2bach/f2b_t04_ex07_examen-vibraciones-ondas-2007.pdf",pages:3,kb:86},
    {code:"F2B_T04_REC07",tipo:'examenes',title:"Recuperación de ondas y electromagnetismo (2007)",url:"materiales/fisica-2bach/f2b_t04_rec07_recuperacion-ondas-electromagnetismo-2007.pdf",pages:2,kb:73},
    {code:"F2B_T04_EX10A",tipo:'examenes',title:"Examen de vibraciones y ondas (2010)",url:"materiales/fisica-2bach/f2b_t04_ex10a_examen-vibraciones-ondas-2010.pdf",pages:1,kb:48},
    {code:"F2B_T04_REC10",tipo:'examenes',title:"Recuperación de movimiento ondulatorio (2010)",url:"materiales/fisica-2bach/f2b_t04_rec10_recuperacion-ondas-2010.pdf",pages:1,kb:33},
    {code:"F2B_T04_EX11",tipo:'examenes',title:"Examen de movimiento ondulatorio (2011)",url:"materiales/fisica-2bach/f2b_t04_ex11_examen-ondas-2011.pdf",pages:2,kb:50},
    {code:"F2B_T04_EX13",tipo:'examenes',title:"Examen de movimiento ondulatorio (2013)",url:"materiales/fisica-2bach/f2b_t04_ex13_examen-ondas-2013.pdf",pages:2,kb:51},
    {code:"F2B_T04_EX14",tipo:'examenes',title:"Examen de ondas 2014 (bloque III)",url:"materiales/fisica-2bach/f2b_t04_ex14_examen-ondas-2014.pdf",pages:2,kb:71},
    {code:"F2B_T04_CTRL15",tipo:'examenes',title:"Control de movimiento armónico simple (2015)",url:"materiales/fisica-2bach/f2b_t04_ctrl15_control-mas-2015.pdf",pages:1,kb:68},
    {code:"F2B_T04_EX16",tipo:'examenes',title:"Examen de movimiento ondulatorio 2016",url:"materiales/fisica-2bach/f2b_t04_ex16_examen-ondas-2016.pdf",pages:1,kb:42},
    {code:"F2B_T04_EX17",tipo:'examenes',title:"Examen de movimiento ondulatorio 2017",url:"materiales/fisica-2bach/f2b_t04_ex17_examen-ondas-2017.pdf",pages:1,kb:42},
    {code:"F2B_T04_EX21",tipo:'examenes',title:"Examen de ondas 2021",url:"materiales/fisica-2bach/f2b_t04_ex21_examen-ondas-2021.pdf",pages:1,kb:57},
    {code:"F2B_T04_EX23",tipo:'examenes',title:"Examen de ondas (curso 2023-24)",url:"materiales/fisica-2bach/f2b_t04_ex23_examen-ondas-2023.pdf",pages:1,kb:58},
    {code:"F2B_T04_EX25",tipo:'examenes',title:"Examen de ondas (curso 2025-26)",url:"materiales/fisica-2bach/f2b_t04_ex25_examen-ondas-2025.pdf",pages:4,kb:101}],
  'fisica-2-bach/5':[
    {code:"F2B_T05_APU1",tipo:'apuntes',title:"Apuntes: óptica física, ondas electromagnéticas y la luz",url:"materiales/fisica-2bach/f2b_t05_apu1_apuntes-optica-fisica.pdf",pages:10,kb:312},
    {code:"F2B_T05_APU2",tipo:'apuntes',title:"Apuntes: óptica geométrica (24 págs.)",url:"materiales/fisica-2bach/f2b_t05_apu2_apuntes-optica-geometrica.pdf",pages:24,kb:780},
    {code:"F2B_T05_PAU1",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: óptica",url:"materiales/fisica-2bach/f2b_t05_pau1_pau-cv-optica-resueltas.pdf",pages:53,kb:3059},
    {code:"F2B_T05_APU3",tipo:'apuntes',title:"Apuntes: interferencia de la luz",url:"materiales/fisica-2bach/f2b_t05_apu3_apuntes-interferencia-luz.pdf",pages:5,kb:220},
    {code:"F2B_T05_APU4",tipo:'apuntes',title:"Interferencia: experimento de Young de la doble rendija",url:"materiales/fisica-2bach/f2b_t05_apu4_interferencia-young-doble-rendija.pdf",pages:4,kb:131},
    {code:"F2B_T05_APU5",tipo:'apuntes',title:"Presentación: el ojo humano (anatomía y defectos de la visión)",url:"materiales/fisica-2bach/f2b_t05_apu5_presentacion-el-ojo-humano.pdf",pages:20,kb:1685},
    {code:"F2B_T05_APU6",tipo:'apuntes',title:"Presentación: óptica física, la naturaleza de la luz",url:"materiales/fisica-2bach/f2b_t05_apu6_presentacion-optica-fisica.pdf",pages:13,kb:726},
    {code:"F2B_T05_APU7",tipo:'apuntes',title:"Apuntes: instrumentos ópticos",url:"materiales/fisica-2bach/f2b_t05_apu7_instrumentos-opticos.pdf",pages:4,kb:115},
    {code:"F2B_T05_APU8",tipo:'apuntes',title:"Espejos planos: tamaño de la imagen y altura mínima del espejo",url:"materiales/fisica-2bach/f2b_t05_apu8_espejos-planos.pdf",pages:2,kb:68},
    {code:"F2B_T05_APU9",tipo:'apuntes',title:"Resumen de fórmulas de óptica geométrica",url:"materiales/fisica-2bach/f2b_t05_apu9_resumen-formulas-optica-geometrica.pdf",pages:5,kb:694},
    {code:"F2B_T05_APU10",tipo:'apuntes',title:"Infografía: el ojo humano, anatomía y física de la visión",url:"materiales/fisica-2bach/f2b_t05_apu10_infografia-el-ojo-humano.pdf",pages:1,kb:655},
    {code:"F2B_T05_APU11",tipo:'apuntes',title:"Presentación visual: la óptica del ojo humano",url:"materiales/fisica-2bach/f2b_t05_apu11_presentacion-visual-optica-ojo-humano.pdf",pages:15,kb:1610},
    {code:"F2B_T05_APU12",tipo:'apuntes',title:"Enlaces a simulaciones: lámina, prisma, espejos y lentes",url:"materiales/fisica-2bach/f2b_t05_apu12_simulaciones-prisma-espejos-lentes.pdf",pages:3,kb:30},
    {code:"F2B_T05_APU13",tipo:'apuntes',title:"Óptica: apuntes y problemas resueltos a mano",url:"materiales/fisica-2bach/f2b_t05_apu13_optica-apuntes-y-problemas-a-mano.pdf",pages:55,kb:8459},
    {code:"F2B_T05_APU14",tipo:'apuntes',title:"Trazado de rayos con dos lentes (dibujo a mano)",url:"materiales/fisica-2bach/f2b_t05_apu14_trazado-de-rayos-dos-lentes.pdf",pages:3,kb:504},
    {code:"F2B_T05_PRO1",tipo:'problemas',title:"Actividades de óptica (espejos y lentes)",url:"materiales/fisica-2bach/f2b_t05_pro1_actividades-optica.pdf",pages:2,kb:39},
    {code:"F2B_T05_PRO2",tipo:'problemas',title:"Actividades: prisma óptico",url:"materiales/fisica-2bach/f2b_t05_pro2_actividades-prisma-optico.pdf",pages:2,kb:67},
    {code:"F2B_T05_PRO3",tipo:'problemas',title:"Actividades de óptica geométrica: dioptrio, espejos y lentes",url:"materiales/fisica-2bach/f2b_t05_pro3_actividades-optica-geometrica-dioptrio.pdf",pages:4,kb:64},
    {code:"F2B_T05_PRO4",tipo:'problemas',title:"Ejercicios de dioptrio y lentes",url:"materiales/fisica-2bach/f2b_t05_pro4_ejercicios-dioptrio-y-lentes.pdf",pages:5,kb:118},
    {code:"F2B_T05_PRO5",tipo:'problemas',title:"Problemas de óptica física",url:"materiales/fisica-2bach/f2b_t05_pro5_problemas-optica-fisica.pdf",pages:8,kb:255},
    {code:"F2B_T05_PRO6",tipo:'problemas',title:"Ejercicios de óptica para casa",url:"materiales/fisica-2bach/f2b_t05_pro6_ejercicios-optica-deberes.pdf",pages:8,kb:1515},
    {code:"F2B_T05_SOL1",tipo:'problemas',title:"Dioptrios esféricos y lentes: ejercicios resueltos",url:"materiales/fisica-2bach/f2b_t05_sol1_dioptrios-y-lentes-resueltos.pdf",pages:26,kb:7578},
    {code:"F2B_T05_SOL2",tipo:'problemas',title:"Soluciones: dioptrio esférico",url:"materiales/fisica-2bach/f2b_t05_sol2_soluciones-dioptrio-esferico.pdf",pages:8,kb:133},
    {code:"F2B_T05_SOL3",tipo:'problemas',title:"Soluciones: problemas de óptica física",url:"materiales/fisica-2bach/f2b_t05_sol3_soluciones-problemas-optica-fisica.pdf",pages:13,kb:192},
    {code:"F2B_T05_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: óptica física y geométrica, enunciados hasta junio 2026",url:"materiales/fisica-2bach/f2b_t05_pau2_pau-cv-optica-enunciados.pdf",pages:16,kb:359},
    {code:"F2B_T05_EX07",tipo:'examenes',title:"Examen de óptica física y geométrica (2007)",url:"materiales/fisica-2bach/f2b_t05_ex07_examen-optica-2007.pdf",pages:3,kb:79},
    {code:"F2B_T05_EX09",tipo:'examenes',title:"Examen de óptica física y geométrica (2009)",url:"materiales/fisica-2bach/f2b_t05_ex09_examen-optica-2009.pdf",pages:2,kb:118},
    {code:"F2B_T05_EX10",tipo:'examenes',title:"Examen de óptica física y geométrica (2010)",url:"materiales/fisica-2bach/f2b_t05_ex10_examen-optica-2010.pdf",pages:2,kb:120},
    {code:"F2B_T05_EX12",tipo:'examenes',title:"Examen de óptica física y geométrica (2012)",url:"materiales/fisica-2bach/f2b_t05_ex12_examen-optica-2012.pdf",pages:2,kb:72},
    {code:"F2B_T05_EX14",tipo:'examenes',title:"Examen de óptica física y geométrica (2014)",url:"materiales/fisica-2bach/f2b_t05_ex14_examen-optica-2014.pdf",pages:1,kb:71},
    {code:"F2B_T05_EX15",tipo:'examenes',title:"Examen de óptica 2015 (bloque IV)",url:"materiales/fisica-2bach/f2b_t05_ex15_examen-optica-2015.pdf",pages:2,kb:91},
    {code:"F2B_T05_EX17",tipo:'examenes',title:"Examen de óptica y física moderna (2017)",url:"materiales/fisica-2bach/f2b_t05_ex17_examen-optica-fisica-moderna-2017.pdf",pages:1,kb:68},
    {code:"F2B_T05_EX18",tipo:'examenes',title:"Examen de óptica y física moderna (2018)",url:"materiales/fisica-2bach/f2b_t05_ex18_examen-optica-fisica-moderna-2018.pdf",pages:2,kb:47},
    {code:"F2B_T05_EX19A",tipo:'examenes',title:"Examen de ondas y óptica física (2019)",url:"materiales/fisica-2bach/f2b_t05_ex19a_examen-ondas-optica-fisica-2019.pdf",pages:2,kb:62},
    {code:"F2B_T05_EX19B",tipo:'examenes',title:"Examen de óptica geométrica (2019)",url:"materiales/fisica-2bach/f2b_t05_ex19b_examen-optica-geometrica-2019.pdf",pages:3,kb:148},
    {code:"F2B_T05_EX22A",tipo:'examenes',title:"Examen de óptica 2022 (modelo A)",url:"materiales/fisica-2bach/f2b_t05_ex22a_examen-optica-2022-a.pdf",pages:1,kb:98},
    {code:"F2B_T05_EX22B",tipo:'examenes',title:"Examen de óptica 2022 (modelo B)",url:"materiales/fisica-2bach/f2b_t05_ex22b_examen-optica-2022-b.pdf",pages:1,kb:55},
    {code:"F2B_T05_EX23",tipo:'examenes',title:"Examen de óptica (2023)",url:"materiales/fisica-2bach/f2b_t05_ex23_examen-optica-2023.pdf",pages:1,kb:98},
    {code:"F2B_T05_EX25",tipo:'examenes',title:"Examen de óptica (2025)",url:"materiales/fisica-2bach/f2b_t05_ex25_examen-optica-2025.pdf",pages:1,kb:56},
    {code:"F2B_T05_CTRL26",tipo:'examenes',title:"Control de óptica física (curso 2025-26)",url:"materiales/fisica-2bach/f2b_t05_ctrl26_control-optica-fisica-2026.pdf",pages:1,kb:66}],
  'fisica-2-bach/6':[
    {code:"F2B_T06_APU1",tipo:'apuntes',title:"Apuntes: física relativista (36 págs.)",url:"materiales/fisica-2bach/f2b_t06_apu1_apuntes-fisica-relativista.pdf",pages:36,kb:1267},
    {code:"F2B_T06_APU2",tipo:'apuntes',title:"Apuntes: postulados de la relatividad especial de Einstein",url:"materiales/fisica-2bach/f2b_t06_apu2_postulados-relatividad-especial.pdf",pages:3,kb:44},
    {code:"F2B_T06_APU3",tipo:'apuntes',title:"Presentación: los principios de la dinámica a la luz de la relatividad",url:"materiales/fisica-2bach/f2b_t06_apu3_presentacion-dinamica-relativista.pdf",pages:10,kb:478},
    {code:"F2B_T06_APU4",tipo:'apuntes',title:"Deducción de la energía cinética relativista",url:"materiales/fisica-2bach/f2b_t06_apu4_energia-cinetica-relativista.pdf",pages:6,kb:236},
    {code:"F2B_T06_PRO1",tipo:'problemas',title:"Problemas de relatividad",url:"materiales/fisica-2bach/f2b_t06_pro1_problemas-relatividad.pdf",pages:5,kb:107},
    {code:"F2B_T06_EX15",tipo:'examenes',title:"Examen de relatividad 2015 (bloque V)",url:"materiales/fisica-2bach/f2b_t06_ex15_examen-relatividad-2015.pdf",pages:1,kb:52},
    {code:"F2B_T07_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: física moderna (relatividad, cuántica y nuclear), enunciados hasta junio 2026",url:"materiales/fisica-2bach/f2b_t07_pau2_pau-cv-fisica-moderna-enunciados.pdf",pages:24,kb:538}],
  'fisica-2-bach/7':[
    {code:"F2B_T07_APU1",tipo:'apuntes',title:"Apuntes: física cuántica (28 págs.)",url:"materiales/fisica-2bach/f2b_t07_apu1_apuntes-fisica-cuantica.pdf",pages:28,kb:995},
    {code:"F2B_T07_PAU1",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: física cuántica",url:"materiales/fisica-2bach/f2b_t07_pau1_pau-cv-cuantica-resueltas.pdf",pages:65,kb:4176},
    {code:"F2B_T07_APU2",tipo:'apuntes',title:"Presentación: física cuántica",url:"materiales/fisica-2bach/f2b_t07_apu2_presentacion-fisica-cuantica.pdf",pages:21,kb:485},
    {code:"F2B_T07_APU3",tipo:'apuntes',title:"Presentación: introducción a la física cuántica (70 diapositivas)",url:"materiales/fisica-2bach/f2b_t07_apu3_presentacion-introduccion-fisica-cuantica.pdf",pages:70,kb:2845},
    {code:"F2B_T07_APU4",tipo:'apuntes',title:"Apuntes: radiación del cuerpo negro",url:"materiales/fisica-2bach/f2b_t07_apu4_cuerpo-negro.pdf",pages:4,kb:155},
    {code:"F2B_T07_APU5",tipo:'apuntes',title:"Apuntes: principio de incertidumbre de Heisenberg",url:"materiales/fisica-2bach/f2b_t07_apu5_principio-de-incertidumbre.pdf",pages:2,kb:61},
    {code:"F2B_T07_APU6",tipo:'apuntes',title:"Presentación visual: la revolución cuántica",url:"materiales/fisica-2bach/f2b_t07_apu6_presentacion-visual-revolucion-cuantica.pdf",pages:14,kb:2622},
    {code:"F2B_T07_APU7",tipo:'apuntes',title:"Presentación visual: la revolución del efecto fotoeléctrico",url:"materiales/fisica-2bach/f2b_t07_apu7_presentacion-visual-efecto-fotoelectrico.pdf",pages:15,kb:2595},
    {code:"F2B_T07_APU8",tipo:'apuntes',title:"Infografía: el efecto fotoeléctrico",url:"materiales/fisica-2bach/f2b_t07_apu8_infografia-efecto-fotoelectrico.pdf",pages:1,kb:600},
    {code:"F2B_T07_APU9",tipo:'apuntes',title:"Infografía: la catástrofe ultravioleta",url:"materiales/fisica-2bach/f2b_t07_apu9_infografia-catastrofe-ultravioleta.pdf",pages:1,kb:466},
    {code:"F2B_T07_APU10",tipo:'apuntes',title:"Infografía: el cuerpo negro y el nacimiento de la física cuántica",url:"materiales/fisica-2bach/f2b_t07_apu10_infografia-cuerpo-negro.pdf",pages:1,kb:451},
    {code:"F2B_T07_APU11",tipo:'apuntes',title:"Infografía: el principio de incertidumbre de Heisenberg",url:"materiales/fisica-2bach/f2b_t07_apu11_infografia-principio-incertidumbre.pdf",pages:1,kb:516},
    {code:"F2B_T07_LAB1",tipo:'apuntes',title:"Práctica de laboratorio: constante de Planck y trabajo de extracción",url:"materiales/fisica-2bach/f2b_t07_lab1_practica-efecto-fotoelectrico.pdf",pages:4,kb:196},
    {code:"F2B_T07_LAB2",tipo:'apuntes',title:"Plantilla de informe: práctica del efecto fotoeléctrico",url:"materiales/fisica-2bach/f2b_t07_lab2_plantilla-informe-efecto-fotoelectrico.pdf",pages:3,kb:42},
    {code:"F2B_T07_PRO1",tipo:'problemas',title:"Problemas de física cuántica",url:"materiales/fisica-2bach/f2b_t07_pro1_problemas-fisica-cuantica.pdf",pages:6,kb:160},
    {code:"F2B_T07_SOL1",tipo:'problemas',title:"Física cuántica: 24 problemas resueltos",url:"materiales/fisica-2bach/f2b_t07_sol1_problemas-fisica-cuantica-resueltos.pdf",pages:14,kb:206},
    {code:"F2B_T07_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: física moderna (relatividad, cuántica y nuclear), enunciados hasta junio 2026",url:"materiales/fisica-2bach/f2b_t07_pau2_pau-cv-fisica-moderna-enunciados.pdf",pages:24,kb:538},
    {code:"F2B_T07_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana: física cuántica (recopilación clásica)",url:"materiales/fisica-2bach/f2b_t07_pau3_pau-cv-cuantica-clasica.pdf",pages:4,kb:160},
    {code:"F2B_T07_PAU4",tipo:'examenes',title:"PAU Comunitat Valenciana: física cuántica, recopilación clásica resuelta a mano",url:"materiales/fisica-2bach/f2b_t07_pau4_pau-cv-cuantica-clasica-resuelta.pdf",pages:12,kb:1562},
    {code:"F2B_T07_EX09",tipo:'examenes',title:"Examen de física moderna (2009)",url:"materiales/fisica-2bach/f2b_t07_ex09_examen-fisica-moderna-2009.pdf",pages:1,kb:44},
    {code:"F2B_T07_EX11",tipo:'examenes',title:"Examen de física moderna (2011)",url:"materiales/fisica-2bach/f2b_t07_ex11_examen-fisica-moderna-2011.pdf",pages:2,kb:66},
    {code:"F2B_T07_EX12",tipo:'examenes',title:"Examen de física moderna (2012)",url:"materiales/fisica-2bach/f2b_t07_ex12_examen-fisica-moderna-2012.pdf",pages:2,kb:60},
    {code:"F2B_T07_EX13",tipo:'examenes',title:"Examen de física moderna (2013)",url:"materiales/fisica-2bach/f2b_t07_ex13_examen-fisica-moderna-2013.pdf",pages:1,kb:54},
    {code:"F2B_T07_EX14",tipo:'examenes',title:"Examen de física moderna (2014)",url:"materiales/fisica-2bach/f2b_t07_ex14_examen-fisica-moderna-2014.pdf",pages:2,kb:64},
    {code:"F2B_T07_EX15",tipo:'examenes',title:"Examen de física cuántica y nuclear 2015 (bloque V)",url:"materiales/fisica-2bach/f2b_t07_ex15_examen-cuantica-nuclear-2015.pdf",pages:1,kb:62},
    {code:"F2B_T07_EX16",tipo:'examenes',title:"Examen de física moderna 2016 (bloque V)",url:"materiales/fisica-2bach/f2b_t07_ex16_examen-fisica-moderna-2016.pdf",pages:1,kb:56},
    {code:"F2B_T07_EX19",tipo:'examenes',title:"Examen de física moderna (2019)",url:"materiales/fisica-2bach/f2b_t07_ex19_examen-fisica-moderna-2019.pdf",pages:2,kb:55},
    {code:"F2B_T07_EX22",tipo:'examenes',title:"Examen de física moderna (2022)",url:"materiales/fisica-2bach/f2b_t07_ex22_examen-fisica-moderna-2022.pdf",pages:2,kb:75},
    {code:"F2B_T07_EX23",tipo:'examenes',title:"Examen de física moderna (2023)",url:"materiales/fisica-2bach/f2b_t07_ex23_examen-fisica-moderna-2023.pdf",pages:1,kb:70},
    {code:"F2B_T07_EX24",tipo:'examenes',title:"Examen de física moderna (2024)",url:"materiales/fisica-2bach/f2b_t07_ex24_examen-fisica-moderna-2024.pdf",pages:1,kb:69},
    {code:"F2B_T07_EX25",tipo:'examenes',title:"Examen de física moderna (2025)",url:"materiales/fisica-2bach/f2b_t07_ex25_examen-fisica-moderna-2025.pdf",pages:1,kb:67},
    {code:"F2B_T07_CTRL25",tipo:'examenes',title:"Control de física cuántica y nuclear (2025)",url:"materiales/fisica-2bach/f2b_t07_ctrl25_control-cuantica-nuclear-2025.pdf",pages:1,kb:73}],
  'fisica-2-bach/8':[
    {code:"F2B_T08_APU1",tipo:'apuntes',title:"Apuntes: física nuclear (18 págs.)",url:"materiales/fisica-2bach/f2b_t08_apu1_apuntes-fisica-nuclear.pdf",pages:18,kb:538},
    {code:"F2B_T08_PAU1",tipo:'examenes',title:"PAU C. Valenciana resueltas a mano: física nuclear",url:"materiales/fisica-2bach/f2b_t08_pau1_pau-cv-nuclear-resueltas.pdf",pages:77,kb:4409},
    {code:"F2B_T08_APU2",tipo:'apuntes',title:"Infografía: física nuclear",url:"materiales/fisica-2bach/f2b_t08_apu2_infografia-fisica-nuclear.pdf",pages:1,kb:505},
    {code:"F2B_T08_PRO1",tipo:'problemas',title:"Problemas de física nuclear",url:"materiales/fisica-2bach/f2b_t08_pro1_problemas-fisica-nuclear.pdf",pages:6,kb:335},
    {code:"F2B_T08_PRO2",tipo:'problemas',title:"Problemas de física nuclear (Comunitat Valenciana)",url:"materiales/fisica-2bach/f2b_t08_pro2_problemas-fisica-nuclear-cv.pdf",pages:3,kb:109},
    {code:"F2B_T08_PRO3",tipo:'problemas',title:"Problemas de física moderna (PAU de otras comunidades)",url:"materiales/fisica-2bach/f2b_t08_pro3_problemas-fisica-moderna-pau-otras.pdf",pages:7,kb:223},
    {code:"F2B_T08_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: física nuclear (recopilación clásica)",url:"materiales/fisica-2bach/f2b_t08_pau2_pau-cv-nuclear-clasica.pdf",pages:2,kb:62},
    {code:"F2B_T08_PAU3",tipo:'examenes',title:"PAU Comunitat Valenciana: física nuclear, recopilación clásica resuelta a mano",url:"materiales/fisica-2bach/f2b_t08_pau3_pau-cv-nuclear-clasica-resuelta.pdf",pages:12,kb:1150},
    {code:"F2B_T07_PAU2",tipo:'examenes',title:"PAU Comunitat Valenciana: física moderna (relatividad, cuántica y nuclear), enunciados hasta junio 2026",url:"materiales/fisica-2bach/f2b_t07_pau2_pau-cv-fisica-moderna-enunciados.pdf",pages:24,kb:538}],
  'fisica-2-bach/9':[
    {code:"F2B_T09_PAU1",tipo:'examenes',title:"PAU Comunitat Valenciana: exámenes oficiales completos 2006-2025 (ordinaria y extraordinaria)",url:"materiales/fisica-2bach/f2b_t09_pau1_pau-cv-examenes-completos-2006-2025.pdf",pages:152,kb:17562},
    {code:"F2B_T09_EX10S",tipo:'examenes',title:"Examen final de septiembre (2010)",url:"materiales/fisica-2bach/f2b_t09_ex10s_examen-final-septiembre-2010.pdf",pages:2,kb:59},
    {code:"F2B_T09_EX11J",tipo:'examenes',title:"Examen final de junio (2011)",url:"materiales/fisica-2bach/f2b_t09_ex11j_examen-final-junio-2011.pdf",pages:1,kb:44},
    {code:"F2B_T09_EX11S",tipo:'examenes',title:"Examen final de septiembre (2011)",url:"materiales/fisica-2bach/f2b_t09_ex11s_examen-final-septiembre-2011.pdf",pages:1,kb:45},
    {code:"F2B_T09_EX12J",tipo:'examenes',title:"Examen final de junio (2012)",url:"materiales/fisica-2bach/f2b_t09_ex12j_examen-final-junio-2012.pdf",pages:1,kb:58},
    {code:"F2B_T09_REC12",tipo:'examenes',title:"Recuperación de la 2.ª evaluación (2012)",url:"materiales/fisica-2bach/f2b_t09_rec12_recuperacion-segunda-evaluacion-2012.pdf",pages:3,kb:88},
    {code:"F2B_T09_EX13J",tipo:'examenes',title:"Examen final de junio (2013)",url:"materiales/fisica-2bach/f2b_t09_ex13j_examen-final-junio-2013.pdf",pages:1,kb:76},
    {code:"F2B_T09_EX14J",tipo:'examenes',title:"Examen final de junio (2014)",url:"materiales/fisica-2bach/f2b_t09_ex14j_examen-final-junio-2014.pdf",pages:1,kb:46},
    {code:"F2B_T09_EX14X",tipo:'examenes',title:"Examen final de julio (2014)",url:"materiales/fisica-2bach/f2b_t09_ex14x_examen-final-julio-2014.pdf",pages:2,kb:69},
    {code:"F2B_T09_EX15J",tipo:'examenes',title:"Examen final de junio (2015)",url:"materiales/fisica-2bach/f2b_t09_ex15j_examen-final-junio-2015.pdf",pages:1,kb:42},
    {code:"F2B_T09_EX15A",tipo:'examenes',title:"Examen final 2015 (modelo A)",url:"materiales/fisica-2bach/f2b_t09_ex15a_examen-final-2015-a.pdf",pages:1,kb:35},
    {code:"F2B_T09_EX15B",tipo:'examenes',title:"Examen final 2015 (modelo B)",url:"materiales/fisica-2bach/f2b_t09_ex15b_examen-final-2015-b.pdf",pages:1,kb:37},
    {code:"F2B_T09_EX16J",tipo:'examenes',title:"Examen final de junio (2016)",url:"materiales/fisica-2bach/f2b_t09_ex16j_examen-final-junio-2016.pdf",pages:2,kb:71},
    {code:"F2B_T09_EX17J",tipo:'examenes',title:"Examen final de junio 2017: óptica, cuántica y nuclear",url:"materiales/fisica-2bach/f2b_t09_ex17j_examen-final-junio-2017-optica-moderna.pdf",pages:1,kb:55},
    {code:"F2B_T09_EX17X",tipo:'examenes',title:"Examen final de julio (2017)",url:"materiales/fisica-2bach/f2b_t09_ex17x_examen-final-julio-2017.pdf",pages:2,kb:124},
    {code:"F2B_T09_EX19J",tipo:'examenes',title:"Examen final (2019)",url:"materiales/fisica-2bach/f2b_t09_ex19j_examen-final-2019.pdf",pages:2,kb:66},
    {code:"F2B_T09_REC22",tipo:'examenes',title:"Examen de recuperación de junio (2022)",url:"materiales/fisica-2bach/f2b_t09_rec22_examen-recuperacion-junio-2022.pdf",pages:2,kb:45},
    {code:"F2B_T09_EX22X",tipo:'examenes',title:"Examen extraordinario (2022)",url:"materiales/fisica-2bach/f2b_t09_ex22x_examen-extraordinario-2022.pdf",pages:1,kb:66},
    {code:"F2B_T09_EX26X",tipo:'examenes',title:"Examen extraordinario (2026)",url:"materiales/fisica-2bach/f2b_t09_ex26x_examen-extraordinario-2026.pdf",pages:2,kb:84}]
};

/* Color de cada curso: c = color fuerte (detalles), t = fondo pastel (siempre con texto oscuro) */
/* ===================== mis libros =====================
   Para añadir un libro: una entrada aquí (la más nueva, la primera), su portada en img/ (480 px de ancho)
   y su página propia (copia de libro-termoquimica/). Después: node tools/generar-paginas.mjs
   temas: slugs de los temas donde aparece el aviso del libro. */
const BOOKS = [
 {id:'pau-quimica-cv-1', asin:'B0HW7V1SF5', url:'libro-pau-quimica-cv-1/', img:'img/libro-pau-quimica-cv-1.webp', h:679, nuevo:true,
  t:'Domina la PAU de Química. Comunitat Valenciana · Volumen 1', corto:'Domina la PAU de Química · Vol. 1', para:'alumnado',
  d:'Las 195 preguntas de la PAU de Química de la Comunitat Valenciana de 2010 a 2026, resueltas paso a paso: estequiometría, átomo, enlace, termoquímica, cinética y equilibrio.',
  aviso:'las preguntas de la PAU de la Comunitat Valenciana de este tema, de 2010 a 2026, resueltas paso a paso',
  temas:['tema-1-estructura-atomica-sistema-periodico','tema-2-enlace-quimico','tema-3-termoquimica','tema-4-cinetica-quimica','tema-5-equilibrio-quimico-solubilidad','tema-9-examenes-globales-finales']},
 {id:'termo', asin:'B0HW3RR52W', url:'libro-termoquimica/', img:'img/libro-termoquimica.webp', h:679,
  t:'Domina la termoquímica', corto:'Domina la termoquímica', para:'alumnado',
  d:'532 problemas de termoquímica resueltos paso a paso para 2.º de Bachillerato y la PAU, de menor a mayor dificultad.',
  aviso:'532 problemas de termoquímica resueltos paso a paso, de menor a mayor dificultad',
  temas:['tema-3-termoquimica','tema-10-termoquimica']},
 {id:'lab', asin:'B0HTJX8N4M', url:'libro/', img:'img/libro-portada.webp', h:681,
  t:'El laboratorio listo para usar', corto:'El laboratorio listo para usar', para:'profesorado',
  d:'132 prácticas de Física y Química para Bachillerato, con rúbricas, hojas de cálculo y demostraciones. Las plantillas se descargan gratis en esta web.',
  temas:[]},
];
const LOOK = {
  '2-eso':{c:'#15803d',t:'#dcfce7',lv:'2º ESO',sub:'Física y Química'}, '3-eso':{c:'#0369a1',t:'#dbeafe',lv:'3º ESO',sub:'Física y Química'}, '4-eso':{c:'#6d28d9',t:'#ede9fe',lv:'4º ESO',sub:'Física y Química'},
  '1-bach':{c:'#c2410c',t:'#ffedd5',lv:'1º Bach',sub:'Física y Química'}, 'quimica-2-bach':{c:'#be185d',t:'#fce7f3',lv:'Química',sub:'2º Bachillerato'}, 'fisica-2-bach':{c:'#a16207',t:'#fef3c7',lv:'Física',sub:'2º Bachillerato'}
};
const CODE = {'2-eso':'E2','3-eso':'E3','4-eso':'E4','1-bach':'B1','quimica-2-bach':'Q2B','fisica-2-bach':'F2B'};
const sty = id => `--c:${LOOK[id].c};--t:${LOOK[id].t}`;

/* ===================== utilidades ===================== */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const code = (c,i) => CODE[c.id] + '_T' + String(i+1).padStart(2,'0');
const cnt = keys => keys.reduce((s,k)=> s + (L[k][2]||0), 0);
/* nº de vídeos de un conjunto de listas; '+' si alguna lista no tiene recuento, '—' si no se sabe */
const vn = keys => { const n = cnt(keys); return n ? n + (keys.every(k=>L[k][2]) ? '' : '+') : '—'; };
const vids = c => (c.course?L[c.course][2]:0) + (c.course2?L[c.course2][2]:0) || cnt([...new Set(c.topics.flatMap(t=>t.pl))]);
const mats = (c,i) => MATS[c.id+'/'+(i+1)] || [];
const nmat = c => c.topics.reduce((s,t,i)=>s+mats(c,i).length,0);
const size = kb => kb>=1024 ? (kb/1024).toFixed(1).replace('.',',')+' MB' : kb+' KB';
const plural = (n,a,b) => n===1?a:b;
/* direcciones reales de cada curso y tema (las ve Google) */
const cu = c => '/'+c.id+'/';
const tu = (c,i) => '/'+c.id+'/'+c.topics[i].s+'/';
const app = document.getElementById('app');
const SRCH = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d1b2e" stroke-width="2.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;
let tab = 'videos';

function card(key){
  const [id, first, n, title] = L[key];
  return `<div class="card">
    <button class="ph" data-play="${esc(id)}" aria-label="Reproducir ${esc(title)}">
      <img src="https://i.ytimg.com/vi/${esc(first)}/hqdefault.jpg" alt="" loading="lazy">
      <span class="pl"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span>
      ${n?`<span class="n">${n} ${plural(n,'vídeo','vídeos')}</span>`:''}</button>
    <div class="cb"><p>${esc(title)}</p><a href="https://www.youtube.com/playlist?list=${esc(id)}" target="_blank" rel="noopener">YouTube ↗</a></div></div>`;
}

/* ===================== menús ===================== */
function menus(cur){
  document.getElementById('desk').innerHTML = COURSES.map(c => `
    <div class="ddw ${c.id.includes('2-bach')||c.id==='1-bach'?'r':''}" style="${sty(c.id)}">
      <button class="ddb ${c.id===cur?'cur':''}" aria-haspopup="true"><span class="dot"></span>${esc(c.name)}</button>
      <div class="dd"><div class="ddp">
        <a class="all" href="${cu(c)}">${esc(c.full)}<span>Ver curso →</span></a>
        ${c.topics.map((t,i)=>`<a href="${tu(c,i)}"><b>${i+1}</b><span>${esc(t.t)}</span></a>`).join('')}
      </div></div></div>`).join('');
  document.getElementById('mob').innerHTML = `<a class="mprac" href="practica/">✎ Practica con ejercicios →</a><a class="mprac" href="simulaciones/">⚗️ Laboratorio virtual →</a><a class="mprac" href="libros/">📚 Mis libros →</a>` + COURSES.map(c => `
    <details style="${sty(c.id)}"><summary><span class="dot"></span>${esc(c.name)}</summary>
      <a href="${cu(c)}">Ver todo el curso →</a>
      ${c.topics.map((t,i)=>`<a href="${tu(c,i)}">${i+1}. ${esc(t.t)}</a>`).join('')}</details>`).join('');
}

/* ===================== buscador (temas y documentos) ===================== */
const INDEX = [];
COURSES.forEach(c => c.topics.forEach((t,i) => {
  INDEX.push({kind:'Temas', c, href:tu(c,i), label:t.t, sub:`${c.full} · Tema ${i+1}`,
    hay:norm([t.t,t.k,t.d,t.pl.map(k=>L[k][3]).join(' '),c.full,code(c,i)].join(' '))});
  mats(c,i).forEach(m => INDEX.push({kind:'Documentos', c, href:tu(c,i)+'#'+m.tipo, tab:m.tipo, label:m.title, sub:`${c.name} · Tema ${i+1} · ${m.code}`, hay:norm(m.title+' '+m.code+' '+t.t)}));
}));
const sbox = id => `<div class="sbox">${SRCH}<input id="${id}" type="search" placeholder="¿Qué buscas? pH, Hess, Bohr…" aria-label="Buscar en la web" autocomplete="off"><div class="sres" id="${id}-r"></div></div>`;
function bindSearch(id){
  const inp = document.getElementById(id), box = document.getElementById(id+'-r');
  inp.addEventListener('input', () => {
    const q = norm(inp.value.trim()); if(!q){ box.classList.remove('on'); return; }
    const w = q.split(/\s+/), hits = INDEX.filter(x => w.every(v => x.hay.includes(v)));
    const g = k => hits.filter(h=>h.kind===k).slice(0,k==='Temas'?8:20);
    const row = h => `<a href="${h.href}" ${h.tab?`data-go="${h.tab}"`:''} style="${sty(h.c.id)}"><span class="dot"></span><span><b>${esc(h.label)}</b><small>${esc(h.sub)}</small></span></a>`;
    const T = g('Temas'), D = g('Documentos');
    box.innerHTML = (T.length||D.length) ? (T.length?`<p class="k">Temas</p>${T.map(row).join('')}`:'') + (D.length?`<p class="k">Documentos</p>${D.map(row).join('')}`:'')
      : `<p style="padding:10px 12px;margin:0;color:#555a6e;font-weight:700">Nada con «${esc(inp.value)}». Prueba otra palabra.</p>`;
    box.classList.add('on');
  });
}

/* Dibujo de la portada: átomo, matraz y onda */
const DOODLE = `<div class="doodle hero-art">
  <svg class="art-bg" viewBox="0 0 500 500" aria-hidden="true">
    <defs>
      <linearGradient id="haBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e1b4b"/><stop offset=".55" stop-color="#4c1d95"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>
      <pattern id="haDots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#fff" opacity=".14"/></pattern>
      <filter id="haGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <circle cx="256" cy="258" r="236" fill="#1d1b2e"/>
    <circle cx="250" cy="250" r="236" fill="url(#haBg)" stroke="#1d1b2e" stroke-width="4"/>
    <circle cx="250" cy="250" r="234" fill="url(#haDots)"/>
    <g fill="none" stroke="#fff" stroke-width="2.5">
      <circle cx="250" cy="250" r="188" stroke-opacity=".35" stroke-dasharray="3 9" stroke-linecap="round"/>
      <circle cx="250" cy="250" r="216" stroke-opacity=".22"/>
    </g>
    <g filter="url(#haGlow)">
      <circle r="9" fill="#fde047"><animateMotion dur="9s" repeatCount="indefinite" path="M250 62a188 188 0 1 1 0 376a188 188 0 1 1 0-376"/></circle>
      <circle r="8" fill="#7dd3fc"><animateMotion dur="14s" begin="-5s" repeatCount="indefinite" path="M250 34a216 216 0 1 0 0 432a216 216 0 1 0 0-432"/></circle>
      <circle r="7" fill="#bef264"><animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" path="M250 62a188 188 0 1 1 0 376a188 188 0 1 1 0-376"/></circle>
    </g>
    <g fill="#fff">
      <path d="M418 92l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" opacity=".9"/>
      <path d="M86 300l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity=".7"/>
    </g>
  </svg>
  <img class="me" src="img/alfonso.webp?v=2" width="800" height="800" alt="Profesor de Física y Química en el laboratorio, junto a una pizarra con fórmulas">
  <span class="chip c1">E = mc²</span>
  <span class="chip c2">F = m · a</span>
  <span class="chip c3">pH = −log [H<sub>3</sub>O<sup>+</sup>]</span>
</div>`;

/* ===================== portada ===================== */
function home(){
  const temas = COURSES.reduce((s,c)=>s+c.topics.length,0), docs = COURSES.reduce((s,c)=>s+nmat(c),0);
  app.innerHTML = `
  <section class="hero"><div class="wrap hgrid">
    <div>
      <h1>Física y Química <span>explicada fácil</span>, de 2º ESO a 2º Bachillerato</h1>
      <p class="lede">Vídeos, apuntes, problemas resueltos y exámenes, ordenados por curso y por tema.</p>
      ${sbox('hq')}
      <div class="stats"><div><b>+890</b>vídeos</div><div><b>${temas}</b>temas</div><div><b>${docs}</b>PDF</div></div>
    </div>
    ${DOODLE}
  </div></section>
  <section class="band"><div class="wrap">
    <div class="sh"><h2>Elige tu curso</h2><p>Cada curso tiene su color. Dentro, todos los temas tienen la misma estructura.</p></div>
    <div class="courses">${COURSES.map(c=>`<a class="cc" href="${cu(c)}" style="${sty(c.id)}">
      <div class="top"><span class="lv">${esc(LOOK[c.id].lv)}</span><span class="badge">${c.topics.length} temas</span></div>
      <span class="nm">${esc(c.full)}</span>
      <span class="nums"><span>${vids(c)} vídeos</span><span>${nmat(c)} PDF</span></span>
      <span class="go">Entrar →</span></a>`).join('')}</div>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
    <div class="prac"><div><h2>Practica con ejercicios</h2>
      <p>Elige curso, tema y dificultad, y resuelve problemas con datos siempre nuevos. Compruebas tu resultado al momento, con pista y resolución paso a paso.</p></div>
      <a class="pbtn" href="practica/">Empezar a practicar →</a></div>
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
    <div class="bks" data-w="portada-libros"><div class="bksh"><div><h2>Mis libros</h2><p>Problemas resueltos y prácticas de laboratorio, en papel.</p></div><a class="btn ghost" href="libros/">Ver todos →</a></div>
      <div class="bkrow">${BOOKS.map(b=>`<a class="bkmini" href="${b.url}" data-book="${b.id}"><img src="${b.img}" width="480" height="${b.h}"  alt="Portada de ${esc(b.t)}">${b.nuevo?'<span class="nv">Novedad</span>':''}<b>${esc(b.corto)}</b><small>Para el ${b.para}</small></a>`).join('')}</div></div>
  </div></section>
  <section class="band alt"><div class="wrap">
    <div class="sh"><h2>Qué encontrarás en cada tema</h2></div>
    <div class="how">
      <div><i style="background:#ffe1e4">▶</i><h3>Vídeos</h3><p>Las listas del canal, colocadas en su tema. Se ven aquí mismo.</p></div>
      <div><i style="background:#dbeafe">✎</i><h3>Apuntes y problemas</h3><p>Teoría, presentaciones, infografías y problemas, muchos resueltos paso a paso.</p></div>
      <div><i style="background:#fef3c7">★</i><h3>Exámenes y PAU</h3><p>Exámenes de otros cursos y preguntas de la PAU de la Comunitat Valenciana.</p></div>
    </div>
  </div></section>
  <section class="band alt2"><div class="wrap">
    <div class="sh"><h2>Cursos completos en vídeo</h2><p>Las listas del canal con todo el temario de cada curso, en orden. Suscríbete para enterarte cuando suba vídeos nuevos.</p><a class="ytb" href="https://www.youtube.com/@FisicayQuimicaConAlfonso?sub_confirmation=1" target="_blank" rel="noopener">▶ Suscríbete al canal</a></div>
    <div class="grid">${EXTRA.map(card).join('')}</div>
    <div class="afirec" data-w="portada-grabar"><h3>Con esto grabo mis vídeos</h3><p class="sub">Si quieres grabar tus propias clases, este es el material que uso yo:</p><div class="afig"><div><h3>Tableta gráfica Wacom Intuos M</h3><p>Para escribir y dibujar a mano en la pantalla, como en una pizarra.</p><a class="amz" href="https://www.amazon.es/dp/B09DSVJWH6?tag=alfonso0a9-21" target="_blank" rel="sponsored noopener">Ver en Amazon</a></div><div><h3>Micrófono USB Blue Yeti</h3><p>Se conecta al ordenador y mejora muchísimo la voz en las explicaciones.</p><a class="amz" href="https://www.amazon.es/dp/B002VA464S?tag=alfonso0a9-21" target="_blank" rel="sponsored noopener">Ver en Amazon</a></div><div><h3>Trípode para móvil con micrófono</h3><p>Sujeta el móvil firme para grabar en vídeo o a cámara lenta.</p><a class="amz" href="https://www.amazon.es/dp/B0G8XFDN4D?tag=alfonso0a9-21" target="_blank" rel="sponsored noopener">Ver en Amazon</a></div></div></div>
  </div></section>`;
  bindSearch('hq');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelector('.hero-art svg')?.pauseAnimations?.();
}

/* ===================== recomendados (Amazon Afiliados) =====================
   Cada producto: n (nombre), u (ASIN de amazon.es), x (frase), donde(c, ti, tab) → true si se muestra. */
const AFI_TAG = 'alfonso0a9-21';
const AFI = [
  {n:'Casio fx-991SP CW', u:'B0C43TZXK5', x:'Para los problemas, los exámenes y la PAU, la calculadora científica que recomiendo:',
   donde:(c,ti,tab)=>['1-bach','quimica-2-bach','fisica-2-bach'].includes(c.id) && (tab==='problemas'||tab==='examenes')},
];
const afiBox = (c,ti,tab) => AFI.filter(p=>p.donde(c,ti,tab)).map(p=>`<div class="afibox" data-w="tema-${esc(c.id)}"><p><span class="ey2">Para este tema te ayuda</span>${esc(p.x)} <b>${esc(p.n)}</b></p><a class="amz" href="https://www.amazon.es/dp/${p.u}?tag=${AFI_TAG}" target="_blank" rel="sponsored noopener">Ver en Amazon</a></div>`).join('');

/* ===================== curso y tema ===================== */
function course(c, ti){
  const t = ti!=null ? c.topics[ti] : null;
  const side = `<p>Temas de ${esc(c.name)}</p>` + c.topics.map((x,i)=>{const m=mats(c,i).length;
    return `<a href="${tu(c,i)}" class="${i===ti?'on':''}" ${i===ti?'aria-current="page"':''}><b>${i+1}</b><span>${esc(x.t)}<small>${vn(x.pl)} vídeos${m?` · ${m} PDF`:''}${x.revisar?' · <span class="rv">revisar</span>':''}</small></span></a>`}).join('');
  let body;
  if(!t){
    body = `<div class="thead"><h2>Temas del curso</h2></div>
      ${c.note?`<div class="warn">${esc(c.note)}</div>`:''}
      <table class="ov stack" style="margin:14px 0 30px"><thead><tr><th>Tema</th><th class="n">Vídeos</th><th class="n">PDF</th></tr></thead><tbody>
      ${c.topics.map((x,i)=>`<tr><td><a href="${tu(c,i)}">${i+1}. ${esc(x.t)}</a></td><td class="n">${vn(x.pl)}</td><td class="n">${mats(c,i).length||'—'}</td></tr>`).join('')}</tbody></table>
      ${(c.course||c.course2)?`<div class="thead"><h2>Curso completo en vídeo</h2></div><div class="grid big" style="margin-top:18px">${[c.course,c.course2].filter(Boolean).map(card).join('')}</div>`:''}`;
  } else {
    const M = mats(c,ti);
    if(tab==='videos' && !t.pl.length && M.length) tab = M[0].tipo;
    const list = M.filter(m=>m.tipo===tab);
    let inner;
    if(tab==='videos') inner = `<div class="grid ${t.pl.length===1?'solo':'big'}">${t.pl.map(card).join('')}</div>`;
    else if(list.length) inner = `<div class="docs">${list.map(m=>`<div class="doc ${m.tipo}"><span class="pdf">PDF</span>
        <div><div class="t">${esc(m.title)}</div><div class="s"><span class="code">${esc(m.code)}</span><span>${m.pages} ${plural(m.pages,'página','páginas')}</span><span>${size(m.kb)}</span></div></div>
        <a class="btn" href="${esc(m.url)}" target="_blank" rel="noopener">Abrir PDF</a></div>`).join('')}</div>`;
    else inner = `<div class="empty"><b>Todavía no hay ${esc(TABS.find(x=>x[0]===tab)[1].toLowerCase())} en este tema.</b><br>¡Pronto habrá más!</div>`;
    body = `<div class="thead"><h1>${ti+1}. ${esc(t.t)}</h1>
        ${t.d?`<p class="tintro">${esc(t.d)}</p>`:''}
        <div class="meta"><span class="code">${code(c,ti)}</span><span><b>${vn(t.pl)}</b> vídeos</span><span><b>${M.length}</b> PDF</span></div>
        ${t.revisar?'<div class="warn">Asignación provisional de vídeos: pendiente de revisar.</div>':''}
        ${t.sim?`<div class="simbox"><span class="ic" aria-hidden="true">⚗️</span><div><b>Laboratorio virtual</b><p>Simulación interactiva con retos autocorregibles.</p></div><div class="btns">${t.sim.map(([f,l])=>`<a class="btn" href="simulaciones/${f}.html">${esc(l)} →</a>`).join('')}</div></div>`:''}</div>
      <div class="tabs" role="tablist">${TABS.map(([key,n])=>{const q = key==='videos'?(t.pl.length?vn(t.pl):0):M.filter(m=>m.tipo===key).length;
        return `<button class="tab ${tab===key?'on':''}" data-tab="${key}" role="tab" aria-selected="${tab===key}">${n}<span>${q}</span></button>`}).join('')}</div>
      ${inner}
      ${BOOKS.filter(b=>b.temas.includes(t.s)).map(b=>`<div class="bkline" data-w="tema-libro" data-book="${b.id}"><p>¿Quieres practicar más? En mi libro <b>${esc(b.t)}</b> tienes ${esc(b.aviso)}.</p><div class="bkbtns"><a class="amz" href="https://www.amazon.es/dp/${b.asin}?tag=alfonso0a9-21" target="_blank" rel="sponsored noopener">Ver en Amazon</a><a class="btn ghost" href="${b.url}">Qué incluye</a></div></div>`).join('')}
      ${afiBox(c,ti,tab)}
      ${tab!=='videos'&&list.length?`<div class="cafebox"><p>¿Te ha servido este material? Todo es gratis. Puedes apoyar la web suscribiéndote al canal o invitándome a un café.</p><div class="btns"><a class="ytb" href="https://www.youtube.com/@FisicayQuimicaConAlfonso?sub_confirmation=1" target="_blank" rel="noopener">▶ Suscríbete</a><a class="cafe" href="https://buymeacoffee.com/ortegalorca" target="_blank" rel="noopener">☕ Invítame a un café</a></div></div>`:''}
      <div class="pn">${ti>0?`<a class="btn ghost" href="${tu(c,ti-1)}">← Tema ${ti}</a>`:'<span></span>'}${ti<c.topics.length-1?`<a class="btn" href="${tu(c,ti+1)}">Tema ${ti+2} →</a>`:''}</div>`;
  }
  app.innerHTML = `
  <section class="chead" style="${sty(c.id)}"><div class="wrap chg">
    <div><div class="crumb"><a href="/">Inicio</a> › <a href="${cu(c)}">${esc(c.full)}</a>${t?` › Tema ${ti+1}`:''}</div>${t?`<p class="ct"><span class="lv">${esc(LOOK[c.id].lv)}</span>${esc(LOOK[c.id].sub)}</p>`:`<h1><span class="lv">${esc(LOOK[c.id].lv)}</span>${esc(LOOK[c.id].sub)}</h1>`}</div>
    ${sbox('cq')}
  </div></section>
  <div class="wrap layout" style="${sty(c.id)}"><nav class="side" aria-label="Temas">${side}</nav><div>${body}</div></div>`;
  bindSearch('cq');
  const on = app.querySelector('.side a.on'); if(on && innerWidth<900) on.scrollIntoView({block:'nearest',inline:'center'});
}

/* ===================== navegación ===================== */
function route(){
  const [cid, sl] = location.pathname.split('/').filter(Boolean), c = COURSES.find(x=>x.id===cid);
  const ti = c && sl ? c.topics.findIndex(x=>x.s===sl) : -1;
  menus(c?c.id:null);
  document.getElementById('mob').classList.remove('on');
  if(!c) home(); else course(c, ti>=0 ? ti : null);
}
/* Enlaces antiguos del tipo /#quimica-2-bach/3 → nueva dirección */
{ const m = location.hash.match(/^#([a-z0-9-]+)(?:\/(\d+))?$/), c = m && COURSES.find(x=>x.id===m[1]);
  if(c){ const i = parseInt(m[2],10)-1; location.replace(i>=0 && i<c.topics.length ? tu(c,i) : cu(c)); } }
/* pestaña indicada en la dirección: /curso/tema/#apuntes */
const hashTab = () => { const h = location.hash.slice(1); return TABS.some(x=>x[0]===h) ? h : null; };
tab = hashTab() || 'videos';
document.addEventListener('click', e => {
  const p = e.target.closest('[data-play]');
  if(p){ p.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(p.dataset.play)}&autoplay=1&rel=0" title="Reproductor de YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; return; }
  const go = e.target.closest('[data-go]');
  if(go){ const u = new URL(go.href); if(u.pathname===location.pathname){ e.preventDefault(); tab=go.dataset.go; history.replaceState(null,'',location.pathname+'#'+tab); route(); scrollTo(0,0);} return; }
  const tb = e.target.closest('[data-tab]');
  if(tb){ tab = tb.dataset.tab; history.replaceState(null,'',location.pathname+(tab==='videos'?'':'#'+tab)); const y = scrollY; route(); scrollTo(0,y); return; }
  const b = e.target.closest('.ddb');
  if(b){ const w = b.parentElement, was = w.classList.contains('open'); document.querySelectorAll('.ddw.open').forEach(d=>d.classList.remove('open')); if(!was) w.classList.add('open'); return; }
  if(!e.target.closest('.ddw')) document.querySelectorAll('.ddw.open').forEach(d=>d.classList.remove('open'));
  if(!e.target.closest('.sbox')) document.querySelectorAll('.sres.on').forEach(r=>r.classList.remove('on'));
});
document.addEventListener('keydown', e => { if(e.key==='Escape'){ document.querySelectorAll('.ddw.open').forEach(d=>d.classList.remove('open')); document.querySelectorAll('.sres.on').forEach(r=>r.classList.remove('on')); }});
document.getElementById('mobb').addEventListener('click', e => { const m = document.getElementById('mob'); m.classList.toggle('on'); e.currentTarget.setAttribute('aria-expanded', m.classList.contains('on')); });
addEventListener('hashchange', () => { const h = hashTab(); if(h){ tab = h; route(); } });
route();
}
