import csv,json,random,re
from pathlib import Path
from faker import Faker
ROOT=Path(__file__).resolve().parents[1]
Faker.seed(702); rng=random.Random(702); fake=Faker('en_US')
rows=[]
for i in range(1000):
    country=['vn','us','mm'][i%3]
    edge=['unicode_name','long_address','postal_boundary','quantity_min','quantity_max'][i%5] if i<50 else 'normal'
    rows.append(dict(customer_id=f'test_customer_{i+1:04}',first_name='Test-'+('É李' if edge=='unicode_name' else fake.first_name()),last_name='Synthetic-'+fake.last_name(),email=f'team02-{i+1:04}@example.com',phone=f'+1202555{100+i%100:04}',address_1=('Synthetic '+ 'X'*245 if edge=='long_address' else f'{i+1} Fictional Test Lane'),postal_code=('00000' if edge=='postal_boundary' else {'vn':'700000','us':'00001','mm':'11181'}[country]),country_code=country,quantity=0 if edge=='quantity_min' else 1000 if edge=='quantity_max' else rng.randint(1,5),edge_case=edge))
rng.shuffle(rows)
assert len(rows)==len({r['customer_id'] for r in rows})==len({r['email'] for r in rows})==1000
assert sum(r['edge_case']!='normal' for r in rows)==50
assert all(all(str(v) for v in r.values()) and re.fullmatch(r'team02-\d{4}@example\.com',r['email']) and re.fullmatch(r'\+120255501\d{2}',r['phone']) and r['country_code'] in {'vn','us','mm'} for r in rows)
p=ROOT/'data'; p.mkdir(exist_ok=True)
(p/'customers_1000.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
with (p/'medusa_synthetic_customers_1k.csv').open('w',encoding='utf-8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=rows[0]); w.writeheader(); w.writerows(rows)
with (p/'medusa_synthetic_customers_1k.csv').open(encoding='utf-8') as f:
    assert list(csv.DictReader(f))==[{k:str(v) for k,v in r.items()} for r in rows]
assert json.loads((p/'customers_1000.json').read_text(encoding='utf-8'))==rows
print('PASS: 1000 unique IDs/emails; 50 edge cases; schema checks; CSV/JSON parity')
