# Local synthetic reference benchmark

**Session 027 · CEO-authorized follow-up · CTO · December 17, 2026**

A standalone Python reference fixture ran locally. No dataConfig product, customer data, cloud service or external API participated. The experiment tests a narrow deterministic relational workload and illustrates measured local compute; relevant product and economic assumptions remain open. Independent QA passed source and result reconciliation without a rerun. The reader shares the fixture formulas and is not a fully independent correctness oracle.

## Method

Environment: Apple M4, 10 logical CPUs, 16 GiB RAM, macOS 15.5 arm64, Python 3.14.3 standard library, single-process sequential script. Local temporary disk files and DEFLATE level 6 ZIP. One fresh Python subprocess per case in fixed order (first, repeat reuse, repeat rebuild), no managed resource guarantees, no control for OS cache or host load. Wall and process CPU seconds are separately timed with perf_counter and process_time. Peak RSS is whole-process maximum (macOS bytes converted to MiB), not allocated memory by phase. No network or spend. One trial per case; percentages and latency distributions cannot be inferred.

Customer/order/item counts exactly 10K/30K/60K and 120K/360K/720K. ID, segment, price and discount fields are synthetic integer cents; two items per order and three orders per customer. Segment A discount changes from 5% on first run to 10% on repeat; B stays 0%. Setup compares constructing an in-code configuration dictionary with loading a local JSON fixture and changing discount. The fixture is written before timing separately for each subprocess, including first/rebuild, so setup means machine-side retrieval/construction only. No human configuration authoring, interpretation, AI interactions or application screens measured. Both repeat approaches regenerate the entire output.

Pilot uses 100 customers, 300 orders and 600 items (1,000 records), with full validation. Full runs serialize CSV in batches of 10,000 orders (up to 20,000 items). Batch checks confirm relationships and net/order totals and are included in generation time. A separate full reader of the serialized files checks all expected IDs, counts, segments, references, item prices/discounts/net values and exact order totals. It shares the published fixture specification but separately computes and aggregates values. This is a reference Check-All method, with independent organizational review still pending. Negative check on pilot injects a one-cent order-total error and requires rejection. Positive checks and ZIP manifest SHA-256 verification plus ZIP CRC check must pass before any successful result. Verified local read includes decompression and hashes, no network delivery.

## Results

Times in each cell are elapsed / process CPU seconds. Batch is a subset of generation and is excluded from summed time. Total is sum of measured non-overlapping phases, excludes process startup, fixture creation outside the timing, cleanup and other harness overhead.

| Records | Mode | Setup | Pilot | Generation incl. batch | Batch subset | Full check | ZIP | Verified local read | Total elapsed / CPU | Peak RSS MiB |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 100,000 | first | 0.000004 / 0.000005 | 0.001142 / 0.001140 | 0.040316 / 0.040313 | 0.003128 / 0.003130 | 0.043318 / 0.043316 | 0.098513 / 0.098507 | 0.006700 / 0.005552 | 0.189993 / 0.188833 | 31.8 |
| 100,000 | repeat_reuse | 0.000036 / 0.000040 | 0.001100 / 0.001102 | 0.040235 / 0.040231 | 0.003102 / 0.003101 | 0.043605 / 0.043603 | 0.093773 / 0.093769 | 0.005825 / 0.005565 | 0.184574 / 0.184310 | 33.0 |
| 100,000 | repeat_rebuild | 0.000003 / 0.000005 | 0.001069 / 0.001070 | 0.040169 / 0.040168 | 0.003183 / 0.003180 | 0.042843 / 0.042841 | 0.093669 / 0.093665 | 0.005718 / 0.005446 | 0.183471 / 0.183195 | 33.4 |
| 1,200,000 | first | 0.000006 / 0.000005 | 0.001073 / 0.001073 | 0.496554 / 0.494917 | 0.037446 / 0.037431 | 0.552850 / 0.551737 | 1.120881 / 1.120556 | 0.060726 / 0.059530 | 2.232090 / 2.227818 | 151.4 |
| 1,200,000 | repeat_reuse | 0.000029 / 0.000031 | 0.001092 / 0.001093 | 0.508698 / 0.508284 | 0.038309 / 0.038286 | 0.555963 / 0.554806 | 1.079275 / 1.077958 | 0.060777 / 0.060213 | 2.205834 / 2.202385 | 148.5 |
| 1,200,000 | repeat_rebuild | 0.000003 / 0.000004 | 0.001109 / 0.001109 | 0.527267 / 0.526802 | 0.038189 / 0.038174 | 0.585336 / 0.584034 | 1.076205 / 1.076061 | 0.061398 / 0.059886 | 2.251318 / 2.247896 | 152.8 |


| Records | Mode | CSV bytes (3 files) | ZIP bytes | Accepted complete records | Corrections |
|---:|---|---:|---:|---:|---:|
| 100,000 | first | 2,098,909 | 777,991 | 100,000 | 0 |
| 100,000 | repeat_reuse | 2,101,829 | 780,126 | 100,000 | 0 |
| 100,000 | repeat_rebuild | 2,101,829 | 780,126 | 100,000 | 0 |
| 1,200,000 | first | 27,643,045 | 9,479,058 | 1,200,000 | 0 |
| 1,200,000 | repeat_reuse | 27,678,085 | 9,513,279 | 1,200,000 | 0 |
| 1,200,000 | repeat_rebuild | 27,678,085 | 9,513,279 | 1,200,000 | 0 |

All six positive attempts completed and passed validation/verified ZIP reading. No positive attempt retried and no repair path was exercised: this generator constructs valid records directly. Negative check returned `one-cent order-total corruption rejected`. The rejection demonstrates this specific error detection only. Repeat reuse and rebuild CSV SHA-256 hashes matched at each size. The first/repeat contents differ in monetary values as expected; customer file hashes remain equal. ZIP timestamps may vary independently from content. Raw manifest hashes follow for reproducibility.

- 100,000 first: customers.csv d50bcfe0852463f7a6c301d20aa1c387f22d4a4e4428fbd780605dd2a34f37d8; orders.csv 537720ac154044fc0f60906b6ea97a6e264157cd6b84db93a46ebf0c15fc0a52; items.csv 9788200136a48902281bc73c454b9e3b817b1acb00cfd71425acd75cde3ae2f2
- 100,000 repeat_reuse: customers.csv d50bcfe0852463f7a6c301d20aa1c387f22d4a4e4428fbd780605dd2a34f37d8; orders.csv 1877c1757bb5e8793df0a9c15fe87d5194d9091801482d4f35de1e912376631e; items.csv cd1bb4c22f5a20d9d6e94cb3df47d59098c0c4abf7ce5ee8b23801684d71ab6d
- 100,000 repeat_rebuild: customers.csv d50bcfe0852463f7a6c301d20aa1c387f22d4a4e4428fbd780605dd2a34f37d8; orders.csv 1877c1757bb5e8793df0a9c15fe87d5194d9091801482d4f35de1e912376631e; items.csv cd1bb4c22f5a20d9d6e94cb3df47d59098c0c4abf7ce5ee8b23801684d71ab6d
- 1,200,000 first: customers.csv 61aaba32a19ba1272b113188613cf49358860e6b151a9c91ee2c112b05eea77d; orders.csv 7821bff37d92a6024b24fc7049f0dab80c5b44fdfafe4d3aa4121d6d2fbfdc4b; items.csv 862e265d2fae391c777f57668ff4e74bdf1d33e312d8322ba3fa36bf1c533102
- 1,200,000 repeat_reuse: customers.csv 61aaba32a19ba1272b113188613cf49358860e6b151a9c91ee2c112b05eea77d; orders.csv ab4b9df0cf73b0a599a1aee46346e0e8ebd533204f7a7521feb8808bf0e062eb; items.csv 8299a5b85d1701cc8f9942b0293be6eee901825bbcb6c38251b1e2cd4b752139
- 1,200,000 repeat_rebuild: customers.csv 61aaba32a19ba1272b113188613cf49358860e6b151a9c91ee2c112b05eea77d; orders.csv ab4b9df0cf73b0a599a1aee46346e0e8ebd533204f7a7521feb8808bf0e062eb; items.csv 8299a5b85d1701cc8f9942b0293be6eee901825bbcb6c38251b1e2cd4b752139

## Interpretation

The fixture passes its stated correctness checks at both scales. ZIP compression and full validation are material measured stages even for a narrow schema. The saved-fixture lookup is microseconds and can be slower than constructing a tiny in-code dictionary; this says nothing about real customer setup or repair time. A reusable configuration's intended human-effort advantage remains untested. These are local reference timings, neither comparative competitor benchmarks nor dataConfig production throughput. The reference is highly constrained: sequential keys, fixed relationship multiplicity, tiny schema, one simple deterministic rule. It excludes AI token/latency costs, dave, complex rules and temporal dependencies, genuine discovery/setup, intentional repair/revalidation, concurrency, real data distributions, historical profiling, customer consent, persistence/metadata database, hosted task startup, network delivery and security controls. There were no observed full-pipeline failures across six positive runs; a failure probability cannot be estimated from that sample.

No decision on scale, stack, pricing or the CFO stress case is changed. Future measurements require representative broader rules, observed customer effort, independent QA, metered resource allocation, failure/repair trials, and a real hosted delivery path.

## Reproduction

Save the source block as /tmp/dc027_reference.py. Run `python3 /tmp/dc027_reference.py` for the negative check and environment. Run separately for each n/mode across {10000,120000} and {first,repeat_reuse,repeat_rebuild}, e.g. `python3 /tmp/dc027_reference.py 120000 repeat_reuse`. Assertions must remain enabled. Each run prints JSON with exact measured phase data and manifest; temporary datasets are removed.

```python
import csv
import hashlib
import json
import os
import platform
import resource
import sys
import tempfile
import time
import zipfile
from pathlib import Path

HEADERS = (("customer_id", "segment"), ("order_id", "customer_id", "total_cents"),
           ("item_id", "order_id", "unit_cents", "discount_cents", "net_cents"))
NAMES = ("customers.csv", "orders.csv", "items.csv")
BATCH = 10000

def fixture(n, discount):
    return {"customers": n, "orders": 3*n, "items": 6*n, "discount_pct": discount,
            "seed": 27, "batch_orders": BATCH}

def generate(cfg, root, batch_check):
    n, pct = cfg["customers"], cfg["discount_pct"]
    with (root/NAMES[0]).open("w", newline="") as c, (root/NAMES[1]).open("w", newline="") as o, (root/NAMES[2]).open("w", newline="") as i:
        writers = [csv.writer(f) for f in (c,o,i)]
        for w,h in zip(writers,HEADERS): w.writerow(h)
        for customer in range(1,n+1):
            writers[0].writerow((customer, "A" if customer%2 else "B"))
        for start in range(1,3*n+1,BATCH):
            orders, items = [], []
            for order in range(start,min(start+BATCH,3*n+1)):
                customer = (order-1)//3+1
                net_sum = 0
                for item in (2*order-1,2*order):
                    price = 100 + (item*37+cfg["seed"])%10000
                    discount = price*pct//100 if customer%2 else 0
                    net = price-discount
                    items.append((item,order,price,discount,net))
                    net_sum += net
                orders.append((order,customer,net_sum))
            t = time.perf_counter(); cpu = time.process_time()
            # Batch validation verifies the candidate's relationship and monetary constraints.
            for order, a, b in zip(orders,items[::2],items[1::2]):
                assert 1<=order[1]<=n and a[1]==b[1]==order[0]
                assert a[4]==a[2]-a[3] and b[4]==b[2]-b[3] and order[2]==a[4]+b[4]
            batch_check[0] += time.perf_counter()-t
            batch_check[1] += time.process_time()-cpu
            writers[1].writerows(orders); writers[2].writerows(items)

def full_check(cfg, root):
    # Independent reader: derives relationships and monetary balances directly from serialized rows.
    # Explicit sequential identity validation is a property of this reference fixture.
    n,pct = cfg["customers"],cfg["discount_pct"]
    with (root/NAMES[0]).open(newline="") as c, (root/NAMES[1]).open(newline="") as o, (root/NAMES[2]).open(newline="") as i:
        readers = [csv.reader(f) for f in (c,o,i)]
        for r,h in zip(readers,HEADERS): assert tuple(next(r))==h
        segments={}
        for expected,row in enumerate(readers[0],1):
            ident,segment=int(row[0]),row[1]
            assert ident==expected and segment==("A" if ident%2 else "B")
            segments[ident]=segment
        assert len(segments)==n
        order_totals={}
        for expected,row in enumerate(readers[1],1):
            ident,customer,total=map(int,row)
            assert ident==expected and customer in segments and customer==(ident+2)//3
            order_totals[ident]=[customer,total,0,0]
        assert len(order_totals)==3*n
        count=0
        for expected,row in enumerate(readers[2],1):
            ident,order,unit,discount,net=map(int,row)
            assert ident==expected and order in order_totals and order==(ident+1)//2
            record=order_totals[order]
            assert unit==100+(ident*37+cfg["seed"])%10000
            assert discount==(unit*pct//100 if segments[record[0]]=="A" else 0)
            assert net==unit-discount and net>=0
            record[2]+=net; record[3]+=1; count+=1
        assert count==6*n
        assert all(total==actual and count==2 for _,total,actual,count in order_totals.values())

def digest(p):
    with p.open("rb") as f: return hashlib.file_digest(f,"sha256").hexdigest()

def package(root):
    manifest={name: {"bytes": (root/name).stat().st_size, "sha256": digest(root/name)} for name in NAMES}
    with zipfile.ZipFile(root/"output.zip","w",compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for name in NAMES: z.write(root/name,name)
        z.writestr("manifest.json",json.dumps(manifest,sort_keys=True))
    return manifest

def verify(root, manifest):
    with zipfile.ZipFile(root/"output.zip") as z:
        assert json.loads(z.read("manifest.json"))==manifest
        for name in NAMES:
            with z.open(name) as f:
                assert hashlib.file_digest(f,"sha256").hexdigest()==manifest[name]["sha256"]
        assert z.testzip() is None

def run(n, mode):
    results={}
    def measure(name,fn):
        t=time.perf_counter(); c=time.process_time()
        result=fn()
        results[name]=[round(time.perf_counter()-t,6),round(time.process_time()-c,6)]
        return result
    with tempfile.TemporaryDirectory() as dirname:
        root=Path(dirname); saved=root/"config.json"
        saved.write_text(json.dumps(fixture(n,5)))
        def setup():
            if mode=="repeat_reuse":
                cfg=json.loads(saved.read_text()); cfg["discount_pct"]=10; return cfg
            return fixture(n,5 if mode=="first" else 10)
        cfg=measure("setup",setup)
        pilot=root/"pilot"; pilot.mkdir()
        pcfg=fixture(min(n,100),cfg["discount_pct"])
        measure("pilot",lambda:(generate(pcfg,pilot,[0,0]),full_check(pcfg,pilot)))
        batch=[0.,0.]
        measure("generation_including_batch",lambda:generate(cfg,root,batch))
        results["batch_subset"]=[round(x,6) for x in batch]
        measure("check_all",lambda:full_check(cfg,root))
        manifest=measure("package",lambda:package(root))
        measure("verified_local_zip_read",lambda:verify(root,manifest))
        return {"customers":n,"mode":mode,"discount_pct":cfg["discount_pct"],"timings_elapsed_cpu_seconds":results,
                "manifest":manifest,"zip_bytes":(root/"output.zip").stat().st_size,
                "process_peak_rss_native":resource.getrusage(resource.RUSAGE_SELF).ru_maxrss}

def negative():
    with tempfile.TemporaryDirectory() as dirname:
        root=Path(dirname); cfg=fixture(100,10)
        generate(cfg,root,[0,0]); full_check(cfg,root)
        p=root/"orders.csv"; rows=p.read_text().splitlines(); cols=rows[1].split(","); cols[2]=str(int(cols[2])+1); rows[1]=",".join(cols); p.write_text("\n".join(rows)+"\n")
        try: full_check(cfg,root)
        except AssertionError: return "one-cent order-total corruption rejected"
        raise RuntimeError("negative check failed")

if __name__=="__main__":
    if not __debug__: raise RuntimeError("assertions required")
    if len(sys.argv)>1:
        print(json.dumps(run(int(sys.argv[1]),sys.argv[2])))
    else:
        print(json.dumps({"python":platform.python_version(),"platform":platform.platform(),"logical_cpus":os.cpu_count(),"negative":negative()}))

```
