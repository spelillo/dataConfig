'use strict';
// Local fixtures only. Simulate approvals and completion without network services.
const assert = require('node:assert/strict');
const {visit, navigate, errors} = require('./check-038-part2-dom');
function controls(d) {
  const w = d.defaultView;
  const get = id => {
    const el = d.getElementById('wb-' + id);
    assert.ok(el, id + ' missing at ' + w.location.hash);
    return el;
  };
  function change(id, value) {
    const el = get(id);
    assert.ok(!el.disabled,id);
    el.value = value;
    assert.equal(el.value,value);
    for (const type of ['input','change']) el.dispatchEvent(new w.Event(type,{bubbles:true}));
  }
  function follow(target) {
    const el = typeof target === 'string' ? get(target) : target;
    assert.ok(el && !el.disabled, 'Unavailable action: '+target);
    return new Promise((resolve,reject)=>{
      const timer = setTimeout(()=>reject(new Error('Navigation failed: '+el.textContent)),2000);
      w.addEventListener('hashchange',()=>{clearTimeout(timer);resolve();},{once:true});
      el.click();
    });
  }
  return {get,change,follow,go:route=>navigate(w,route)};
}

async function runSaved(d, mode) {
  const {get,change,follow,go} = controls(d);
  const w = d.defaultView;
  change('distribution','Uniform');
  change('behavior','Peak season');
  get('preview').click();
  await go('editor-5');
  change('count','237');
  change('seed','137');
  change('format','JSON');
  if (mode !== 'draft') {
    await go('review');
    get('confirm-version').click();
    await follow('approve');
    assert.equal(get('run-seed').value,'137');
    assert.equal(get('run-format').value,'JSON');
    assert.ok(get('start-run').disabled);
  }
  await go('versions');
  await follow(mode === 'draft' ? 'view-current' : 'view-v1');
  const app = d.querySelector('#app');
  assert.match(app.querySelector('h2').textContent,/v1$/);
  assert.doesNotMatch(app.textContent,/Peak season|Uniform/);
  assert.match(app.textContent,/30,?000/);
  await follow(app.querySelector('[data-destination="run-review"]'));
  assert.match(app.textContent,/Ready v1/);
  assert.equal(get('run-seed').value,'42');
  assert.notEqual(get('run-format').value,'JSON');
  assert.ok(!get('run-approve').disabled && get('start-run').disabled);
  get('run-approve').click();
  change('run-seed','63');
  assert.ok(!get('run-approve').checked && get('start-run').disabled);
  get('run-approve').click();
  const store = w.wb040Store();
  const initial = store.rows.length;
  await follow('start-run');
  assert.equal(store.request.version,1);
  assert.equal(store.request.rows,100000);
  assert.equal(store.request.threshold,null);
  assert.equal(store.request.seed,63);
  if (mode === 'termination') w.wb040Terminate('Completed');
  else {
    get('next').click();
    get('next').click();
    await follow('next');
  }
  w.wb040Terminate('Completed');
  assert.equal(store.rows.length,initial+1);
  const result = store.rows.at(-1);
  assert.deepEqual([result.version,result.rows,result.threshold],[1,100000,null]);
  assert.equal(result.seed,63);
  if (mode === 'draft') {
    await go('editor-5');
    assert.equal(get('count').value,'237');
    assert.equal(get('seed').value,'137');
    assert.equal(get('format').value,'JSON');
    assert.ok(d.querySelector('[aria-label="Illustrative preview"]'));
  }
}
async function rule(d) {
  const {get,change,go} = controls(d);
  for (const bad of ['-3','']) {
    change('threshold',bad);
    change('discount','Every order');
    change('discount','Minimum subtotal');
    assert.ok(get('threshold').value && get('threshold').checkValidity());
    assert.ok(Number(get('threshold').value)>0);
    assert.doesNotMatch(get('rule-current').textContent,/\$(-3|0)\.00/);
  }
  change('discount','Every order');
  await go('editor-4');
  get('preview').click();
  await go('editor-3');
  assert.ok(get('threshold').disabled);
  await go('review');
  assert.match(d.querySelector('#app').textContent,/discount on every order/);
  await go('editor-3');
  change('discount','Minimum subtotal');
  change('threshold','137');
  await go('editor-5');
  assert.match(get('preview-data').textContent,/137\.00/);
  await go('review');
  assert.match(d.querySelector('#app').textContent,/at least \$137\.00/);
}
async function recover(d,failed) {
  const {get,change,follow} = controls(d);
  if (failed) {
    assert.ok(get('sample-approve').disabled && get('check-sample').disabled);
    await follow('use-schema-only');
  } else {
    change('name','December orders');
    await follow(d.querySelector('#app [data-destination="calibration"]'));
    await follow('schema-only');
    assert.match(d.querySelector('#app h1').textContent,/December orders/);
  }
  assert.ok(!get('field').disabled && !get('save').disabled);
  const s = d.defaultView.wb040Store();
  assert.ok(s.draft && s.schemaOnly && !s.profile);
  assert.ok(s.fields.includes('subtotal') && s.fields.includes('order_id'));
  if (!failed) {
    await controls(d).go('copy');
    const form = d.querySelector('#copy-form040');
    form.elements.version.value = '1';
    assert.match(form.elements.version.selectedOptions[0].textContent,/Retail Orders/);
    form.elements.destination.selectedIndex = 1;
    form.querySelector('[type=submit]').click();
    assert.match(d.querySelector('.copy-meta').textContent,/Retail Orders v1/);
    await follow(d.querySelector('#copy-confirm'));
    assert.match(d.querySelector('#app h1').textContent,/Retail Orders · imported snapshot/);
    console.log('PASS R1 copy selection, confirmation and destination use saved name');
  }
}

(async()=>{
  await visit('?scenario=base#versions',async d=>{
    const {follow,get,go}=controls(d);
    await follow('new');
    assert.equal(get('discount').value,'Every order');
    await go('editor-1');
    const s=d.defaultView.wb040Store();
    assert.notEqual(s.fields,s.versions[1].fields);
    assert.ok(Object.isFrozen(s.versions[1].fields));
  });
  console.log('PASS R1 Edit as new Draft copies saved fields independently');
  for (const mode of ['draft','packaging','termination']) {
    await visit('?scenario=draft-editor#editor-4',d=>runSaved(d,mode));
    console.log('PASS R1 saved v1, approval reset, completion and retained identity:',mode);
  }
  for (const scenario of ['no-entitlement','preflight-blocked','storage-blocked','credits-blocked']) {
    await visit('?scenario='+scenario+'#run-review',d=>{
      const {get}=controls(d);
      assert.ok(get('run-approve').disabled && get('start-run').disabled);
    });
  }
  console.log('PASS R1 four blocked preflights');
  await visit('?scenario=draft-editor#editor-3',rule);
  console.log('PASS R2 both discount styles through navigation, preview and review');
  await visit('?scenario=gate-fail#sample-review',d=>recover(d,true));
  await visit('?scenario=base#schema-import',d=>recover(d,false));
  console.log('PASS R3 privacy failure and named import reach editable schema-only drafts');
  assert.deepEqual(errors,[]);
})();
