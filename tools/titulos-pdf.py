#!/usr/bin/env python3
"""Pone como título interno de cada PDF (el que muestra Google) el del catálogo.
Solo cambia los que no tienen título o tienen uno genérico. Guarda de forma incremental: el contenido no se toca.
Uso (desde la raíz):  python3 tools/titulos-pdf.py catalogo.json     {url: [título, curso]}"""
import sys, json, re, os, pymupdf as fitz
MALO = re.compile(r'microsoft|\.docx?\b|\.pptx?\b|untitled|sin t[ií]tulo|document|presentaci[oó]n( de powerpoint)?$', re.I)
cat = json.load(open(sys.argv[1], encoding='utf8')); n = 0; fallo = []
for url, (t, curso) in cat.items():
    try:
        d = fitz.open(url); md = d.metadata or {}; a = (md.get('title') or '').strip()
        if a and not MALO.search(a): continue
        md['title'] = t if curso.lower() in t.lower() else f'{t} · {curso}'
        md['author'] = md.get('author') or ''
        d.set_metadata({k: md.get(k) for k in ('title', 'author', 'subject', 'keywords', 'creator', 'producer', 'creationDate', 'modDate')})
        if d.can_save_incrementally(): d.saveIncr()
        else: d.save(url + '.tmp'); d.close(); os.replace(url + '.tmp', url)
        n += 1
    except Exception as e: fallo.append((url, str(e)))
print('titulados', n, 'fallos', fallo)
