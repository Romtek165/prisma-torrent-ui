(function (window, document) {
  'use strict';

  // Название плагина: «Стиль торрентов».
  var VERSION = '0.1.21';
  var STYLE_ID = 'prisma-torrent-ui-style';
  var ROOT_CLASS = 'prisma-torrent-card';
  var listenerAttached = false;
  var observer = null;

  if (window.__prismaTorrentUI0121) return;
  window.__prismaTorrentUI0121 = true;

  var CSS = [
    '.torrent-list .torrent-item.' + ROOT_CLASS + '{background:transparent!important;border:0!important;border-radius:.7em;padding:.32em;margin:0 0 .7em;position:relative;overflow:visible;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus{z-index:4;}',
    '.scroll.prisma-torrent-focus-viewport{position:relative!important;}',
    '.torrent-list.prisma-torrent-focus-overlay{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;padding:0!important;overflow:visible!important;pointer-events:none!important;z-index:30!important;}',
    '.torrent-list.prisma-torrent-focus-overlay .torrent-item.' + ROOT_CLASS + '{position:absolute!important;margin:0!important;pointer-events:none!important;visibility:visible!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.prisma-torrent-card-hidden{visibility:hidden!important;}',
    '.scroll__body.prisma-torrent-scroll{transition-duration:1.5s!important;transition-timing-function:cubic-bezier(.42,0,.58,1)!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus,.torrent-list .torrent-item.' + ROOT_CLASS + '.hover,.torrent-list .torrent-item.' + ROOT_CLASS + '.animate-trigger-enter{animation:none!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus::after{content:none!important;display:none!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui{color:#f4f5f6;background:rgba(18,20,24,.58);border:.1em solid rgba(255,255,255,.1);border-radius:.62em;overflow:hidden;transition:none!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__main{display:flex;align-items:stretch;min-height:6.4em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__left{width:7.5em;min-width:7.5em;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.45em .35em;border-right:.08em solid rgba(255,255,255,.12);text-align:center;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__resolution{font-size:1.52em;font-weight:700;line-height:1.05;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__speed-left{font-size:1.08em;font-weight:600;line-height:1.2;margin-top:.42em;white-space:nowrap;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__center{flex:1;min-width:0;padding:.62em .82em;display:flex;flex-direction:column;justify-content:center;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .torrent-item__title{font-size:1.28em;line-height:1.2;font-weight:600;word-break:break-word;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .torrent-item__ffprobe{display:flex!important;flex-wrap:wrap;align-items:center;padding-top:.16em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .torrent-item__ffprobe > div{float:none!important;margin:.3em .35em 0 0;padding:.26em .46em;border-radius:.28em;background:rgba(255,255,255,.12);color:inherit;white-space:nowrap;font-size:.91em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .torrent-item__ffprobe > .prisma-torrent-ui__resolution{display:none!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__meta{display:flex;flex-wrap:wrap;align-items:center;margin-top:.36em;font-size:.9em;line-height:1.2;color:rgba(255,255,255,.68);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__date{margin-right:.65em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__tracker{overflow:hidden;text-overflow:ellipsis;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__right{width:10.5em;min-width:10.5em;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.42em .55em;border-left:.08em solid rgba(255,255,255,.12);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__seed-count{font-size:2.18em;font-weight:700;line-height:1;color:#42d16b;white-space:nowrap;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__seed-label{font-size:.88em;font-weight:800;letter-spacing:.07em;margin-top:.18em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__seed-line{display:flex;align-items:center;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__signal{display:flex;align-items:flex-end;height:1.05em;margin-left:.42em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__bar{display:block;width:.2em;margin-left:.11em;border-radius:.12em;background:rgba(66,209,107,.22);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__bar:nth-child(1){height:.34em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__bar:nth-child(2){height:.53em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__bar:nth-child(3){height:.75em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__bar:nth-child(4){height:1em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__bar.is-active{background:#42d16b;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__substats{display:flex;justify-content:center;flex-wrap:wrap;margin-top:.36em;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__chip{display:inline-block;margin:.12em .15em;padding:.2em .42em;border-radius:.3em;background:rgba(255,255,255,.12);font-size:.91em;font-weight:700;white-space:nowrap;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__footer{min-height:2.75em;display:flex;align-items:center;justify-content:space-between;padding:.48em .78em;background:#111419;color:#f4f5f6;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__rating{display:flex;align-items:center;min-width:0;font-size:1.08em;font-weight:700;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__check{width:1.34em;height:1.34em;flex:0 0 1.34em;display:inline-flex;align-items:center;justify-content:center;margin-right:.48em;border:.12em solid #42d16b;border-radius:50%;color:#42d16b;font-size:.9em;line-height:1;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__speed-footer{margin-left:.8em;font-size:.92em;font-weight:600;color:rgba(255,255,255,.72);white-space:nowrap;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__rating[data-rating="good"] .prisma-torrent-ui__check{border-color:#a6d957;color:#a6d957;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__rating[data-rating="average"] .prisma-torrent-ui__check{border-color:#f2c14e;color:#f2c14e;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__rating[data-rating="weak"] .prisma-torrent-ui__check{border-color:#f08a48;color:#f08a48;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__rating[data-rating="none"] .prisma-torrent-ui__check{border-color:#ef6461;color:#ef6461;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__rating[data-rating="unknown"] .prisma-torrent-ui__check{border-color:#a0a4aa;color:#a0a4aa;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-native-hidden{display:none!important;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui{background:linear-gradient(90deg,rgba(208,198,179,.98) 0%,rgba(185,170,145,.97) 56%,rgba(155,141,119,.96) 100%);border:.11em solid rgba(255,255,255,.96);outline:.17em solid #fff;box-shadow:0 0 .58em rgba(255,238,205,.34);color:#26231e;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui__left,.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui__right{border-color:rgba(0,0,0,.13);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui__speed-left{color:#34383d;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .torrent-item__title{color:#25282c;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .torrent-item__ffprobe > div{background:rgba(0,0,0,.09);color:#25282c;border:.06em solid rgba(0,0,0,.12);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .torrent-item__ffprobe > div::before{filter:brightness(.18);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui__meta{color:rgba(37,40,44,.68);}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui__chip{background:rgba(0,0,0,.14);color:#24211b;border:.06em solid rgba(0,0,0,.17);} .focus .prisma-torrent-ui__seed-count{color:#07542f;} .focus .prisma-torrent-ui__seed-label{color:#07542f;} .focus .prisma-torrent-ui__bar{background:rgba(7,84,47,.26);} .focus .prisma-torrent-ui__bar.is-active{background:#07542f;}',
    '.torrent-list .torrent-item.' + ROOT_CLASS + '.focus .prisma-torrent-ui__footer{background:#111419;color:#f4f5f6;}',
    '@media screen and (max-width:700px){.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__left{width:5.6em;min-width:5.6em}.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__right{width:8em;min-width:8em}.torrent-list .torrent-item.' + ROOT_CLASS + ' .torrent-item__title{font-size:1.08em}.torrent-list .torrent-item.' + ROOT_CLASS + ' .prisma-torrent-ui__seed-count{font-size:1.7em}}'
  ].join('\n');

  function injectStyles() {
    var previousStyle = document.getElementById(STYLE_ID);
    if (previousStyle && previousStyle.parentNode) previousStyle.parentNode.removeChild(previousStyle);
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.type = 'text/css';
    style.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(style);
  }

  function nodeText(node) {
    return node && node.textContent ? node.textContent.replace(/^\s+|\s+$/g, '') : '';
  }

  function parseCount(value) {
    if (value === null || typeof value === 'undefined' || value === '') return null;
    if (typeof value === 'number') return isFinite(value) ? Math.max(0, Math.floor(value)) : null;
    var digits = String(value).replace(/[^0-9]/g, '');
    return digits ? parseInt(digits, 10) : null;
  }

  function metricFromData(data, names, node) {
    var i;
    if (data) {
      for (i = 0; i < names.length; i++) {
        if (data[names[i]] !== null && typeof data[names[i]] !== 'undefined' && data[names[i]] !== '') {
          return parseCount(data[names[i]]);
        }
      }
    }
    var valueNode = node && node.querySelector ? node.querySelector('span') : null;
    return parseCount(nodeText(valueNode) || nodeText(node));
  }

  function ratingFor(seeds) {
    if (seeds === null) return { key: 'unknown', text: 'Оценка недоступна' };
    if (seeds === 0) return { key: 'none', text: 'Нет активных раздающих' };
    if (seeds < 5) return { key: 'weak', text: 'Слабая раздача' };
    if (seeds < 20) return { key: 'average', text: 'Средняя раздача' };
    if (seeds < 100) return { key: 'good', text: 'Хорошая раздача' };
    return { key: 'excellent', text: 'Отличная раздача' };
  }

  function createElement(className, text) {
    var element = document.createElement('div');
    element.className = className;
    if (typeof text !== 'undefined' && text !== null) element.textContent = String(text);
    return element;
  }

  function addSignal(parent, seeds) {
    var signal = createElement('prisma-torrent-ui__signal');
    var active = seeds === null ? 0 : (seeds >= 100 ? 4 : (seeds >= 20 ? 3 : (seeds >= 5 ? 2 : (seeds > 0 ? 1 : 0))));
    var i;
    for (i = 0; i < 4; i++) {
      var bar = createElement('prisma-torrent-ui__bar');
      if (i < active) bar.className += ' is-active';
      signal.appendChild(bar);
    }
    parent.appendChild(signal);
  }

  function resolveNode(raw) {
    if (!raw) return null;
    if (raw.nodeType === 1) return raw;
    if (raw.get && typeof raw.get === 'function') return raw.get(0) || null;
    if (raw[0] && raw[0].nodeType === 1) return raw[0];
    return null;
  }

  function markScrollContainer(row) {
    var parent = row && row.parentNode;
    while (parent && parent !== document) {
      if (parent.classList && parent.classList.contains('scroll__body')) {
        parent.classList.add('prisma-torrent-scroll');
        return;
      }
      parent = parent.parentNode;
    }
  }

  function scrollParts(row) {
    var body = row && row.parentNode;
    while (body && body !== document && !(body.classList && body.classList.contains('scroll__body'))) body = body.parentNode;
    if (!body || body === document) return null;
    var root = body.parentNode;
    while (root && root !== document && !(root.classList && root.classList.contains('scroll'))) root = root.parentNode;
    if (!root || root === document) return null;
    return { body: body, root: root };
  }

  function transformY(value) {
    if (!value || value === 'none') return 0;
    var match = value.match(/matrix3d\(([^)]+)\)/);
    if (match) return parseFloat(match[1].split(',')[13]) || 0;
    match = value.match(/matrix\(([^)]+)\)/);
    if (match) return parseFloat(match[1].split(',')[5]) || 0;
    match = value.match(/translate3d\([^,]+,\s*(-?[0-9.]+)px/i);
    if (match) return parseFloat(match[1]) || 0;
    match = value.match(/translateY\(\s*(-?[0-9.]+)px/i);
    return match ? (parseFloat(match[1]) || 0) : 0;
  }

  function showFocusedCard(row, parts) {
    if (!row || !parts) return;
    var root = parts.root;
    var body = parts.body;
    root.classList.add('prisma-torrent-focus-viewport');

    if (!root.__prismaTorrentFocusOverlay) {
      var overlay = document.createElement('div');
      overlay.className = 'torrent-list prisma-torrent-focus-overlay';
      root.appendChild(overlay);
      root.__prismaTorrentFocusOverlay = overlay;
    }

    var previous = root.__prismaTorrentFocusSource;
    if (previous && previous !== row) previous.classList.remove('prisma-torrent-card-hidden');

    var overlay = root.__prismaTorrentFocusOverlay;
    overlay.innerHTML = '';

    var clone = row.cloneNode(true);
    clone.classList.add('focus');
    clone.classList.remove('hover');
    clone.classList.remove('prisma-torrent-card-hidden');

    var rowRect = row.getBoundingClientRect();
    var rootRect = root.getBoundingClientRect();
    var computed = window.getComputedStyle(body);
    var currentY = transformY(computed.transform || computed.webkitTransform);
    var inlineTransform = body.style.webkitTransform || body.style.transform;
    var targetY = inlineTransform ? transformY(inlineTransform) : currentY;
    var naturalTop = rowRect.top - rootRect.top - currentY;
    var finalTop = naturalTop + targetY;
    var centerTop = (root.clientHeight - rowRect.height) / 2;

    var content = root.querySelector('.scroll__content');
    var padding = parseInt(window.getComputedStyle(content || root).getPropertyValue('padding-top'), 10) || 0;
    var maxScroll = Math.max(0, body.offsetHeight - root.clientHeight + padding * 2);
    var atStart = Math.abs(targetY) < 2;
    var atEnd = Math.abs(targetY + maxScroll) < 2;
    var top = (atStart || atEnd || maxScroll === 0) ? finalTop : centerTop;

    clone.style.left = (rowRect.left - rootRect.left) + 'px';
    clone.style.top = top + 'px';
    clone.style.width = rowRect.width + 'px';
    clone.style.height = rowRect.height + 'px';
    clone.style.visibility = 'visible';
    overlay.appendChild(clone);

    row.classList.add('prisma-torrent-card-hidden');
    root.__prismaTorrentFocusSource = row;
    root.__prismaTorrentFocusClone = clone;
  }

  function clearFocusedCard(root) {
    if (!root) return;
    if (root.__prismaTorrentFocusSource) {
      root.__prismaTorrentFocusSource.classList.remove('prisma-torrent-card-hidden');
      root.__prismaTorrentFocusSource = null;
    }
    if (root.__prismaTorrentFocusOverlay) root.__prismaTorrentFocusOverlay.innerHTML = '';
  }

  function attachFocusCard(row) {
    var parts = scrollParts(row);
    if (!parts) return;
    var root = parts.root;

    if (!document.__prismaTorrentFocusGlobal0121 && window.$ && typeof window.$(document).on === 'function') {
      document.__prismaTorrentFocusGlobal0121 = true;
      window.$(document).on('hover:focus.prismaTorrentUI0121', function (event) {
        var target = event.target;
        while (target && target !== document && !(target.classList && target.classList.contains('torrent-item'))) target = target.parentNode;
        if (target && target !== document && isTorrentRow(target) && target.classList.contains(ROOT_CLASS)) {
          var currentParts = scrollParts(target);
          if (currentParts) {
            var selected = target;
            if (window.requestAnimationFrame) window.requestAnimationFrame(function () { showFocusedCard(selected, currentParts); });
            else window.setTimeout(function () { showFocusedCard(selected, currentParts); }, 16);
          }
        } else {
          var overlays = document.querySelectorAll('.prisma-torrent-focus-viewport');
          for (var i = 0; i < overlays.length; i++) clearFocusedCard(overlays[i]);
        }
      });
    }

    if (row.classList.contains('focus')) {
      if (window.requestAnimationFrame) window.requestAnimationFrame(function () { showFocusedCard(row, parts); });
      else window.setTimeout(function () { showFocusedCard(row, parts); }, 16);
    }
  }

  function makeLayout(row, data) {
    if (!row || row.getAttribute('data-prisma-torrent-ui') === VERSION) return;

    var title = row.querySelector('.torrent-item__title');
    var ffprobe = row.querySelector('.torrent-item__ffprobe');
    var details = row.querySelector('.torrent-item__details');
    if (!title || !details) return;

    var dateNode = details.querySelector('.torrent-item__date');
    var trackerNode = details.querySelector('.torrent-item__tracker');
    var bitrateNode = details.querySelector('.torrent-item__bitrate');
    var seedsNode = details.querySelector('.torrent-item__seeds');
    var grabsNode = details.querySelector('.torrent-item__grabs');
    var sizeNode = details.querySelector('.torrent-item__size');
    var resolutionNode = ffprobe && ffprobe.querySelector('.m-resolution');

    var seeds = metricFromData(data, ['seeds', 'Seeders', 'seeders'], seedsNode);
    var grabs = metricFromData(data, ['grabs', 'Peers', 'peers'], grabsNode);
    var rating = ratingFor(seeds);
    var speedText = bitrateNode ? nodeText(bitrateNode.querySelector('span')) : '';
    var sizeText = nodeText(sizeNode);
    if (!sizeText && data) sizeText = data.size || '';
    var dateText = nodeText(dateNode);
    var trackerText = nodeText(trackerNode);

    var shell = createElement('prisma-torrent-ui');
    var main = createElement('prisma-torrent-ui__main');
    var left = createElement('prisma-torrent-ui__left');
    var center = createElement('prisma-torrent-ui__center');
    var right = createElement('prisma-torrent-ui__right');
    var footer = createElement('prisma-torrent-ui__footer');

    if (resolutionNode) {
      resolutionNode.classList.add('prisma-torrent-ui__resolution');
      left.appendChild(resolutionNode);
    }
    left.appendChild(createElement('prisma-torrent-ui__speed-left', speedText || ''));

    center.appendChild(title);
    if (ffprobe) {
      ffprobe.classList.remove('hide');
      center.appendChild(ffprobe);
    }
    var meta = createElement('prisma-torrent-ui__meta');
    if (dateText) meta.appendChild(createElement('prisma-torrent-ui__date', dateText));
    if (trackerText) meta.appendChild(createElement('prisma-torrent-ui__tracker', trackerText));
    center.appendChild(meta);

    var seedLine = createElement('prisma-torrent-ui__seed-line');
    seedLine.appendChild(createElement('prisma-torrent-ui__seed-count', seeds === null ? '—' : String(seeds)));
    addSignal(seedLine, seeds);
    right.appendChild(seedLine);
    right.appendChild(createElement('prisma-torrent-ui__seed-label', 'РАЗДАЮТ'));
    var substats = createElement('prisma-torrent-ui__substats');
    if (grabs !== null) substats.appendChild(createElement('prisma-torrent-ui__chip', 'Качают: ' + grabs));
    if (sizeText) substats.appendChild(createElement('prisma-torrent-ui__chip', sizeText));
    right.appendChild(substats);

    var ratingBox = createElement('prisma-torrent-ui__rating');
    ratingBox.setAttribute('data-rating', rating.key);
    ratingBox.appendChild(createElement('prisma-torrent-ui__check', rating.key === 'unknown' ? '•' : '✓'));
    ratingBox.appendChild(document.createTextNode(rating.text + (seeds === null ? '' : ' (' + seeds + ')')));
    footer.appendChild(ratingBox);
    if (speedText) footer.appendChild(createElement('prisma-torrent-ui__speed-footer', speedText));

    main.appendChild(left);
    main.appendChild(center);
    main.appendChild(right);
    shell.appendChild(main);
    shell.appendChild(footer);

    details.classList.add('prisma-native-hidden');
    row.classList.add(ROOT_CLASS);
    markScrollContainer(row);
    row.setAttribute('data-prisma-torrent-ui', VERSION);
    row.insertBefore(shell, row.firstChild);
    attachFocusCard(row);
  }

  function handleRender(event) {
    if (!event || event.type !== 'render') return;
    var row = resolveNode(event.item);
    if (!row) row = resolveNode(event.element);
    if (row) makeLayout(row, event.element || null);
  }

  function isTorrentRow(node) {
    if (!node || node.nodeType !== 1 || !node.classList || !node.classList.contains('torrent-item')) return false;
    var parent = node.parentNode;
    while (parent && parent !== document) {
      if (parent.classList && parent.classList.contains('torrent-list')) return true;
      parent = parent.parentNode;
    }
    return false;
  }

  function scanAdded(node) {
    if (!node || node.nodeType !== 1) return;
    if (isTorrentRow(node)) makeLayout(node, null);
    if (!node.querySelectorAll) return;
    var rows = node.querySelectorAll('.torrent-list .torrent-item');
    var i;
    for (i = 0; i < rows.length; i++) makeLayout(rows[i], null);
  }

  function watchDocument() {
    if (observer || !window.MutationObserver || !document.body) return;
    observer = new window.MutationObserver(function (records) {
      var i;
      var j;
      for (i = 0; i < records.length; i++) {
        for (j = 0; j < records[i].addedNodes.length; j++) scanAdded(records[i].addedNodes[j]);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    scanAdded(document.body);
  }

  function attachListener() {
    if (listenerAttached) return true;
    if (!window.Lampa || !window.Lampa.Listener || typeof window.Lampa.Listener.follow !== 'function') return false;
    window.Lampa.Listener.follow('torrent', handleRender);
    listenerAttached = true;
    return true;
  }

  function init() {
    injectStyles();
    var attempts = 0;
    var retry = function () {
      watchDocument();
      var hasObserver = !!observer || !window.MutationObserver;
      var hasListener = attachListener();
      if ((hasListener && hasObserver) || attempts >= 40) return;
      attempts++;
      window.setTimeout(retry, 250);
    };
    retry();
  }

  init();
})(window, document);

