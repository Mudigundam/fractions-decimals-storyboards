import subprocess,json,wave,sys,glob
from concurrent.futures import ThreadPoolExecutor as TP
R=22050
import os
def one(a):
    f,s=a; c=f+'.txt'
    if os.path.exists(f) and os.path.exists(c) and open(c).read()==s: return
    open(c,'w').write(s); subprocess.run(['say','-v','Aman','-r','165','-o',f,'--data-format=LEI16@22050',s],check=True)
jobs=[];D={}
for j in glob.glob('txt_*.json'):
    i=j[4:-5]; D[i]=json.load(open(j)); jobs+=[(f'w_{i}_{n}.wav',s) for n,s in enumerate(D[i]['L'])]
with TP(5) as p: list(p.map(one,jobs))
def mk(i):
    d=D[i];t=.3;rows=[];pcm=b'\0\0'*int(.3*R)
    for n,g in enumerate(d['G']):
        w=wave.open(f'w_{i}_{n}.wav');x=w.readframes(w.getnframes());l=len(x)/2/R;assert l>.3,(i,n)
        rows.append([round(t,3),round(l,3)]);pcm+=x+b'\0\0'*int(g*R);t+=l+int(g*R)/R
    pcm+=b'\0\0'*int(1.6*R)
    w=wave.open(i+'.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes(pcm);w.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b','24000',i+'.wav',i+'.m4a'],check=True)
    json.dump({'rows':rows,'total':round(len(pcm)/2/R,2)},open(f'time_{i}.json','w')); return i,round(len(pcm)/2/R)
with TP(5) as p: print(list(p.map(mk,D)))
