import hashlib, sys
pf, tf = sys.argv[1], sys.argv[2]
P = open(pf, encoding='utf-8').read().replace('\r\n', '\n').split('\n')
src = open(tf, 'rb').read()
h = lambda b: hashlib.sha256(b).hexdigest()
top = P.index('@@OLD@@') if '@@OLD@@' in P else len(P)
hd = dict(l.strip().split('=', 1) for l in P[:top] if '=' in l)
if h(src) != hd['base']:
    sys.exit('index.html is not the version this patch was made for')
s = src.decode('utf-8')
i, n = top, 0
while i < len(P):
    if P[i] != '@@OLD@@':
        i += 1
        continue
    j = P.index('@@NEW@@', i)
    k = P.index('@@END@@', j)
    old = '\n'.join(P[i + 1:j])
    new = '\n'.join(P[j + 1:k])
    c = s.count(old)
    if c != 1:
        sys.exit(f'block {n + 1}: old text found {c} times')
    s = s.replace(old, new)
    n += 1
    i = k + 1
out = s.encode('utf-8')
if h(out) != hd['result']:
    sys.exit('result hash mismatch; nothing was changed')
open(tf, 'wb').write(out)
print(f'applied {n} blocks')
