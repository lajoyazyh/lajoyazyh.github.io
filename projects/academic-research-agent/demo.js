(function() {
  'use strict';

  const LANG_KEY = 'site-lang-preference';
  const THEME_KEY = 'ara-demo-theme';

  const ICONS = {
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
  };

  const UI = {
    en: {
      loading: 'Loading real agent run artifacts...',
      loadErr: 'Failed to load demo-data.json.',
      appTitle: 'Notebook Research Console',
      demoBadge: 'Real Agent Output',
      modelReady: 'Archived Run · No API Key',
      liveApp: 'Live App',
      github: 'GitHub',
      backHome: '← Home',
      stages: ['Research question', 'Search', 'Screen', 'Read and take notes', 'Synthesis', 'Review complete'],
      sources: 'Sources',
      papersSuffix: 'full-text',
      protocolMode: 'Protocol',
      funnelLabels: ['Candidates', 'Included', 'Full-text', 'Queries', 'Quality', 'Audit'],
      auditTitle: 'Research Question & Audit',
      searchBtn: 'Search ledger',
      resetBtn: 'Reset',
      autoBtn: 'Run workflow',
      pauseBtn: 'Pause',
      listHead: 'Included papers (click to inspect)',
      include: 'Include',
      included: 'Included',
      excluded: 'Excluded',
      selectedCount: 'included in review',
      genNotes: 'Evidence card',
      genReview: 'Full review',
      statusReady: 'Real archived output from lajoyazyh/academic-research-agent',
      statusRunning: 'Stepping through archived run workflow...',
      views: [
        { id: 'review', label: 'Review' },
        { id: 'notes', label: 'Notes' },
        { id: 'analysis', label: 'Analysis' },
        { id: 'trace', label: 'Trace' },
        { id: 'summary', label: 'Summary' }
      ],
      detailMeta: 'Click any [P#] citation in the review or select a paper on the left',
      downloadMd: 'Download .md',
      modeEnhanced: 'Survey Skills Enhanced',
      modeOriginal: 'Original Archived Draft',
      skillsLabel: 'Active Writing Skills',
      inspectorTitle: 'Citation Evidence Inspector',
      openNotes: 'Open full evidence card →',
      openPdf: 'Open PDF',
      openArxiv: 'arXiv / Source',
      openDoi: 'DOI',
      screeningReason: 'Screening Rationale',
      objective: 'Research Objective',
      method: 'Method / Framework',
      evalScope: 'Evaluation Scope',
      findings: 'Main Findings',
      limitations: 'Limitations',
      reproducibility: 'Reproducibility',
      efficiency: 'Efficiency & Resource Evidence',
      validity: 'Validity Risks & Uncertainties',
      searchLedgerHead: 'Real Search Ledger (search_ledger.json)',
      qualityHead: 'Product Quality Gate (product_quality.json)',
      auditHead: 'Model Methodology Audit (model_methodology_audit.json)',
      strengths: 'Strengths',
      majorIssues: 'Major Issues',
      humanChecks: 'Human Checks Required',
      taxonomyHead: 'Taxonomy / Method Families',
      synthesisGroupsHead: 'Cross-Study Synthesis Groups',
      evidenceGapsHead: 'Evidence Gaps',
      comparabilityHead: 'Cross-Study Comparability',
      matrixHead: '12-Paper Evidence Matrix',
      chatTitle: 'Research Copilot',
      chatContext: 'Real evidence',
      chatPlaceholder: 'Ask by keyword or citation ID (e.g. P2, limitations, datasets, audit)...',
      send: 'Send',
      quickPrompts: ['Summarize audit & quality', 'What are the key limitations?', 'Explain P2 evidence']
    },
    zh: {
      loading: '正在加载真实 Agent 运行产物...',
      loadErr: '无法加载 demo-data.json。',
      appTitle: 'Notebook 研究控制台',
      demoBadge: '真实 Agent 产出',
      modelReady: '真实归档运行 · 免 API Key',
      liveApp: '在线应用',
      github: 'GitHub',
      backHome: '← 返回主页',
      stages: ['研究问题', '检索', '筛选', '阅读与笔记', '综合分析', '综述完成'],
      sources: '来源',
      papersSuffix: '篇全文',
      protocolMode: '研究协议',
      funnelLabels: ['候选数', '已纳入', '全文提取', '检索式', '质量分', '审计'],
      auditTitle: '研究问题与审计摘要',
      searchBtn: '查看检索账本',
      resetBtn: '重置',
      autoBtn: '自动演示流程',
      pauseBtn: '暂停',
      listHead: '已纳入文献（点击切换详情）',
      include: '纳入',
      included: '已纳入',
      excluded: '已排除',
      selectedCount: '篇参与综述',
      genNotes: '查看证据卡',
      genReview: '阅读完整综述',
      statusReady: '数据来自仓库 lajoyazyh/academic-research-agent 真实运行归档',
      statusRunning: '正在演示真实运行流程...',
      views: [
        { id: 'review', label: '综述' },
        { id: 'notes', label: '笔记' },
        { id: 'analysis', label: '分析' },
        { id: 'trace', label: '轨迹' },
        { id: 'summary', label: '摘要' }
      ],
      detailMeta: '点击综述中的任意 [P#] 引用角标，或在左侧选择论文查看完整证据卡',
      downloadMd: '下载 .md',
      modeEnhanced: '综述 Skills 增强版',
      modeOriginal: '原始归档底稿',
      skillsLabel: '已启用写作 Skills',
      inspectorTitle: '引用证据检查器',
      openNotes: '查看完整证据卡 →',
      openPdf: '查看 PDF',
      openArxiv: 'arXiv / 原文页',
      openDoi: 'DOI',
      screeningReason: '初筛与纳入理由',
      objective: '研究目标',
      method: '方法 / 框架',
      evalScope: '评估范围',
      findings: '主要发现',
      limitations: '局限性',
      reproducibility: '可复现性',
      efficiency: '效率与资源证据',
      validity: '效度风险与不确定性',
      searchLedgerHead: '真实检索账本（search_ledger.json）',
      qualityHead: '产品质量门控（product_quality.json）',
      auditHead: '模型方法学审计（model_methodology_audit.json）',
      strengths: '优势',
      majorIssues: '主要问题',
      humanChecks: '需人工复核项',
      taxonomyHead: '分类学 / 方法家族',
      synthesisGroupsHead: '跨研究综合分组',
      evidenceGapsHead: '证据空白',
      comparabilityHead: '跨研究可比性',
      matrixHead: '12 篇全文证据对比矩阵',
      chatTitle: '研究助手对话',
      chatContext: '真实证据库',
      chatPlaceholder: '输入关键词或引用编号（如 P2、局限、数据集、审计）...',
      send: '发送',
      quickPrompts: ['总结质量门控与审计结果', '这些研究有哪些主要局限？', '说明 P2 的核心证据']
    }
  };

  const state = {
    data: null,
    error: null,
    lang: 'en',
    theme: 'light',
    caseId: '',
    stage: 5,
    view: 'review',
    reviewMode: 'enhanced',
    selectedCid: 'P1',
    inspectedCid: 'P1',
    excludedSetByCase: {},
    chatHistory: {},
    autoTimer: null
  };

  function readStorage(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }

  function writeStorage(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCase() {
    if (!state.data || !state.data.cases.length) return null;
    return state.data.cases.find(c => c.id === state.caseId) || state.data.cases[0];
  }

  function getExcludedSet(c) {
    if (!state.excludedSetByCase[c.id]) state.excludedSetByCase[c.id] = new Set();
    return state.excludedSetByCase[c.id];
  }

  function getSourceMap(c) {
    const map = {};
    (c.included_sources || []).forEach(s => { map[s.citation_id] = s; });
    return map;
  }

  function getCardMap(c) {
    const map = {};
    (c.evidence_cards || []).forEach(ec => { map[ec.citation_id] = ec; });
    return map;
  }

  function stopAuto() {
    if (state.autoTimer) {
      clearInterval(state.autoTimer);
      state.autoTimer = null;
    }
  }

  function startAuto() {
    stopAuto();
    const seq = [
      { stage: 0, view: 'summary' },
      { stage: 1, view: 'trace' },
      { stage: 2, view: 'summary' },
      { stage: 3, view: 'notes' },
      { stage: 4, view: 'analysis' },
      { stage: 5, view: 'review' }
    ];
    let i = 0;
    state.stage = seq[0].stage;
    state.view = seq[0].view;
    render();
    state.autoTimer = setInterval(() => {
      i += 1;
      if (i < seq.length) {
        state.stage = seq[i].stage;
        state.view = seq[i].view;
        render();
      } else {
        stopAuto();
        render();
      }
    }, 1150);
  }

  function renderInlineMd(text, activeCid) {
    let out = esc(text);
    // Bold & italic
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // Inline code
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Links
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    // Clickable [P1]..[P99] citation pills
    out = out.replace(/\[(P\d+)\]/g, (_, cid) => {
      const cls = activeCid === cid ? 'cite-btn active' : 'cite-btn';
      return `<button type="button" class="${cls}" data-action="inspect-cite" data-cid="${cid}">${cid}</button>`;
    });
    return out;
  }

  function renderMarkdown(md, activeCid) {
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) { i += 1; continue; }

      // Headings
      const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        const level = Math.min(4, hMatch[1].length);
        html.push(`<h${level}>${renderInlineMd(hMatch[2], activeCid)}</h${level}>`);
        i += 1;
        continue;
      }

      // Markdown tables
      if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())) {
        const parseRow = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
        const headers = parseRow(trimmed);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(parseRow(lines[i]));
          i += 1;
        }
        html.push(
          '<div class="matrix-wrap"><table><thead><tr>' +
          headers.map(h => `<th>${renderInlineMd(h, activeCid)}</th>`).join('') +
          '</tr></thead><tbody>' +
          rows.map(r => '<tr>' + r.map(cell => `<td>${renderInlineMd(cell, activeCid)}</td>`).join('') + '</tr>').join('') +
          '</tbody></table></div>'
        );
        continue;
      }

      // Blockquote
      if (trimmed.startsWith('>')) {
        const qLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i += 1;
        }
        html.push(`<blockquote>${qLines.map(l => renderInlineMd(l, activeCid)).join('<br>')}</blockquote>`);
        continue;
      }

      // Unordered list
      if (/^[-*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
          i += 1;
        }
        html.push('<ul>' + items.map(it => `<li>${renderInlineMd(it, activeCid)}</li>`).join('') + '</ul>');
        continue;
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
          i += 1;
        }
        html.push('<ol>' + items.map(it => `<li>${renderInlineMd(it, activeCid)}</li>`).join('') + '</ol>');
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4}\s+|[-*]\s+|\d+\.\s+|>|\|)/.test(lines[i].trim())
      ) {
        pLines.push(lines[i].trim());
        i += 1;
      }
      html.push(`<p>${pLines.map(l => renderInlineMd(l, activeCid)).join(' ')}</p>`);
    }

    return html.join('\n');
  }

  function renderValueBlock(val) {
    if (val == null || val === '') return '';
    if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
      return `<p>${esc(val)}</p>`;
    }
    if (Array.isArray(val)) {
      if (!val.length) return '';
      return '<ul class="real-list">' + val.map(item => {
        if (typeof item === 'object' && item !== null) {
          const text = item.claim || item.finding || item.summary || item.description || item.note || item.text || JSON.stringify(item);
          const extra = item.quote || item.evidence || item.page ? `<br><small style="color:var(--subtle)">${esc(item.quote || item.evidence || '')}${item.page ? ` (p. ${esc(item.page)})` : ''}</small>` : '';
          return `<li>${renderInlineMd(text, null)}${extra}</li>`;
        }
        return `<li>${renderInlineMd(String(item), null)}</li>`;
      }).join('') + '</ul>';
    }
    if (typeof val === 'object') {
      return Object.entries(val).map(([k, v]) => {
        if (v == null || (Array.isArray(v) && !v.length)) return '';
        const label = k.replace(/_/g, ' ');
        if (Array.isArray(v) && v.every(x => typeof x === 'string')) {
          return `<div style="margin-top:8px;"><strong style="font-size:12px;color:var(--subtle);text-transform:uppercase;">${esc(label)}</strong><div class="tag-cloud">${v.map(x => `<span class="scope-tag">${esc(x)}</span>`).join('')}</div></div>`;
        }
        return `<div style="margin-top:8px;"><strong style="font-size:12px;color:var(--subtle);text-transform:uppercase;">${esc(label)}</strong>${renderValueBlock(v)}</div>`;
      }).join('');
    }
    return '';
  }

  function buildChatReply(question, c, lang) {
    const q = question.toLowerCase();
    const cards = c.evidence_cards || [];
    const pq = c.product_quality || {};
    const audit = c.audit || {};

    // Direct P# lookup
    const cidMatch = question.toUpperCase().match(/\bP(\d{1,2})\b/);
    if (cidMatch) {
      const cid = `P${cidMatch[1]}`;
      const ec = cards.find(x => x.citation_id === cid);
      const src = (c.included_sources || []).find(x => x.citation_id === cid);
      if (ec && src) {
        const firstFinding = Array.isArray(ec.main_findings) && ec.main_findings[0]
          ? (typeof ec.main_findings[0] === 'string' ? ec.main_findings[0] : (ec.main_findings[0].finding || ec.main_findings[0].claim || JSON.stringify(ec.main_findings[0])))
          : '';
        return lang === 'zh'
          ? `[${cid}] ${src.title} (${src.year || ''})，共提取 ${src.pages_extracted || '?'} 页全文。研究目标：${ec.research_objective || '无'}。关键发现：${firstFinding}`
          : `[${cid}] ${src.title} (${src.year || ''}), ${src.pages_extracted || '?'} pages extracted. Objective: ${ec.research_objective || 'N/A'}. Key finding: ${firstFinding}`;
      }
    }

    // Audit / quality query
    if (q.includes('audit') || q.includes('quality') || q.includes('审计') || q.includes('质量')) {
      return lang === 'zh'
        ? `质量门控得分 ${pq.score ?? 'N/A'}（状态：${pq.status || 'N/A'}），引用覆盖率 ${pq.cited_source_count ?? '?'}/${pq.source_count ?? '?'}，无效引用 ${Array.isArray(pq.invalid_citations) ? pq.invalid_citations.length : 0}。模型方法学审计结论：${audit.verdict || 'N/A'}，主要问题数：${Array.isArray(audit.major_issues) ? audit.major_issues.length : 0}。`
        : `Product quality score: ${pq.score ?? 'N/A'} (${pq.status || 'N/A'}), cited sources: ${pq.cited_source_count ?? '?'}/${pq.source_count ?? '?'}, invalid citations: ${Array.isArray(pq.invalid_citations) ? pq.invalid_citations.length : 0}. Methodology audit verdict: ${audit.verdict || 'N/A'} (${Array.isArray(audit.major_issues) ? audit.major_issues.length : 0} major issues).`;
    }

    // Limitations query
    if (q.includes('limit') || q.includes('局限') || q.includes('不足')) {
      const snippets = cards.slice(0, 4).map(ec => {
        const lim = Array.isArray(ec.limitations) ? ec.limitations[0] : ec.limitations;
        const txt = typeof lim === 'string' ? lim : (lim ? JSON.stringify(lim) : '');
        return txt ? `[${ec.citation_id}] ${txt}` : '';
      }).filter(Boolean).join(' ');
      return snippets || (lang === 'zh' ? '证据卡中暂无摘要局限性字段。' : 'No limitation snippets found.');
    }

    // Keyword search across evidence cards
    const terms = q.split(/\s+/).filter(w => w.length >= 2);
    const scored = cards.map(ec => {
      const blob = JSON.stringify(ec).toLowerCase();
      let score = 0;
      terms.forEach(term => { if (blob.includes(term)) score += 1; });
      return { ec, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

    if (scored.length) {
      const summary = scored.map(({ ec }) => `[${ec.citation_id}] ${ec.title}: ${ec.research_objective || ''}`).join(' ');
      return lang === 'zh'
        ? `在真实证据库中匹配到以下最相关文献：${summary}`
        : `Most relevant papers in the real evidence archive: ${summary}`;
    }

    const total = cards.length;
    return lang === 'zh'
      ? `当前归档包含 ${total} 篇全文提取文献（P1–P${total}）、${(c.search_ledger || []).length} 条检索记录与完整正式综述。你可以直接输入论文编号（如 P2）或关键词（如 benchmark、dataset、audit、局限）检索真实证据。`
      : `This archived run includes ${total} full-text papers (P1–P${total}), ${(c.search_ledger || []).length} search queries, and the complete formal review. Try asking by citation ID (e.g. P2) or topic keywords (benchmark, datasets, audit, limitations).`;
  }

  function renderMain(c, t, lang) {
    const srcMap = getSourceMap(c);
    const cardMap = getCardMap(c);
    const sources = c.included_sources || [];
    const activeSrc = srcMap[state.selectedCid] || sources[0];
    const activeCard = cardMap[activeSrc.citation_id] || {};
    const inspectedSrc = srcMap[state.inspectedCid] || sources[0];
    const inspectedCard = cardMap[inspectedSrc.citation_id] || {};

    if (state.view === 'review') {
      const hasEnhanced = Boolean(c.formal_review_enhanced_md);
      const isEnhanced = hasEnhanced && state.reviewMode === 'enhanced';
      const activeMd = isEnhanced ? c.formal_review_enhanced_md : (c.formal_review_md || '');
      const skills = Array.isArray(c.writing_skills_applied) ? c.writing_skills_applied : [];
      return `
        <article class="doc-card">
          <div class="review-toolbar">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              ${hasEnhanced ? `
                <div class="review-mode-switch" role="tablist">
                  <button type="button" class="mode-pill ${isEnhanced ? 'active' : ''}" data-action="set-review-mode" data-mode="enhanced">${esc(t.modeEnhanced)}</button>
                  <button type="button" class="mode-pill ${!isEnhanced ? 'active' : ''}" data-action="set-review-mode" data-mode="original">${esc(t.modeOriginal)}</button>
                </div>
              ` : ''}
              <span class="chip blue">${activeMd.length} chars</span>
              <span class="chip">${(c.included_sources || []).length} full-text sources</span>
            </div>
            <button type="button" class="btn secondary-btn" data-action="download-md">${ICONS.download} ${esc(t.downloadMd)}</button>
          </div>
          ${isEnhanced && skills.length ? `
            <div class="skills-strip">
              <span class="skills-strip-label">${esc(t.skillsLabel)}:</span>
              ${skills.map(sk => `<span class="skill-chip">${esc(lang === 'zh' ? sk.zh : sk.en)}</span>`).join('')}
            </div>
          ` : ''}
          <div class="review-md">
            ${renderMarkdown(activeMd, inspectedSrc.citation_id)}
          </div>
        </article>
      `;
    }

    if (state.view === 'notes') {
      return `
        <article class="doc-card">
          <h2><span class="paper-cid">${esc(activeSrc.citation_id)}</span> ${esc(activeSrc.title)}</h2>
          <div class="doc-meta">
            <span>${esc(activeSrc.authors || '')}</span>
            <span>${esc(activeSrc.year || '')}</span>
            <span class="chip blue">${esc(activeCard.study_or_article_type || 'Study')}</span>
            <span class="chip green">${esc(activeCard.evidence_basis || activeSrc.evidence_basis || 'full_text')} · ${esc(activeSrc.pages_extracted || '?')}p</span>
            ${activeCard.evidence_strength ? `<span class="chip">${esc(activeCard.evidence_strength)}</span>` : ''}
          </div>
          ${activeCard.research_objective ? `<div class="doc-section"><div class="doc-section-label">${esc(t.objective)}</div>${renderValueBlock(activeCard.research_objective)}</div>` : ''}
          ${activeCard.method_or_framework ? `<div class="doc-section"><div class="doc-section-label">${esc(t.method)}</div>${renderValueBlock(activeCard.method_or_framework)}</div>` : ''}
          ${activeCard.evaluation_scope ? `<div class="doc-section"><div class="doc-section-label">${esc(t.evalScope)}</div>${renderValueBlock(activeCard.evaluation_scope)}</div>` : ''}
          ${activeCard.main_findings ? `<div class="doc-section"><div class="doc-section-label">${esc(t.findings)}</div>${renderValueBlock(activeCard.main_findings)}</div>` : ''}
          ${activeCard.limitations ? `<div class="doc-section"><div class="doc-section-label">${esc(t.limitations)}</div>${renderValueBlock(activeCard.limitations)}</div>` : ''}
          ${activeCard.efficiency_or_resource_evidence ? `<div class="doc-section"><div class="doc-section-label">${esc(t.efficiency)}</div>${renderValueBlock(activeCard.efficiency_or_resource_evidence)}</div>` : ''}
          ${activeCard.reproducibility ? `<div class="doc-section"><div class="doc-section-label">${esc(t.reproducibility)}</div>${renderValueBlock(activeCard.reproducibility)}</div>` : ''}
          ${(activeCard.validity_risks || activeCard.uncertainties) ? `<div class="doc-section"><div class="doc-section-label">${esc(t.validity)}</div>${renderValueBlock(activeCard.validity_risks)}${renderValueBlock(activeCard.uncertainties)}</div>` : ''}
        </article>
      `;
    }

    if (state.view === 'summary') {
      const scr = activeSrc.screening || {};
      return `
        <article class="doc-card">
          <h2><span class="paper-cid">${esc(activeSrc.citation_id)}</span> ${esc(activeSrc.title)}</h2>
          <div class="doc-meta">
            <span>${esc(activeSrc.authors || '')}</span>
            <span>${esc(activeSrc.year || '')}</span>
            <span class="chip green">${esc(scr.decision || 'include')} · conf ${esc(scr.confidence ?? '—')}</span>
            ${scr.coverage_role ? `<span class="chip blue">${esc(scr.coverage_role)}</span>` : ''}
            <span class="chip">${esc(activeSrc.pages_extracted || '?')} pages extracted</span>
          </div>
          <div class="ext-links-row">
            ${activeSrc.url ? `<a class="btn secondary-btn" href="${esc(activeSrc.url)}" target="_blank" rel="noopener">${esc(t.openArxiv)} ${ICONS.ext}</a>` : ''}
            ${activeSrc.pdf_url ? `<a class="btn secondary-btn" href="${esc(activeSrc.pdf_url)}" target="_blank" rel="noopener">${esc(t.openPdf)} ${ICONS.ext}</a>` : ''}
            ${activeSrc.doi ? `<a class="btn secondary-btn" href="${esc(activeSrc.doi)}" target="_blank" rel="noopener">${esc(t.openDoi)} ${ICONS.ext}</a>` : ''}
            <button type="button" class="btn primary-btn" data-action="set-view" data-view="notes">${esc(t.openNotes)}</button>
          </div>
          <div class="doc-section">
            <div class="doc-section-label">${esc(t.screeningReason)}</div>
            <p>${esc(scr.reason || 'Included in final full-text synthesis.')}</p>
          </div>
          ${activeCard.research_objective ? `<div class="doc-section"><div class="doc-section-label">${esc(t.objective)}</div><p>${esc(activeCard.research_objective)}</p></div>` : ''}
          <div class="doc-section">
            <div class="doc-section-label">Identifiers</div>
            <div class="tag-cloud">
              ${activeSrc.paper_id ? `<span class="scope-tag">paper_id: ${esc(activeSrc.paper_id)}</span>` : ''}
              ${activeSrc.arxiv_id ? `<span class="scope-tag">arXiv: ${esc(activeSrc.arxiv_id)}</span>` : ''}
              ${activeSrc.openalex_id ? `<span class="scope-tag">OpenAlex: ${esc(activeSrc.openalex_id)}</span>` : ''}
            </div>
          </div>
        </article>
      `;
    }

    if (state.view === 'trace') {
      const ledger = c.search_ledger || [];
      const pq = c.product_quality || {};
      const audit = c.audit || {};
      const passVerdict = String(audit.verdict || '').toLowerCase() === 'pass';

      return `
        <article class="doc-card">
          <h2>${esc(t.searchLedgerHead)}</h2>
          <div class="matrix-wrap">
            <table class="matrix-table">
              <thead><tr><th>Source</th><th>Query</th><th>Results</th><th>Status</th></tr></thead>
              <tbody>
                ${ledger.map(q => `
                  <tr>
                    <td><span class="chip blue">${esc(q.source)}</span></td>
                    <td><code>${esc(q.query)}</code></td>
                    <td><strong>${esc(q.result_count)}</strong></td>
                    <td><span class="chip ${q.success ? 'green' : 'red'}">${q.success ? 'ok' : esc(q.error || 'err')}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="doc-section">
            <div class="doc-section-label">${esc(t.qualityHead)}</div>
            <div class="kpi-grid">
              <div class="kpi-box pass"><strong>${esc(pq.score ?? '—')}</strong><span>quality score (${esc(pq.status || '')})</span></div>
              <div class="kpi-box"><strong>${esc(pq.cited_source_count ?? '—')}/${esc(pq.source_count ?? '—')}</strong><span>cited sources</span></div>
              <div class="kpi-box"><strong>${esc(pq.citation_coverage ?? '—')}</strong><span>citation coverage</span></div>
              <div class="kpi-box"><strong>${Array.isArray(pq.invalid_citations) ? pq.invalid_citations.length : 0}</strong><span>invalid citations</span></div>
              <div class="kpi-box"><strong>${Array.isArray(pq.unsupported_claims) ? pq.unsupported_claims.length : 0}</strong><span>unsupported claims</span></div>
            </div>
          </div>

          <div class="doc-section">
            <div class="doc-section-label">${esc(t.auditHead)}</div>
            <div style="margin-bottom:8px;">
              <span class="chip ${passVerdict ? 'green' : 'yellow'}">verdict: ${esc(audit.verdict || '—')}</span>
              <span class="chip">evidence_grounding: ${esc(audit.evidence_grounding ?? '—')}</span>
              <span class="chip">synthesis_quality: ${esc(audit.synthesis_quality ?? '—')}</span>
              <span class="chip">structure_quality: ${esc(audit.structure_quality ?? '—')}</span>
            </div>
            ${Array.isArray(audit.strengths) && audit.strengths.length ? `<strong style="font-size:12px;color:var(--subtle);">${esc(t.strengths)}</strong>${renderValueBlock(audit.strengths)}` : ''}
            ${Array.isArray(audit.major_issues) && audit.major_issues.length ? `<div style="margin-top:10px;"><strong style="font-size:12px;color:var(--warning);">${esc(t.majorIssues)}</strong>${renderValueBlock(audit.major_issues)}</div>` : ''}
            ${Array.isArray(audit.human_checks_required) && audit.human_checks_required.length ? `<div style="margin-top:10px;"><strong style="font-size:12px;color:var(--subtle);">${esc(t.humanChecks)}</strong>${renderValueBlock(audit.human_checks_required)}</div>` : ''}
          </div>
        </article>
      `;
    }

    // Analysis view
    const syn = c.synthesis || {};
    return `
      <article class="doc-card">
        <h2>${esc(t.taxonomyHead)}</h2>
        ${(syn.taxonomy_or_method_families || []).map(fam => `
          <div class="family-card">
            <h4>${esc(fam.name || fam.family || '')}</h4>
            <p>${esc(fam.description || '')}</p>
            ${Array.isArray(fam.families) ? `<div class="family-items">${fam.families.map(sub => `<div class="family-sub"><strong>${esc(sub.type || sub.name || '')}</strong>: ${esc(sub.description || '')} ${sub.source ? `<button type="button" class="cite-btn" data-action="inspect-cite-jump" data-cid="${esc(sub.source)}">${esc(sub.source)}</button>` : ''}</div>`).join('')}</div>` : ''}
          </div>
        `).join('')}

        ${Array.isArray(syn.synthesis_groups) && syn.synthesis_groups.length ? `
          <div class="doc-section">
            <div class="doc-section-label">${esc(t.synthesisGroupsHead)}</div>
            ${renderValueBlock(syn.synthesis_groups)}
          </div>
        ` : ''}

        ${syn.evidence_gaps ? `
          <div class="doc-section">
            <div class="doc-section-label">${esc(t.evidenceGapsHead)}</div>
            ${renderValueBlock(syn.evidence_gaps)}
          </div>
        ` : ''}

        ${syn.cross_study_comparability ? `
          <div class="doc-section">
            <div class="doc-section-label">${esc(t.comparabilityHead)}</div>
            ${renderValueBlock(syn.cross_study_comparability)}
          </div>
        ` : ''}

        <div class="doc-section">
          <div class="doc-section-label">${esc(t.matrixHead)}</div>
          <div class="matrix-wrap">
            <table class="matrix-table">
              <thead><tr><th>ID</th><th>Paper</th><th>Type</th><th>Pages</th><th>Objective</th></tr></thead>
              <tbody>
                ${sources.map(s => {
                  const ec = cardMap[s.citation_id] || {};
                  return `
                    <tr>
                      <td><button type="button" class="cite-btn" data-action="jump-notes" data-cid="${esc(s.citation_id)}">${esc(s.citation_id)}</button></td>
                      <td><strong>${esc(s.title)}</strong><br><small style="color:var(--subtle)">${esc(s.year || '')}</small></td>
                      <td><span class="chip blue">${esc(ec.study_or_article_type || '')}</span></td>
                      <td>${esc(s.pages_extracted || '—')}</td>
                      <td>${esc(ec.research_objective || '')}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </article>
    `;
  }

  function render() {
    const app = document.getElementById('app');
    if (!app) return;
    const lang = state.lang === 'zh' ? 'zh' : 'en';
    const t = UI[lang];

    if (state.error) {
      app.innerHTML = `<div class="loading-shell"><strong>${esc(t.loadErr)}</strong><p>${esc(state.error)}</p></div>`;
      return;
    }
    if (!state.data) {
      app.innerHTML = `<div class="loading-shell"><strong>${esc(t.loading)}</strong></div>`;
      return;
    }

    const c = getCase();
    const sources = c.included_sources || [];
    const excludedSet = getExcludedSet(c);
    const activeCount = sources.length - excludedSet.size;
    const pq = c.product_quality || {};
    const audit = c.audit || {};
    const messages = state.chatHistory[c.id] || [];
    const viewTitle = (t.views.find(v => v.id === state.view) || t.views[0]).label;

    app.innerHTML = `
      <header class="topbar">
        <div class="topbar-left">
          <a class="brand" href="/projects/academic-research-agent/">
            <span class="brand-badge">${ICONS.brand}</span>
            <span>${esc(t.appTitle)}</span>
          </a>
          <span class="demo-badge">${esc(t.demoBadge)}</span>
          <div class="topic-switcher">
            ${state.data.cases.map(item => `
              <button type="button" class="topic-btn ${item.id === c.id ? 'active' : ''}" data-action="set-case" data-case-id="${esc(item.id)}">
                ${esc(lang === 'zh' ? item.label_zh : item.label_en)}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="topbar-right">
          <span class="model-pill"><span class="model-dot"></span>${esc(t.modelReady)}</span>
          <button type="button" class="top-btn" data-action="toggle-lang">${lang === 'zh' ? 'EN' : '中文'}</button>
          <button type="button" class="top-btn icon-only" data-action="toggle-theme" title="Toggle theme">${state.theme === 'dark' ? ICONS.sun : ICONS.moon}</button>
          <a class="top-btn" href="https://academic-research-agent-two.vercel.app/" target="_blank" rel="noopener">${esc(t.liveApp)} ${ICONS.ext}</a>
          <a class="top-btn" href="https://github.com/lajoyazyh/academic-research-agent" target="_blank" rel="noopener">${esc(t.github)} ${ICONS.ext}</a>
          <a class="top-btn" href="/">${esc(t.backHome)}</a>
        </div>
      </header>

      <nav class="research-progress" aria-label="Research stages">
        <ol class="research-stages">
          ${t.stages.map((label, idx) => {
            const cls = idx < state.stage ? 'complete' : (idx === state.stage ? 'active' : '');
            const circle = idx < state.stage ? ICONS.check : (idx + 1);
            return `
              <li class="stage-item">
                ${idx > 0 ? `<span class="stage-connector ${idx <= state.stage ? 'complete' : ''}"></span>` : ''}
                <button type="button" class="stage-btn ${cls}" data-action="set-stage" data-stage="${idx}">
                  <span class="stage-circle">${circle}</span>
                  <span>${esc(label)}</span>
                </button>
              </li>
            `;
          }).join('')}
        </ol>
      </nav>

      <main class="console-layout">
        <aside class="sources-panel">
          <div class="panel-head">
            <h2>${esc(t.sources)}</h2>
            <span class="count-chip">${sources.length} ${esc(t.papersSuffix)}</span>
          </div>

          <div class="sources-scroll-top">
            <div class="protocol-card">
              <div class="protocol-head">
                <span class="protocol-mode"><span class="protocol-dot"></span>${esc(t.protocolMode)}: ${esc(c.protocol.mode || '')}</span>
                <span class="protocol-tag">${esc(pq.status || '')}</span>
              </div>
              <div class="protocol-flow">
                <div class="funnel-cell"><strong>${esc(c.protocol.candidate_count || 0)}</strong><span>${esc(t.funnelLabels[0])}</span></div>
                <div class="funnel-cell highlight"><strong>${activeCount}</strong><span>${esc(t.funnelLabels[1])}</span></div>
                <div class="funnel-cell"><strong>${sources.length}</strong><span>${esc(t.funnelLabels[2])}</span></div>
                <div class="funnel-cell"><strong>${(c.search_ledger || []).length}</strong><span>${esc(t.funnelLabels[3])}</span></div>
                <div class="funnel-cell highlight"><strong>${esc(pq.score ?? '—')}</strong><span>${esc(t.funnelLabels[4])}</span></div>
                <div class="funnel-cell"><strong>${esc(audit.verdict || '—')}</strong><span>${esc(t.funnelLabels[5])}</span></div>
              </div>
              <details class="protocol-audit">
                <summary>${esc(t.auditTitle)}</summary>
                <p style="margin:6px 0 0;line-height:1.5;">${esc(c.protocol.question || '')}</p>
              </details>
            </div>

            <div class="sources-actions">
              <button type="button" class="btn primary-btn" data-action="set-view" data-view="trace">${ICONS.search} ${esc(t.searchBtn)}</button>
              <button type="button" class="btn secondary-btn" data-action="reset-demo">${ICONS.reset} ${esc(t.resetBtn)}</button>
              <button type="button" class="btn accent-btn" data-action="toggle-auto">${ICONS.sparkles} ${esc(state.autoTimer ? t.pauseBtn : t.autoBtn)}</button>
            </div>
          </div>

          <div class="sources-list-head">
            <span>${esc(t.listHead)}</span>
            <span>${activeCount}/${sources.length}</span>
          </div>

          <div class="paper-list">
            ${sources.map(s => {
              const isExcluded = excludedSet.has(s.citation_id);
              const isActive = s.citation_id === state.selectedCid;
              const role = s.screening && s.screening.coverage_role ? s.screening.coverage_role : '';
              return `
                <div class="paper-row ${isActive ? 'active' : ''}" data-action="select-paper" data-cid="${esc(s.citation_id)}">
                  <div class="paper-row-top">
                    <h4 class="paper-title"><span class="paper-cid">${esc(s.citation_id)}</span>${esc(s.title)}</h4>
                    <button type="button" class="paper-include-btn ${!isExcluded ? 'included' : ''}" data-action="toggle-include" data-cid="${esc(s.citation_id)}">
                      ${esc(!isExcluded ? t.included : t.excluded)}
                    </button>
                  </div>
                  <div class="paper-meta">${esc(s.year || '')} · ${esc(s.pages_extracted || '?')}p · ${esc((s.authors || '').split(',').slice(0, 2).join(', '))}</div>
                  <div class="paper-chips">
                    <span class="chip blue">${esc(s.evidence_basis || 'full_text')}</span>
                    ${role ? `<span class="chip">${esc(role)}</span>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="sources-footer">
            <div class="sources-footer-row">
              <strong>${activeCount} ${esc(t.selectedCount)}</strong>
              <span>${esc(c.summary.title ? c.summary.title.slice(0, 12) + '…' : c.id)}</span>
            </div>
            <div class="sources-footer-btns">
              <button type="button" class="btn secondary-btn" data-action="set-view" data-view="notes">${esc(t.genNotes)}</button>
              <button type="button" class="btn primary-btn" data-action="set-view" data-view="review">${esc(t.genReview)}</button>
            </div>
            <div class="status-line">
              <span class="status-dot ${state.autoTimer ? 'running' : ''}"></span>
              <span>${esc(state.autoTimer ? t.statusRunning : t.statusReady)}</span>
            </div>
          </div>
        </aside>

        <section class="content-panel">
          <div class="content-head">
            <div class="detail-heading">
              <h3>${esc(viewTitle)} · ${esc(c.summary.title || c.id)}</h3>
              <span>${esc(t.detailMeta)}</span>
            </div>
            <div class="view-switch" role="tablist">
              ${t.views.map(v => `
                <button type="button" class="view-tab ${state.view === v.id ? 'active' : ''}" data-action="set-view" data-view="${v.id}">
                  ${esc(v.label)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="content-body">
            ${renderMain(c, t, lang)}
          </div>

          ${state.view === 'review' ? (() => {
            const sm = getSourceMap(c);
            const cm = getCardMap(c);
            const iSrc = sm[state.inspectedCid] || (c.included_sources || [])[0];
            const iCard = cm[iSrc.citation_id] || {};
            return `
              <div class="docked-inspector">
                <div class="inspector-head">
                  <div class="doc-section-label" style="margin:0;color:var(--accent);">${esc(t.inspectorTitle)} · [${esc(iSrc.citation_id)}]</div>
                  <div class="inspector-actions">
                    ${iSrc.url ? `<a class="top-btn" href="${esc(iSrc.url)}" target="_blank" rel="noopener">${esc(t.openArxiv)} ${ICONS.ext}</a>` : ''}
                    ${iSrc.pdf_url ? `<a class="top-btn" href="${esc(iSrc.pdf_url)}" target="_blank" rel="noopener">${esc(t.openPdf)} ${ICONS.ext}</a>` : ''}
                    <button type="button" class="top-btn" data-action="jump-notes" data-cid="${esc(iSrc.citation_id)}">${esc(t.openNotes)}</button>
                  </div>
                </div>
                <p><strong>${esc(iSrc.title)}</strong> (${esc(iSrc.year || '')}, ${esc(iSrc.pages_extracted || '?')}p) — <span style="color:var(--subtle);">${esc(iCard.research_objective || (iSrc.screening && iSrc.screening.reason) || '')}</span></p>
              </div>
            `;
          })() : ''}

          <div class="chat-dock">
            <div class="chat-head">
              <div class="chat-head-left">${ICONS.sparkles} <span>${esc(t.chatTitle)}</span></div>
              <div class="chat-suggestions">
                ${t.quickPrompts.map(qp => `<button type="button" class="suggest-chip" data-action="quick-ask" data-prompt="${esc(qp)}">${esc(qp)}</button>`).join('')}
              </div>
            </div>
            <div class="chat-messages" id="chatMessages">
              ${messages.length === 0 ? `
                <div class="chat-msg">
                  <span class="msg-role">AI</span>${esc(lang === 'zh'
                    ? `已加载真实运行归档「${c.summary.title || c.id}」，共 ${sources.length} 篇全文文献（P1–P${sources.length}）。可点击快捷提问或输入关键词/编号（如 P2）。`
                    : `Loaded archived run "${c.summary.title || c.id}" with ${sources.length} full-text papers (P1–P${sources.length}). Ask a question or click a prompt above.`)}
                </div>
              ` : messages.map(m => `
                <div class="chat-msg ${m.role}">
                  <span class="msg-role">${m.role === 'user' ? (lang === 'zh' ? '你' : 'You') : 'AI'}</span>${esc(m.text)}
                </div>
              `).join('')}
            </div>
            <form class="chat-bar" id="chatForm">
              <span class="chat-context-pill">${esc(t.chatContext)} · ${activeCount}</span>
              <input type="text" class="chat-input" id="chatInput" placeholder="${esc(t.chatPlaceholder)}" autocomplete="off">
              <button type="submit" class="btn primary-btn">${ICONS.send} ${esc(t.send)}</button>
            </form>
          </div>
        </section>
      </main>
    `;

    const msgBox = document.getElementById('chatMessages');
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;
  }

  function sendChat(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return;
    const c = getCase();
    if (!c) return;
    if (!state.chatHistory[c.id]) state.chatHistory[c.id] = [];
    state.chatHistory[c.id].push({ role: 'user', text: trimmed });
    state.chatHistory[c.id].push({ role: 'ai', text: buildChatReply(trimmed, c, state.lang) });
    render();
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.getAttribute('data-action');
      const c = getCase();

      if (action === 'toggle-lang') {
        state.lang = state.lang === 'zh' ? 'en' : 'zh';
        writeStorage(LANG_KEY, state.lang);
        document.documentElement.lang = state.lang;
        render();
      } else if (action === 'toggle-theme') {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        writeStorage(THEME_KEY, state.theme);
        document.documentElement.setAttribute('data-theme', state.theme);
        render();
      } else if (action === 'set-case') {
        stopAuto();
        state.caseId = target.getAttribute('data-case-id');
        state.selectedCid = 'P1';
        state.inspectedCid = 'P1';
        state.view = 'review';
        state.stage = 5;
        render();
      } else if (action === 'set-stage') {
        stopAuto();
        const stageIdx = parseInt(target.getAttribute('data-stage'), 10) || 0;
        state.stage = stageIdx;
        if (stageIdx === 1) state.view = 'trace';
        else if (stageIdx === 3) state.view = 'notes';
        else if (stageIdx === 4) state.view = 'analysis';
        else if (stageIdx === 5) state.view = 'review';
        else state.view = 'summary';
        render();
      } else if (action === 'set-view') {
        stopAuto();
        state.view = target.getAttribute('data-view');
        render();
      } else if (action === 'select-paper') {
        state.selectedCid = target.getAttribute('data-cid');
        if (state.view === 'review') state.view = 'notes';
        render();
      } else if (action === 'toggle-include') {
        e.stopPropagation();
        if (!c) return;
        const cid = target.getAttribute('data-cid');
        const set = getExcludedSet(c);
        if (set.has(cid)) set.delete(cid);
        else set.add(cid);
        render();
      } else if (action === 'inspect-cite') {
        state.inspectedCid = target.getAttribute('data-cid');
        render();
      } else if (action === 'inspect-cite-jump' || action === 'jump-notes') {
        const cid = target.getAttribute('data-cid');
        state.selectedCid = cid;
        state.inspectedCid = cid;
        state.view = 'notes';
        state.stage = 3;
        render();
      } else if (action === 'reset-demo') {
        stopAuto();
        if (c) {
          state.excludedSetByCase[c.id] = new Set();
          state.chatHistory[c.id] = [];
        }
        state.selectedCid = 'P1';
        state.inspectedCid = 'P1';
        state.stage = 5;
        state.view = 'review';
        render();
      } else if (action === 'toggle-auto') {
        if (state.autoTimer) { stopAuto(); render(); }
        else startAuto();
      } else if (action === 'set-review-mode') {
        state.reviewMode = target.getAttribute('data-mode') === 'original' ? 'original' : 'enhanced';
        render();
      } else if (action === 'quick-ask') {
        sendChat(target.getAttribute('data-prompt'));
      } else if (action === 'download-md' && c) {
        const isEnh = c.formal_review_enhanced_md && state.reviewMode === 'enhanced';
        const mdText = isEnh ? c.formal_review_enhanced_md : (c.formal_review_md || '');
        const blob = new Blob([mdText], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${c.id}-${isEnh ? 'enhanced' : 'original'}-review.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'chatForm') {
        e.preventDefault();
        const input = document.getElementById('chatInput');
        if (input) sendChat(input.value);
      }
    });
  }

  function init() {
    state.lang = readStorage(LANG_KEY, 'en') === 'zh' ? 'zh' : 'en';
    state.theme = readStorage(THEME_KEY, 'light') === 'dark' ? 'dark' : 'light';
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute('data-theme', state.theme);
    bindEvents();
    render();

    fetch('./demo-data.json?v=20261225-real')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(json => {
        state.data = json;
        state.caseId = json.cases && json.cases[0] ? json.cases[0].id : '';
        render();
      })
      .catch(err => {
        state.error = String(err && err.message ? err.message : err);
        render();
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
