# Trang rieng cua tung can: lay tu can.json, khong co dia chi, gia le, chu nha
DT={}
for n in NHA: DT.setdefault(n['loai'],[]).append(n)
def cau(t): return e(t.rstrip('. '))+'.'
NHAC=lambda u,c,t:f'<a class="bt {c}" href="{u}">{t}</a>'
for n in NHA:
    dg=f"/{n['loai']}/{n['quan']}/{n['slug']}/";ten=n['ten'];h=n['h'];thue=n['loai'].endswith('chothue');kv=', '.join(t for t in (n['phuong'],n['tenquan']) if t)
    for i,x in enumerate(h): x['alt']=x.get('alt') or f"{'Hình nhà cho thuê' if thue else 'Hình nhà bán'} {kv}, hình {i+1}"
    o=''.join(f'<button type="button"><img src="hinh/{x["f"]}" width="{x["w"]}" height="{x["h"]}" alt="{e(x["alt"])}"{" fetchpriority=high" if i==0 else " loading=lazy" if i>4 else ""}>{f"<span>{e(x["ten"])}</span>" if x.get("ten") else ""}</button>' for i,x in enumerate(h))
    anh=f'<div class="nhinh k n{min(len(h),5)}" id="hinh">{o}</div>' if h else f'<div class="k"><div class="nkh"><p><b>Căn này chưa có hình</b></p><a class="bt" href="{ZL}">Nhắn Zalo xin hình</a></div></div>'
    fact=[('Diện tích',n['dt'] and n['dt']+'m²'),('Kết cấu',n['tang'] and f"{n['tang']} tầng"),('Phòng ngủ',n['pn']),('Nhà vệ sinh',n['wc']),('Đường vào',n['xe'] and f"{n['xe']}{', thông' if n['thong']=='Thông' else ''}"),('Pháp lý',n['so'])]
    fact=''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in fact if b)
    gan=sorted((x for x in DT[n['loai']] if x is not n and x['h']),key=lambda x:(x['quan']!=n['quan'],abs(x['ty']-n['ty']),x['k']))[:3]
    b=vt(dg,(LOAI[n['loai']][0],f"/{n['loai']}/"),(n['tenquan'],f"/{n['loai']}/{n['quan']}/"),(e(', '.join(t for t in (hoa1(n['phuong']) if n['phuong'] else n['tenquan'],n['dt'] and n['dt']+'m²',n['tang'] and f"{n['tang']} tầng") if t)),dg))
    ma=f'<small>Khi gọi, bạn đọc giúp mã tin {e(n["matin"])}</small>' if n['matin'] else ''
    than=f'''{b}{anh}<div class="ncan k"><article><h1>{e(ten)}</h1><p class="giatren">{n['gia']}</p><p class="noi">{e(n['noi'])}</p><dl>{fact}</dl>
{'<h2>'+('Mặt bằng có sẵn những gì' if 'mặt bằng' in ten else 'Nhà có sẵn những gì')+'</h2><ul>'+''.join(f'<li>{cau(t)}</li>' for t in n['nt'])+'</ul><p><small>Kê theo hình và mô tả. Khi xem nhà, bạn hỏi lại món nào được để lại.</small></p>' if n.get('nt') else ''}
{'<h2>Đặc điểm '+('mặt bằng' if 'mặt bằng' in ten else 'nhà')+'</h2><ul>'+''.join(f'<li>{cau(t)}</li>' for t in n['uu'])+'</ul>' if n['uu'] else ''}
{'<h2>Đường và khu vực</h2>'+''.join(f'<p>{cau(t)}</p>' for t in n['loi']) if n['loi'] else ''}</article>
<aside><div class="toi"><img src="/hinh/tuan-hao-nha-dat.jpg" width="480" height="480" alt="Tuấn Hào Nhà Đất, môi giới nhà phố TP.HCM"><div><b>Tuấn Hào<br>Nhà Đất</b><span>Tư vấn, dẫn xem nhà</span></div></div><p class="gia">{n['gia']}</p><p>Gọi để biết giá chính xác và hẹn giờ xem nhà.</p>{NHAC('tel:'+SDT,'d','Gọi '+SO)}{NHAC(ZL,'t','Nhắn Zalo')}{ma}</aside></div>
{'<section class="phan k"><div class="dd"><h2>Căn khác '+('cho thuê' if thue else 'đang bán')+'</h2><a class="xt" href="/'+n['loai']+'/'+n['quan']+'/">Xem thêm ở '+n['tenquan']+'</a></div><div class="luoi">'+''.join(map(the,gan))+'</div></section>' if gan else ''}'''
    day=f'<nav id="day" aria-label="Liên hệ nhanh">{NHAC("tel:"+SDT,"d","Gọi ngay")}{NHAC(ZL,"","Nhắn Zalo")}</nav>'+('<dialog id="xem" aria-label="Xem hình lớn"><img alt=""><div><button type="button" data-d="-1">Trước</button><button type="button" data-d="0">Đóng</button><button type="button" data-d="1">Sau</button></div></dialog>' if h else '')
    ld=[{"@type":"RealEstateListing","name":ten,"inLanguage":"vi","datePosted":n['ngay'],"dateModified":n['sua'],"url":G+dg,**({"image":[G+dg+'hinh/'+x['f'] for x in h[:4]]} if h else {}),"about":{"@type":"House",**({"floorSize":{"@type":"QuantitativeValue","value":float(n['dt']),"unitCode":"MTK"}} if n['dt'] else {}),"address":{"@type":"PostalAddress","addressLocality":n['noi'].removesuffix(', TP.HCM'),"addressRegion":"TP.HCM","addressCountry":"VN"}},"provider":{k:v2 for k,v2 in AI.items() if k not in('@id','areaServed','sameAs')}}]
    mo=f"{ten}. {n['gia']}. "+(', '.join(n['uu'][:4])+'. ' if n['uu'] else '')+f"Gọi {SO} để hẹn xem nhà."
    trang(dg,f"{ten}, {n['gia'][0].lower()+n['gia'][1:]} | Tuấn Hào Nhà Đất",mo[:290],than,js=('nha.js',),css=('nha.css',),ld=ld,anh=dg+'hinh/'+h[0]['f'] if h else '/hinh/bia-phong-khach.jpg',sua=n['sua'],day=day,cuoi=False)
# can da ban, da go: duong dan cu mo ra trang nay
trang('/404/','Trang này không còn | Tuấn Hào Nhà Đất','Căn nhà đã bán, đã cho thuê hoặc đường dẫn không đúng.',f'<section class="k tieu"><h1>Trang này không còn</h1><p>Căn nhà có thể đã bán, đã cho thuê, hoặc đường dẫn bị gõ sai.</p><div class="day"><a class="bt d" href="/nhapho/">Xem nhà đang bán</a><a class="bt v" href="/nhaphochothue/">Xem nhà cho thuê</a></div></section>',an=True)
(K/'404/index.html').replace(K/'404.html');(K/'404').rmdir()
