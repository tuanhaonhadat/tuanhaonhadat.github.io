# Hinh dua len trang cong khai: xoa du lieu an, bo hinh giay to, xoa so nha, so dien thoai, bien so, ten duong bang mau nen quanh do
# (nhu bang trong, khong phu o mo: chu trang yeu cau 02/01/2027), in ten nho va nhat giua hinh.
import io,re,unicodedata,pathlib,difflib
import numpy as np,cv2
from PIL import Image,ImageOps,ImageFilter,ImageDraw,ImageFont
D=pathlib.Path(__file__).parent/'mau';CHU='Tuấn Hào Nhà Đất';BAN=5 # tang BAN khi doi cach xu ly de lam lai tat ca hinh
_o=_m=None
def may():
    global _o,_m
    if not _o:
        from rapidocr_onnxruntime import RapidOCR
        _o=RapidOCR();_m=cv2.FaceDetectorYN.create(str(D/'yunet.onnx'),'',(320,320),.75,.3)
    return _o,_m
def thuong(s): return re.sub(r'[^a-z0-9/]+',' ',unicodedata.normalize('NFD',s.lower().replace('đ','d')).encode('ascii','ignore').decode()).strip()
def dong_dau(a):
    w,h=a.size;r=min(w,h*1.1);p=str(D/'BeVietnamPro-Bold.ttf');f=ImageFont.truetype(p,100);f=ImageFont.truetype(p,int(100*r*.42/f.getlength(CHU)))
    m=Image.new('L',a.size,0);ImageDraw.Draw(m).text((w/2,h/2),CHU,font=f,fill=255,anchor='mm')
    b=m.filter(ImageFilter.GaussianBlur(r/200)).point(lambda v:int(v*.22));a=Image.composite(Image.new('RGB',a.size,'black'),a,b)
    return Image.composite(Image.new('RGB',a.size,'white'),a,m.point(lambda v:int(v*.42)))
GIAY=re.compile(r'giay chung nhan|quyen su dung|cong hoa xa hoi|can cuoc|citizen|identity|hop dong|cong chung|ban ve|mat bang tang|so do|thua dat|ho ten|ngay sinh')
def lam_dep(x):
    """Chinh nhu chup lai cho kheo: can trang nhe, keo sang vung toi, giu vung chay, tuong phan, mau, net. Khong them bot vat gi."""
    f=x.astype(np.float32)/255
    # can trang: chi keo nua duong, bo qua diem chay sang, diem qua dam mau
    M,N=f.max(2),f.min(2);k=(M<.96)&(M>.25)&(M-N<.22*M)
    if k.mean()>.08:
        tb=f[k].mean(0);g=np.clip((tb.mean()/tb),.86,1.16)**.55;f=np.clip(f*g,0,1)
    L=cv2.cvtColor(f,cv2.COLOR_BGR2LAB);l=L[...,0]/100
    a,b=np.percentile(l[::4,::4],(.6,99.2));a=min(a,.08);b=max(b,.8);l=np.clip((l-a)/(b-a),0,1).astype(np.float32)
    # anh sang nen: sang vung toi, ha nhe vung chay, giu chi tiet
    nho=cv2.resize(l,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);nen=cv2.bilateralFilter(nho,15,.18,18)
    nen=np.clip(cv2.resize(nen,(l.shape[1],l.shape[0]),interpolation=cv2.INTER_LINEAR),.02,1);tb=float(np.median(nen))
    y=float(np.clip(np.log(.64)/np.log(np.clip(tb,.1,.9)),.6,1.0));moi=nen**y;moi=moi+.12*np.exp(-((nen-.22)/.16)**2)-.05*np.clip((nen-.85)/.15,0,1)
    ct=l-nen;l=np.clip(moi+ct*np.clip((moi/nen),.9,1.45)*1.12,0,1)
    l=l-.03*np.sin((l-.5)*2*np.pi)*.5
    net=l-cv2.GaussianBlur(l,(0,0),1.3);l=np.clip(l+np.clip(net,-.05,.05)*.65,0,1)
    L[...,0]=l*100;ab=L[...,1:];do=np.sqrt((ab**2).sum(2,keepdims=True));L[...,1:]=ab*(1+.16*np.exp(-do/38)) # mau nhat len nhieu, mau dam len it
    return np.clip(cv2.cvtColor(L,cv2.COLOR_LAB2BGR)*255,0,255).astype(np.uint8)
def can_xoa(t,s,che,cao,ngang=0,mep=False):
    """Chu nay co lo dia chi, so dien thoai, bien so khong. Chu khac (ten tiem, nhan do dung) de nguyen cho hinh dep."""
    g=re.sub(r'[^0-9a-z]','',t);so=len(re.findall(r'\d',g))
    if so>=2: return s>=.25
    if so and mep and s>=.3: return True # bang so nha bi mep hinh cat bot
    if cao<.015 and ngang>=4.5*cao and len(g)>=2 and s>=.15: return True # dong li ti tren bang hieu: thuong la dia chi, so dien thoai, may doc khong ra
    if s>=.3 and len(g)>=5 and any(difflib.SequenceMatcher(None,g[i:i+len(c)+1],c).ratio()>=.82 for c in che for i in range(max(1,len(g)-len(c)+1))): return True
    if so==1: return s>=.4 and len(g)>1 or s>=.6 and cao<.05
    return s>=.5 and (any(c in g for c in che) or bool(re.match(r'(duong|hem|ngo|khu pho|to dan pho|kp)\b',t)))
def xoa(x,q):
    """Xoa net chu trong khung q, lay mau nen xung quanh lap vao, vien em."""
    H,W=x.shape[:2];q=np.array(q,np.float32);c=q.mean(0);a,b=np.linalg.norm(q[1]-q[0]),np.linalg.norm(q[3]-q[0]);cao=max(6,min(a,b))
    u=(q[1]-q[0])/max(a,1);v=(q[3]-q[0])/max(b,1);n=cao*.16+2;q=q+np.array([-u-v,u-v,u+v,-u+v])*n
    l=int(cao*.9+12);x0,y0=np.maximum(0,q.min(0).astype(int)-l);x1,y1=np.minimum([W,H],q.max(0).astype(int)+l)
    v=x[y0:y1,x0:x1];
    if min(v.shape[:2])<4: return
    m=np.zeros(v.shape[:2],np.uint8);cv2.fillPoly(m,[np.round(q-[x0,y0]).astype(np.int32)],255)
    f=min(1,26/cao);nho=(max(4,round(v.shape[1]*f)),max(4,round(v.shape[0]*f)));t=cv2.resize(v,nho,interpolation=cv2.INTER_AREA);mm=(cv2.resize(m,nho,interpolation=cv2.INTER_AREA)>20).astype(np.uint8)
    t=cv2.inpaint(t,mm,4,cv2.INPAINT_TELEA);t=np.where(mm[...,None]>0,cv2.GaussianBlur(t,(0,0),2.2),t);t=cv2.resize(t,(v.shape[1],v.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    t+=np.random.default_rng(1).normal(0,2.2,v.shape[:2])[...,None] # chut hat cho khoi bet
    k=cv2.GaussianBlur(m,(0,0),max(1,cao*.05)).astype(np.float32)[...,None]/255;k=np.maximum(k,(m[...,None]>0)*.97);x[y0:y1,x0:x1]=np.clip(t*k+v*(1-k),0,255).astype(np.uint8)
def xu_ly(du_lieu,che=()):
    """che: chu can giau rieng cua can nay (ten duong). Tra ve (jpg, w, h, so cho da xoa) hoac None neu la hinh giay to, hinh hong."""
    che=[c for c in (thuong(c).replace(' ','') for c in che) if len(c)>=5]
    a=ImageOps.exif_transpose(Image.open(io.BytesIO(du_lieu))).convert('RGB')
    if min(a.size)<240: return None
    a.thumbnail((1800,1800),Image.LANCZOS);w,h=a.size;x=cv2.cvtColor(np.asarray(a),cv2.COLOR_RGB2BGR);o,m=may()
    try:
        if cv2.QRCodeDetector().detectAndDecode(x)[0]: return None # the danh thiep, hinh cuoi video
    except cv2.error: pass
    kq=o(x,use_cls=False,text_score=.2)[0] or [];o_chu=[];chu='';dt=giay=0
    for q,t,s in kq:
        t=thuong(t);n=len(t.replace(' ',''));co=bool(re.search(r'\d',t));s=float(s);q=np.array(q)
        if n: o_chu.append((q,t,s))
        if n<2 or s<(.3 if co else .5): continue
        x0,y0=q.min(0);x1,y1=q.max(0);chu+=' '+t;giay+=1;dt+=(x1-x0)*(y1-y0)
    if GIAY.search(chu) or giay>=22 or dt>w*h*.16: return None
    # do lai tren ban phong to, nhay hon: so nha nho, bien so o xa
    D=o.text_detector;pp=D.postprocess_op;cu=pp.box_thresh,pp.thresh;pp.box_thresh,pp.thresh=.35,.2
    try:
        for dai in (2050,3000):
            f=dai/max(w,h);X=cv2.resize(x,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC);r=D(X)[0]
            if r is None or not len(r): continue
            doc=o.text_recognizer(o.get_crop_img_list(X,np.array(r,np.float32)))[0];o_chu+=[(np.array(q)/f,thuong(t),float(s)) for q,(t,s) in zip(r,doc)]
    finally: pp.box_thresh,pp.thresh=cu
    m.setInputSize((w,h));mat=m.detect(x)[1];mat=[f[:4] for f in mat] if mat is not None else [];n=0
    lon=[f for f in mat if f[3]>h*.085] # mat lon la Tuan Hao tu chup trong nha: giu nguyen
    xo=[]
    for q,t,s in o_chu:
        cx,cy=q.mean(0);cao=min(np.linalg.norm(q[1]-q[0]),np.linalg.norm(q[3]-q[0]))/h;dtq=cv2.contourArea(q.astype(np.float32))/(w*h)
        if dtq>(.06 if len(t)>4 and s>.5 else .012) or not can_xoa(t,s,che,cao,max(np.linalg.norm(q[1]-q[0]),np.linalg.norm(q[3]-q[0]))/h,q[:,0].min()<w*.006 or q[:,0].max()>w*.994): continue
        if any(fx-fw*.35<cx<fx+fw*1.35 and fy-fh*.5<cy<fy+fh*1.25 for fx,fy,fw,fh in lon): continue
        xo.append(q)
    for q in xo: xoa(x,q)
    x=lam_dep(x)
    for fx,fy,fw,fh in mat:
        if fh>h*.085: continue
        # nguoi di duong: mo mem theo hinh bau duc, khong thanh o vuong
        k=np.zeros((h,w),np.uint8);cv2.ellipse(k,(int(fx+fw/2),int(fy+fh/2)),(int(fw*.68)+1,int(fh*.68)+1),0,0,360,255,-1);k=cv2.GaussianBlur(k,(0,0),max(1,fw*.08)).astype(np.float32)[...,None]/255
        x=np.clip(cv2.GaussianBlur(x,(0,0),max(3,fw*.28))*k+x*(1-k),0,255).astype(np.uint8);n+=1
    a=Image.fromarray(cv2.cvtColor(x,cv2.COLOR_BGR2RGB));a.thumbnail((1280,1280),Image.LANCZOS);a=dong_dau(a);r=io.BytesIO();a.save(r,'JPEG',quality=78,optimize=True,progressive=True);return r.getvalue(),*a.size,len(xo)+n
