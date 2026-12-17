/* ==========================================================================
   io.js — Multi-format Network Data Engine & Graph Metrics
   Supports: GEXF 1.2, GraphML, CSV (Nodes & Edges / Pairs),
             Graphology JSON, D3 JSON, AUDIOGRAPH JSON, Cytoscape.js JSON
   ========================================================================== */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GraphIO = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PALETTE = [
    { key: 'blue',   hex: '#2b62a0', tint: '#dce6f9', ink: '#0d2d5c' },
    { key: 'green',  hex: '#2f7d4a', tint: '#d8ecd9', ink: '#113d22' },
    { key: 'purple', hex: '#8a4f9e', tint: '#ecddf5', ink: '#3b1550' },
    { key: 'coral',  hex: '#b03f2b', tint: '#fadcd6', ink: '#6e190c' },
    { key: 'amber',  hex: '#9e6714', tint: '#f6e7c6', ink: '#5d3904' },
    { key: 'teal',   hex: '#1f7a7a', tint: '#d4efef', ink: '#0e3d3d' }
  ];

  function hashString(str) {
    var h = 0;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) {
      h = ((h << 5) - h) + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  }

  function groupColor(groupName, indexFallback) {
    if (!groupName) {
      return PALETTE[(indexFallback || 0) % PALETTE.length].hex;
    }
    var g = String(groupName).trim().toLowerCase();
    for (var i = 0; i < PALETTE.length; i++) {
      if (PALETTE[i].key === g) return PALETTE[i].hex;
    }
    return PALETTE[hashString(g) % PALETTE.length].hex;
  }

  function hexToRgb(hex) {
    var clean = String(hex || '#2b62a0').replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var num = parseInt(clean, 16);
    if (isNaN(num)) return { r: 43, g: 98, b: 160 };
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbToHex(r, g, b) {
    function clamp(v) {
      var n = Math.round(Number(v) || 0);
      return Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
    }
    return '#' + clamp(r) + clamp(g) + clamp(b);
  }

  function escapeXml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function csvCell(val) {
    var s = String(val == null ? '' : val);
    if (/[",\r\n]/.test(s)) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function getActiveSubgraph(graph, includeMuted) {
    var nodes = (graph.nodes || []).filter(function (n) {
      return includeMuted || !n.muted;
    });
    var idSet = new Set(nodes.map(function (n) { return String(n.id); }));
    var edges = (graph.edges || []).filter(function (e) {
      var s = String(typeof e.source === 'object' ? e.source.id : e.source);
      var t = String(typeof e.target === 'object' ? e.target.id : e.target);
      return idSet.has(s) && idSet.has(t);
    });
    return { nodes: nodes, edges: edges };
  }

  function edgeEndpoints(e) {
    var s = String(typeof e.source === 'object' ? e.source.id : e.source);
    var t = String(typeof e.target === 'object' ? e.target.id : e.target);
    return [s, t];
  }

  /* ========================================================================
     Graph Metrics (Degree, In/Out, Weighted, Brandes Betweenness, Density, CC)
     ======================================================================== */

  function computeMetrics(graph) {
    var active = getActiveSubgraph(graph, false);
    var nodes = active.nodes;
    var edges = active.edges;
    var directed = Boolean(graph.directed);

    var byId = new Map();
    var metrics = new Map();
    var adjOut = new Map();
    var adjUndir = new Map();

    nodes.forEach(function (n) {
      var id = String(n.id);
      byId.set(id, n);
      metrics.set(id, {
        degree: 0,
        inDegree: 0,
        outDegree: 0,
        weightedDegree: 0,
        weightedIn: 0,
        weightedOut: 0,
        betweenness: 0
      });
      adjOut.set(id, []);
      adjUndir.set(id, new Set());
    });

    edges.forEach(function (e) {
      var pair = edgeEndpoints(e);
      var s = pair[0];
      var t = pair[1];
      if (!byId.has(s) || !byId.has(t) || s === t) return;
      var w = Number(e.weight);
      if (!isFinite(w) || w <= 0) w = 1;

      var ms = metrics.get(s);
      var mt = metrics.get(t);
      if (directed) {
        ms.outDegree += 1;
        ms.degree += 1;
        ms.weightedOut += w;
        ms.weightedDegree += w;

        mt.inDegree += 1;
        mt.degree += 1;
        mt.weightedIn += w;
        mt.weightedDegree += w;

        adjOut.get(s).push(t);
      } else {
        ms.degree += 1;
        ms.inDegree += 1;
        ms.outDegree += 1;
        ms.weightedDegree += w;
        ms.weightedIn += w;
        ms.weightedOut += w;

        mt.degree += 1;
        mt.inDegree += 1;
        mt.outDegree += 1;
        mt.weightedDegree += w;
        mt.weightedIn += w;
        mt.weightedOut += w;

        adjOut.get(s).push(t);
        adjOut.get(t).push(s);
      }
      adjUndir.get(s).add(t);
      adjUndir.get(t).add(s);
    });

    /* Brandes algorithm for unweighted shortest-path betweenness centrality */
    var ids = nodes.map(function (n) { return String(n.id); });
    ids.forEach(function (src) {
      var stack = [];
      var pred = new Map();
      var sigma = new Map();
      var dist = new Map();
      ids.forEach(function (v) {
        pred.set(v, []);
        sigma.set(v, 0);
        dist.set(v, -1);
      });
      sigma.set(src, 1);
      dist.set(src, 0);
      var queue = [src];
      var head = 0;

      while (head < queue.length) {
        var v = queue[head++];
        stack.push(v);
        var neighbors = adjOut.get(v) || [];
        var seenNbr = new Set();
        for (var i = 0; i < neighbors.length; i++) {
          var w = neighbors[i];
          if (seenNbr.has(w)) continue;
          seenNbr.add(w);
          if (dist.get(w) < 0) {
            queue.push(w);
            dist.set(w, dist.get(v) + 1);
          }
          if (dist.get(w) === dist.get(v) + 1) {
            sigma.set(w, sigma.get(w) + sigma.get(v));
            pred.get(w).push(v);
          }
        }
      }

      var delta = new Map();
      ids.forEach(function (v) { delta.set(v, 0); });
      while (stack.length) {
        var w2 = stack.pop();
        var ps = pred.get(w2);
        var sw = sigma.get(w2) || 1;
        for (var j = 0; j < ps.length; j++) {
          var v2 = ps[j];
          var contrib = (sigma.get(v2) / sw) * (1 + delta.get(w2));
          delta.set(v2, delta.get(v2) + contrib);
        }
        if (w2 !== src) {
          metrics.get(w2).betweenness += delta.get(w2);
        }
      }
    });

    if (!directed) {
      ids.forEach(function (id) {
        metrics.get(id).betweenness /= 2;
      });
    }

    /* Undirected connected components */
    var visited = new Set();
    var components = 0;
    ids.forEach(function (id) {
      if (visited.has(id)) return;
      components += 1;
      var q = [id];
      visited.add(id);
      while (q.length) {
        var curr = q.shift();
        adjUndir.get(curr).forEach(function (nxt) {
          if (!visited.has(nxt)) {
            visited.add(nxt);
            q.push(nxt);
          }
        });
      }
    });

    var nCount = nodes.length;
    var eCount = edges.length;
    var maxEdges = directed ? nCount * (nCount - 1) : (nCount * (nCount - 1)) / 2;
    var density = maxEdges > 0 ? Math.min(1, eCount / maxEdges) : 0;

    return {
      byId: metrics,
      nodeCount: nCount,
      totalNodes: (graph.nodes || []).length,
      mutedCount: (graph.nodes || []).length - nCount,
      edgeCount: eCount,
      density: density,
      components: components
    };
  }

  /* ========================================================================
     Exporters: GEXF 1.2, GraphML, CSV (Nodes & Edges), Graphology JSON
     ======================================================================== */

  function toGEXF(graph, opts) {
    opts = opts || {};
    var active = getActiveSubgraph(graph, Boolean(opts.includeMuted));
    var metrics = computeMetrics(graph);
    var directed = Boolean(graph.directed);
    var now = new Date().toISOString().slice(0, 10);

    var lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<gexf xmlns="http://www.gexf.net/1.2draft" xmlns:viz="http://www.gexf.net/1.2draft/viz" version="1.2">',
      '  <meta lastmodifieddate="' + now + '">',
      '    <creator>NetGraph Studio (Moriumi\'s Corner)</creator>',
      '  </meta>',
      '  <graph mode="static" defaultedgetype="' + (directed ? 'directed' : 'undirected') + '">',
      '    <attributes class="node">',
      '      <attribute id="group" title="group" type="string"/>',
      '      <attribute id="degree" title="degree" type="integer"/>',
      '    </attributes>',
      '    <attributes class="edge">',
      '      <attribute id="label" title="label" type="string"/>',
      '    </attributes>',
      '    <nodes>'
    ];

    active.nodes.forEach(function (n) {
      var id = String(n.id);
      var m = metrics.byId.get(id) || { degree: 0 };
      var x = isFinite(n.x) ? Number(n.x).toFixed(2) : '0';
      /* Flip Y for Gephi / Gephi Lite mathematical coordinate system (Y-up) */
      var y = isFinite(n.y) ? (-Number(n.y)).toFixed(2) : '0';
      var size = isFinite(n.size) ? Number(n.size).toFixed(1) : String(10 + Math.min(24, m.degree * 2.5));
      var rgb = hexToRgb(n.color || groupColor(n.group));
      lines.push(
        '      <node id="' + escapeXml(id) + '" label="' + escapeXml(n.label || id) + '">' +
          '<attvalues>' +
            (n.group ? '<attvalue for="group" value="' + escapeXml(n.group) + '"/>' : '') +
            '<attvalue for="degree" value="' + m.degree + '"/>' +
          '</attvalues>' +
          '<viz:position x="' + x + '" y="' + y + '" z="0"/>' +
          '<viz:size value="' + size + '"/>' +
          '<viz:color r="' + rgb.r + '" g="' + rgb.g + '" b="' + rgb.b + '" a="1.0"/>' +
        '</node>'
      );
    });

    lines.push('    </nodes>');
    lines.push('    <edges>');

    active.edges.forEach(function (e, idx) {
      var pair = edgeEndpoints(e);
      var w = isFinite(Number(e.weight)) && Number(e.weight) > 0 ? Number(e.weight) : 1;
      var eid = e.id != null ? String(e.id) : String(idx);
      var lblAttr = e.label ? ' label="' + escapeXml(e.label) + '"' : '';
      var att = e.label
        ? '<attvalues><attvalue for="label" value="' + escapeXml(e.label) + '"/></attvalues>'
        : '';
      lines.push(
        '      <edge id="' + escapeXml(eid) + '" source="' + escapeXml(pair[0]) + '" target="' + escapeXml(pair[1]) + '" weight="' + w + '"' + lblAttr + '>' + att + '</edge>'
      );
    });

    lines.push('    </edges>');
    lines.push('  </graph>');
    lines.push('</gexf>\n');
    return lines.join('\n');
  }

  function toGraphML(graph, opts) {
    opts = opts || {};
    var active = getActiveSubgraph(graph, Boolean(opts.includeMuted));
    var directed = Boolean(graph.directed);

    var lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<graphml xmlns="http://graphml.graphdrawing.org/xmlns" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://graphml.graphdrawing.org/xmlns http://graphml.graphdrawing.org/xmlns/1.0/graphml.xsd">',
      '  <key id="d_label" for="node" attr.name="label" attr.type="string"/>',
      '  <key id="d_group" for="node" attr.name="group" attr.type="string"/>',
      '  <key id="d_color" for="node" attr.name="color" attr.type="string"/>',
      '  <key id="d_x" for="node" attr.name="x" attr.type="double"/>',
      '  <key id="d_y" for="node" attr.name="y" attr.type="double"/>',
      '  <key id="d_weight" for="edge" attr.name="weight" attr.type="double"/>',
      '  <key id="d_elabel" for="edge" attr.name="label" attr.type="string"/>',
      '  <graph id="G" edgedefault="' + (directed ? 'directed' : 'undirected') + '">'
    ];

    active.nodes.forEach(function (n) {
      var id = String(n.id);
      var x = isFinite(n.x) ? Number(n.x).toFixed(2) : '0';
      var y = isFinite(n.y) ? Number(n.y).toFixed(2) : '0';
      lines.push('    <node id="' + escapeXml(id) + '">');
      lines.push('      <data key="d_label">' + escapeXml(n.label || id) + '</data>');
      if (n.group) lines.push('      <data key="d_group">' + escapeXml(n.group) + '</data>');
      if (n.color) lines.push('      <data key="d_color">' + escapeXml(n.color) + '</data>');
      lines.push('      <data key="d_x">' + x + '</data>');
      lines.push('      <data key="d_y">' + y + '</data>');
      lines.push('    </node>');
    });

    active.edges.forEach(function (e, idx) {
      var pair = edgeEndpoints(e);
      var w = isFinite(Number(e.weight)) && Number(e.weight) > 0 ? Number(e.weight) : 1;
      var eid = e.id != null ? String(e.id) : ('e' + idx);
      lines.push('    <edge id="' + escapeXml(eid) + '" source="' + escapeXml(pair[0]) + '" target="' + escapeXml(pair[1]) + '">');
      lines.push('      <data key="d_weight">' + w + '</data>');
      if (e.label) lines.push('      <data key="d_elabel">' + escapeXml(e.label) + '</data>');
      lines.push('    </edge>');
    });

    lines.push('  </graph>');
    lines.push('</graphml>\n');
    return lines.join('\n');
  }

  function toNodesCSV(graph, opts) {
    opts = opts || {};
    var active = getActiveSubgraph(graph, Boolean(opts.includeMuted));
    var metrics = computeMetrics(graph);
    var rows = [['Id', 'Label', 'Group', 'Degree', 'Color'].join(',')];
    active.nodes.forEach(function (n) {
      var m = metrics.byId.get(String(n.id)) || { degree: 0 };
      rows.push([
        csvCell(n.id),
        csvCell(n.label || n.id),
        csvCell(n.group || ''),
        csvCell(m.degree),
        csvCell(n.color || groupColor(n.group))
      ].join(','));
    });
    var bom = opts.bom !== false ? '\uFEFF' : '';
    return bom + rows.join('\n') + '\n';
  }

  function toEdgesCSV(graph, opts) {
    opts = opts || {};
    var active = getActiveSubgraph(graph, Boolean(opts.includeMuted));
    var edgeType = graph.directed ? 'Directed' : 'Undirected';
    var rows = [['Source', 'Target', 'Type', 'Weight', 'Label'].join(',')];
    active.edges.forEach(function (e) {
      var pair = edgeEndpoints(e);
      var w = isFinite(Number(e.weight)) && Number(e.weight) > 0 ? Number(e.weight) : 1;
      rows.push([
        csvCell(pair[0]),
        csvCell(pair[1]),
        csvCell(edgeType),
        csvCell(w),
        csvCell(e.label || '')
      ].join(','));
    });
    var bom = opts.bom !== false ? '\uFEFF' : '';
    return bom + rows.join('\n') + '\n';
  }

  function toGraphologyJSON(graph, opts) {
    opts = opts || {};
    var active = getActiveSubgraph(graph, Boolean(opts.includeMuted));
    var metrics = computeMetrics(graph);
    var out = {
      options: {
        type: graph.directed ? 'directed' : 'undirected',
        multi: false,
        allowSelfLoops: false
      },
      attributes: {
        name: (graph.title && (graph.title.en || graph.title.ja)) || 'NetGraph Studio Network'
      },
      nodes: active.nodes.map(function (n) {
        var m = metrics.byId.get(String(n.id)) || { degree: 0 };
        return {
          key: String(n.id),
          attributes: {
            label: String(n.label || n.id),
            group: n.group || '',
            x: isFinite(n.x) ? Number(Number(n.x).toFixed(2)) : 0,
            y: isFinite(n.y) ? Number((-Number(n.y)).toFixed(2)) : 0,
            size: isFinite(n.size) ? Number(n.size) : (10 + Math.min(20, m.degree * 2)),
            color: n.color || groupColor(n.group)
          }
        };
      }),
      edges: active.edges.map(function (e, idx) {
        var pair = edgeEndpoints(e);
        var w = isFinite(Number(e.weight)) && Number(e.weight) > 0 ? Number(e.weight) : 1;
        return {
          key: e.id != null ? String(e.id) : ('e' + idx),
          source: pair[0],
          target: pair[1],
          attributes: {
            weight: w,
            label: e.label || ''
          }
        };
      })
    };
    return JSON.stringify(out, null, 2) + '\n';
  }

  /* ========================================================================
     RFC 4180 CSV / TSV Parser
     ======================================================================== */

  function parseDelimitedRows(text) {
    var clean = String(text || '').replace(/^\uFEFF/, '');
    var firstLine = clean.split(/\r?\n/).find(function (l) { return l.trim().length > 0; }) || '';
    var delim = (firstLine.indexOf('\t') !== -1 && firstLine.indexOf(',') === -1) ? '\t' : ',';

    var rows = [];
    var row = [];
    var cell = '';
    var inQuotes = false;

    for (var i = 0; i < clean.length; i++) {
      var ch = clean[i];
      var next = clean[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === delim) {
          row.push(cell.trim());
          cell = '';
        } else if (ch === '\r' && next === '\n') {
          row.push(cell.trim());
          if (row.some(function (c) { return c !== ''; })) rows.push(row);
          row = [];
          cell = '';
          i++;
        } else if (ch === '\n' || ch === '\r') {
          row.push(cell.trim());
          if (row.some(function (c) { return c !== ''; })) rows.push(row);
          row = [];
          cell = '';
        } else {
          cell += ch;
        }
      }
    }
    row.push(cell.trim());
    if (row.some(function (c) { return c !== ''; })) rows.push(row);
    return rows;
  }

  /* ========================================================================
     XML Helper (Browser DOMParser + Lightweight Regex Fallback for Node CLI)
     ======================================================================== */

  function parseXmlAttrs(attrStr) {
    var attrs = {};
    var re = /([a-zA-Z0-9_.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    var m;
    while ((m = re.exec(attrStr || '')) !== null) {
      var v = m[2] != null ? m[2] : m[3];
      attrs[m[1].toLowerCase()] = decodeXmlEntities(v);
    }
    return attrs;
  }

  function decodeXmlEntities(s) {
    return String(s || '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, '&');
  }

  function parseGEXF(xmlText) {
    var nodes = [];
    var edges = [];
    var directed = true;

    if (typeof DOMParser !== 'undefined') {
      var doc = new DOMParser().parseFromString(xmlText, 'application/xml');
      if (doc.querySelector('parsererror')) {
        throw new Error('Invalid GEXF XML');
      }
      var graphEl = doc.getElementsByTagName('graph')[0];
      if (graphEl) {
        var det = (graphEl.getAttribute('defaultedgetype') || 'directed').toLowerCase();
        directed = det !== 'undirected';
      }

      var nodeAttrNames = {};
      var edgeAttrNames = {};
      var attrGroups = doc.getElementsByTagName('attributes');
      for (var ag = 0; ag < attrGroups.length; ag++) {
        var cls = (attrGroups[ag].getAttribute('class') || '').toLowerCase();
        var atts = attrGroups[ag].getElementsByTagName('attribute');
        for (var a = 0; a < atts.length; a++) {
          var aid = atts[a].getAttribute('id');
          var title = (atts[a].getAttribute('title') || aid || '').toLowerCase();
          if (cls === 'edge') edgeAttrNames[aid] = title;
          else nodeAttrNames[aid] = title;
        }
      }

      var nodeEls = doc.getElementsByTagName('node');
      for (var i = 0; i < nodeEls.length; i++) {
        var ne = nodeEls[i];
        var id = ne.getAttribute('id');
        if (id == null) continue;
        var label = ne.getAttribute('label') || id;
        var group = '';
        var attvals = ne.getElementsByTagName('attvalue');
        for (var av = 0; av < attvals.length; av++) {
          var fk = attvals[av].getAttribute('for') || attvals[av].getAttribute('id');
          var name = (nodeAttrNames[fk] || fk || '').toLowerCase();
          if (name === 'group' || name === 'category' || name === 'modularity_class' || name === 'modularity class') {
            group = attvals[av].getAttribute('value') || '';
          }
        }
        var x = null, y = null, color = null;
        for (var c = 0; c < ne.children.length; c++) {
          var child = ne.children[c];
          var ln = (child.localName || child.nodeName || '').toLowerCase();
          if (ln === 'position' || ln === 'viz:position') {
            var px = parseFloat(child.getAttribute('x'));
            var py = parseFloat(child.getAttribute('y'));
            if (isFinite(px) && isFinite(py)) {
              x = px;
              y = -py; /* Restore SVG Y-down from Gephi Y-up */
            }
          } else if (ln === 'color' || ln === 'viz:color') {
            color = rgbToHex(child.getAttribute('r'), child.getAttribute('g'), child.getAttribute('b'));
          }
        }
        nodes.push({
          id: String(id),
          label: String(label),
          group: group,
          color: color || groupColor(group, i),
          x: x,
          y: y,
          muted: false
        });
      }

      var edgeEls = doc.getElementsByTagName('edge');
      for (var j = 0; j < edgeEls.length; j++) {
        var ee = edgeEls[j];
        var s = ee.getAttribute('source');
        var t = ee.getAttribute('target');
        if (s == null || t == null) continue;
        var w = parseFloat(ee.getAttribute('weight'));
        var elabel = ee.getAttribute('label') || '';
        var eAtts = ee.getElementsByTagName('attvalue');
        for (var eav = 0; eav < eAtts.length; eav++) {
          var efk = eAtts[eav].getAttribute('for') || eAtts[eav].getAttribute('id');
          var ename = (edgeAttrNames[efk] || efk || '').toLowerCase();
          if (!elabel && (ename === 'label' || ename === 'film' || ename === 'relation' || ename === 'type')) {
            elabel = eAtts[eav].getAttribute('value') || '';
          }
        }
        edges.push({
          id: ee.getAttribute('id') || ('e' + j),
          source: String(s),
          target: String(t),
          weight: isFinite(w) && w > 0 ? w : 1,
          label: elabel
        });
      }
    } else {
      /* Lightweight XML fallback for Node tests */
      var gm = xmlText.match(/<graph\b([^>]*)>/i);
      if (gm) {
        var ga = parseXmlAttrs(gm[1]);
        directed = (ga.defaultedgetype || 'directed').toLowerCase() !== 'undirected';
      }
      var nRe = /<node\b([^>]*)(?:\/>|>([\s\S]*?)<\/node>)/gi;
      var nm;
      var ni = 0;
      while ((nm = nRe.exec(xmlText)) !== null) {
        var na = parseXmlAttrs(nm[1]);
        var inner = nm[2] || '';
        var pm = inner.match(/<viz:position\b([^>]*)\/?>/i);
        var cm = inner.match(/<viz:color\b([^>]*)\/?>/i);
        var gm2 = inner.match(/<attvalue\b[^>]*for=["']group["'][^>]*value=["']([^"']*)["']/i);
        var pa = pm ? parseXmlAttrs(pm[1]) : {};
        var ca = cm ? parseXmlAttrs(cm[1]) : {};
        var x2 = pa.x != null ? parseFloat(pa.x) : null;
        var y2 = pa.y != null ? -parseFloat(pa.y) : null;
        var col = ca.r != null ? rgbToHex(ca.r, ca.g, ca.b) : null;
        var grp = gm2 ? decodeXmlEntities(gm2[1]) : '';
        nodes.push({
          id: String(na.id),
          label: String(na.label || na.id),
          group: grp,
          color: col || groupColor(grp, ni),
          x: isFinite(x2) ? x2 : null,
          y: isFinite(y2) ? y2 : null,
          muted: false
        });
        ni++;
      }
      var eRe = /<edge\b([^>]*)(?:\/>|>([\s\S]*?)<\/edge>)/gi;
      var em;
      var ei = 0;
      while ((em = eRe.exec(xmlText)) !== null) {
        var ea = parseXmlAttrs(em[1]);
        var ew = parseFloat(ea.weight);
        edges.push({
          id: ea.id || ('e' + ei),
          source: String(ea.source),
          target: String(ea.target),
          weight: isFinite(ew) && ew > 0 ? ew : 1,
          label: ea.label || ''
        });
        ei++;
      }
    }

    return normalizeGraph({ directed: directed, nodes: nodes, edges: edges });
  }

  function parseGraphML(xmlText) {
    var nodes = [];
    var edges = [];
    var directed = true;

    if (typeof DOMParser !== 'undefined') {
      var doc = new DOMParser().parseFromString(xmlText, 'application/xml');
      if (doc.querySelector('parsererror')) {
        throw new Error('Invalid GraphML XML');
      }
      var graphEl = doc.getElementsByTagName('graph')[0];
      if (graphEl) {
        directed = (graphEl.getAttribute('edgedefault') || 'directed').toLowerCase() !== 'undirected';
      }
      var keys = {};
      var keyEls = doc.getElementsByTagName('key');
      for (var k = 0; k < keyEls.length; k++) {
        var kid = keyEls[k].getAttribute('id');
        keys[kid] = (keyEls[k].getAttribute('attr.name') || kid || '').toLowerCase();
      }

      var nodeEls = doc.getElementsByTagName('node');
      for (var i = 0; i < nodeEls.length; i++) {
        var ne = nodeEls[i];
        var id = ne.getAttribute('id');
        if (id == null) continue;
        var label = id, group = '', color = null, x = null, y = null;
        var dataEls = ne.getElementsByTagName('data');
        for (var d = 0; d < dataEls.length; d++) {
          var kname = keys[dataEls[d].getAttribute('key')] || (dataEls[d].getAttribute('key') || '').toLowerCase();
          var val = (dataEls[d].textContent || '').trim();
          if (kname === 'label' || kname === 'name') label = val || label;
          else if (kname === 'group' || kname === 'category') group = val;
          else if (kname === 'color') color = val;
          else if (kname === 'x' && isFinite(parseFloat(val))) x = parseFloat(val);
          else if (kname === 'y' && isFinite(parseFloat(val))) y = parseFloat(val);
        }
        nodes.push({ id: String(id), label: String(label), group: group, color: color || groupColor(group, i), x: x, y: y, muted: false });
      }

      var edgeEls = doc.getElementsByTagName('edge');
      for (var j = 0; j < edgeEls.length; j++) {
        var ee = edgeEls[j];
        var s = ee.getAttribute('source');
        var t = ee.getAttribute('target');
        if (s == null || t == null) continue;
        var w = 1, elabel = '';
        var edEls = ee.getElementsByTagName('data');
        for (var ed = 0; ed < edEls.length; ed++) {
          var ekname = keys[edEls[ed].getAttribute('key')] || (edEls[ed].getAttribute('key') || '').toLowerCase();
          var evalStr = (edEls[ed].textContent || '').trim();
          if (ekname === 'weight' || ekname === 'value') {
            var pw = parseFloat(evalStr);
            if (isFinite(pw) && pw > 0) w = pw;
          } else if (ekname === 'label' || ekname === 'relation') {
            elabel = evalStr;
          }
        }
        edges.push({ id: ee.getAttribute('id') || ('e' + j), source: String(s), target: String(t), weight: w, label: elabel });
      }
    } else {
      var gm = xmlText.match(/<graph\b([^>]*)>/i);
      if (gm) {
        var ga = parseXmlAttrs(gm[1]);
        directed = (ga.edgedefault || 'directed').toLowerCase() !== 'undirected';
      }
      var keysMap = {};
      var kRe = /<key\b([^>]*)\/?>/gi, km;
      while ((km = kRe.exec(xmlText)) !== null) {
        var ka = parseXmlAttrs(km[1]);
        keysMap[ka.id] = (ka['attr.name'] || ka.id || '').toLowerCase();
      }
      var nRe = /<node\b([^>]*)(?:\/>|>([\s\S]*?)<\/node>)/gi, nm, ni = 0;
      while ((nm = nRe.exec(xmlText)) !== null) {
        var na = parseXmlAttrs(nm[1]);
        var inner = nm[2] || '';
        var label2 = na.id, group2 = '', color2 = null, x2 = null, y2 = null;
        var dRe = /<data\b([^>]*)>([\s\S]*?)<\/data>/gi, dm;
        while ((dm = dRe.exec(inner)) !== null) {
          var da = parseXmlAttrs(dm[1]);
          var kn = keysMap[da.key] || (da.key || '').toLowerCase();
          var v = decodeXmlEntities(dm[2].trim());
          if (kn === 'label' || kn === 'name') label2 = v;
          else if (kn === 'group' || kn === 'category') group2 = v;
          else if (kn === 'color') color2 = v;
          else if (kn === 'x') x2 = parseFloat(v);
          else if (kn === 'y') y2 = parseFloat(v);
        }
        nodes.push({ id: String(na.id), label: String(label2), group: group2, color: color2 || groupColor(group2, ni++), x: isFinite(x2) ? x2 : null, y: isFinite(y2) ? y2 : null, muted: false });
      }
      var eRe = /<edge\b([^>]*)(?:\/>|>([\s\S]*?)<\/edge>)/gi, em, ei = 0;
      while ((em = eRe.exec(xmlText)) !== null) {
        var ea = parseXmlAttrs(em[1]);
        var einner = em[2] || '';
        var w2 = 1, el2 = '';
        var edRe = /<data\b([^>]*)>([\s\S]*?)<\/data>/gi, edm;
        while ((edm = edRe.exec(einner)) !== null) {
          var eda = parseXmlAttrs(edm[1]);
          var ekn = keysMap[eda.key] || (eda.key || '').toLowerCase();
          var ev = decodeXmlEntities(edm[2].trim());
          if (ekn === 'weight' || ekn === 'value') w2 = parseFloat(ev) || 1;
          else if (ekn === 'label') el2 = ev;
        }
        edges.push({ id: ea.id || ('e' + ei++), source: String(ea.source), target: String(ea.target), weight: w2, label: el2 });
      }
    }

    return normalizeGraph({ directed: directed, nodes: nodes, edges: edges });
  }

  function parseJSON(jsonText) {
    var obj = JSON.parse(jsonText);
    var directed = true;
    var nodes = [];
    var edges = [];

    /* Case 1: Cytoscape.js JSON ({ elements: { nodes, edges } }) */
    if (obj && obj.elements && (Array.isArray(obj.elements.nodes) || Array.isArray(obj.elements.edges))) {
      (obj.elements.nodes || []).forEach(function (n, idx) {
        var d = n.data || n;
        var pos = n.position || {};
        nodes.push({
          id: String(d.id),
          label: String(d.label || d.name || d.id),
          group: String(d.group || d.category || ''),
          color: d.color || groupColor(d.group, idx),
          x: isFinite(pos.x) ? pos.x : null,
          y: isFinite(pos.y) ? pos.y : null,
          muted: false
        });
      });
      (obj.elements.edges || []).forEach(function (e, idx) {
        var d = e.data || e;
        edges.push({
          id: String(d.id || ('e' + idx)),
          source: String(d.source),
          target: String(d.target),
          weight: Number(d.weight || d.value) || 1,
          label: String(d.label || '')
        });
      });
      return normalizeGraph({ directed: directed, nodes: nodes, edges: edges });
    }

    /* Case 2: Graphology JSON ({ options, nodes: [{key, attributes}], edges: [{source, target, attributes}] }) */
    if (obj && Array.isArray(obj.nodes) && obj.nodes.length && obj.nodes[0] && obj.nodes[0].key != null) {
      directed = !(obj.options && obj.options.type === 'undirected');
      obj.nodes.forEach(function (n, idx) {
        var a = n.attributes || {};
        nodes.push({
          id: String(n.key),
          label: String(a.label || a.name || n.key),
          group: String(a.group || a.category || ''),
          color: a.color || groupColor(a.group, idx),
          x: isFinite(a.x) ? Number(a.x) : null,
          y: isFinite(a.y) ? -Number(a.y) : null,
          muted: false
        });
      });
      (obj.edges || []).forEach(function (e, idx) {
        var a = e.attributes || {};
        edges.push({
          id: String(e.key || ('e' + idx)),
          source: String(e.source),
          target: String(e.target),
          weight: Number(a.weight || a.value) || 1,
          label: String(a.label || '')
        });
      });
      return normalizeGraph({ directed: directed, nodes: nodes, edges: edges });
    }

    /* Case 3: D3 / AUDIOGRAPH JSON ({ nodes: [{id, name}], links/edges: [{source, target, weight}] }) */
    if (obj && (Array.isArray(obj.nodes) || Array.isArray(obj.links) || Array.isArray(obj.edges))) {
      if (typeof obj.directed === 'boolean') directed = obj.directed;
      (obj.nodes || []).forEach(function (n, idx) {
        var grp = n.group || n.category || (Array.isArray(n.genres) && n.genres[0]) || '';
        nodes.push({
          id: String(n.id != null ? n.id : n.name),
          label: String(n.label || n.name || n.id),
          group: String(grp),
          color: n.color || groupColor(grp, idx),
          x: isFinite(n.x) ? Number(n.x) : null,
          y: isFinite(n.y) ? Number(n.y) : null,
          muted: false
        });
      });
      var rawEdges = obj.edges || obj.links || [];
      rawEdges.forEach(function (e, idx) {
        var s = typeof e.source === 'object' ? e.source.id : e.source;
        var t = typeof e.target === 'object' ? e.target.id : e.target;
        var lbl = e.label || (Array.isArray(e.tracks) && e.tracks[0] && e.tracks[0].genre) || '';
        edges.push({
          id: String(e.id || ('e' + idx)),
          source: String(s),
          target: String(t),
          weight: Number(e.weight || e.value) || 1,
          label: String(lbl)
        });
      });
      return normalizeGraph({ directed: directed, nodes: nodes, edges: edges });
    }

    throw new Error('Unrecognized JSON graph format');
  }

  function parseCSV(text, existingGraph) {
    var rows = parseDelimitedRows(text);
    if (!rows.length) throw new Error('Empty CSV');

    var header = rows[0].map(function (h) { return h.toLowerCase().trim(); });
    var idxSource = header.findIndex(function (h) { return h === 'source' || h === 'from' || h === 'u'; });
    var idxTarget = header.findIndex(function (h) { return h === 'target' || h === 'to' || h === 'v'; });
    var idxId = header.findIndex(function (h) { return h === 'id' || h === 'key' || h === 'node'; });
    var idxLabel = header.findIndex(function (h) { return h === 'label' || h === 'name' || h === 'title'; });

    /* Case A: Edges CSV (has Source and Target columns) */
    if (idxSource !== -1 && idxTarget !== -1) {
      var idxWeight = header.findIndex(function (h) { return h === 'weight' || h === 'value' || h === 'count'; });
      var idxType = header.findIndex(function (h) { return h === 'type' || h === 'directed'; });
      var idxELabel = header.findIndex(function (h) {
        return h === 'label' || h === 'relation' || h === 'film' || h === 'category' || h === 'kind';
      });

      var nodeMap = new Map();
      if (existingGraph && Array.isArray(existingGraph.nodes)) {
        existingGraph.nodes.forEach(function (n) {
          nodeMap.set(String(n.id), Object.assign({}, n));
        });
      }

      var directed = existingGraph ? Boolean(existingGraph.directed) : true;
      var sawType = false;
      var edges = [];

      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var s = (r[idxSource] || '').trim();
        var t = (r[idxTarget] || '').trim();
        if (!s || !t) continue;
        if (idxType !== -1 && r[idxType]) {
          sawType = true;
          var tv = r[idxType].toLowerCase();
          if (tv === 'undirected' || tv === 'false') directed = false;
          else if (tv === 'directed' || tv === 'true') directed = true;
        }
        var w = idxWeight !== -1 ? parseFloat(r[idxWeight]) : 1;
        var lbl = idxELabel !== -1 ? (r[idxELabel] || '') : '';
        if (!nodeMap.has(s)) {
          nodeMap.set(s, { id: s, label: s, group: '', color: groupColor('', nodeMap.size), x: null, y: null, muted: false });
        }
        if (!nodeMap.has(t)) {
          nodeMap.set(t, { id: t, label: t, group: '', color: groupColor('', nodeMap.size), x: null, y: null, muted: false });
        }
        edges.push({
          id: 'e' + edges.length,
          source: s,
          target: t,
          weight: isFinite(w) && w > 0 ? w : 1,
          label: lbl
        });
      }

      /* Heuristic: if CSV has Film/Co-star header without Type, default undirected */
      if (!sawType && header.indexOf('film') !== -1) directed = false;

      return {
        kind: 'edges',
        graph: normalizeGraph({
          directed: directed,
          nodes: Array.from(nodeMap.values()),
          edges: edges
        })
      };
    }

    /* Case B: Nodes CSV (has Id or Label column) */
    if (idxId !== -1 || idxLabel !== -1) {
      var idCol = idxId !== -1 ? idxId : idxLabel;
      var lblCol = idxLabel !== -1 ? idxLabel : idxId;
      var idxGroup = header.findIndex(function (h) { return h === 'group' || h === 'category' || h === 'role' || h === 'type'; });
      var idxColor = header.findIndex(function (h) { return h === 'color' || h === 'hex'; });

      var nodes = [];
      var seenIds = new Set();
      for (var j = 1; j < rows.length; j++) {
        var nr = rows[j];
        var nid = (nr[idCol] || '').trim();
        if (!nid || seenIds.has(nid)) continue;
        seenIds.add(nid);
        var nlbl = (nr[lblCol] || nid).trim();
        var ngrp = idxGroup !== -1 ? (nr[idxGroup] || '').trim() : '';
        var ncol = idxColor !== -1 && /^#[0-9a-f]{3,6}$/i.test(nr[idxColor] || '') ? nr[idxColor] : groupColor(ngrp, nodes.length);
        nodes.push({ id: nid, label: nlbl, group: ngrp, color: ncol, x: null, y: null, muted: false });
      }

      /* Preserve existing edges only if their IDs match newly loaded nodes */
      var keptEdges = [];
      if (existingGraph && Array.isArray(existingGraph.edges)) {
        keptEdges = existingGraph.edges.filter(function (e) {
          var p = edgeEndpoints(e);
          return seenIds.has(p[0]) && seenIds.has(p[1]);
        }).map(function (e) {
          var p = edgeEndpoints(e);
          return { id: e.id, source: p[0], target: p[1], weight: e.weight || 1, label: e.label || '' };
        });
      }

      return {
        kind: 'nodes',
        graph: normalizeGraph({
          directed: existingGraph ? Boolean(existingGraph.directed) : true,
          nodes: nodes,
          edges: keptEdges
        })
      };
    }

    /* Case C: Headerless pair list (A, B or A, B, Weight) */
    return {
      kind: 'pairs',
      graph: parsePairList(text, existingGraph ? Boolean(existingGraph.directed) : false)
    };
  }

  function parsePairList(text, directed) {
    var nodesMap = new Map();
    var edges = [];
    var lines = String(text || '').split(/\r?\n/);

    function ensureNode(name) {
      if (!nodesMap.has(name)) {
        nodesMap.set(name, {
          id: name,
          label: name,
          group: '',
          color: groupColor('', nodesMap.size),
          x: null,
          y: null,
          muted: false
        });
      }
      return name;
    }

    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line || line.startsWith('#')) return;
      var parts = line.split(/[,、，\t]+|->|→/).map(function (p) { return p.trim(); }).filter(Boolean);
      if (parts.length === 1) {
        ensureNode(parts[0]);
      } else if (parts.length >= 2) {
        var s = ensureNode(parts[0]);
        var t = ensureNode(parts[1]);
        if (s === t) return;
        var w = parts[2] != null && isFinite(parseFloat(parts[2])) ? Math.max(0.1, parseFloat(parts[2])) : 1;
        var lbl = parts[3] || '';
        edges.push({ id: 'e' + edges.length, source: s, target: t, weight: w, label: lbl });
      }
    });

    return normalizeGraph({
      directed: Boolean(directed),
      nodes: Array.from(nodesMap.values()),
      edges: edges
    });
  }

  function normalizeGraph(g) {
    var nodeMap = new Map();
    var nodes = [];
    (g.nodes || []).forEach(function (n, idx) {
      var id = String(n.id);
      if (nodeMap.has(id)) return;
      var clean = {
        id: id,
        label: String(n.label != null && n.label !== '' ? n.label : id),
        group: String(n.group || ''),
        color: n.color || groupColor(n.group, idx),
        x: isFinite(n.x) ? Number(n.x) : null,
        y: isFinite(n.y) ? Number(n.y) : null,
        muted: Boolean(n.muted)
      };
      nodeMap.set(id, clean);
      nodes.push(clean);
    });

    var edges = [];
    var seenEdge = new Map();
    (g.edges || []).forEach(function (e) {
      var pair = edgeEndpoints(e);
      var s = pair[0];
      var t = pair[1];
      if (!s || !t || s === t) return;
      if (!nodeMap.has(s)) {
        var ns = { id: s, label: s, group: '', color: groupColor('', nodes.length), x: null, y: null, muted: false };
        nodeMap.set(s, ns);
        nodes.push(ns);
      }
      if (!nodeMap.has(t)) {
        var nt = { id: t, label: t, group: '', color: groupColor('', nodes.length), x: null, y: null, muted: false };
        nodeMap.set(t, nt);
        nodes.push(nt);
      }
      var w = Number(e.weight);
      if (!isFinite(w) || w <= 0) w = 1;
      var key = g.directed ? (s + '->' + t) : ([s, t].sort().join('--'));
      if (seenEdge.has(key)) {
        var prev = seenEdge.get(key);
        prev.weight = Math.round((prev.weight + w) * 100) / 100;
        if (!prev.label && e.label) prev.label = String(e.label);
      } else {
        var ne = {
          id: 'e' + edges.length,
          source: s,
          target: t,
          weight: w,
          label: String(e.label || '')
        };
        seenEdge.set(key, ne);
        edges.push(ne);
      }
    });

    return {
      directed: Boolean(g.directed),
      title: g.title || { ja: 'インポートしたグラフ', en: 'Imported Network' },
      legend: g.legend || {
        node: { ja: 'ノード（要素）', en: 'Node (entity)' },
        edge: { ja: 'エッジ（関係）', en: 'Edge (relationship)' }
      },
      nodes: nodes,
      edges: edges
    };
  }

  function parseAny(text, filename, existingGraph) {
    var trimmed = String(text || '').trim();
    var lower = String(filename || '').toLowerCase();
    if (!trimmed) throw new Error('Empty input');

    if (lower.endsWith('.gexf') || /<gexf\b/i.test(trimmed)) {
      return { format: 'gexf', kind: 'full', graph: parseGEXF(trimmed) };
    }
    if (lower.endsWith('.graphml') || /<graphml\b/i.test(trimmed)) {
      return { format: 'graphml', kind: 'full', graph: parseGraphML(trimmed) };
    }
    if (lower.endsWith('.json') || trimmed.startsWith('{') || trimmed.startsWith('[')) {
      return { format: 'json', kind: 'full', graph: parseJSON(trimmed) };
    }
    var csvRes = parseCSV(trimmed, existingGraph);
    return { format: 'csv', kind: csvRes.kind, graph: csvRes.graph };
  }

  /* Smart multi-file importer (e.g. dropping nodes.csv + edges.csv together) */
  function parseFiles(fileItems, existingGraph) {
    /* Order: nodes CSV first, then edges CSV, or full formats */
    var sorted = fileItems.slice().sort(function (a, b) {
      var an = /node|point/i.test(a.name || '') ? 0 : 1;
      var bn = /node|point/i.test(b.name || '') ? 0 : 1;
      return an - bn;
    });
    var current = existingGraph;
    var lastRes = null;
    sorted.forEach(function (item) {
      var res = parseAny(item.text, item.name, current);
      current = res.graph;
      lastRes = res;
    });
    return lastRes;
  }

  return {
    PALETTE: PALETTE,
    groupColor: groupColor,
    hexToRgb: hexToRgb,
    rgbToHex: rgbToHex,
    computeMetrics: computeMetrics,
    toGEXF: toGEXF,
    toGraphML: toGraphML,
    toNodesCSV: toNodesCSV,
    toEdgesCSV: toEdgesCSV,
    toGraphologyJSON: toGraphologyJSON,
    parseGEXF: parseGEXF,
    parseGraphML: parseGraphML,
    parseJSON: parseJSON,
    parseCSV: parseCSV,
    parsePairList: parsePairList,
    parseAny: parseAny,
    parseFiles: parseFiles,
    normalizeGraph: normalizeGraph
  };
}));
