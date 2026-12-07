/**
 * Конфиг админки ЯКатолик.
 * Прод API — только Timeweb. Без Railway.
 */
(function (global) {
  'use strict';

  var TIMEWEB = 'https://rickytickytavylm-fides-at-ratio-server-d4c9.twc1.net';
  var params = {};
  try {
    params = Object.fromEntries(new URLSearchParams(location.search));
  } catch (e) {}

  var override = global.AdminConfigOverride || {};
  var storedToken = '';
  var storedApi = '';
  try {
    storedToken = localStorage.getItem('yak_admin_token') || '';
    storedApi = localStorage.getItem('yak_admin_api_override') || '';
  } catch (e) {}

  // Любой старый override кроме актуального Timeweb — сбрасываем
  if (storedApi && storedApi.replace(/\/$/, '') !== TIMEWEB) {
    storedApi = '';
    try {
      localStorage.removeItem('yak_admin_api_override');
    } catch (e) {}
  }

  global.AdminConfig = {
    BRAND: 'ЯКатолик',
    APP_NAME: 'Редакция',
    API_BASE: String(override.API_BASE || params.api || TIMEWEB).replace(/\/$/, ''),
    API_FALLBACKS: [TIMEWEB, 'https://portal.72-56-99-181.sslip.io'],
    ADMIN_TOKEN: override.ADMIN_TOKEN || params.token || storedToken || '',
    PORTAL_URL: override.PORTAL_URL || (
      /github\.io/i.test(location.host)
        ? 'https://ruscatholic.org/'
        : '../Ave_Maria/'
    ),
    AUTOSAVE_MS: 30000,
    MAX_LOGIN_ATTEMPTS: 3,
    LOCKOUT_MINUTES: 15,
  };
})(window);
