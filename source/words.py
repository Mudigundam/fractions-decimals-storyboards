import json,re,glob
n=lambda s:re.sub(r'[^a-z0-9]+',' ',s.lower().replace('’',"'").replace("'",'')).strip()
raw=[]
def walk(o):
    if isinstance(o,str): raw.append(o)
    elif isinstance(o,dict): [walk(v) for v in o.values()]
    elif isinstance(o,list): [walk(v) for v in o]
for l in open('/Users/tnladmin/.claude/projects/-Users-tnladmin-Manju-Claude/285762b1-ffa7-423f-be80-e06032b69676.jsonl'):
    try: d=json.loads(l)
    except: continue
    m=d.get('message',{})
    c=m.get('content') if isinstance(m,dict) else None
    if d.get('type')=='user' and isinstance(c,list):
        for b in c:
            if isinstance(b,dict) and b.get('type')=='tool_result': walk(b.get('content'))
for f in glob.glob('/Users/tnladmin/Manju Claude/storyboards/scripts/*.txt'): raw.append(open(f).read())
dec=lambda s:s.replace('\\n',' ').replace('\\"','"').replace('\\u2019',"'")
T=' '.join(n(re.sub(r'<[^>]+>',' ',dec(dec(x)))) for x in raw)
for j in sorted(glob.glob('txt_*.json')):
    d=json.load(open(j))['L']; bad=[]
    for i,x in enumerate(d):
        parts=[p for p in re.split(r'(?<=[.?!])\s+',x) if n(p)]
        for p in parts:
            if n(p) not in T: bad.append((i+1,p))
    print(j,len(d),'lines; sentences not found:',len(bad)); [print('   ',b) for b in bad]
