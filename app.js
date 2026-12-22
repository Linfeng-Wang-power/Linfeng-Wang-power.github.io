// The profile, translations and publications live in content.js.
(() => {
  const source = window.homepage;
  const $ = id => document.getElementById(id);
  let zh = false;
  try { zh = localStorage.getItem('homepage-language') === 'zh'; } catch {}
  let topic = 'All';
  const t = (en, cn) => zh ? cn : en;
  const labels = new Map([...document.querySelectorAll('[data-zh]')].map(el => [el, el.textContent]));
  const translations = {
    All: '全部', 'Time Series Analysis': '时间序列', 'Foundation Models': '基础模型',
    'Computer Vision': '计算机视觉', Dataset: '数据集', Code: '代码', Paper: '论文'
  };
  const tr = key => t(key, translations[key] || key);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  function safe(value) {
    if (!value) return '';
    try {
      const u = new URL(value, location.href);
      return ['http:', 'https:', 'mailto:', 'tel:'].includes(u.protocol) ||
        (u.protocol === 'file:' && location.protocol === 'file:') ? esc(value) : '';
    } catch { return ''; }
  }
  const icons = {
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
    scholar: '<path d="m1 9 11-6 11 6-11 6zM5 11v6q7 6 14 0v-6M22 9v7"/>',
    file: '<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6"/>',
    github: '<path d="M9 22v-3c-4 1-4-2-6-3m12 6v-4a4 4 0 0 0-1-3c4 0 7-2 7-6a5 5 0 0 0-2-4 5 5 0 0 0 0-4l-4 2a11 11 0 0 0-6 0L5 1a6 6 0 0 0 0 4 5 5 0 0 0-2 4c0 4 3 6 7 6a4 4 0 0 0-1 3"/>',
    zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
    arrow: '<path d="M6 18 18 6M6 6h12v12"/>'
  };
  const icon = id => icons[id] ? `<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[id]}</svg>` : '';
  function link(label, url, symbol) {
    const href = safe(url);
    if (!href) return esc(label);
    const target = /^(#|mailto:|tel:)/.test(href) ? '' : ' target="_blank" rel="noopener noreferrer"';
    return `<a href="${href}"${target}>${icon(symbol)}${esc(label)}</a>`;
  }
  const rich = parts => parts.map(part => {
    if (typeof part === 'string') return esc(part);
    const text = link(part.text, part.url);
    return part.bold ? `<strong>${text}</strong>` : text;
  }).join('');

  function renderProfile(data) {
    const p = data.profile;
    const [name, other] = zh ? [p.chineseName, p.name] : [p.name, p.chineseName];
    document.title = `${name} ${other} · ${p.institution}`;
    $('name').innerHTML = `${esc(name)} <span lang="${t('zh-CN','en')}">${esc(other)}</span>`;
    $('photo').src = p.avatar;
    $('photo').alt = name;
    $('bio').innerHTML = data.bio.map(parts => `<p>${rich(parts)}</p>`).join('');
    $('contact').innerHTML = [
      link(p.email, `mailto:${p.email}`, 'mail'),
      ...p.links.map(item => link(item.label, item.url, item.icon)),
      p.phone || p.wechat ? `<details><summary>${t('More', '更多联系')}</summary><div>
        ${p.wechat ? `<span>${t('WeChat', '微信')} · ${esc(p.wechat)}</span>` : ''}
        ${p.phone ? link(`${t('Phone', '电话')} · ${p.phone}`, `tel:${p.phone}`) : ''}
      </div></details>` : ''
    ].join('');
    $('credit').textContent = `© ${new Date().getFullYear()} ${name}  ·  ${t('Updated','更新于')} ${data.updated}`;
  }

  function renderPaper(paper) {
    const {authors, title, links, badge, image, venue, equalContributors = []} = paper;
    const names = authors.map(author => {
      const star = equalContributors.includes(author) ? '<sup>*</sup>' : '';
      const name = author === source.profile.name ? `<strong>${esc(author)}</strong>` : esc(author);
      return `<span>${name}${star}</span>`;
    });
    const media = safe(image) ? `<button class="illustration" type="button" aria-haspopup="dialog"
        data-caption="${esc(badge)}" aria-label="${esc(t('Enlarge figure for ', '放大配图 ')+badge)}">
        <img src="${safe(image)}" alt="" loading="lazy">${icon('zoom')}
      </button>` : `<div class="placeholder">${esc(badge)}</div>`;
    const description = zh ? paper.descriptionZh || paper.description : paper.description;
    const resources = Object.entries(links).filter(([,url]) => safe(url));
    const citation = paper.bibtex ? `<details class="citation"><summary>BibTeX</summary>
      <pre>${esc(paper.bibtex)}</pre><button class="copy">${t('Copy citation','复制引用')}</button>
      <span role="status"></span></details>` : '';
    return `<article id="${esc(badge.toLowerCase())}">
      ${media}
      <div class="paper-body">
        <p class="venue ${venue.startsWith('arXiv') ? 'preprint' : ''}">${esc(venue)}</p>
        <h3 lang="en">${link(title, resources[0]?.[1])}</h3>
        <p class="authors" lang="en">${names.join(', ')}</p>
        ${description ? `<p class="abstract">${esc(description)}</p>` : ''}
        <div class="resources">${resources.map(([label,url]) => link(tr(label),url,'arrow')).join('')}</div>
        ${citation}
      </div>
    </article>`;
  }

  const matches = (paper, tag) => tag === 'All' || paper.tags.includes(tag);
  function filterPapers() {
    const papers = source.papers.filter(p => matches(p, topic));
    $('filters').querySelectorAll('button').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.topic === topic));
    });
    $('note').hidden = !papers.some(p => p.equalContributors?.length);
    $('papers').innerHTML = papers.map(renderPaper).join('');
  }
  function renderFilters() {
    const topics = ['All', ...new Set(source.papers.flatMap(p => p.tags))];
    $('filters').setAttribute('aria-label', t('Research topics', '按研究方向筛选'));
    $('filters').innerHTML = topics.map(tag => {
      const count = source.papers.filter(p => matches(p, tag)).length;
      const label = tag === 'Time Series Analysis' ? t('Time Series', '时间序列') : tr(tag);
      return `<button data-topic="${esc(tag)}" aria-controls="papers">${esc(label)} <span>${count}</span></button>`;
    }).join('');
    filterPapers();
  }

  function renderRecords(data) {
    for (const key of ['news', 'education', 'honors', 'service', 'experience']) {
      const id = key === 'experience' ? 'internship' : key;
      const items = data[key] || [];
      $(id).hidden = !items.length;
      document.querySelector(`#sections a[href="#${id}"]`).hidden = !items.length;
      const list = $(key === 'experience' ? 'experience' : `${key}-list`);
      list.innerHTML = items.map(item => `<div class="entry">
        <div>
          ${safe(item.logo) ? `<img src="${safe(item.logo)}" alt="" loading="lazy">` : ''}
          <strong>${link(item.title || item.text, item.url)}</strong>
          ${item.role ? ` · ${esc(item.role)}` : ''}
          ${item.description ? `<p>${esc(item.description)}</p>` : ''}
        </div>
        <span>${esc(item.period || item.date)}</span>
      </div>`).join('');
    }
  }

  function render() {
    const locale = zh ? source.locales.zh : {};
    const data = {...source, ...locale, profile: {...source.profile, ...locale.profile}};
    document.documentElement.lang = t('en', 'zh-CN');
    document.querySelector('nav').setAttribute('aria-label', t('Main', '主导航'));
    labels.forEach((en, el) => { el.textContent = t(en, el.dataset.zh); });
    $('language').lang = t('zh-CN', 'en');
    $('language').textContent = t('中文', 'English');
    renderProfile(data);
    renderFilters();
    renderRecords(data);
    highlight();
  }
  function highlight() {
    const links = [...document.querySelectorAll('#sections a:not([hidden])')];
    const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = last ? links.at(-1) : links.filter(a =>
      document.querySelector(a.hash).getBoundingClientRect().top <= 145).at(-1) || links[0];
    links.forEach(a => {
      if (a === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  $('language').onclick = () => {
    zh = !zh;
    try { localStorage.setItem('homepage-language', t('en','zh')); } catch {}
    render();
  };
  $('filters').onclick = event => {
    const btn = event.target.closest('[data-topic]');
    if (btn) {
      topic = btn.dataset.topic;
      filterPapers();
    }
  };
  // A paper linked from the introduction should remain reachable after filtering.
  $('bio').onclick = event => {
    if (event.target.closest('a[href^="#"]') && topic !== 'All') {
      topic = 'All';
      filterPapers();
    }
  };
  $('papers').onclick = async event => {
    const btn = event.target.closest('.illustration');
    if (btn) {
      $('caption').textContent = btn.dataset.caption;
      $('full-image').src = btn.querySelector('img').src;
      $('full-image').alt = btn.dataset.caption;
      $('figure').showModal();
    }
    if (event.target.matches('.copy')) {
      const box = event.target.closest('details');
      const status = box.querySelector('[role=status]');
      try {
        await navigator.clipboard.writeText(box.querySelector('pre').textContent);
        status.textContent = t('Copied', '已复制');
      } catch {
        status.textContent = t('Select the text to copy it.', '请手动选择并复制。');
      }
    }
  };
  $('figure').onclick = e => {
    if (e.target === $('figure')) $('figure').close();
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('#contact details')) $('contact').querySelector('details')?.removeAttribute('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $('contact').querySelector('details')?.removeAttribute('open');
  });
  render();
  window.addEventListener('scroll', highlight, {passive: true});
  window.addEventListener('resize', highlight);
})();
