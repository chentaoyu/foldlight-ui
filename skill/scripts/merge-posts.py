#!/usr/bin/env python3
"""Merge a locally authorized, extracted X account archive into a private post index.
Never access the network. Only account.js and tweets*.js are read.
"""
import argparse,csv,json,re,sys,os,tempfile
from pathlib import Path
from datetime import datetime,timezone,timedelta
TZ=timezone(timedelta(hours=8))
FIELDS=['id','date_shanghai','type','topic','excerpt','url','source']
def js(path):
 s=path.read_text(encoding='utf-8-sig').strip()
 if s.startswith('window.'):s=s.split('=',1)[1].strip().rstrip(';').strip()
 return json.loads(s)
def write(p,rows):
 p.parent.mkdir(parents=True,exist_ok=True)
 with tempfile.NamedTemporaryFile('w',dir=p.parent,delete=False,encoding='utf-8',newline='') as f:
  w=csv.DictWriter(f,fieldnames=FIELDS);w.writeheader();w.writerows(rows);n=f.name
 os.replace(n,p)
def main():
 ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('data_dir',type=Path,help='extracted archive data directory containing account.js');ap.add_argument('index',type=Path);a=ap.parse_args()
 acc=js(a.data_dir/'account.js')[0]['account']['username'].lstrip('@')
 if acc.lower()!='leviwoyun':sys.exit('Archive account does not match @Leviwoyun')
 files=[p for p in a.data_dir.glob('tweet*.js') if re.fullmatch(r'tweets?(?:-part\d+)?\.js',p.name)]
 if not files:sys.exit('No tweet archive parts found')
 rows={}
 if a.index.exists():
  with a.index.open(encoding='utf-8-sig',newline='') as f:
   reader=csv.DictReader(f)
   if reader.fieldnames!=FIELDS:sys.exit('Index header mismatch; refusing to replace')
   rows={r['id']:r for r in reader}
 old=len(rows)
 for p in sorted(files):
  for wrap in js(p):
   t=wrap['tweet'];k=str(t.get('id_str') or t['id'])
   if not k.isdecimal():raise ValueError('Invalid post id')
   ts=datetime.fromtimestamp(((int(k)>>22)+1288834974657)/1000,TZ).strftime('%Y-%m-%d %H:%M')
   v=' '.join(t.get('full_text',t.get('text','')).split())
   kind='转发' if v.startswith('RT @') else '回复' if t.get('in_reply_to_status_id_str') or t.get('in_reply_to_status_id') else '帖子'
   rows[k]=dict(zip(FIELDS,[k,ts,kind,rows.get(k,{}).get('topic','待整理'),v[:90],f'https://x.com/Leviwoyun/status/{k}','授权导出']))
 write(a.index,sorted(rows.values(),key=lambda r:int(r['id']),reverse=True));print(f'{len(rows)} records, {len(rows)-old} new')
if __name__=='__main__':main()
