/* ENLACES INTERNOS: qué práctica, simulación, ejercicio y tema se relacionan entre sí.
   Lo usa tools/generar-paginas.mjs. Un tema se escribe curso+número: e2, e3, e4 (ESO), b1 (1.º Bach), q2 (Química 2.º), f2 (Física 2.º).
   Ejemplo: 'b1.7' = 1.º de Bachillerato, tema 7. El primero de cada lista es el principal. */
export const CURSO = { e2: '2-eso', e3: '3-eso', e4: '4-eso', b1: '1-bach', q2: 'quimica-2-bach', f2: 'fisica-2-bach' };
export const NOMBRE = { e2: '2.º ESO', e3: '3.º ESO', e4: '4.º ESO', b1: '1.º Bachillerato', q2: 'Química 2.º Bachillerato', f2: 'Física 2.º Bachillerato' };
const lista = (s) => Object.fromEntries(s.trim().split('\n').map((l) => { const [k, v] = l.split(':'); return [k.trim(), v.trim().split(/\s+/)]; }));
const rangos = (s) => { const o = {}; for (const [k, v] of Object.entries(lista(s))) { const [p, r] = k.split('-'); const [a, b = a] = r.split('a'); for (let i = +a; i <= +b; i++) o[`${p}-${String(i).padStart(2, '0')}`] = v; } return o; };

/* prácticas del libro (/lab/): «Q2-11a16» son las prácticas Q2-11 a Q2-16 */
export const LAB = rangos(`
F1-01a03: e4.1 b1.7
F1-04a06: b1.7
F1-07: b1.7 e4.3
F1-08: e4.2 b1.8
F1-09a10: e4.2
F1-11: b1.8 e4.2
F1-12: b1.8 e4.2
F1-13: b1.8
F1-14a17: b1.8
F1-18: b1.8 e4.3
F1-19a21: b1.9 e4.5
F1-22: b1.9 e4.5
F1-23a24: e4.6
F1-25: e4.6 e2.4
F2-01: f2.1 e4.3
F2-02: f2.1
F2-03a04: f2.2
F2-05a10: f2.3
F2-11a17: f2.4
F2-18a23: f2.5
F2-24: f2.7 q2.1
F2-25a26: f2.7
F2-27: f2.8
Q1-01: e3.1 e2.1
Q1-02a03: e3.7
Q1-04: b1.1 e3.9
Q1-05: b1.2 b1.1
Q1-06: b1.2
Q1-07: b1.1
Q1-08: e3.8 q2.2
Q1-09: q2.1 e3.5
Q1-10a11: b1.3 e3.3
Q1-12a13: b1.3
Q1-14: b1.4 e4.8
Q1-15: b1.4
Q1-16: b1.4 e3.7
Q1-17a18: b1.4
Q1-19a21: b1.5
Q1-22: q2.6
Q1-23: b1.5 e4.8
Q1-24: e3.9 b1.5
Q1-25: e3.7 b1.4
Q1-26a27: q2.8
Q1-28: q2.8 b1.11
Q1-29: q2.8
Q2-01: q2.1 b1.6
Q2-02a03: q2.2
Q2-04a05: e4.6 q2.3
Q2-06a10: q2.3 b1.10
Q2-11a16: q2.4
Q2-17: q2.5 b1.5
Q2-18a21: q2.5
Q2-22a31: q2.6
Q2-32a38: q2.7
Q2-39a47: q2.8
Q2-48: q2.6 q2.8
Q2-49: q2.8
Q2-50a51: q2.7
`);

/* simulaciones (/simulaciones/) */
export const SIM = lista(`
disoluciones: b1.4 e4.8 e3.7
estequiometria: b1.5 e4.8
termoquimica: q2.3 b1.10
cinetica: q2.4
equilibrio: q2.5
solubilidad: q2.5
acidobase: q2.6
redox: q2.7
fotoelectrico: f2.7 b1.6
oersted: f2.3
selector: f2.3
cern: f2.3 f2.6
`);

/* generador de ejercicios (/practica/#curso-tema) */
export const PRAC = lista(`
2eso-mat: e2.1
3eso-gas: e3.3
3eso-dis: e3.7
3eso-mol: e3.9
4eso-cin: e4.1
4eso-din: e4.2
4eso-ene: e4.5
4eso-est: e4.8
1bach-tiro: b1.7
1bach-din: b1.8
1bach-est: b1.5
1bach-dis: b1.4
f2b-grav: f2.1
f2b-elec: f2.2
f2b-mas: f2.4
f2b-ondas: f2.4
f2b-cuan: f2.7
q2b-termo: q2.3
q2b-eq: q2.5
q2b-ab: q2.6
q2b-redox: q2.7
`);

/* temas que tratan lo mismo en otros cursos, o que se apoyan entre sí */
const FAMILIAS = `
e2.1 e3.1
e2.2 e3.2
e2.3 e3.3 b1.3
e2.5 e3.4 b1.6 q2.1
e3.5 q2.1
e3.6 e4.7 b1.11
e3.7 e4.8 b1.4
e3.8 q2.2
e3.9 e4.8 b1.5
e2.4 e4.6
b1.10 q2.3
e2.6 e4.1 b1.7
e2.6 e4.2 b1.8
e4.3 f2.1
e4.5 b1.9
b1.11 q2.8
b1.1 b1.2
b1.1 e4.8
b1.4 b1.5
b1.8 b1.9
b1.6 f2.7
b1.10 e4.6
q2.1 q2.2
q2.2 q2.8
q2.3 q2.4
q2.4 q2.5
q2.5 q2.6
q2.6 q2.7
e4.2 e4.4
e3.1 e4.4
f2.1 f2.2
f2.2 f2.3
f2.4 f2.5
f2.6 f2.8
f2.7 f2.8
f2.7 q2.1
b1.9 f2.1
`.trim().split('\n').map((l) => l.split(' '));
export const AFINES = (ref) => [...new Set(FAMILIAS.filter((f) => f.includes(ref)).flat())].filter((r) => r !== ref);
