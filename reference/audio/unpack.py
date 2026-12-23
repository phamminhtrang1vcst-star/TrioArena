from pathlib import Path
import hashlib,zipfile,io,json
root=Path(__file__).resolve().parent
data=b''.join((root/f'part{i:02}').read_bytes() for i in range(31))
if hashlib.sha256(data).hexdigest()!='b47e845fc116bf9990d01d32ccd752116476058e9d047195e14af12132c49f6b':
    raise SystemExit('Kho không khớp. Tải lại đủ part00 đến part30.')
out=root/'library'
with zipfile.ZipFile(io.BytesIO(data)) as z:
    z.extractall(out)
rows=json.loads((out/'catalog.json').read_text(encoding='utf8'))
if len(rows)!=2581 or not all((out/r['path']).is_file() for r in rows):
    raise SystemExit('Thiếu mẫu')
print((out/'index.html').as_uri())
