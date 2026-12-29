#!/usr/bin/env python3
"""Añade al final de los PDF de un tema un recuadro con enlace a la web.
- PDF normales: enlace a la página del libro del tema EN LA WEB (nunca a Amazon con código de afiliado:
  Amazon no permite enlaces de afiliado dentro de documentos).
- PDF con el nombre o el logotipo de un instituto: solo enlace a la página del tema, sin publicidad.
Se puede ejecutar varias veces: salta los que ya lo llevan. Requiere: pip install pymupdf
Uso: python3 tools/aviso-pdf.py [--probar CARPETA]   (después: node tools/generar-paginas.mjs)"""
import re, os, sys, io
import pymupdf as F
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
W = 'https://lapizarradealfonso.com/'
PAU = ('libro-pau-quimica-cv-1/', '¿Quieres practicar más?', 'Domina la PAU de Química. Comunitat Valenciana · Vol. 1', 'Las preguntas de la PAU de 2010 a 2026, resueltas paso a paso.', 'img/libro-pau-quimica-cv-1-azul.webp')
TER = ('libro-termoquimica/', '¿Quieres practicar más?', 'Domina la termoquímica', '532 problemas resueltos paso a paso, de menor a mayor dificultad.', 'img/libro-termoquimica-azul.webp')
TEMAS = {'quimica-2-bach/1': PAU, 'quimica-2-bach/2': PAU, 'quimica-2-bach/3': TER, 'quimica-2-bach/4': PAU, 'quimica-2-bach/5': PAU, 'quimica-2-bach/9': PAU, '1-bach/10': TER}
MAX = 2_500_000  # los escaneados muy pesados no se tocan, para no hinchar el repositorio
AZ, OS, CL = (0, .42, .72), (.1, .13, .25), (.95, .97, 1)

def centro(d):
    for p in d:
        if re.search(r'(?i:miralcamp)|\bI\. ?E\. ?S\.|\bIES\s', p.get_text()): return True
        if re.search(r'DEPARTAMENTO DE F', p.get_text()): return True
    return False

def hueco(p, alto):
    """Banda en blanco tras el contenido (debajo solo puede haber el pie de página)."""
    if p.rotation: return None
    x = p.get_pixmap(dpi=72, colorspace=F.csGRAY, alpha=False); w = x.width; s = x.samples
    ok = [min(s[y*x.stride:y*x.stride+w]) > 243 for y in range(x.height)]
    fin = x.height; mejor = None; i = 0
    while i < x.height:
        if ok[i]:
            j = i
            while j < x.height and ok[j]: j += 1
            b = min(j, x.height-28)
            if b-i >= alto+22 and not any(not v for v in ok[j:x.height-75]): mejor = i+14
            i = j
        else: i += 1
    return mejor

def poner(d, url, t1, t2, t3, img):
    p = d[-1]; k = max(1, p.rect.width/595*.85); H = 62*k; y = hueco(p, H)
    if y is None:
        r = d[-1].rect; p = d.new_page(width=r.width, height=r.height); y = 50
    y += p.rect.y0; a = p.rect.width; m = min(50, a*.09); R = F.Rect(m, y, a-m, y+H)
    p.draw_rect(R, color=AZ, fill=CL, width=.8*k, radius=.08)
    x = R.x0+12*k
    if img:
        from PIL import Image
        im = Image.open(img).convert('RGB'); im.thumbnail((130, 190)); b = io.BytesIO(); im.save(b, 'JPEG', quality=82)
        w = 50*k*im.width/im.height; p.insert_image(F.Rect(x, y+6*k, x+w, y+56*k), stream=b.getvalue()); x += w+10*k
    an = R.x1-10*k-x
    def tx(yy, s, f, z, c):
        z = min(z*k, z*an/F.get_text_length(s, f, z)); p.insert_text((x, y+yy*k), s, fontname=f, fontsize=z, color=c)
    tx(15, t1, 'hebo', 10, AZ); tx(28, t2, 'hebo', 9.5, OS); tx(40, t3, 'helv', 9, OS)
    tx(53, url.replace('https://', '').rstrip('/'), 'helv', 9, AZ)
    p.insert_link({'kind': F.LINK_URI, 'from': R, 'uri': url})

def main():
    pr = sys.argv[2] if len(sys.argv) > 2 and sys.argv[1] == '--probar' else None
    a = open('assets/app.js', encoding='utf8', newline='').read(); hechos = set(); n = {}
    for t, L in TEMAS.items():
        i = a.index("'"+t+"':["); j = a.find("\n  '", i+5); blo = a[i:j if j > 0 else len(a)]
        carp, num = t.rsplit('/', 1)
        slug = next(x for x in os.listdir(carp) if x.startswith(f'tema-{num}-'))
        for u in dict.fromkeys(re.findall(r'url:"(materiales/[^"]+\.pdf)"', blo)):
            if u in hechos: continue
            hechos.add(u); tam = os.path.getsize(u)
            if tam > MAX: n['pesado'] = n.get('pesado', 0)+1; continue
            d = F.open(u)
            if any('lapizarradealfonso.com' in (l.get('uri') or '') for l in d[-1].get_links()): n['ya'] = n.get('ya', 0)+1; continue
            if d.is_encrypted or d.needs_pass: n['cifrado'] = n.get('cifrado', 0)+1; continue
            c = centro(d); k0 = d.page_count
            if c: poner(d, W+t.rsplit('/', 1)[0]+'/'+slug+'/', 'Más material de este tema', 'Vídeos, apuntes, problemas y exámenes en La Pizarra de Alfonso', 'Gratis, ordenado por curso y tema.', None)
            else: poner(d, W+L[0], *L[1:])
            o = os.path.join(pr, os.path.basename(u)) if pr else u+'.tmp'
            pg = d.page_count; d.save(o, garbage=1, deflate=True); d.close()
            if not pr:
                os.replace(o, u)
                a = re.sub(r'(url:"'+re.escape(u)+r'",pages:)\d+,kb:\d+', rf'\g<1>{pg},kb:{round(os.path.getsize(u)/1024)}', a)
            q = ('centro' if c else 'libro')+(' +pág' if pg > k0 else ''); n[q] = n.get(q, 0)+1
    if not pr: open('assets/app.js', 'w', encoding='utf8', newline='').write(a)
    print(n)
main()
