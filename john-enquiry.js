(function () {
  'use strict';
  var form = document.getElementById('john-form');
  var region = document.getElementById('john-region');
  if (!form || !region) return;
  var chosen = new URLSearchParams(location.search).get('region');
  if (Array.from(region.options).some(function (o) { return o.value && o.value === chosen; })) region.value = chosen;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var fields = new FormData(form);
    var subject = 'International genealogy enquiry: ' + region.options[region.selectedIndex].text;
    var body = ['Name: ' + fields.get('name'), 'Email: ' + fields.get('email'), 'Research country: ' + region.options[region.selectedIndex].text, 'Family surname/location: ' + (fields.get('family_origin') || 'Not provided'), '', 'Research enquiry:', fields.get('message')].join('\n');
    location.href = 'mailto:mladi1701@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
