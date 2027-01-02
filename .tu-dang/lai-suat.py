# Tu doc lai suat vay mua nha, cap nhat bang o /congcu/laisuat/. Bang trong trang do la so lieu goc, sua tay van duoc.
# Nguon: bang tong hop tung thang cua VPBank (muc 12 thang dau, so nam toi da) va trang san pham Techcombank (goi tu 30 tuoi tro xuong).
# Tu ghi: so truoc do trung nguon, nay nguon doi khong qua 1,5 diem; ngan hang moi co muc khong thap hon muc thap nhat dang co.
# Con lai thi giu so cu va dua vao danh sach cho admin duyet (/quanly/, muc Cong cu). Doc loi thi giu nguyen, chi ghi loi.
import sys,re,json,html,pathlib,datetime,urllib.request
T=pathlib.Path(__file__).resolve().parent;K=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else T.parent;F=K/'congcu/laisuat/index.html';C=K/'congcu/laisuat/cho-duyet.json'
VP='https://www.vpbank.com.vn/bi-kip-va-chia-se/retail-story-and-tips/loans-category/lai-suat-vay-mua-nha';TC='https://techcombank.com/khach-hang-ca-nhan/vay/vay-mua-nha'
NAY=(datetime.datetime.now(datetime.UTC)+datetime.timedelta(hours=7)).strftime('%Y-%m-%d')
def lay(u):
    q=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140 Safari/537.36','Accept-Language':'vi'})
    return urllib.request.urlopen(q,timeout=40).read(6_000_000).decode('utf8','ignore')
chu=lambda t:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style)\b.*?</\1>',' ',t,flags=re.S)))).strip()
so=lambda t:[float(x.replace(',','.')) for x in re.findall(r'\d+(?:[.,]\d+)?',t)]
viet=lambda x:f'{x:g}'.replace('.',',')
ten=lambda t:{'mbbank':'mb'}.get(k:=re.sub(r'[^a-z0-9]','',t.lower()),k)
thang=lambda t:(lambda m:(int(m[2]),int(m[1])) if m else None)(re.search(r'(\d{1,2})/(20\d\d)',t or ''))
def doc_vp(t):
    th=thang((re.search(r'<title[^>]*>(.*?)</title>',t,re.S) or ['',''])[1])
    for b in re.findall(r'<table.*?</table>',t,re.S):
        r=[[chu(o) for o in re.findall(r'<t[dh]\b[^>]*>(.*?)</t[dh]>',d,re.S)] for d in re.findall(r'<tr\b.*?</tr>',b,re.S)]
        if not r or len(r[0])<4 or '12 tháng' not in r[0][1] or 'năm' not in r[0][3].lower(): continue
        ds=[]
        for d in r[1:]:
            if len(d)<4 or not re.fullmatch(r"[\w .&'-]{2,30}",d[0]): continue
            l,n=so(d[1]),so(d[3]);n=[x for x in n if 5<=x<=45]
            if l and len(l)<3 and 2<=l[0]<=25 and l[0]<=l[-1]<=25: ds.append({'ten':d[0],'tu':l[0],'den':l[-1],'nam':int(max(n)) if n else 0})
        if th and len(ds)>=12: return th,ds
    raise ValueError('bảng của VPBank đổi dạng, chưa đọc được')
def doc_tc(t):
    m=re.search(r'từ 30 tuổi trở xuống\W{0,10}Lãi suất vay chỉ từ\s*(\d+(?:[.,]\d+)?)\s*%',chu(t))
    return float(m[1].replace(',','.')) if m else None
# ---- bang dang co
DONG=re.compile(r'<tr><td><b>(.*?)</b></td><td>(.*?)</td><td>(.*?)</td>(?:<td>(.*?)</td>)?</tr>',re.S)
def doc_bang(s):
    i=s.index('<tbody>')+7;j=s.index('</tbody>',i);th=s[i:j];r=[{'ten':html.unescape(a),'d':b.split('<br>'),'gc':c,'cn':e or ''} for a,b,c,e in DONG.findall(th)]
    if not r or len(r)!=th.count('<tr'): raise ValueError('bảng lãi suất trên trang đã sửa sang dạng khác, máy không tự ghi đè')
    return i,j,r
rieng=lambda x:bool(re.search(r'tuổi|xã hội',x))
def goc(r): # dong muc 12 thang cho moi khach
    for i,x in enumerate(r['d']):
        if not rieng(x) and so(x) and (re.search(r'trong 12 tháng',x) or not re.search(r'trong \d+ (?:tháng|năm)',x)): return i
    return None
cau=lambda n:(f"Từ {viet(n['tu'])}%" if n['tu']==n['den'] else f"{viet(n['tu'])} đến {viet(n['den'])}%")+' trong 12 tháng'
def chay(s,tt,duyet,vp,tc):
    """s: trang, tt: trang thai lan truoc, duyet: {khoa:'dong_y'|'bo'}. Tra (trang moi, trang thai moi)"""
    i,j,R=doc_bang(s);th,ds=vp;cu=thang(s[:s.index('</h1>')].rsplit('<h1',1)[1]);nhan=f'{th[1]}/{th[0]}';khop=dict(tt.get('khop',{}));cho=[];doi=[]
    if cu and th<cu: return s,{**tt,'loi':'','thang':f'{cu[1]}/{cu[0]}'}
    thap=min(so(r['d'][k])[0] for r in R if (k:=goc(r)) is not None)
    def hoi(khoa,nh,moi,truoc,vi,tu):
        q=duyet.get(khoa)
        if q=='dong_y': return True
        if q!='bo': cho.append({'khoa':khoa,'ten':nh,'cu':truoc,'moi':moi,'vi':vi,'nguon':tu})
        return False
    for n in ds:
        k=ten(n['ten']);r=next((r for r in R if ten(r['ten'])==k),None);khoa=f"{k}|{n['tu']:g}-{n['den']:g}"
        if r is None:
            if 3<=n['tu']<=16 and n['tu']>=thap or hoi(khoa,n['ten'],cau(n),'',f"ngân hàng mới, thấp hơn mức thấp nhất đang có ({viet(thap)}%)",VP):
                R.append({'ten':n['ten'],'d':[cau(n)],'gc':f"Vay tối đa {n['nam']} năm" if n['nam'] else '','cn':nhan});doi.append(n['ten']);khop[k]=1
            continue
        g=goc(r)
        if g is None: continue
        c=so(r['d'][g])[0]
        if c==n['tu']:
            khop[k]=1;r['cn']=nhan
            if 'tháng' not in r['d'][g]: r['d'][g]+=' trong 12 tháng'
        else:
            vua=khop.get(k) and abs(c-n['tu'])<=1.5 and 3<=n['tu']<=16
            vi='nguồn ghi khác bảng ngay từ đầu' if not khop.get(k) else f"đổi nhiều, {viet(round(abs(c-n['tu']),2))} điểm"
            if vua or hoi(khoa,r['ten'],cau(n),r['d'][g],vi,VP): r['d'][g]=cau(n);r['cn']=nhan;khop[k]=1;doi.append(r['ten'])
        if n['nam'] and not re.search(r'tối đa \d+ năm',' '.join(r['d'])+r['gc']): r['gc']=(r['gc'].rstrip('. ')+'. ' if r['gc'] else '')+f"Vay tối đa {n['nam']} năm"
    r=next((r for r in R if ten(r['ten'])=='techcombank'),None)
    if tc and r:
        for x,d in enumerate(r['d']):
            if '30 tuổi' in d and so(d)[0]!=tc:
                m=re.sub(r'\d+(?:,\d+)?%',viet(tc)+'%',d,count=1)
                if abs(so(d)[0]-tc)<=1.5 and 2<=tc<=16 or hoi(f'techcombank30|{tc:g}',r['ten'],m,d,'đổi nhiều',TC): r['d'][x]=m;doi.append(r['ten'])
    b=''.join(f"<tr><td><b>{html.escape(r['ten'])}</b></td><td>{'<br>'.join(r['d'])}</td><td>{r['gc']}</td><td>{r['cn']}</td></tr>" for r in R)
    s=s[:i]+b+s[j:]
    if cu and th>cu: h=s.index('</h1>');s=s[:h].replace(f'{cu[1]}/{cu[0]}',nhan)+s[h:]
    return s,{'thang':nhan,'loi':'','khop':khop,'cho':cho,'doi':({'ngay':NAY,'ds':sorted(set(doi))} if doi else tt.get('doi'))}
def main():
    tt=json.loads(C.read_text(encoding='utf8')) if C.exists() else {}
    duyet={}
    if tt.get('cho'):
        try:
            sys.argv=sys.argv[:1];sys.path.insert(0,str(T));import may;duyet=may.goi('lsKetQua')
        except Exception as x: print('chua hoi duoc danh sach duyet:',type(x).__name__)
    moi=[c for c in tt.get('cho',[]) if c['khoa'] in duyet]
    if tt.get('doc')==NAY and not moi: return print('hom nay da doc')
    s=F.read_bytes().decode('utf8')
    try:
        vp=doc_vp(lay(VP))
        try: tc=doc_tc(lay(TC))
        except Exception: tc=None
        m,t2=chay(s,tt,duyet,vp,tc)
        if m!=s: F.write_bytes(m.encode('utf8'))
    except Exception as x: t2={**tt,'loi':(str(x) if isinstance(x,ValueError) else 'không mở được trang nguồn, '+type(x).__name__)[:200]}
    C.write_text(json.dumps({**t2,'doc':NAY},ensure_ascii=False,indent=1),encoding='utf8',newline='\n')
    print('thang',t2.get('thang'),'| cho duyet',len(t2.get('cho',[])),'| loi:',t2.get('loi') or 'khong')
if __name__=='__main__': main()
