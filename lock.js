(function () {
  "use strict";

  // ==================== সক্রিয় ডেমো তালিকা (YYYY-MM-DD বা YYYY-MM-DDTHH:MM:SS+06:00) ====================
  // কাউকে আবার দেখাতে চাইলে নিচে রিপোজিটরির নাম আর শেষ তারিখ বা সময় যোগ করুন,
  // যেমন: 'lalbagh-dental-care-clinic': '2026-12-27' অথবা ১২ ঘণ্টার জন্য '2026-12-25T01:05:00+06:00'
  // নিজের ডোমেইন নেই এমন আসল github.io সাইটের জন্য '2099-12-31' দিন।
  var DEMOS = {
    'dr-upal-chowdhury': '2026-12-30',
    'royal-diagnostic-bhola': '2026-12-30',
    'dr-md-nasir-uddin': '2026-12-30',
    'sajib-medicine-center': '2026-12-30',
    'health-support-call-center': '2026-12-30',
    'the-vision-eye-clinic': '2026-12-27',
    'dr-mofakh-khairul-islam': '2026-12-31',
    'bogura-homeopathic-health-aid': '2026-12-31',
    'sadi-health-care': '2026-12-31',
    'dr-nadia-sultana-kakon': '2026-12-31',
    'dr-nadia-sultana-kakon': '2026-12-31'
  };

  var WA_NUMBER = '8801631293505';
  var WA_DISPLAY = '01631293505';

  function getDhakaToday() {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Dhaka',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());
    } catch (e) {
      var d = new Date(Date.now() + 6 * 3600 * 1000);
      return d.toISOString().slice(0, 10);
    }
  }

  function showLockModal(repo) {
    if (document.getElementById('zayvik-demo-lock-overlay')) return;

    document.documentElement.style.overflow = 'hidden';
    if (document.body) document.body.style.overflow = 'hidden';

    var overlay = document.createElement('div');
    overlay.id = 'zayvik-demo-lock-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:2147483647',
      'background:rgba(15,23,42,0.88)',
      'backdrop-filter:blur(8px)',
      '-webkit-backdrop-filter:blur(8px)',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'padding:18px',
      'box-sizing:border-box'
    ].join(';');

    var waMsg = 'আসসালামু আলাইকুম, আমি "' + (repo || location.hostname) + '" ডেমো সাইটটি আবার দেখতে চাই।';
    var waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waMsg);

    overlay.innerHTML =
      '<div style="max-width:410px;width:100%;background:#ffffff;border-radius:18px;padding:28px 22px;text-align:center;color:#0f172a;font-family:\'Hind Siliguri\',\'Noto Sans Bengali\',system-ui,-apple-system,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,0.38);border:1px solid #e2e8f0;box-sizing:border-box;">' +
        '<div style="width:58px;height:58px;margin:0 auto 14px;border-radius:999px;background:#fef2f2;color:#dc2626;display:flex;align-items:center;justify-content:center;">' +
          '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
        '</div>' +
        '<h2 style="margin:0 0 10px;font-size:21px;line-height:1.4;font-weight:800;color:#0f172a;">ডেমো দেখার সময় শেষ, আবার দেখতে WhatsApp করুন</h2>' +
        '<p style="margin:0 0 20px;font-size:14.5px;line-height:1.65;color:#475569;">এই ডেমো ওয়েবসাইটটির প্রিভিউ সময়সীমা শেষ হয়েছে। পুনরায় অ্যাক্সেস পেতে বা লাইভ করতে যোগাযোগ করুন।</p>' +
        '<a href="' + waHref + '" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;padding:12px 18px;background:#0F6B52;color:#ffffff;font-weight:700;font-size:15px;border-radius:12px;text-decoration:none;box-sizing:border-box;">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2.5 22l4.98-1.06A9.93 9.93 0 1 0 12.04 2Zm5.78 14.08c-.24.67-1.4 1.29-1.93 1.37-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.08.13.08.76-.16 1.43Z"/></svg>' +
          '<span>WhatsApp: ' + WA_DISPLAY + '</span>' +
        '</a>' +
        '<div style="margin-top:14px;font-size:12px;color:#94a3b8;">Powered by Zayvik</div>' +
      '</div>';

    document.body.appendChild(overlay);
  }

  function runCheck() {
    var host = (window.location.hostname || '').toLowerCase();
    // শুধুমাত্র github.io ডেমো হোস্টিংয়ে কাজ করবে; কাস্টম ডোমেইন বা localhost নিরাপদ থাকবে
    if (!host.endsWith('.github.io')) return;

    var parts = (window.location.pathname || '/').split('/').filter(Boolean);
    var repo = parts[0] || '';
    if (!repo || repo === 'demo-lock') return;

    var expiry = Object.prototype.hasOwnProperty.call(DEMOS, repo) ? DEMOS[repo] : '';
    var isActive = false;
    if (expiry) {
      if (expiry.indexOf('T') !== -1) {
        var ts = Date.parse(expiry);
        isActive = !isNaN(ts) && Date.now() <= ts;
      } else {
        isActive = getDhakaToday() <= expiry;
      }
    }

    if (isActive) {
      return; // ডেমো এখনো সক্রিয়
    }

    showLockModal(repo);
  }

  window.ZayvikDemoLock = { DEMOS: DEMOS };

  if (document.body) {
    runCheck();
  } else {
    document.addEventListener('DOMContentLoaded', runCheck);
  }
})();
