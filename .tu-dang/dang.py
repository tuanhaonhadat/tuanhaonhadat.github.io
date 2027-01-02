# Tu dong dang hang len trang cong khai. GitHub chay file nay 15 phut mot lan (.github/workflows/tu-dang.yml).
# 1) hoi may chu danh sach can da duyet  2) soan.js bo dia chi, chu nha, gia le  3) lam hinh  4) dung.py dung trang.
# Nhat ky chay la cong khai: chi in so luong, KHONG in du lieu can nha.
import sys,os,json,re,time,base64,hashlib,pathlib,subprocess,shutil,tempfile,datetime,urllib.request
T=pathlib.Path(__file__).resolve().parent;K=T.parent;BD=time.time()
URL=re.search(r"https://script\.google\.com/macros/s/[\w-]+/exec",(K/'web/ban-do.js').read_text(encoding='utf8'))[0]
DAT=dict(a.split('=',1) for a in sys.argv[1:]);PHUT=float(DAT.get('phut',25));TOI=int(DAT.get('toi_da',9999));HINH=8
NAY=(datetime.datetime.now(datetime.UTC)+datetime.timedelta(hours=7)).strftime('%Y-%m-%d')
bam=lambda s:hashlib.sha256(('anh:'+s).encode()).hexdigest()[:10]
class Loi(Exception): pass
_the=[0,'']
def the_bai(): # the GitHub cap cho lan chay nay, may chu kiem chu ky roi moi tra du lieu. Khong can mat khau nao
    if time.time()-_the[0]>150:
        q=urllib.request.Request(os.environ['ACTIONS_ID_TOKEN_REQUEST_URL']+'&audience=tuanhaonhadat-dang-tin',headers={'Authorization':'Bearer '+os.environ['ACTIONS_ID_TOKEN_REQUEST_TOKEN']})
        _the[:]=[time.time(),json.load(urllib.request.urlopen(q,timeout=30))['value']]
    return _the[1]
def goi(ten,*a):
    for lan in range(3):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(URL,json.dumps({'ten':ten,'ma':the_bai(),'a':list(a)}).encode(),{'Content-Type':'text/plain'}),timeout=170))
            if 'ok' in r: return r['ok']
            loi='may chu tra loi: '+str(r.get('loi'))[:80]
        except Exception as x: loi=type(x).__name__
        time.sleep(4*(lan+1))
    raise Loi(ten+' '+loi)
def lay_anh(ids):
    if 'anh' in DAT: # chay thu tren may
        return {i:(pathlib.Path(DAT['anh'])/i).read_bytes() for i in ids}
    return {i:base64.b64decode(b) for i,b in goi('anhDang',ids).items() if b}
def lam(x):
    import anh,cv2;cv2.setNumThreads(1)
    try: return x[0],anh.xu_ly(x[1],x[2],CHE.get(bam(x[0]),()))
    except Exception as l: return x[0],'loi '+type(l).__name__
KHONG=set((T/'khong-dang.txt').read_text(encoding='utf8').split()) # hinh con chu lo dia chi ma may khong xoa duoc: khong dang
CHE={} # cho khoanh tay de xoa: moi dong 'ma hinh trai,tren,phai,duoi ...' (phan nghin). Doi dong nao thi chi hinh do lam lai
for d in (T/'che-tay.txt').read_text(encoding='utf8').splitlines() if (T/'che-tay.txt').exists() else ():
    d=d.split('#')[0].split()
    if len(d)>1: CHE[d[0]]=[tuple(float(v) for v in o.split(',')) for o in d[1:]]
vet=lambda h:hashlib.sha256(repr(CHE[h]).encode()).hexdigest()[:8] if h in CHE else None
BAN=int(re.search(r'BAN=(\d+)',(T/'anh.py').read_text(encoding='utf8'))[1])
LAI=5 # can lam hinh tu ban nay tro di thi giu nguyen hinh cu; cach xu ly moi chi ap dung cho can, hinh nhap sau (chu trang yeu cau 02/01/2027)
# Diem khach quan tam 0-100 tu so lieu an danh 30 ngay (web/do.js, thong-ke.gs). 6 gio cham lai mot lan; loi thi giu diem cu
def cham(can,them={}):
    # them vao moi can mot it luot o muc trung binh cua ca trang, de can moi co vai luot khong vot len dau
    S=[sum(a[i] for a in can.values()) for i in range(6)];tl=lambda t,m,mac:(S[t]/S[m]) if S[m]>=50 and S[t] else mac
    tb=(tl(1,0,.04),tl(3,2,.08),tl(4,2,.04),tl(5,2,40.));CS=sum(a[0] for a in them.values());tc=CS/S[2] if S[2]>=50 and CS else .02;ra={}
    for k,(hien,bam,xem,gia,goi,giay) in can.items():
        if xem<15: continue # chua du luot thi chua cham
        r=((bam+20*tb[0])/(hien+20)/tb[0],(gia+10*tb[1])/(xem+10)/tb[1],(goi+10*tb[2])/(xem+10)/tb[2],(giay+10*tb[3])/(xem+10)/tb[3],(them.get(k,[0])[0]+10*tc)/(xem+10)/tc)
        ra[k]=round(sum(w*min(x,2)/2 for w,x in zip((15,26,32,12,15),r))) # trung binh ca trang = 50
    return ra
def quan_tam(co):
    f=T/'quan-tam.json';cu=json.loads(f.read_text(encoding='utf8')) if f.exists() else {'gio':0,'diem':{}}
    u=re.search(r"MAY_DO = '([^']*)'",(K/'web/do.js').read_text(encoding='utf8'))[1]
    if not u or time.time()-cu['gio']<6*3600: return
    try: g=json.load(urllib.request.urlopen(u,timeout=60));can=g['can'];d=cham({k:a for k,a in can.items() if k in co and len(a)==6},{k:a for k,a in g.get('them',{}).items() if k in co})
    except Exception as x: print('khong lay duoc so lieu quan tam:',type(x).__name__);return
    if d!=cu['diem']: f.write_text(json.dumps({'gio':int(time.time()),'diem':d},indent=0),encoding='utf8',newline='\n');print('cham quan tam',len(d),'can')
def chay():
    f=T/'can.json';cu=json.loads(f.read_text(encoding='utf8'));co={n['k']:n for n in cu['can']}
    with tempfile.TemporaryDirectory() as t:
        vao=pathlib.Path(DAT['nha']) if 'nha' in DAT else pathlib.Path(t)/'nha.json'
        if 'nha' not in DAT: vao.write_text(json.dumps(goi('tinDang')),encoding='utf8')
        r=subprocess.run(['node',str(T/'soan.js'),str(vao),t+'/ra.json',str(K)],capture_output=True,text=True,encoding='utf8')
        if r.returncode: raise Loi('soan.js hong')
        ds=json.loads(pathlib.Path(t+'/ra.json').read_text(encoding='utf8'))
    if not ds or len(ds)<len(co)*.5: raise Loi(f'so can giam bat thuong ({len(co)} -> {len(ds)}), dung lai cho chac')
    if len({n['k'] for n in ds})!=len(ds): raise Loi('trung ma can')
    TAY=cu.get('tay',{});viec=[]
    for n in ds:
        ids=n.pop('_anh');n['_an']=n.pop('_che');c=co.get(n['k'],{});n['_cu']=c
        n.update(slug=c.get('slug') or TAY.get(n['matin'],{}).get('slug') or n['slug'],h=c.get('h',[]),bo=c.get('bo',[]),sua=c.get('sua',NAY))
        if n['matin'] in TAY and n['quan']==TAY[n['matin']]['quan'] and n['loai']==TAY[n['matin']]['loai']: n['h']=TAY[n['matin']]['h'];n['_ids']=[];continue
        n['ban']=c.get('ban',BAN)
        if n['ban']<LAI: n['_hcu']=(n['h'],n['bo'],n['ban']);n['h']=[];n['bo']=[];n['ban']=BAN # doi cach xu ly: lam lai hinh
        b={bam(i):i for i in ids if bam(i) not in KHONG};n['h']=[x for x in n['h'] if x.get('k') in b and x.get('c')==vet(x['k'])];n['bo']=[x for x in n['bo'] if x in b]
        xong={x['k'] for x in n['h']}|set(n['bo']);n['_ids']=[i for h,i in b.items() if h not in xong] if len(n['h'])<HINH else [];n['_tt']={h:j for j,h in enumerate(b)}
        if n['_ids']: viec.append(n)
    viec.sort(key=lambda n:bool(n['h'] or n.get('_hcu',([],))[0]));viec=viec[:TOI];print(len(ds),'can,',len(viec),'can can lam hinh',flush=True)
    if viec:
        if 'nha' not in DAT:
            subprocess.run([sys.executable,'-m','pip','install','-q','-r',str(T/'can-anh.txt')],check=True);subprocess.run([sys.executable,'-m','pip','install','-q','--no-deps','rapidocr-onnxruntime==1.2.3'],check=True)
        os.environ['OMP_NUM_THREADS']='1';sys.path.insert(0,str(T));from concurrent.futures import ProcessPoolExecutor
        hong=0
        with ProcessPoolExecutor(int(DAT.get('luong',4))) as ex:
            for dem,n in enumerate(viec):
                if time.time()-BD>PHUT*60: print('het gio, lan sau lam tiep');os.environ.get('GITHUB_OUTPUT') and open(os.environ['GITHUB_OUTPUT'],'a').write('con=1\n');break
                while n['_ids'] and len(n['h'])<HINH:
                    lo=n['_ids'][:max(1,HINH-len(n['h']))];n['_ids']=n['_ids'][len(lo):]
                    try: du=lay_anh(lo)
                    except Loi as l:
                        hong+=1;print('khong lay duoc hinh:',l)
                        if hong>5: raise
                        continue
                    hong+=len(lo)-len(du) and .2
                    for i,r in ex.map(lam,[(i,b,n['_an']) for i,b in du.items()]):
                        h=bam(i)
                        if isinstance(r,str): print('hinh',r);n['bo'].append(h);continue
                        if not r: n['bo'].append(h);continue
                        d=K/n['loai']/n['quan']/n['slug']/'hinh';d.mkdir(parents=True,exist_ok=True);ten=f"nha-{h}.jpg";(d/ten).write_bytes(r[0]);n['h'].append({'k':h,'f':ten,'w':r[1],'h':r[2],**({'c':vet(h)} if h in CHE else {})})
                n['h'].sort(key=lambda x:n['_tt'][x['k']]);n['_ids']=[]
                if dem%20==19: print(dem+1,'can xong hinh',round(time.time()-BD),'giay',flush=True)
    ra=[];cho=0
    for n in ds:
        c=n.pop('_cu');con=n.pop('_ids');n.pop('_tt',0);n.pop('_an',0);hc=n.pop('_hcu',0)
        if con and hc: n['h'],n['bo'],n['ban']=hc # chua lam lai kip thi giu hinh cu
        if con and not n['h']: # hinh chua lam kip: doi lan sau, khong dang trang trong
            cho+=1
            if not c: continue
        if {k:v for k,v in n.items() if k not in('sua','hot','vt','ng','da')}!={k:v for k,v in c.items() if k not in('sua','hot','vt','ng','da')}: n['sua']=NAY
        ra.append(n)
    # chuyen quan, chuyen loai: doi thu muc hinh; can da go: xoa trang
    moi={n['k']:n for n in ra};noi=lambda n:K/n['loai']/n['quan']/n['slug']
    for k,c in co.items():
        if k in moi and noi(moi[k])!=noi(c) and noi(c).exists():
            m=noi(moi[k])/'hinh';m.mkdir(parents=True,exist_ok=True)
            for x in moi[k]['h']:
                if (noi(c)/'hinh'/x['f']).exists(): shutil.copy(noi(c)/'hinh'/x['f'],m/x['f'])
        if k not in moi or noi(moi[k])!=noi(c): shutil.rmtree(noi(c),ignore_errors=True)
    for n in ra:
        d=noi(n)/'hinh';con={x['f'] for x in n['h']}
        if d.exists():
            for p in d.iterdir():
                if p.name not in con: p.unlink()
        for x in n['h']:
            if not (d/x['f']).exists(): raise Loi('thieu hinh')
    cu.update(can=ra,quan={**cu['quan'],**{n['quan']:n['tenquan'] for n in ra}},coDs=sorted([list(x) for x in {tuple(x) for x in cu['coDs']}|{(n['loai'],n['quan']) for n in ra}]))
    f.write_text(json.dumps(cu,ensure_ascii=False,indent=0),encoding='utf8',newline='\n')
    quan_tam({n['k'] for n in ra})
    subprocess.run([sys.executable,str(T/'dung.py'),str(K)],check=True)
    print('dang',len(ra),'can, cho hinh',cho,', them',len(moi.keys()-co.keys()),', go',len(co.keys()-moi.keys()),', hinh',sum(len(n['h']) for n in ra))
if __name__=='__main__':
    try: chay()
    except Loi as l: print('DUNG:',l);sys.exit(1)
