# Hinh dua len trang cong khai: xoa du lieu an, bo hinh giay to, lam mo chu/so nha/bien so/khuon mat, in ten mo giua hinh.
import io,re,unicodedata,pathlib
import numpy as np,cv2
from PIL import Image,ImageOps,ImageFilter,ImageDraw,ImageFont
D=pathlib.Path(__file__).parent/'mau';CHU='Tuấn Hào Nhà Đất';BAN=3 # tang BAN khi doi cach xu ly de lam lai tat ca hinh
_o=_m=None
def may():
    global _o,_m
    if not _o:
        from rapidocr_onnxruntime import RapidOCR
        _o=RapidOCR();_m=cv2.FaceDetectorYN.create(str(D/'yunet.onnx'),'',(320,320),.75,.3)
    return _o,_m
def thuong(s): return re.sub(r'[^a-z0-9/]+',' ',unicodedata.normalize('NFD',s.lower().replace('đ','d')).encode('ascii','ignore').decode()).strip()
def dong_dau(a):
    w,h=a.size;r=min(w,h*1.1);p=str(D/'BeVietnamPro-Bold.ttf');f=ImageFont.truetype(p,100);f=ImageFont.truetype(p,int(100*r*.6/f.getlength(CHU)))
    m=Image.new('L',a.size,0);ImageDraw.Draw(m).text((w/2,h/2),CHU,font=f,fill=255,anchor='mm')
    b=m.filter(ImageFilter.GaussianBlur(r/200)).point(lambda v:int(v*.38));a=Image.composite(Image.new('RGB',a.size,'black'),a,b)
    return Image.composite(Image.new('RGB',a.size,'white'),a,m.point(lambda v:int(v*.5)))
GIAY=re.compile(r'giay chung nhan|quyen su dung|cong hoa xa hoi|can cuoc|citizen|identity|hop dong|cong chung|ban ve|mat bang tang|so do|thua dat|ho ten|ngay sinh')
def xu_ly(du_lieu):
    """Tra ve (jpg, w, h, so o da lam mo) hoac None neu la hinh giay to, hinh hong."""
    a=ImageOps.exif_transpose(Image.open(io.BytesIO(du_lieu))).convert('RGB')
    if min(a.size)<240: return None
    a.thumbnail((1800,1800),Image.LANCZOS);w,h=a.size;x=cv2.cvtColor(np.asarray(a),cv2.COLOR_RGB2BGR);o,m=may()
    try:
        if cv2.QRCodeDetector().detectAndDecode(x)[0]: return None # the danh thiep, hinh cuoi video
    except cv2.error: pass
    kq=o(x,use_cls=False,text_score=.3)[0] or [];che=[];chu='';dt=0
    for q,t,s in kq:
        t=thuong(t);n=len(t.replace(' ',''));co=bool(re.search(r'\d',t));s=float(s)
        if n<2 or s<(.3 if co else .5): continue
        q=np.array(q);x0,y0=q.min(0);x1,y1=q.max(0)
        if n<4 and s<.85 and (x1-x0)*(y1-y0)>w*h*.03: continue # mang tuong, san bi doc nham thanh chu
        chu+=' '+t;dt+=(x1-x0)*(y1-y0);p=max(8,(y1-y0)*.35);che.append((x0-p,y0-p,x1+p,y1+p))
    giay=len(che)
    # do lai tren ban phong to, nhay hon: so nha nho, bien so, bang hieu xa.
    # Chi lam mo cho doc ra chu, so; khong thi mat nguoi, tuong, nen nha bi mo oan. O rat nho thi mo luon.
    D=o.text_detector;pp=D.postprocess_op;cu=pp.box_thresh,pp.thresh;pp.box_thresh,pp.thresh=.35,.2
    try:
        for dai in (2050,3000):
            f=dai/max(w,h);X=cv2.resize(x,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC);r=D(X)[0]
            if r is None or not len(r): continue
            doc=o.text_recognizer(o.get_crop_img_list(X,np.array(r,np.float32)))[0]
            for q,(t,s) in zip(r,doc):
                q=np.array(q)/f;x0,y0=q.min(0);x1,y1=q.max(0)
                t=re.sub(r'\W','',t);s=float(s);bw,bh=(x1-x0)/w,(y1-y0)/h
                if bw*bh>(.06 if len(t)>4 and s>.5 else .02 if len(t)>2 else .008): continue
                if not (len(t)>1 and s>=.2 or t and s>=.33 and bh<.06 or bh<.02 and bw<.05 and x1-x0>(y1-y0)*1.2): continue
                p=max(6,min(x1-x0,y1-y0)*.3);che.append((x0-p,y0-p,x1+p,y1+p))
    finally: pp.box_thresh,pp.thresh=cu
    if GIAY.search(chu) or giay>=22 or dt>w*h*.16: return None
    m.setInputSize((w,h));mat=m.detect(x)[1]
    # mat lon (Tuan Hao tu chup trong nha): khong de o chu nao de len mat
    lon=[f[:4] for f in (mat if mat is not None else []) if f[3]>h*.085]
    che=[b for b in che if not any(fx-fw*.35<(b[0]+b[2])/2<fx+fw*1.35 and fy-fh*.5<(b[1]+b[3])/2<fy+fh*1.25 for fx,fy,fw,fh in lon)]
    for f in (mat if mat is not None else []):
        fx,fy,fw,fh=f[:4]
        if fh>h*.085: continue # mat lon la Tuan Hao tu chup trong nha, giu lai; mat nho la nguoi di duong
        che.append((fx-fw*.25,fy-fh*.3,fx+fw*1.25,fy+fh*1.2))
    for b in che:
        b=(max(0,int(b[0])),max(0,int(b[1])),min(w,int(b[2])),min(h,int(b[3])))
        if b[2]-b[0]<2 or b[3]-b[1]<2: continue
        v=a.crop(b);c=max(1,min(v.size)//6);a.paste(v.resize((max(1,v.size[0]//c),max(1,v.size[1]//c)),Image.BOX).resize(v.size,Image.BILINEAR).filter(ImageFilter.GaussianBlur(max(6,min(v.size)/5))),b)
    a.thumbnail((1280,1280),Image.LANCZOS);a=dong_dau(a);r=io.BytesIO();a.save(r,'JPEG',quality=74,optimize=True,progressive=True);return r.getvalue(),*a.size,len(che)
