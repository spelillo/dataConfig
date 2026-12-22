(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    .member039 { display:grid;gap:18px;max-width:1050px;margin:0 auto }
    .member039 .toolbar { display:flex;gap:12px;align-items:end;flex-wrap:wrap }
    .member039 .toolbar label { min-width:180px;flex:1 }
    .member039 .table-wrap { max-width:100%;overflow:auto }
    .member039 table { width:100%;border-collapse:collapse }
    .member039 th,.member039 td { text-align:left;padding:13px 10px;border-bottom:1px solid var(--line,#e5e7eb);vertical-align:middle;white-space:normal }
    .member039 th { font-size:13px;color:var(--muted,#555b65) }
    .member039 .row-actions { display:flex;gap:8px;flex-wrap:wrap }
    .member039 .record { max-width:680px;display:grid;gap:16px }
    .member039 .meta { display:grid;grid-template-columns:minmax(110px,1fr) 2fr;gap:10px;margin:0 }
    .member039 .meta dd { margin:0;overflow-wrap:anywhere }
    .member039 .meta dt { color:var(--muted,#555b65) }
    .member039 .pill { border-radius:5px;background:#eef2f7;color:#162456;padding:4px 8px;font-size:12px;font-weight:600;display:inline-block }
    .member039 .notice[hidden] { display:none }
    .member039 .tabs { display:flex;gap:8px;flex-wrap:wrap }
    .member039 .tabs button[aria-current="page"] { background:#e8edf5;color:#162456;border-color:#a9b6ca }
    .member039 .choice { display:grid;gap:10px }
    .member039 .choice label { display:flex;align-items:center;gap:9px }
    .member039 .choice input { width:18px;min-height:18px;height:18px;flex:none }
    .member039 .intro-row { display:flex;justify-content:space-between;align-items:start;gap:12px;flex-wrap:wrap }
    @media (max-width:700px) { .member039 .table-wrap { overflow-x:auto } .member039 table { min-width:650px } }
  `;
  document.head.append(style);
  const handled = new Set();
  const scenario = () => state.scenario || '';
  const button = (id,label,cls='') => `<button type="button" class="${cls}" id="${id}">${label}</button>`;
  const bind = (id,fn) => app.querySelector('#'+id)?.addEventListener('click',fn);
  const nav = (id,route) => bind(id,() => go(route));
  const fmtDate = value => new Date(value).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
  const expiry = '2027-01-12T13:00:00Z';
  const sampleInvitation = { id:'INV-0391', email:'taylor@example.com', creator:'Alex Morgan', created:'2026-12-22T13:00:00Z', expiry, status:'Pending', emailStatus:'Dispatched', copied:false };
  const sampleRequest = { id:'JOIN-1092', name:'Taylor Brooks', email:'taylor@example.com', reason:'Support the team’s analytics testing project.', status:'Pending', submitted:'2026-12-20T12:00:00Z' };
  let invitationDraft = { email:'', method:'both' };
  function bootstrap() {
    if (!Array.isArray(state.invitations)) state.invitations=[{...sampleInvitation}];
    if (!Array.isArray(state.joinRequests)) state.joinRequests=[{...sampleRequest}];
    if (!Array.isArray(state.admissions)) state.admissions = [
      { person:'Marina Patel', method:'Invitation accepted', by:'Alex Morgan', date:'2026-11-04' },
      { person:'Jordan Lee', method:'Join request approved', by:'Marina Patel', date:'2026-11-12' },
      { person:'Sam Chen', method:'Invitation accepted', by:'Alex Morgan', date:'2026-11-19' },
    ];
  }
  function scope() {
    return `<p class="small muted">${esc(state.org.name)} · ${esc(state.org.id)} · Your role: ${esc(state.role)}</p>`;
  }
  function view(title,description,body) {
    app.innerHTML = `<section class="member039">${heading(title,description)}${scope()}${body}</section>`;
  }
  function unavailable(message, route) {
    view('Record unavailable','Review the latest organization membership state.',`<section class="panel record"><p role="alert" class="notice">${esc(message)}</p>${button('m-back','Return')}</section>`);
    nav('m-back',route);
  }
  function selected(records,id) {
    return id == null ? records[0] : records.find(record=>record.id===id);
  }
  function deny(ownerOnly=false) {
    view('Access unavailable','Your current role cannot open this organization management view.',`<section class="panel record"><p role="alert" class="notice">${ownerOnly?'Only the Organization Owner can perform this action.':'Organization Owners and Administrators can manage membership.'}</p>${button('m-back','Back to members')}</section>`);
    nav('m-back','members');
  }
  function setupRole() {
    if (handled.has('role-setup')) return;
    handled.add('role-setup');
    const kind=scenario();
    const role=kind==='admin'||kind==='join-authority-lost'?'Administrator':kind==='member'?'Member':null;
    if (!role || !['members','invite','admission-audit','request-review'].includes(state.page)) return;
    state.role=role;
    state.members.find(m=>m.id===state.user.id).role=role;
    state.members.find(m=>m.id==='marina').role='Owner';
    state.memberships.find(m=>m.id===state.org.id).role=role;
  }
  function directory() {
    bootstrap();
    const controls = canManage()?button('m-invite','Invite member','primary'):'';
    view('Members','View organization members and their current roles.',`<div class="intro-row">${controls}</div>
      ${state.role==='Member'?'<p class="notice">You can view the directory. Owners and Administrators manage organization membership.</p>':''}
      <section class="panel stack"><div class="toolbar"><label>Search members<input type="search" id="m-search" placeholder="${canManage()?'Name or email':'Name'}"></label><label>Role<select id="m-role"><option>All roles</option><option>Owner</option><option>Administrator</option><option>Member</option></select></label></div>
      <div id="m-results" class="table-wrap" aria-live="polite"></div></section>`);
    nav('m-invite','invite');
    function results() {
      const value=app.querySelector('#m-search').value.trim().toLowerCase(), role=app.querySelector('#m-role').value;
      const members=state.members.filter(m=> (m.name+(canManage()?' '+m.email:'')).toLowerCase().includes(value)&&(role==='All roles'||m.role===role));
      app.querySelector('#m-results').innerHTML=members.length?`<table><thead><tr><th>Name</th>${canManage()?'<th>Email</th>':''}<th>Role</th>${canManage()?'<th>Actions</th>':''}</tr></thead><tbody>${members.map(m=>{
        const self=m.email===state.user.email;
        const mayRemove=!self&&canManage()&&(m.role==='Member'||(isOwner()&&m.role==='Administrator'));
        const mayPromote=!self&&isOwner()&&m.role==='Member';
        return `<tr><td>${esc(m.name)}${self?' <small>(You)</small>':''}</td>${canManage()?`<td>${esc(m.email)}</td>`:''}<td><span class="pill">${esc(m.role)}</span></td>${canManage()?`<td><div class="row-actions">${mayPromote?`<button data-promote="${esc(m.id)}" aria-label="Promote ${esc(m.name)}">Promote</button>`:''}${mayRemove?`<button data-remove="${esc(m.id)}" aria-label="Remove ${esc(m.name)}">Remove</button>`:''}${!mayPromote&&!mayRemove?'<span class="muted">—</span>':''}</div></td>`:''}</tr>`;
      }).join('')}</tbody></table>`:'<p role="status">No matching members. Try another name or role.</p>';
      app.querySelectorAll('[data-promote]').forEach(el=>el.onclick=()=>{state.selectedMemberId=el.dataset.promote;go('promote');});
      app.querySelectorAll('[data-remove]').forEach(el=>el.onclick=()=>{state.selectedMemberId=el.dataset.remove;go('remove');});
    }
    app.querySelector('#m-search').oninput=results;
    app.querySelector('#m-role').onchange=results;
    results();
  }
  function inviteForm() {
    if(!canManage()) return deny();
    view('Invite member','Invite someone to join this organization as a standard Member.',`<form id="m-invite-form" class="panel record"><label>Recipient email (required)<input id="m-email" type="email" autocomplete="email" required value="${esc(invitationDraft.email)}"></label>
      <fieldset class="choice"><legend>How would you like to share the invitation?</legend>
      ${[['email','Send invitation email'],['copy','Copy invitation link'],['both','Send email and copy link']].map(([value,label])=>`<label><input type="radio" name="m-method" value="${value}" ${invitationDraft.method===value?'checked':''}> ${label}</label>`).join('')}</fieldset>
      <p>One revocable invitation is valid for 21 days from creation. Membership confers no automatic Site access or spending authority.</p><p id="m-error" class="error" role="alert" hidden></p>
      <div class="actions">${button('m-back','Cancel')}<button type="submit" class="primary">Review invitation</button></div></form>`);
    nav('m-back','members');
    app.querySelector('#m-invite-form').onsubmit = event => {
      event.preventDefault();
      if(!canManage()) return deny();
      const email=app.querySelector('#m-email').value.trim().toLowerCase();
      invitationDraft={email,method:app.querySelector('[name="m-method"]:checked').value};
      if(!email) return;
      if(state.members.some(m=>m.email.toLowerCase()===email)) {
        const error=app.querySelector('#m-error');
        error.textContent='This address belongs to a current organization member.';
        error.hidden=false;
        return;
      }
      go('invite-review');
    };
  }
  function invitationReview() {
    if(!canManage()) return deny();
    bootstrap();
    if(!invitationDraft.email) invitationDraft={email:'casey@example.com',method:scenario()==='invite-email'?'email':scenario()==='invite-copy'?'copy':'both'};
    const draft=invitationDraft;
    if(state.members.some(m=>m.email.toLowerCase()===draft.email.toLowerCase()))return unavailable('The recipient is already a current organization member.','members');
    const current=state.invitations.find(i=>i.email.toLowerCase()===draft.email&&i.status==='Pending');
    view('Review invitation','Confirm the recipient and sharing method.',`<section class="panel record"><dl class="meta"><dt>Organization</dt><dd>${esc(state.org.name)} · ${esc(state.org.id)}</dd><dt>Recipient email</dt><dd>${esc(draft.email)}</dd><dt>Role</dt><dd>Member</dd><dt>Expires</dt><dd>${fmtDate(current?.expiry||expiry)} · 21 days from creation</dd><dt>Sharing</dt><dd>${draft.method==='email'?'Send invitation email':draft.method==='copy'?'Copy invitation link':'Send email and copy link'}</dd></dl>
      <p>${current?'An active invitation already exists for this address. The existing invitation and expiry will be reused.':'An invitation can be accepted once by the account with the matching verified email.'} Site content and billing information are excluded from the invitation.</p>
      <div class="actions">${button('m-edit','Back')}${button('m-confirm',draft.method==='email'?'Send invitation email':draft.method==='copy'?'Create and copy link':'Send email and copy link','primary')}</div></section>`);
    nav('m-edit','invite');
    bind('m-confirm',async()=>{
      if(!canManage()) return deny();
      if(state.members.some(m=>m.email.toLowerCase()===draft.email.toLowerCase()))return unavailable('The recipient is already a current organization member.','members');
      app.querySelector('#m-confirm').disabled=true;
      const pending=state.invitations.find(i=>i.email.toLowerCase()===draft.email&&i.status==='Pending');
      const record=pending||{id:'INV-'+(392+state.invitations.length),email:draft.email,creator:state.user.name,created:'2026-12-22T13:00:00Z',expiry,status:'Pending',emailStatus:'Not sent',copied:false};
      if(!pending) state.invitations.push(record);
      state.invitationId=record.id;
      if(draft.method!=='copy') deliver(record);
      if(draft.method!=='email') await copyLink(record);
      go('invitation-status');
    });
  }
  function deliver(record) {
    if(!canManage()||record.status!=='Pending'||['Dispatched','Uncertain'].includes(record.emailStatus))return;
    if(scenario()==='invite-email-failed'&&!handled.has('email-failed')) {
      handled.add('email-failed');record.emailStatus='Failed';
    } else if(scenario()==='invite-email-uncertain'&&!handled.has('email-uncertain')) {
      handled.add('email-uncertain');record.emailStatus='Uncertain';
    } else record.emailStatus='Dispatched';
  }
  async function copyLink(record) {
    if(!canManage()||record.status!=='Pending')return;
    if(scenario()==='invite-copy-failed'&&!handled.has('copy-failed')) {
      handled.add('copy-failed');record.copied=false;record.copyFailed=true;return;
    }
    try {
      await navigator.clipboard.writeText('https://example.invalid/invite/'+record.id);
      record.copied=true;record.copyFailed=false;
    } catch {
      record.copied=false;record.copyFailed=true;
    }
  }
  function acceptObservedInvitation(record) {
    if (record.status !== 'Pending') return false;
    const authorizer=state.members.find(m=>m.name===record.creator);
    const existing=state.members.find(m=>m.email.toLowerCase()===record.email.toLowerCase());
    if (!authorizer || !['Owner','Administrator'].includes(authorizer.role)) {
      record.status='Revoked';
      return false;
    }
    if (existing) {
      record.status='Superseded';
      return false;
    }
    const matchingRequest=state.joinRequests.find(r=>r.email.toLowerCase()===record.email.toLowerCase()&&r.status==='Pending');
    const name=matchingRequest?.name || 'Invited member';
    record.status='Accepted';
    state.members.push({id:'member-'+record.id,name,email:record.email,role:'Member'});
    state.admissions.push({person:name,method:'Invitation accepted',by:record.creator,date:'2026-12-22'});
    if (matchingRequest) {
      matchingRequest.status='Approved';
      matchingRequest.authorizedBy=record.creator;
      matchingRequest.resolution='Invitation accepted';
    }
    return true;
  }
  function invitationStatus() {
    if(!canManage()) return deny();
    bootstrap();
    const record=selected(state.invitations,state.invitationId);
    if(!record)return unavailable('This invitation is unavailable.','invitations');
    const method=scenario();
    if(!state.invitationId && ['invite-email-failed','invite-email-uncertain','invite-copy-failed'].includes(method) && !handled.has('direct-status')) {
      handled.add('direct-status');record.emailStatus=method==='invite-email-failed'?'Failed':method==='invite-email-uncertain'?'Uncertain':'Not sent';record.copyFailed=method==='invite-copy-failed';
    }
    if (method==='invite-expired'&&!handled.has('direct-expiry')) {
      handled.add('direct-expiry');
      record.created='2026-11-29T13:00:00Z';
      record.expiry='2026-12-20T13:00:00Z';
      record.status='Expired';
    }
    if (method==='invite-accepted'&&!handled.has('direct-accept')) {
      handled.add('direct-accept');
      acceptObservedInvitation(record);
    }
    const active=record.status==='Pending';
    view('Invitation status','Track the email submission, link and membership acceptance separately.',`<section class="panel record"><dl class="meta"><dt>Organization</dt><dd>${esc(state.org.name)} · ${esc(state.org.id)}</dd><dt>Email</dt><dd>${esc(record.email)}</dd><dt>Role</dt><dd>Member</dd><dt>Expires</dt><dd>${fmtDate(record.expiry)}</dd><dt>Invitation</dt><dd>${esc(record.status)}</dd><dt>Email submission</dt><dd>${esc(record.emailStatus)}</dd><dt>Link</dt><dd>${record.copied?'Example link copied':record.copyFailed?'Copy failed — select the example below':'Not copied'}</dd></dl>
      <p class="notice" role="status">${record.emailStatus==='Dispatched'?'Email dispatch confirmed in this fixture. Delivery and membership acceptance are separate.':record.emailStatus==='Uncertain'?'The email submission outcome is uncertain. Check the original attempt before retrying.':record.emailStatus==='Failed'?'Email dispatch failed. The invitation link is still active.':'No invitation email has been sent.'}</p>
      ${active?`<label>Example invitation link<input readonly id="m-link" value="https://example.invalid/invite/${esc(record.id)}"></label>`:''}<p class="small muted">Illustrative fixture. No email or live membership change occurs. Copied links are illustrative and cannot be redeemed.</p>
      <div class="actions">${active?button('m-copy','Copy link'):''}${active&&record.emailStatus==='Uncertain'?button('m-check','Check original attempt'):''}${active&&['Failed','Not sent'].includes(record.emailStatus)?button('m-send',record.emailStatus==='Failed'?'Retry email':'Send invitation email'):''}${button('m-list','Back to invitations')}</div></section>
      ${active ? `<section class="panel review-controls stack"><h2>Wireframe scenario controls</h2><p>Preview verified acceptance by the invited account, or expiration after the 21-day period.</p><div class="actions">${button('m-observe-accepted','Show verified recipient acceptance')}${button('m-observe-expired','Show expired invitation')}</div></section>` : `<section class="panel stack"><p role="status">${record.status==='Accepted'?'The invited account accepted. Membership is active. The invitation link can no longer be used.':record.status==='Expired'?'The invitation link expired. You can issue a new invitation.':'This invitation is no longer available.'}</p>${button('m-members','View members')}</section>`}`);
    nav('m-list','invitations');nav('m-members','members');
    bind('m-observe-accepted',()=>{
      if(!canManage())return deny();
      if(acceptObservedInvitation(record))toast('Recipient acceptance verified.');
      invitationStatus();
    });
    bind('m-observe-expired',()=>{
      if(!canManage())return deny();
      if(record.status==='Pending'){record.status='Expired';toast('Invitation expired.');}
      invitationStatus();
    });
    bind('m-copy',async()=>{await copyLink(record);invitationStatus();app.querySelector('#m-link')?.focus();app.querySelector('#m-link')?.select();});
    bind('m-check',()=>{if(!canManage()||record.status!=='Pending')return deny();record.emailStatus='Dispatched';invitationStatus();});
    bind('m-send',()=>{deliver(record);invitationStatus();});
  }
  function invitations() {
    if(!canManage())return deny();
    bootstrap();
    view('Invitations','Review pending invitations and their status.',`<div class="intro-row">${button('m-invite','Invite member','primary')}</div><section class="panel table-wrap">${state.invitations.length?`<table><thead><tr><th>Recipient</th><th>Expires</th><th>Status</th><th>Actions</th></tr></thead><tbody>${state.invitations.map(i=>`<tr><td>${esc(i.email)}<br><small>Invited by ${esc(i.creator)}</small></td><td>${fmtDate(i.expiry)}</td><td>${esc(i.status)}</td><td><div class="row-actions"><button data-invitation="${esc(i.id)}">Details</button>${i.status==='Pending'?`<button data-revoke="${esc(i.id)}">Revoke</button>`:''}</div></td></tr>`).join('')}</tbody></table>`:'<p>No invitations yet. Invite a member to get started.</p>'}</section>`);
    nav('m-invite','invite');
    app.querySelectorAll('[data-invitation]').forEach(el=>el.onclick=()=>{state.invitationId=el.dataset.invitation;go('invitation-status');});
    app.querySelectorAll('[data-revoke]').forEach(el=>el.onclick=()=>{state.invitationId=el.dataset.revoke;go('revoke-invitation');});
  }
  function revokeInvitation() {
    if(!canManage())return deny();
    bootstrap();
    const record=selected(state.invitations,state.invitationId);
    if(!record)return unavailable('This invitation is unavailable.','invitations');
    view('Revoke invitation','Confirm the invitation you wish to revoke.',`<section class="panel record"><p>Revoke the invitation to <strong>${esc(record.email)}</strong> for ${esc(state.org.name)}? The invitation link will stop working wherever it was shared. Existing membership is unaffected.</p><div class="actions">${button('m-cancel','Cancel')}${button('m-revoke','Revoke invitation','primary')}</div></section>`);
    nav('m-cancel','invitations');app.querySelector('#m-cancel').focus();
    bind('m-revoke',()=>{if(!canManage())return deny();if(scenario()==='invite-revoke-race'&&!handled.has('revocation-race')) {
      handled.add('revocation-race');
      if(acceptObservedInvitation(record)){toast('Acceptance was confirmed before revocation. Membership remains active.');state.invitationId=record.id;go('invitation-status');return;}
    }
    if(record.status==='Pending'){record.status='Revoked';toast('Invitation revoked.');}go('invitations');});
  }
  function requests() {
    if(!canManage())return deny();
    bootstrap();
    view('Join requests','Review requests from verified organization accounts.',`<section class="panel table-wrap">${state.joinRequests.length?`<table><thead><tr><th>Applicant</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead><tbody>${state.joinRequests.map(r=>`<tr><td>${esc(r.name)}<br><small>${esc(r.email)}</small></td><td>${fmtDate(r.submitted)}</td><td>${esc(r.status)}</td><td><button data-review="${esc(r.id)}">${r.status==='Pending'?'Review':'Details'}</button></td></tr>`).join('')}</tbody></table>`:'<p>No join requests to review.</p>'}</section>`);

    app.querySelectorAll('[data-review]').forEach(el=>el.onclick=()=>{state.joinRequestId=el.dataset.review;go('request-review');});
  }
  function requestReview() {
    if(!canManage())return deny();
    bootstrap();
    const request=selected(state.joinRequests,state.joinRequestId);
    if(!request)return unavailable('This request is unavailable.','requests');
    view('Review join request','Confirm the applicant and decide whether to grant standard membership.',`<section class="panel record"><dl class="meta"><dt>Organization</dt><dd>${esc(state.org.name)} · ${esc(state.org.id)}</dd><dt>Applicant</dt><dd>${esc(request.name)}</dd><dt>Verified email</dt><dd>${esc(request.email)}</dd><dt>Reason</dt><dd>${esc(request.reason||'No reason supplied.')}</dd><dt>Status</dt><dd>${esc(request.status)}</dd></dl><p>Email verification establishes control of the address. Approval grants Member access only, with separate Site and spending permissions.</p>
      <div class="actions">${button('m-back','Back')}${request.status==='Pending'?button('m-decline','Decline')+button('m-approve','Approve member','primary'):''}</div></section>`);
    nav('m-back','requests');
    function resolve(approved) {
      if(scenario()==='join-authority-lost'&&!handled.has('lost')) {
        handled.add('lost');state.role='Member';state.members.find(m=>m.id===state.user.id).role='Member';state.memberships.find(m=>m.id===state.org.id).role='Member';deny();return;
      }
      if(!canManage())return deny();
      if(request.status!=='Pending')return requestReview();
      if(scenario()==='join-race'&&!handled.has('race')) {
        handled.add('race');request.status='Withdrawn';toast('The applicant withdrew this request before approval could be confirmed.');requestReview();return;
      }
      request.status=approved?'Approved':'Declined';
      request.authorizedBy=state.user.name;
      if(approved) {
        state.invitations.filter(i=>i.email.toLowerCase()===request.email.toLowerCase()&&i.status==='Pending').forEach(i=>{i.status='Superseded';});
      }
      if(approved&&!state.members.some(m=>m.email.toLowerCase()===request.email.toLowerCase())) {
        state.members.push({id:'member-'+request.id,name:request.name,email:request.email,role:'Member'});
        state.admissions.push({person:request.name,method:'Join request approved',by:state.user.name,date:'2026-12-22'});
      }
      toast(approved?'Membership approved.':'Join request declined.');
      requestReview();
    }
    bind('m-decline',()=>resolve(false));
    bind('m-approve',()=>resolve(true));
  }
  function admissionAudit() {
    if(!isOwner())return deny(true);
    bootstrap();
    view('Admission history','Review who authorized organization invitations and admissions.',`<section class="panel stack"><h2>Admissions</h2><div class="table-wrap"><table><thead><tr><th>Person</th><th>Admission</th><th>Authorized by</th><th>Date</th></tr></thead><tbody>${state.admissions.map(a=>`<tr><td>${esc(a.person)}</td><td>${esc(a.method)}</td><td>${esc(a.by)}</td><td>${fmtDate(a.date)}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="panel stack"><h2>Invitation and request decisions</h2><div class="table-wrap"><table><thead><tr><th>Person</th><th>Decision</th><th>Authorized by</th></tr></thead><tbody>${state.invitations.map(i=>`<tr><td>${esc(i.email)}</td><td>Invitation · ${esc(i.status)}</td><td>${esc(i.creator)}</td></tr>`).join('')}${state.joinRequests.filter(r=>r.authorizedBy).map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.status)}</td><td>${esc(r.authorizedBy)}</td></tr>`).join('')}</tbody></table></div></section>`);

  }
  function promote() {
    if(!isOwner())return deny(true);
    const member=state.selectedMemberId==null?state.members.find(m=>m.role==='Member'):state.members.find(m=>m.id===state.selectedMemberId);
    if(!member||member.role!=='Member')return unavailable('The selected member is unavailable or no longer eligible.','members');
    view('Promote to Administrator','Confirm a role change for the selected member.',`<section class="panel record"><p><strong>${esc(member.name)}</strong> · ${esc(member.email)}</p><p>Administrator access permits membership invitations, approvals and removal of standard Members, plus automatic Read access to organization Sites. Billing visibility remains with the Organization Owner; spending and Site editing rights are separate.</p><div class="actions">${button('m-back','Cancel')}${button('m-promote','Promote to Administrator','primary')}</div></section>`);
    nav('m-back','members');
    bind('m-promote',()=>{if(!isOwner())return deny(true);const latest=state.members.find(m=>m.id===member.id);if(!latest||latest.role!=='Member')return unavailable('The selected member is unavailable or no longer eligible.','members');latest.role='Administrator';toast('Member promoted to Administrator.');go('members');});
  }
  function render(page) {
    bootstrap();
    setupRole();
    const map={members:directory,invite:inviteForm,'invite-review':invitationReview,'invitation-status':invitationStatus,invitations,'revoke-invitation':revokeInvitation,requests,'request-review':requestReview,'admission-audit':admissionAudit,promote};
    return map[page]();
  }
  register('Organization members and admissions',[
    ['Active members · Owner','members'],['Active members · Administrator','members','admin'],['Active members · Member','members','member'],
    ['Invite member','invite'],['Review email invitation','invite-review','invite-email'],['Review copied link','invite-review','invite-copy'],['Review both delivery methods','invite-review','invite-both'],
    ['Invitations','invitations'],['Invitation details','invitation-status'],['Email dispatch failed','invitation-status','invite-email-failed'],['Email dispatch uncertain','invitation-status','invite-email-uncertain'],['Copy failure','invitation-status','invite-copy-failed'],['Revoke invitation','revoke-invitation'],['Accepted invitation','invitation-status','invite-accepted'],['Expired invitation','invitation-status','invite-expired'],['Acceptance racing revocation','revoke-invitation','invite-revoke-race'],
    ['Join requests','requests'],['Review join request','request-review'],['Withdrawal race','request-review','join-race'],['Reviewer authority lost','request-review','join-authority-lost'],['Admission history','admission-audit'],['Promotion review','promote'],['Restricted admission history','admission-audit','admin'],['Restricted invite','invite','member']
  ],render);
})();
