cd places
get() { for u in https://overpass-api.de/api/interpreter https://overpass.private.coffee/api/interpreter https://overpass-api.de/api/interpreter; do
  curl -sS -m 240 -A "Dropin/1.0 (+https://atmaxstudios.com/delivery/)" --data-urlencode "data=[out:json][timeout:200];nwr[name][!waterway][!boundary][type!=route]($2);out tags center qt;" $u -o $1.raw && python3 -c "import json,sys;d=json.load(open('$1.raw'));assert len(d['elements'])>100 and not d.get('remark');print('$1',len(d['elements']))" && break; sleep 40; done; }
get winneba 5.28,-0.80,5.62,-0.53
get accra 5.40,-0.45,5.85,0.10
python3 - <<'P'
import json
K=('name','alt_name','short_name','old_name','name:en','official_name','place','highway','amenity','shop','tourism','office','leisure','building','landuse','healthcare','religion','natural','man_made','railway','public_transport','operator','brand')
for f in('winneba','accra'):
    d=json.load(open(f+'.raw')); o=[]
    for e in d['elements']:
        c=e.get('center') or e
        if 'lat' in c: o.append([round(c['lat'],5),round(c['lon'],5),{k:v for k,v in e['tags'].items() if k in K}])
    json.dump(o,open(f+'.json','w'),ensure_ascii=False,separators=(',',':')); print(f,len(o))
P
rm -f *.raw
