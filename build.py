import base64,pathlib as p,json
P=p.Path
import os
os.chdir(P(__file__).resolve().parent)
P('dist').mkdir(exist_ok=True)
n=P('vendor')
files=['@fontsource/jersey-10','@fontsource/press-start-2p','@fontsource-variable/space-grotesk','@fontsource/ibm-plex-mono']
def makefont(i,f):
 a=next((n/f/'files').glob('*-latin-'+('wght' if 'variable' in f else '400')+'-normal.woff2'))
 return '@font-face{font-family:f%d;src:url(data:font/woff2;base64,%s)}'%(i,base64.b64encode(a.read_bytes()).decode())
ic={i:(n/'lucide-static/icons'/f'{i}.svg').read_text().split('<svg')[-1].split('>',1)[1].split('</svg>')[0] for i in 'gamepad-2 book-open trophy timer volume-2 volume-x maximize minimize play pause arrow-left x check circle-help rotate-ccw download zap target star keyboard lightbulb chevron-right menu book-marked clock-3 flag refresh-cw skip-forward list-checks pencil ruler eye'.split()}
s='<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Pixel Rush · Computer Graphics</title><style>'+''.join(makefont(i,f) for i,f in enumerate(files))+P('style.css').read_text()+'</style><body><div id="app"></div><dialog id="modal"></dialog><script data-pixel>'+(n/'three/build/three.min.js').read_text().replace('</script>','<\\/script>')+'</script><script data-pixel>const icons='+json.dumps(ic)+';\n'+'\n'.join(P(f+'.js').read_text() for f in ['content','art','labs','game'])+'</script></body></html>'

license_paths = [P('LICENSE')] + [n/f/'LICENSE' for f in files+['three','lucide-static']]
P('dist/licenses.txt').write_text('\n'.join(path.read_text() for path in license_paths))


P('dist/index.html').write_text(s.replace('</body>','<script data-pixel type="text/plain">'+P('dist/licenses.txt').read_text()+'</script></body>'))
