# Goi may chu Apps Script bang the GitHub cap cho lan chay nay (dang.py co ban rieng y het)
import os,re,json,time,pathlib,urllib.request
K=pathlib.Path(__file__).resolve().parent.parent
URL=re.search(r"https://script\.google\.com/macros/s/[\w-]+/exec",(K/'web/ban-do.js').read_text(encoding='utf8'))[0]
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
