// Members directory (US-003). Search by name + one field chip, combined with AND.
// All DATA text goes through textContent; no innerHTML with data.
window.Members = (function () {
  'use strict';

  var ALL = ''; // field filter value meaning "all fields"

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // Provisional card shape (client hasn't decided). Change card fields here only.
  function renderCard(member, fieldsById) {
    var card = el('li', 'mem-card');
    card.appendChild(el('h3', 'mem-name', member.full_name));
    var field = fieldsById[member.field_id];
    if (field) card.appendChild(el('span', 'chip mem-field', field.label));
    card.appendChild(el('p', 'mem-bio', member.bio));
    return card;
  }

  function countText(n) {
    if (n === 0) return 'אין תוצאות';
    if (n === 1) return 'נמצאה חברה אחת';
    return 'נמצאו ' + n + ' חברות';
  }

  function init(root, data) {
    if (!root) return;
    var members = (data && data.members) || [];
    var fields = (data && data.fields) || [];
    var fieldsById = {};
    fields.forEach(function (f) { fieldsById[f.id] = f; });

    var state = { query: '', field: ALL };

    root.textContent = '';
    var controls = el('div', 'mem-controls');

    var searchWrap = el('div', 'mem-search');
    var label = el('label', 'mem-label', 'חיפוש לפי שם');
    label.setAttribute('for', 'mem-search-input');
    var input = el('input', 'mem-input');
    input.type = 'search';
    input.id = 'mem-search-input';
    input.autocomplete = 'off';
    searchWrap.appendChild(label);
    searchWrap.appendChild(input);
    controls.appendChild(searchWrap);

    var chipBar = el('div', 'mem-chips');
    chipBar.setAttribute('role', 'group');
    chipBar.setAttribute('aria-label', 'סינון לפי תחום');
    var chips = [];
    function addChip(value, text) {
      var b = el('button', 'chip', text);
      b.type = 'button';
      b.setAttribute('data-field', value);
      chipBar.appendChild(b);
      chips.push(b);
    }
    addChip(ALL, 'הכל');
    fields.forEach(function (f) { addChip(f.id, f.label); });
    controls.appendChild(chipBar);
    root.appendChild(controls);

    var status = el('p', 'mem-status');
    status.setAttribute('aria-live', 'polite');
    root.appendChild(status);

    var list = el('ul', 'mem-list');
    root.appendChild(list);

    function render() {
      var q = state.query.trim().toLowerCase();
      var matches = members.filter(function (m) {
        if (state.field !== ALL && m.field_id !== state.field) return false;
        return !q || String(m.full_name || '').toLowerCase().indexOf(q) !== -1;
      });
      chips.forEach(function (b) {
        var on = b.getAttribute('data-field') === state.field;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      list.textContent = '';
      matches.forEach(function (m) { list.appendChild(renderCard(m, fieldsById)); });
      status.textContent = countText(matches.length);
    }

    input.addEventListener('input', function () {
      state.query = input.value;
      render();
    });
    chipBar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-field]');
      if (!b) return;
      state.field = b.getAttribute('data-field');
      render();
    });

    render();
  }

  return { init: init, renderCard: renderCard };
})();
