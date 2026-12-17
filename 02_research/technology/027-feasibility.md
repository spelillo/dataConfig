# Technology feasibility — public evidence review

**R02-003 v1 · 2026-12-17 · Evidence accessed 2026-12-17**
**Status:** desk research only; no benchmark run, stack choice, or performance guarantee.

## Finding

No located published benchmark executes dataConfig's full workflow: dave-assisted rule interpretation, deterministic relational generation, pilot, incremental batch checks, independent exhaustive Check-All, repair/revalidation, packaging, and ZIP delivery. Public data-generation examples establish that simple generation can be fast at large scale, but do not establish correctness or end-to-end accepted throughput. Complex customer rules and exhaustive independent validation remain unquantified. Treat 1.2M as an ambition requiring measurement; retain 100K as the fallback. The product's mandatory complete Check-All gate means generated rows per second alone cannot establish a deliverable SLA.

## Published evidence (not directly comparable)

| Source / method | Scale and reported result | Environment / memory | Failures, bytes, AI, accepted throughput | Applicability and exclusions |
|---|---|---|---|---|
| Snowflake, “Synthetic Data Generation at Scale – Part 1” (2019; [article](https://www.snowflake.com/en/blog/synthetic-data-generation-at-scale-part-1/)) | pydbgen/Faker: author reports ~10 min for 100K rows and ~2 hours for 1M. Snowflake SQL generator: ~8 min for 1B rows on “smallest cluster.” | Cluster hardware and memory not stated in accessible report. | No AI units, output byte count, failure/retry rate, validation, repair, ZIP, or accepted-delivery throughput reported. | Useful warning that implementation/method dominates; simple generated columns, not relational business-rule workflow. Reported comparison is author-specific, not controlled cross-platform benchmark. |
| TPC-DS dsdgen reference generation via Dremio methodology ([Dremio](https://www.dremio.com/blog/dremio-benchmarking-methodology/)) | Reports 200–300 GB/hour serially on 2–3 GHz x86; suggests parallel streams. | CPU frequency given; RAM not given. | No AI, validation, failures, ZIP, or accepted throughput. Data volume not row-count comparable. | Standard benchmark data generation, not customer-specific realistic rules; loading/massaging separate. |
| AWS Labs Data on EKS TPC-DS example ([guide](https://awslabs.github.io/data-on-eks/docs/datastacks/databases/starrocks-on-eks/tpcds-benchmark)) | Approx. 1 TB dataset generated in ~2 hours with 32 parallel dsdgen workers. | Memory-optimized Graviton instance; exact type and RAM not specified on cited page. 1 TiB PVC. | Reported ~911 GB raw files, ~10,015 files. No AI, errors/retries, Check-All, repair, ZIP or accepted deliveries. | Demonstrates parallel benchmark-data preparation, not complete pipeline. |
| TPCgen-rs project report ([README](https://github.com/datafusion-contrib/tpcgen-rs/blob/main/tpcgen-cli/README.md)) | On 8-core AWS c8gn.2xlarge: SF1 1.77s, SF10 12s, SF100 102.13s, SF300 297.89s for its Parquet generation. DuckDB export OOM at SF100/SF300 on 16GB host; native DuckDB format generation completed (19m42s and 56m20s). | 8-core instance; comparison machine 16 GB RAM (README says OOM there). | Output sizes, retry counts, AI, validation and accepted rate absent. | Project-reported results, not an audited benchmark; TPC-DS structure differs from required workload. OOM is an observed failure, not an accepted output. |
| StarRocks TPC-DS query benchmark ([documentation](https://docs.starrocks.io/docs/benchmarking/TPC_DS_Benchmark/)) | 1 TB TPC-DS, 99 queries; warmed once then averaged over three runs. | Five AWS m6id.4xlarge hosts, each 16 vCPU/64 GiB; software versions listed. | Measures query latency, not generation or validation; no accepted-generation throughput. | Relevant only as evidence that hardware, warmup, query mix, and memory must be disclosed; not a generation benchmark. |

TPC-DS defines scale in approximate raw-data bytes, not dataConfig's total record count ([TPC-DS specification](https://tpc.org/tpc_documents_current_versions/pdf/tpc-ds_v2.13.0.pdf), accessed 2026-12-17). These sources cannot be normalized reliably to 100K/1.2M rows without schema, row width, rule complexity and output-format assumptions.

## Workflow implications by size and rule complexity

| Stage | 100K total rows | 1.2M total rows | Simple rules | Complex rules |
|---|---|---|---|---|
| dave assistance / configuration | AI units and latency unknown; count prompts, input/output tokens, retries and human minutes. | Same uncertainty; config may not scale with rows, but rule review may. | Few constraints likely reduce interaction, unmeasured. | Cross-table totals, temporal dependencies, ambiguity can increase iterations; unmeasured. |
| Deterministic generation | No applicable end-to-end benchmark. | 12x rows at fixed 10K/30K/60K mix; scaling need not be linear. | Independent columns may stream; relational joins/IDs add work. | Dependency ordering, stateful behavior and reconciliation add compute/memory. |
| Pilot | Required before full generation; pilot size and time unspecified. | Pilot remains a subset, cannot prove full candidate. | Early schema/constraint checks likely straightforward. | Pilot may miss rare combinations; cannot relax complete checks. |
| Batch validation | Time/bytes unknown; measure by batch and rule count. | More rows and cross-batch references may require state/indexing. | Type/key/reference checks. | Business, temporal and cross-table checks; hard to estimate absent rule corpus. |
| Independent full Check-All | Must check every row plus aggregates/cross-table integrity. | Exhaustive pass on 12x rows; likely major scale driver, exact multiplier unknown. | Simpler predicates may be cheaper. | Rule execution and cross-table state may dominate; unknown. |
| Repair and revalidation | Frequency unknown; include all failed attempts and affected dependent rows. | Failures could touch broader dependency scopes. | Deterministic repairs may be narrow. | Ambiguity escalates; regeneration and full affected-scope recheck cost unknown. |
| ZIP and download | Bytes depend on schema, formats and compression; unknown. | Likely larger artifact; no source allows defensible byte prediction. | No defensible row-to-byte ratio. | Richer values may increase bytes, but compression can reverse simple assumptions. |

For both sizes, distinguish generated rows from **accepted complete deliveries**. Failed attempts consume resources but contribute zero accepted throughput. No evidence supports a numeric failure/retry rate or end-to-end time bound.

## CTO-approved CFO stress scenarios

The following finite numerical cases are deliberately chosen sensitivity inputs, not sourced performance bounds, forecasts, observed costs or guarantees. They are accepted by CTO for conditional cost arithmetic only. In the cases, simple means valid keys, references and matching order totals with fixed discount; complex adds conditional discount, temporal eligibility, correlated customer behavior, and one repair plus independent recheck. Vary the rates and assumptions separately. Use decimal GB for storage/transfer and convert to the billing unit on the applicable rate card. Memory allocation is expressed in GiB.

| Phase (elapsed minutes, assuming serial execution) | 100K simple | 100K complex | 1.2M simple | 1.2M complex |
|---|---:|---:|---:|---:|
| dave orchestration and preflight | 1 | 2 | 1 | 2 |
| Pilot generation/checks | 0.5 | 1 | 0.5 | 1 |
| Full deterministic generation | 2 | 5 | 24 | 60 |
| Incremental batch validation | 1 | 3 | 12 | 36 |
| Independent full Check-All | 2 | 7 | 24 | 84 |
| Repair and independent recheck | 0 | 3 | 0 | 36 |
| ZIP/checksum and delivery preparation | 1 | 2 | 12 | 24 |
| **Total minutes** | **7.5** | **23** | **73.5** | **243** |

| Per complete attempt, before failure inflation | 100K simple | 100K complex | 1.2M simple | 1.2M complex |
|---|---:|---:|---:|---:|
| Allocated vCPU / GiB throughout | 2 / 4 | 4 / 8 | 2 / 4 | 4 / 8 |
| vCPU-hours | 0.25 | 1.5333 | 2.45 | 16.2 |
| GiB-hours | 0.5 | 3.0667 | 4.9 | 32.4 |
| dave input/output tokens, first configuration | 20K / 4K | 80K / 16K | 20K / 4K | 80K / 16K |
| dave input/output tokens, repeat configuration | 5K / 1K | 40K / 8K | 5K / 1K | 40K / 8K |
| DB reads / writes | 1000 / 500 | 4000 / 2000 | 12000 / 6000 | 48000 / 24000 |
| Retained metadata, GB per attempt | .001 | .005 | .001 | .005 |
| Uncompressed candidate, GB | .02 | .05 | .24 | .60 |
| Scratch GB per attempt, assumed held for elapsed minutes above | .06 | .20 | .72 | 2.40 |
| Accepted ZIP, GB | .01 | .025 | .12 | .30 |
| Full downloads per delivery | 1 | 3 | 1 | 3 |
| Illustrative failed attempts per accepted delivery | .05 | .5 | .05 | .5 |

Arithmetic and scope:

- Resource sizing uses the listed minutes × allocation / 60. Scale is an intentional 12x multiplier for row-processing phases with fixed preflight/pilot. Actual scaling may be nonlinear. No benchmark was run. AI units are human-chosen brackets for configuration/review only. AI generation of individual records is excluded by the deterministic design. DB counts model metadata and batch coordination, with file-based candidate scans accounted in compute/scratch. Test a sensitivity case with one write and two reads per generated row if persistence requires per-row DB operations. Actual backend architecture remains open.
- For A accepted jobs per month and f failures per accepted job, expected attempts T=A×(1+f). Multiply compute, memory, scratch GB-hours, DB operations, and AI by the applicable attempt count. Conservatively charge each failed attempt the full resource bundle, including packaging time, although partials may fail sooner. Failures have no customer-downloadable ZIP and zero accepted records. The assumed complex repair is already included in the attempt phase table, distinct from outright failed attempts. Fractional counts represent expected values across cohorts, not literal fractional jobs. Stress an additional f=1 case.
- For a month beginning with no inventory, one new configuration plus A−1 repeat jobs, first and repeat AI token totals are [first+(A−1)×repeat]×(1+f). Additional clarifications may exceed these inputs. Vary the number of new configurations independently. Apply provider-specific input and output rates separately.
- Scratch storage GB-month = T×scratch GB×elapsed hours / 720, assuming a 30-day month, immediate scratch cleanup after each attempt, and no overlapping storage charging; test delayed cleanup of failed artifacts, subject to policy. Retained storage in the month is A×ZIP GB plus T×metadata GB if every delivery and metadata record is held for a full month. Half-month average is an alternative for uniform arrivals. Add all prior retained inventory and backups separately. ZIP transfer = A×ZIP GB×download count; validate separately the cost of upload/internal transfer/retries and object API operations. Assume one successful object PUT per delivery and one GET per download; charge one partial PUT per failed attempt conservatively if needed.
- First month stress example, all jobs 100K simple, A=1: 1.05 attempts, .2625 vCPU-hours, .525 GiB-hours, 21K input/4.2K output tokens, 1050 reads/525 writes, .01 GB retained ZIP, .00105 GB retained metadata, .01 GB download transfer.
- First month frequent example, all jobs 100K simple, A=20: 21 attempts, 5.25 vCPU-hours, 10.5 GiB-hours, 120.75K input/24.15K output tokens, 21K reads/10.5K writes, .20 GB retained ZIP, .021 GB retained metadata, .20 GB transfer.
- First month high-repair example, all jobs 1.2M complex, A=20: 30 attempts, 486 vCPU-hours, 972 GiB-hours, 1.26M input/252K output tokens, 1.44M reads/720K writes, 6 GB retained ZIP, .15 GB retained metadata, 18 GB transfer.
- Apply the same formula to A=1 high-repair and all other cross combinations. The cost of accepted jobs is all attempt-variable costs divided by A; account-wide fixed overhead is separate. These cases intentionally span substantially different workloads and cannot establish unit economics without instrumentation. Retain the 100K fallback if higher scale incurs materially greater measured cost.

## Reproducible measurement plan (future authorization required)

1. Freeze a versioned common request: 10K customers, 30K orders, 60K items (100K); multiply each by 12 (1.2M). Preserve row mix. Define one simple and one complex rule pack, including changed discount rule for repeat run.
2. Record hardware/software/runtime versions, CPU allocation, RAM limit and peak RSS, storage, concurrency, region, warm/cold cache, output format and seed. Record dave model and token metering if observable.
3. Capture timestamps and resource counters for dave, generation, pilot, each batch, independent full Check-All, each repair/revalidation, ZIP/checksum, artifact availability and download. Track input/output bytes, DB operations, retries, failed attempts and accepted artifact bytes.
4. Perform repeated trials at each size/rule pair, reporting distributions and all failures; exclude no failed run silently. Report raw generated throughput and accepted complete deliveries/hour separately.
5. Compare first delivery with a repeat after changing the discount rule: customer hands-on minutes, elapsed time to usable download, accepted records, manual corrections, dave calls/tokens, resource totals. Include customer effort and quality defect counts by V01–V06; zero unresolved blocking defects required.
6. Measure downloads separately, including repeat-download artifact reuse and transfer; verify ZIP checksum. Record transient versus retained bytes and deletion/purge scope.
7. For a future pilot, independently review workload and Check-All evidence; do not infer production performance from a single run.

## Privacy and retention risks for CISO

Session 014 requires sensitive-field/row replacement locally before sample submission, consistent substitutions across related tables, mappings retained only by the customer, and discarding the transformed sample after profiling while retaining an approved derived profile. Replacement alone does not establish privacy: combinations and rare patterns can expose confidential or identifying facts. Document local file handling, temporary files, backups, crash dumps, telemetry/log redaction, profile content, retention/deletion, and account-closure purge. Never upload raw/replacement-mapped customer data for this research. Session 017 further requires access revocation, controlled purge, and separation of private diagnostics from shared Library knowledge.

## Sources

Accessed 2026-12-17. Publication dates are as stated by source where available; otherwise not stated.

- “Synthetic Data Generation at Scale – Part 1,” Snowflake, 2019 (source page), https://www.snowflake.com/en/blog/synthetic-data-generation-at-scale-part-1/.
- “Benchmarking Methodology,” Dremio, publication date not stated, https://www.dremio.com/blog/dremio-benchmarking-methodology/.
- “TPC-DS Benchmark,” AWS Labs Data on EKS, date not stated, https://awslabs.github.io/data-on-eks/docs/datastacks/databases/starrocks-on-eks/tpcds-benchmark.
- “tpcgen-cli README,” datafusion-contrib, rolling repository, https://github.com/datafusion-contrib/tpcgen-rs/blob/main/tpcgen-cli/README.md.
- “TPC-DS Benchmarking,” StarRocks, date not stated, https://docs.starrocks.io/docs/benchmarking/TPC_DS_Benchmark/.
- “TPC-DS Specification v2.13,” Transaction Processing Performance Council, https://tpc.org/tpc_documents_current_versions/pdf/tpc-ds_v2.13.0.pdf.

**Worker self-review:** source-reported results are labeled and limitations retained; no incompatible row/byte units are converted; unknowns are not presented as failures; stage requirements follow Sessions 013/014/017. Scope limited to public desk research and this named file. CTO review completed.

**CTO review (Session 027):** accepted desk-research report with revisions to clarify native DuckDB generation versus Parquet export, capture AWS reported raw bytes, and provide explicit hypothetical numerical scenarios for CFO. Verified key source details and arithmetic. No comparable accepted-throughput evidence found. No independent Engineering/Data & Generation QA triggered because the work was research only. Worker requested GPT-6 Luna, Standard medium, relaunched after interruption. Actual runtime settings and usage unavailable.
