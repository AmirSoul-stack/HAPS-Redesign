// High Altitude Property Services: menu, hero video, 52-week calendar, sample report, consultation form.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const put = (k, v) => { const e = $(`[data-b="${k}"]`); if (e) e.textContent = v; };

  // Phone menu
  const menu = $('[data-act="toggleMenu"]'), nav = $('header nav');
  if (menu) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu';
  });

  // Hero video with a pause button. It stays paused for people who ask for less motion.
  const vid = $('video'), play = $('[data-act="togglePlay"]');
  if (vid) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const show = () => {
      play.setAttribute('aria-label', vid.paused ? 'Play background video' : 'Pause background video');
      $('path', play).setAttribute('d', vid.paused ? 'M4 2l10 6-10 6z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z');
    };
    const go = () => { if (calm.matches) { vid.autoplay = false; vid.pause(); } else vid.play().catch(show); };
    vid.addEventListener('play', show); vid.addEventListener('pause', show);
    play.addEventListener('click', () => (vid.paused ? vid.play().catch(show) : vid.pause()));
    calm.addEventListener('change', go); go(); show();
  }

  // 52 weeks: each press on a month adds a week the owner is there
  const months = $$('.mo');
  if (months.length) {
    const N = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const C = [5,4,4,5,4,4,5,4,4,5,4,4];
    const T = ['Snow and ice cleared. Roof watched for ice dams. Heating and pipe insulation checked.',
      'Heat read in every zone. Water run at every fixture. Roof watched for ice dams.',
      'Snow still coming, thaw starting. Roof, gutters and heat tape watched closely.',
      'Deck drains cleared for the melt. Heat stays on, because the nights still freeze.',
      'Irrigation on once the hard freezes pass. Snowmelt off, patio furniture out.',
      'Flowers planted, windows washed, cooling uncovered and running.',
      'Grounds watered and tidy. Hot tub looked after. Doors, locks and alarm checked.',
      'Flowers and grounds kept up. Paint, decks and roof looked over before fall.',
      'Irrigation blown out ahead of the freeze. Boiler inspected and cleaned.',
      'Heat tape and snowmelt tested. Roof inspected. Patio furniture cleaned and stored.',
      'First snow cleared. Fireplaces checked. The house readied for ski season.',
      'Holiday trees and lights up. Snow cleared. Heat and kitchen ready for arrivals.'];
    const PRE = { Holidays: [[1,0,0,0,0,0,0,0,0,0,1,2], 11], 'Ski season': [[5,4,4,0,0,0,0,0,0,0,0,2], 0], Summer: [[0,0,0,0,0,4,5,4,0,0,0,0], 6], Clear: [Array(12).fill(0), 1] };
    const pres = $$('[aria-label="Examples"] button');
    let on = [1,2,1,0,0,0,2,1,0,0,0,2], f = 1;
    const draw = () => {
      months.forEach((b, m) => {
        b.setAttribute('aria-label', `${N[m]}, ${on[m]} of ${C[m]} weeks here. Press to ${on[m] < C[m] ? 'add a week' : 'clear'}`);
        [...b.children[0].children].forEach((w, k) => {
          const lit = m === 11 ? k >= C[m] - on[m] : k < on[m];
          w.style.background = lit ? 'linear-gradient(180deg,#FFC46B,#F3872C)' : '#3B3833';
          w.style.boxShadow = lit ? '0 0 26px rgba(243,135,44,.5)' : 'none';
        });
        const n = b.children[1].style;
        n.color = m === f ? '#FFFFFF' : '#C9C5BD'; n.fontWeight = m === f ? 600 : 400;
        n.borderBottom = '2px solid ' + (m === f ? '#F3872C' : 'transparent');
      });
      const here = on.reduce((a, b) => a + b, 0);
      put('here', here); put('away', 52 - here);
      put('focusState', on[f] === 0 ? `Nobody home in ${N[f]}. We walk it every week.` : on[f] === C[f] ? `You’re here all ${N[f]}. We keep the house running around you.` : `You’re here ${on[f]} of ${C[f]} weeks in ${N[f]}. We walk it every week.`);
      put('focusText', 'On our list: ' + T[f].charAt(0).toLowerCase() + T[f].slice(1));
      pres.forEach((b) => {
        const sel = PRE[b.textContent.trim()][0].join() === on.join();
        b.setAttribute('aria-pressed', sel);
        b.style.background = sel ? '#FFFFFF' : 'transparent'; b.style.color = sel ? '#1C1C1A' : '#FFFFFF'; b.style.borderColor = sel ? '#FFFFFF' : '#8A857C';
      });
    };
    months.forEach((b, m) => b.addEventListener('click', () => { f = m; on[m] = (on[m] + 1) % (C[m] + 1); draw(); }));
    pres.forEach((b) => b.addEventListener('click', () => { const [w, k] = PRE[b.textContent.trim()]; on = [...w]; f = k; draw(); }));
  }

  // Sample report: a quiet week, or a week something turns up
  const tabs = $$('[aria-label="Sample reports"] button');
  if (tabs.length) {
    const box = tabs[0].closest('section'), status = $('[data-b="reportStatus"]', box), last = $$('li', box).pop().lastElementChild;
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      const found = i === 1, tone = found ? '#9A3515' : '#2F5D43';
      tabs.forEach((b, j) => { const s = i === j; b.setAttribute('aria-pressed', s); b.style.background = s ? '#1C1C1A' : 'transparent'; b.style.color = s ? '#FFFFFF' : '#1C1C1A'; });
      $('[data-if="quiet"]').hidden = found; $('[data-if="found"]').hidden = !found;
      status.textContent = found ? 'One item to fix' : 'All clear'; status.parentElement.style.color = tone;
      last.textContent = found ? 'Not warming' : 'Working'; last.style.color = tone;
      put('reportNote', found ? 'The heat tape on the north gutter is cold and ice is starting to build. The repair is under your approval limit, so we have booked it for Thursday and will send photos when it is done.' : 'Every room walked. All systems normal. Next walkthrough in seven days.');
    }));
  }

  // Consultation form: writes the request as an email to the office.
  // To receive requests without the visitor's email app, replace the location.href line with a call to a form service.
  const form = $('form');
  if (form) {
    const v = (k) => $('#' + k, form).value.trim(), open = $('[data-if="open"]'), sent = $('[data-if="sent"]');
    const ref = new URLSearchParams(location.search).get('ref');
    if (ref) $('#ref', form).value = ref.replace(/-/g, ' ').slice(0, 80);
    const mark = (bad, msg) => ['fullname', 'phone', 'email'].forEach((k) => { $('#err-' + k).textContent = k === bad ? msg : ''; $('#' + k).setAttribute('aria-invalid', k === bad); });
    const fail = (k, msg) => { mark(k, msg); $('#' + k).focus(); };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!v('fullname')) return fail('fullname', 'Please add your name.');
      if (!v('phone') && !v('email')) return fail('phone', 'Please add a phone number or an email so we can reach you.');
      if (v('email') && !/^\S+@\S+\.\S+$/.test(v('email'))) return fail('email', 'That email looks incomplete. Please check it.');
      mark();
      const area = $('#area').selectedIndex ? v('area') : '';
      const body = [['Name', v('fullname')], ['Phone', v('phone')], ['Email', v('email')], ['Home location', area], ['Referred by', v('ref')], ['Notes', v('notes')]].filter((x) => x[1]).map((x) => x.join(': ')).join('\r\n');
      location.href = 'mailto:office@highaltitudepropertyservices.com?subject=' + encodeURIComponent('Private consultation request from ' + v('fullname')) + '&body=' + encodeURIComponent(body);
      open.hidden = true; sent.hidden = false; $('[role="status"]', sent).focus();
    });
    $('[data-act="again"]').addEventListener('click', () => { sent.hidden = true; open.hidden = false; $('#fullname').focus(); });
  }
})();
