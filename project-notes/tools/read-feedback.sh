#!/bin/bash
# Prints the grown-up's playtest notes and ticks (tester code ARIELLETEST), oldest first.
K=sb_publishable_ad0xMIkoLVzEHZPWIW81cg_gIeEjqpS
curl -s -m 20 -X POST https://pewmdztviyrtbhtebcct.supabase.co/rest/v1/rpc/cygnus_fb_list -H "apikey: $K" -H "Authorization: Bearer $K" -H "Content-Type: application/json" -d '{"p_code":"ARIELLETEST"}' |
python3 -c "
import json,sys
d=json.load(sys.stdin)
for i in d.get('items',[]):
  e=i['entry'];w=(e.get('where') or {}).get('label','')
  if e.get('kind')=='tick': print(f\"{i['at'][:16]}  TICK {e.get('check')} = {e.get('state')}  [{w}]\")
  else: print(f\"{i['at'][:16]}  {e.get('kind','').upper()}  [{w}]  {', '.join(e.get('parts',[])+e.get('kinds',[]))} {('landed: '+e.get('landed','')) if e.get('kind')=='lesson' else ''}\n    {e.get('text','')}\")
"
