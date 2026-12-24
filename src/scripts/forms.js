export function initForms() {
  const { email, endpoint } = document.body.dataset, q = new URLSearchParams(location.search);
  document.querySelectorAll('form[data-form]').forEach((form) => {
    const msg = form.querySelector('.form-msg[role=status]'), fields = [...form.querySelectorAll('.field :is(input,select,textarea)')];
    // Trap for bots: people never see this field
    const hp = document.createElement('input'); Object.assign(hp, { name: '_gotcha', tabIndex: -1, autocomplete: 'off', className: 'hp' }); hp.setAttribute('aria-hidden', 'true'); form.append(hp);
    const check = (el) => {
      let m = ''; const v = el.value.trim();
      if (el.required && !v) m = el.tagName === 'SELECT' ? 'Choose an option.' : 'Fill in this field.';
      else if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Enter an email address like name@company.com.';
      else if (el.type === 'file' && el.files[0]?.size > 10485760) m = 'Choose a file under 10 MB.';
      el.setAttribute('aria-invalid', !!m); const e = document.getElementById(el.id + '-e'); if (e) e.textContent = m; return !m;
    };
    fields.forEach((el) => { el.addEventListener('blur', () => el.value && check(el)); el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && check(el)); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (hp.value) return;
      const bad = fields.filter((el) => !check(el)); msg.textContent = '';
      if ('booking' in form.dataset && !form.elements.slot.value) { msg.textContent = 'Choose a date and time first.'; (form.querySelector('.cal button:not(:disabled)') ?? form).focus(); return; }
      if (bad.length) { bad[0].focus(); return; }
      const data = new FormData(form); data.delete('_gotcha'); data.set('_subject', form.dataset.form);
      if (!endpoint) {
        const label = (k) => form.querySelector(`label[for="${k}"]`)?.firstChild.textContent.trim() ?? k[0].toUpperCase() + k.slice(1);
        const body = [...data].filter(([k, v]) => v && k !== '_subject' && typeof v === 'string').map(([k, v]) => `${label(k)}: ${v}`).join('\n');
        location.href = `mailto:${email}?subject=${encodeURIComponent(form.dataset.form)}&body=${encodeURIComponent(body)}`;
        msg.textContent = `Your email app should open with the message ready. Press send there to finish. If nothing opens, write to ${email}.`; return;
      }
      const btn = form.querySelector('[type=submit]'); btn.disabled = true; msg.textContent = 'Sending…';
      try {
        const r = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } }); if (!r.ok) throw 0;
        msg.textContent = 'booking' in form.dataset ? 'Thank you. We will confirm your time by email.' : 'Thank you. We have received your details and will reply by email.'; form.reset(); form.dispatchEvent(new CustomEvent('sent'));
      } catch { msg.textContent = `Your message was not sent. Check your connection and try again, or write to ${email}.`; }
      btn.disabled = false;
    });
    const r = form.querySelector(`[name=interest][data-k="${CSS.escape(q.get('interest') ?? '')}"]`); if (r) r.checked = true;
    if (q.get('topic') === 'resource' && form.elements.topic) form.elements.topic.value = 'Report or resource request';
    if ('booking' in form.dataset) try { const n = sessionStorage.getItem('celesta-note'); if (n) { form.elements.message.value = n; sessionStorage.removeItem('celesta-note'); } } catch {}
  });
}
