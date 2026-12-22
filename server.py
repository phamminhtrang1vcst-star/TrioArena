import asyncio, os, secrets, re
from aiohttp import web, WSMsgType
from pathlib import Path
base=Path(__file__).resolve().parent
rooms={}
async def files(r):
    name=r.path.lstrip('/') or 'index.html'
    if not re.fullmatch(r'index\.html|(?:game|sounds)\.js|assets/[0-9]+\.(?:webp|png)',name):raise web.HTTPNotFound()
    if name=='index.html' and 'relay' not in r.query:raise web.HTTPFound('/?relay')
    return web.FileResponse(base/name)
async def battle(r):
    code=r.match_info['code']
    ws=web.WebSocketResponse(max_msg_size=65536,heartbeat=15)
    await ws.prepare(r)
    if code=='new':
        if len(rooms)>=300:return ws
        code=str(100000+secrets.randbelow(900000))
        while code in rooms:code=str(100000+secrets.randbelow(900000))
        group=rooms[code]=[ws]
        await ws.send_json(dict(code=code))
    else:
        group=rooms.get(code)
        if not group or len(group)!=1:return ws
        group.append(ws)
        for sock in group:await sock.send_json(dict(go=True))
    try:
        while True:
            msg=await ws.receive(timeout=310 if len(group)==1 else 30)
            if msg.type!=WSMsgType.TEXT:break
            if len(group)==2:await group[1-group.index(ws)].send_str(msg.data)
    except (TimeoutError,ConnectionError):pass
    finally:
        if rooms.get(code) is group:rooms.pop(code)
        await asyncio.gather(*(s.close() for s in group),return_exceptions=True)
    return ws
app=web.Application()
app.router.add_get('/battle/{code}',battle)
app.router.add_get('/{file:.*}',files)
web.run_app(app,host='0.0.0.0',port=int(os.environ.get('PORT',8089)))
