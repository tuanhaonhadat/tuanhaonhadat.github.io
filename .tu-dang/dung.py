# Dung trang web cong khai (trangchu, danh sach nha, cong cu, bang gia dat, tin tuc...) vao kho GitHub.
# Chay: python .tu-dang/dung.py <thu muc kho>. Danh sach can lay tu can.json (dang.py tu ghi), khong sua tay.
import sys,json,pathlib,re,html,hashlib,shutil
K=pathlib.Path(sys.argv[1]);W=pathlib.Path(__file__).parent/'web';G='https://tuanhaonhadat.github.io';NGAY='2026-12-31'
SDT='0899507868';SO='0899 507 868';ZL='https://zalo.me/'+SDT
QUAN={'tanbinh':'Tân Bình','quan11':'Quận 11','tanphu':'Tân Phú','quan6':'Quận 6','binhtan':'Bình Tân','binhthanh':'Bình Thạnh'}
LOAI={'nhapho':('Nhà phố bán','Bán nhà phố','bán','Nhà phố'),'canho':('Căn hộ bán','Bán căn hộ','bán','Căn hộ'),'nhaphochothue':('Nhà phố cho thuê','Cho thuê nhà phố','cho thuê','Nhà phố'),'canhochothue':('Căn hộ cho thuê','Cho thuê căn hộ','cho thuê','Căn hộ')}
DL=json.loads((pathlib.Path(__file__).parent/'can.json').read_text(encoding='utf8'));NHA=sorted(DL['can'],key=lambda n:(bool(n['h']),n['ngay'],n['k']),reverse=True) # can.json do dang.py ghi
QT=json.loads(f.read_text(encoding='utf8'))['diem'] if (f:=pathlib.Path(__file__).parent/'quan-tam.json').exists() else {} # {k: diem khach quan tam 0-100}, do dang.py ghi
for a,b in DL['quan'].items(): QUAN.setdefault(a,b)
CHINH=list(QUAN)[:6]
v=lambda f:'/web/'+f+'?v='+hashlib.md5((K/'web'/f).read_bytes().replace(b'\r\n',b'\n')).hexdigest()[:8]
e=html.escape
hoa1=lambda t:t[:1].upper()+t[1:]
LOGO='<svg viewBox="0 0 34 34" fill="none" aria-hidden="true"><path d="M3 16 17 4l14 12" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 17v13M25 17v13M9 23.5h16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>'
CC=[('thamdinh','Thẩm định giá','Ước tính giá nhà theo khu vực, diện tích, số tầng và đường trước nhà.'),('tinhvay','Tính lãi vay','Mỗi tháng trả bao nhiêu, cả lúc ưu đãi lẫn sau ưu đãi.'),('muanhaphuhop','Mua nhà phù hợp','Từ tiền đang có và thu nhập, biết nên tìm nhà giá nào.'),('thuephi','Thuế, phí mua nhà','Trước bạ, công chứng, thuế thu nhập cá nhân.'),('laisuat','Bảng lãi suất','Lãi vay mua nhà các ngân hàng tháng 12/2026.'),('toado','Chuyển tọa độ VN-2000','Từ tọa độ trên sổ ra vị trí trên Google Maps.')]
MENU=[('Nhà bán','/nhapho/',[('Tất cả nhà phố bán','/nhapho/')]+[('Nhà phố '+QUAN[q],f'/nhapho/{q}/') for q in CHINH]+[('Căn hộ bán','/canho/')]),('Cho thuê','/nhaphochothue/',[('Tất cả nhà cho thuê','/nhaphochothue/')]+[('Nhà thuê '+QUAN[q],f'/nhaphochothue/{q}/') for q in CHINH]+[('Căn hộ cho thuê','/canhochothue/')]),('Bảng giá đất','/banggiadat/',[]),('Công cụ','/congcu/',[(b,f'/congcu/{a}/') for a,b,_ in CC]),('Tin tức','/tintuc/',[]),('Giới thiệu','/gioithieu/',[]),('Liên hệ','/lienhe/',[])]
def dau(dg):
    li=''
    for t,u,c in MENU:
        cur=' aria-current="page"' if dg.startswith(u) or (u=='/nhapho/' and dg.startswith('/canho/')) or (u=='/nhaphochothue/' and dg.startswith('/canhochothue/')) else ''
        li+=f'<li{" class=con" if c else ""}><a href="{u}"{cur}>{t}</a>'+('<ul>'+''.join(f'<li><a href="{b}">{a}</a></li>' for a,b in c)+'</ul>' if c else '')+'</li>'
    return f'<header class="dau k"><a class="ten" href="/trangchu/">{LOGO}Tuấn Hào Nhà Đất</a><button id="momenu" type="button" aria-label="Mở menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button><nav aria-label="Menu chính"><ul class="muc">{li}</ul></nav></header>'
def chan(noi=True):
    ul=lambda d:'<ul>'+''.join(f'<li><a href="{b}">{a}</a></li>' for a,b in d)+'</ul>'
    return f'''<footer class="chan k"><a class="ten" href="/trangchu/">{LOGO}Tuấn Hào Nhà Đất</a><div class="cot"><div><h3>Mua bán, cho thuê nhà TP.HCM</h3><p>Khu vực Tân Bình, Quận 11, Tân Phú, Quận 6, Bình Tân, Bình Thạnh.</p><ul><li><a href="tel:{SDT}">Điện thoại: {SO}</a></li><li><a href="{ZL}">Zalo: {SO}</a></li><li><a href="https://www.tiktok.com/@tuanhaonhadat">TikTok: @tuanhaonhadat</a></li></ul></div><div><h3>Nhà đất</h3>{ul([(LOAI[k][0],f'/{k}/') for k in LOAI])}</div><div><h3>Trang</h3>{ul([('Trang chủ','/trangchu/'),('Giới thiệu','/gioithieu/'),('Tin tức','/tintuc/'),('Bảng giá đất','/banggiadat/'),('Liên hệ','/lienhe/')])}</div><div><h3>Công cụ</h3>{ul([(b,f'/congcu/{a}/') for a,b,_ in CC])}</div></div><p class="cuoi">© 2026 Tuấn Hào Nhà Đất</p></footer>'''+(f'<div class="noi2"><a href="tel:{SDT}" aria-label="Gọi {SO}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></svg></a><a href="{ZL}" aria-label="Nhắn Zalo {SO}">Zalo</a></div>' if noi else '')
FONT='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&display=swap">'
MAP=[]
AI={"@type":"RealEstateAgent","@id":G+"/trangchu/#toi","name":"Tuấn Hào Nhà Đất","url":G+"/trangchu/","telephone":"+84899507868","image":G+"/hinh/tuan-hao-nha-dat.jpg","areaServed":["Tân Bình","Quận 11","Tân Phú","Quận 6","Bình Tân","Bình Thạnh"],"sameAs":["https://www.tiktok.com/@tuanhaonhadat"]}
# Cac trang nay sua tay thang tren GitHub: bo dung khong ghi de, chi dua vao sitemap
TAY=('/congcu/','/banggiadat/','/tintuc/','/gioithieu/','/lienhe/')
def trang(dg,td,mt,than,js=(),ld=None,an=False,anh='/hinh/bia-san-thuong.jpg',loai='website',sua=None,day='',cuoi=True,css=()):
    if dg.startswith(TAY) and (K/dg.strip('/')/'index.html').exists():
        if sys.argv[2:]==['menu']: # chi khi doi menu: thay dung khuc dau trang
            p=K/dg.strip('/')/'index.html';c=p.read_bytes().decode('utf8');m,n=re.subn(r'<header class="dau k">.*?</header>',lambda _:dau(dg),c,flags=re.S);assert n==1,dg;p.write_bytes(m.encode('utf8'))
        if not an: MAP.append((dg,sua or NGAY))
        return
    d=K/dg.strip('/');d.mkdir(parents=True,exist_ok=True);u=G+dg
    lds=[{"@context":"https://schema.org",**x} for x in (ld or [])]
    vt=[('Trang chủ','/trangchu/')]+DUONG.get(dg,[])
    if len(vt)>1: lds.append({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":a,"item":G+b} for i,(a,b) in enumerate(vt)]})
    s=f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(td)}</title><meta name="description" content="{e(mt)}">{'<meta name="robots" content="noindex,follow">' if an else ''}
<link rel="canonical" href="{u}"><meta property="og:url" content="{u}"><meta property="og:type" content="{loai}"><meta property="og:locale" content="vi_VN"><meta property="og:site_name" content="Tuấn Hào Nhà Đất"><meta property="og:title" content="{e(td)}"><meta property="og:description" content="{e(mt)}"><meta property="og:image" content="{G+anh}">
<link rel="icon" href="/web/bieu-tuong.svg" type="image/svg+xml">{FONT}<link rel="stylesheet" href="{v('giao-dien.css')}">{''.join(f'<link rel="stylesheet" href="{v(c)}">' for c in css)}
{''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in lds)}</head><body class="w">
{dau(dg)}
<main>{than}</main>
{chan(cuoi)}{day}
{''.join(f'<script src="{v(j)}" defer></script>' for j in ('chung.js','do.js')+tuple(js))}</body></html>
'''
    (d/'index.html').write_text(s,encoding='utf8',newline='\n')
    if not an: MAP.append((dg,sua or NGAY))
DUONG={}
def vt(dg,*d): DUONG[dg]=list(d);return '<nav class="duong k" aria-label="Vị trí trang"><a href="/trangchu/">Trang chủ</a> / '+' / '.join(f'<a href="{b}">{a}</a>' if b!=dg else a for a,b in d)+'</nav>'
def the(n):
    u=f"/{n['loai']}/{n['quan']}/{n['slug']}/";h=(n.get('h') or [None])[0]
    o=f'<img src="{u}hinh/{h["f"]}" width="{h["w"]}" height="{h["h"]}" loading="lazy" alt="{e(h.get("alt") or n["ten"])}">' if h else '<div class="kh">Chưa có hình</div>'
    return f'''<a class="can" href="{u}" data-k="{n['k']}" data-quan="{n['quan']}" data-gia="{n['ty']}"><div class="h">{o}<div class="the"><span>Đang {LOAI[n['loai']][2]}</span>{'<span class="d">Nhiều người quan tâm</span>' if QT.get(n['k'],0)>=60 else '<span class="d">Hot</span>' if n['hot']>0 else ''}<span>{e(n['nhan'])}</span></div></div><div><h3>{e(n['ten'])}</h3><span class="nho">{e(n['noi'])}</span><span class="gia">{n['gia']}</span><span class="chip">{''.join(f'<span>{c}</span>' for c in chip(n))}</span><span class="bt" style="margin-top:auto">Xem nhà</span></div></a>'''
def chip(n): return [t for t in (n['dt'] and n['dt']+' m²',n['tang'] and f"{n['tang']} tầng",n['pn'] and f"{n['pn']} phòng ngủ") if t]
GIA=[('0-4','Dưới 4 tỷ'),('4-6','4 đến 6 tỷ'),('6-8','6 đến 8 tỷ'),('8-10','8 đến 10 tỷ'),('10-15','10 đến 15 tỷ'),('15-9999','Trên 15 tỷ')]
THUE=[('0-10','Dưới 10 triệu'),('10-20','10 đến 20 triệu'),('20-40','20 đến 40 triệu'),('40-9999','Trên 40 triệu')]
op=lambda d,t:f'<option value="">{t}</option>'+''.join(f'<option value="{a}">{b}</option>' for a,b in d)
# ---- danh sach nha
def danhsach(l,q=None):
    ten,ban,kieu,vat=LOAI[l];dg=f'/{l}/'+(q+'/' if q else '');nq=QUAN[q] if q else 'TP.HCM';ds=[n for n in NHA if n['loai']==l and (not q or n['quan']==q)]
    h=f'{ban} {nq}'+(', TP.HCM' if q else '');mua='tìm nhà' if kieu=='bán' else 'tìm nhà thuê'
    b=vt(dg,(ten,f'/{l}/'),*([(QUAN[q],dg)] if q else []))
    lt=THUE if kieu=='cho thuê' else GIA
    quans=[(x,QUAN[x]) for x in QUAN]
    than=b+f'<section class="k"><h1>{h}</h1>'
    if ds:
        than+=f'''<p class="nho">Gọi {SO} để hẹn xem nhà.</p><form id="loc" class="day" style="margin:20px 0 26px">{'' if q else '<select name="quan" aria-label="Khu vực" style="width:210px">'+op(quans,'Tất cả khu vực')+'</select>'}<select name="gia" aria-label="Khoảng giá" style="width:210px">{op(lt,'Tất cả mức giá')}</select><b id="dem" style="align-self:center"></b></form><div class="luoi">{''.join(map(the,ds))}</div>'''
    gui=f'<p>Bạn cho biết khu vực và mức giá, Tuấn Hào tìm căn phù hợp và gửi qua Zalo.</p><div class="day"><a class="bt d" href="{ZL}">Nhắn Zalo {mua}</a><a class="bt t" href="tel:{SDT}">Gọi {SO}</a></div>'
    than+=f'''<div class="trong" id="khongco"{' hidden' if ds else ''}><h2>{'Chưa có căn khớp bộ lọc' if ds else f'Chưa đăng {vat.lower()} {kieu} nào ở {nq}'}</h2>{gui}</div></section>'''
    if ds: than+=f'<section class="phan k"><div class="trong"><h2>Chưa thấy căn ưng ý?</h2>{gui}</div></section>'
    else: than+=f'<section class="phan k"><h2>Bạn có {vat.lower()} muốn {kieu}?</h2><p>Ký gửi để Tuấn Hào chụp hình, đăng tin và dẫn khách.</p><a class="bt" href="/lienhe/#{"kygui" if kieu=="bán" else "chothue"}">Ký gửi nhà</a></section>'
    ld=[{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"url":f"{G}/{n['loai']}/{n['quan']}/{n['slug']}/"} for i,n in enumerate(ds)]}] if ds else None
    trang(dg,f'{h} | Tuấn Hào Nhà Đất',f'{ten} tại {("quận " if q and not nq.startswith("Quận") else "")+nq}. Gọi hoặc Zalo {SO} để hẹn xem nhà.',than,ld=ld,an=not ds,sua=max([n['sua'] for n in ds],default=None))
for l in LOAI:
    danhsach(l);danhsach(l,'tanbinh')
    for q in (QUAN if l.startswith('nhapho') else sorted(DL['quan'])):
        if q!='tanbinh' and (l.startswith('nhapho') and q in CHINH or [l,q] in DL['coDs']): danhsach(l,q)
# ---- bai viet
exec((W/'bai-viet.py').read_text(encoding='utf8'))
def tin(b): return f'''<a class="tin" href="/tintuc/{b['slug']}/"><span class="anhso{' d' if b['do'] else ''}" aria-hidden="true"><b>{b['so']}</b><span>{b['so2']}</span></span><span><h3>{b['ten']}</h3><span class="nho">31/12/2026</span><p class="nho">{b['mota']}</p></span></a>'''
b=vt('/tintuc/',('Tin tức','/tintuc/'))
trang('/tintuc/','Tin tức nhà đất TP.HCM: giá đất, thuế phí, vay mua nhà | Tuấn Hào Nhà Đất','Bài viết ngắn, có nguồn, về bảng giá đất, thuế phí và lãi suất vay khi mua bán nhà ở TP.HCM.',b+'<section class="k" style="padding-bottom:84px"><h1>Tin tức nhà đất</h1><p class="nho" style="margin-bottom:30px">Bài ngắn, có dẫn nguồn, cho người đang mua hoặc bán nhà.</p>'+''.join(map(tin,BAI))+'</section>')
for x in BAI:
    dg=f"/tintuc/{x['slug']}/";b=vt(dg,('Tin tức','/tintuc/'),(x['ngan'],dg));kh=[y for y in BAI if y is not x][:3]
    trang(dg,x['ten']+' | Tuấn Hào Nhà Đất',x['mota'],b+f'''<article class="k"><div class="bai"><h1>{x['ten']}</h1><p class="nho">Tuấn Hào Nhà Đất, 31/12/2026</p>{x['than']}<h2>Nguồn</h2><ul>{''.join(f'<li><a href="{u}" rel="noopener">{t}</a></li>' for t,u in x['nguon'])}</ul><p class="nho">Bài viết để tham khảo. Trước khi giao dịch, bạn nên hỏi lại cơ quan thuế hoặc văn phòng công chứng.</p></div></article><section class="phan k"><h2>Đọc tiếp</h2>{''.join(map(tin,kh))}</section>''',ld=[{"@type":"Article","headline":x['ten'],"datePublished":NGAY,"dateModified":NGAY,"inLanguage":"vi","image":G+"/hinh/bia-san-thuong.jpg","mainEntityOfPage":G+dg,"author":AI,"publisher":AI}],loai='article')
# ---- cong cu
exec((W/'trang-cong-cu.py').read_text(encoding='utf8'))
# ---- trang chu, gioi thieu, lien he
exec((W/'trang-chinh.py').read_text(encoding='utf8'))
# ---- trang tung can
exec((W/'trang-can.py').read_text(encoding='utf8'))
(K/'web/bieu-tuong.svg').write_text(LOGO.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('currentColor','#c91f2b'),encoding='utf8')
# danh sach gon cho de-xuat.js: chi nhung gi da hien tren the nha, gia la khoang
gon=lambda n:{'k':n['k'],'u':f"/{n['loai']}/{n['quan']}/{n['slug']}/",'t':n['ten'],'o':n['noi'],'q':n['quan'],'y':n['ty'],'g':n['gia'],'d':n['dt'],'a':n['tang'],'p':int(n['pn'] or 0),'x':int(str(n['xe']).startswith('Xe hơi') or 'mặt tiền' in str(n['nhan']).lower()),'n':n['nhan'],'c':n['xe'],'r':n['thong'],'w':n.get('ng',0),'l':n.get('da',0),'h':int(n['hot']>0),'i':n['h'][0]['f'] if n['h'] else '',**({'v':n['vt']} if n.get('vt') else {})}
nhom=lambda c:[n for n in NHA if LOAI[n['loai']][2]==c];khu=lambda ds:{q:QUAN[q] for q in QUAN if any(n['quan']==q for n in ds)}
(K/'web/nha.json').write_text(json.dumps({'quan':khu(nhom('bán')),'can':[gon(n) for n in nhom('bán')],'quanthue':khu(nhom('cho thuê')),'thue':[gon(n) for n in nhom('cho thuê')]},ensure_ascii=False,separators=(',',':')),encoding='utf8',newline='\n')
MAP.sort(key=lambda u:(u[0]!='/trangchu/',u))
(K/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{G+u}</loc><lastmod>{d}</lastmod></url>\n' for u,d in MAP)+'</urlset>\n',encoding='utf8',newline='\n')
print(len(MAP),'trang trong sitemap')
