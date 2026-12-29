/**
 * BooClient CRM — Universal Smart Form & UTM Capture Tracker
 * Auto-discovers any form, extracts dynamic questionnaire fields, and attaches UTMs.
 * Version: 1.0.0
 */
(function () {
  'use strict';

  if (window.__bcl_lead_tracker_initialized) return;
  window.__bcl_lead_tracker_initialized = true;

  // 1. Identify configuration from script tag
  const scriptTag = document.currentScript || document.querySelector('script[data-crm-key]');
  if (!scriptTag) return;

  const landingPageKey = scriptTag.getAttribute('data-crm-key');
  let apiUrl = scriptTag.getAttribute('data-api-url');

  if (!apiUrl) {
    try {
      const srcUrl = new URL(scriptTag.src);
      apiUrl = `${srcUrl.origin}/api/public/leads`;
    } catch (e) {
      apiUrl = '/api/public/leads';
    }
  }

  if (!landingPageKey) {
    console.warn('[BooClient Tracker] Missing data-crm-key attribute.');
    return;
  }

  // 2. Helper: Convert camelCase or snake_case to Clean Label
  function cleanFieldName(str) {
    if (!str) return 'Field';
    return str
      .replace(/[-_]/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); })
      .trim();
  }

  // 3. Helper: Extract Human-Readable Label from Form Element
  function getElementLabel(el) {
    if (el.id) {
      const label = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (label && label.innerText.trim()) {
        return label.innerText.replace(/[*:]/g, '').replace(/\(Optional\)/i, '').trim();
      }
    }
    const parentLabel = el.closest('label');
    if (parentLabel && parentLabel.innerText.trim()) {
      return parentLabel.innerText.replace(/[*:]/g, '').replace(/\(Optional\)/i, '').trim();
    }
    if (el.placeholder && el.placeholder.trim()) {
      return el.placeholder.replace(/[*:]/g, '').trim();
    }
    return cleanFieldName(el.name || el.id);
  }

  // 4. Capture Ad UTMs & Platform
  function getAdAttribution() {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const gclid = params.get('gclid');
    const fbclid = params.get('fbclid');

    let source = utmSource;
    if (!source) {
      const ref = (document.referrer || '').toLowerCase();
      let refHost = '';
      try {
        if (document.referrer) {
          refHost = new URL(document.referrer).hostname.toLowerCase();
        }
      } catch (_) {}

      const currentHost = window.location.hostname.toLowerCase();
      const isInternal = !refHost ||
        refHost === currentHost ||
        currentHost.endsWith('.' + refHost) ||
        refHost.endsWith('.' + currentHost);

      if (fbclid || ref.includes('facebook') || ref.includes('instagram')) {
        source = 'Meta Ads';
      } else if (gclid || ref.includes('google')) {
        source = 'Google Ads';
      } else if (ref.includes('youtube')) {
        source = 'YouTube';
      } else if (ref.includes('linkedin')) {
        source = 'LinkedIn';
      } else if (ref.includes('whatsapp')) {
        source = 'WhatsApp';
      } else if (ref.includes('telegram') || ref.includes('t.me')) {
        source = 'Telegram';
      } else if (ref && !isInternal) {
        source = 'Referral';
      } else {
        source = 'Website Direct';
      }
    } else {
      const s = source.toLowerCase().trim();
      if (s === 'fb' || s === 'facebook' || s === 'fb_ads' || s === 'fb-ads' || s === 'fbad') {
        source = 'Meta Ads (Facebook)';
      } else if (s === 'ig' || s === 'instagram' || s === 'ig_ads' || s === 'ig-ads') {
        source = 'Meta Ads (Instagram)';
      } else if (s === 'an' || s === 'audience_network' || s === 'audience-network' || s === 'fan') {
        source = 'Meta Ads (Audience Network)';
      } else if (s === 'msg' || s === 'messenger' || s === 'fb_messenger') {
        source = 'Meta Ads (Messenger)';
      } else if (s === 'threads') {
        source = 'Meta Ads (Threads)';
      } else if (s === 'meta' || s === 'meta_ads' || s === 'meta-ads') {
        source = 'Meta Ads';
      } else if (s === 'google' || s === 'adwords' || s === 'google_ads' || s === 'gads') {
        source = 'Google Ads';
      } else if (s === 'yt' || s === 'youtube') {
        source = 'YouTube';
      } else if (s === 'wa' || s === 'whatsapp') {
        source = 'WhatsApp';
      } else if (s === 'li' || s === 'linkedin') {
        source = 'LinkedIn';
      } else if (s === 'direct' || s === 'landing page' || s === 'landing_page' || s === 'website') {
        source = fbclid ? 'Meta Ads' : gclid ? 'Google Ads' : 'Website Direct';
      }
    }

    const utmData = {
      source: source,
      medium: params.get('utm_medium') || (gclid || fbclid ? 'cpc' : 'organic'),
      campaign: params.get('utm_campaign') || 'Inbound Campaign',
      content: params.get('utm_content') || '',
      term: params.get('utm_term') || '',
      landingPageUrl: window.location.href,
    };

    try {
      sessionStorage.setItem('bcl_utm_cache', JSON.stringify(utmData));
    } catch (_) {}

    return utmData;
  }

  const attribution = getAdAttribution();

  // 5. Dynamic Form Harvester: Extracts Contact Variants & Custom Fields Automatically
  function formatPhoneWithCode(rawVal, code) {
    if (!rawVal) return '';
    const trimmed = String(rawVal).trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('+')) return trimmed;
    const cleanedCode = (code || '+91').trim();
    return `${cleanedCode} ${trimmed}`.trim();
  }

  function harvestForm(form) {
    const elements = form.querySelectorAll('input, select, textarea');
    let fullName = '';
    let firstName = '';
    let lastName = '';
    let phone = '';
    let whatsapp = '';
    let countryCode = '+91';
    let email = '';
    const alternateEmails = [];
    const alternatePhones = [];
    let city = '';

    const questions = [];
    const formDataAnswers = {};
    let order = 1;

    elements.forEach(function (el) {
      const type = (el.type || '').toLowerCase();
      const rawKey = (el.name || el.id || '').toLowerCase().replace(/[^a-z0-9_]/g, '_');
      const val = (el.value || '').trim();
      const labelText = getElementLabel(el);
      const hint = `${rawKey} ${labelText} ${el.placeholder || ''} ${el.getAttribute('aria-label') || ''} ${el.getAttribute('autocomplete') || ''}`.toLowerCase();
      const autocomplete = (el.getAttribute('autocomplete') || '').toLowerCase();
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      const digitCount = val.replace(/\D/g, '').length;

      if (type === 'submit' || type === 'button' || type === 'password' || type === 'hidden') {
        return;
      }

      if ((type === 'checkbox' || type === 'radio') && !el.checked) {
        return;
      }

      // Country code dropdown detection
      if (el.tagName === 'SELECT' && (val.startsWith('+') || rawKey.includes('country_code') || rawKey.includes('dial_code'))) {
        countryCode = val;
        return;
      }

      // Phone / WhatsApp detection (handles Phone, WhatsApp Number, Mobile, Contact No, Work Phone)
      const isWhatsappHint = hint.includes('whatsapp') || rawKey === 'wa' || rawKey.includes('wa_num') || rawKey.includes('wa_no');
      const isPhoneHint =
        type === 'tel' ||
        autocomplete === 'tel' ||
        autocomplete === 'tel-national' ||
        isWhatsappHint ||
        /\b(phone|mobile|mob|cell|telephone|tel|contact\s*(no|num|number)?|call\s*(no|number)?)\b/.test(hint);
      const nonPhoneNumericHint = /\b(age|weight|height|pin|pincode|zip|zipcode|budget|income|otp|year|date|dob)\b/.test(hint);

      if (el.tagName !== 'SELECT' && !looksLikeEmail && !nonPhoneNumericHint && (isPhoneHint || (digitCount >= 7 && digitCount <= 15 && /^\+?[\d\s\-().]+$/.test(val)))) {
        if (val) {
          if (isWhatsappHint && !whatsapp) {
            whatsapp = val;
            formDataAnswers.whatsapp_number = val;
          }
          if (!phone) {
            phone = val;
          } else if (val !== phone && alternatePhones.indexOf(val) === -1) {
            alternatePhones.push(val);
          }
        }
        return;
      }

      // Email detection (handles Email, Work Email, Business Email, Official Email, Personal Email)
      const isEmailKey =
        type === 'email' ||
        autocomplete === 'email' ||
        /\b(e[-_\s]?mail|work\s*email|business\s*email|official\s*email|personal\s*email|mail)\b/.test(hint) ||
        looksLikeEmail;

      if (el.tagName !== 'SELECT' && isEmailKey) {
        if (val) {
          const clean = val.toLowerCase();
          if (!email) {
            email = clean;
          } else if (clean !== email && alternateEmails.indexOf(clean) === -1) {
            alternateEmails.push(clean);
          }
        }
        return;
      }

      // Name detection (handles Full Name as well as First Name + Last Name / Surname)
      const isNonPersonNameHint =
        /\b(company|business|clinic|brand|agency|organization|org|coach|doctor|city|state|country|street|address|product|course)\b/.test(hint);

      if (el.tagName !== 'SELECT' && !isNonPersonNameHint) {
        const isFirstName =
          autocomplete === 'given-name' ||
          /\b(first\s*name|fname|given\s*name)\b/.test(hint);
        const isLastName =
          autocomplete === 'family-name' ||
          /\b(last\s*name|lname|surname|family\s*name)\b/.test(hint);
        const isFullName =
          autocomplete === 'name' ||
          /\b(full\s*name|your\s*name|applicant\s*name|lead\s*name)\b/.test(hint) ||
          rawKey === 'name' ||
          rawKey === 'fullname';

        if (isFirstName && !firstName) {
          firstName = val;
          return;
        }
        if (isLastName && !lastName) {
          lastName = val;
          return;
        }
        if (isFullName && !fullName) {
          fullName = val;
          return;
        }
      }

      // City / Location
      if (!city && (rawKey.includes('city') || rawKey.includes('location') || autocomplete === 'address-level2')) {
        city = val;
        return;
      }

      // Dynamic Client Questions
      const questionLabel = getElementLabel(el);
      const fieldKey = rawKey || `question_${order}`;
      const dropdownOptions = [];
      if (el.tagName === 'SELECT') {
        Array.from(el.options).forEach(function (opt) {
          if (opt.value && !opt.value.startsWith('+')) {
            dropdownOptions.push(opt.text.trim());
          }
        });
      }

      questions.push({
        fieldKey: fieldKey,
        questionText: questionLabel,
        fieldType: el.tagName === 'SELECT' ? 'select' : el.tagName === 'TEXTAREA' ? 'textarea' : type,
        options: dropdownOptions,
        displayOrder: order++,
      });

      if (val) {
        formDataAnswers[fieldKey] = val;
      }
    });

    const combinedName = (fullName || `${firstName} ${lastName}`.trim()).replace(/\s+/g, ' ').trim();
    const formattedPhone = formatPhoneWithCode(phone || whatsapp, countryCode);
    if (whatsapp) {
      formDataAnswers.whatsapp_number = formatPhoneWithCode(whatsapp, countryCode);
    }
    if (alternateEmails.length > 0) {
      formDataAnswers.alternate_emails = alternateEmails;
    }
    if (alternatePhones.length > 0) {
      formDataAnswers.alternate_phones = alternatePhones.map(function (p) {
        return formatPhoneWithCode(p, countryCode);
      });
    }

    return {
      name: combinedName || 'Website Prospect',
      phone: formattedPhone || undefined,
      email: email || undefined,
      city: city || undefined,
      questions: questions,
      formData: formDataAnswers,
    };
  }

  function readSavedLeadContext() {
    try {
      const raw = sessionStorage.getItem('tws_crm_lead_context');
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function buildContextUrl(targetUrl, overrideCtx) {
    try {
      const ctx = overrideCtx || readSavedLeadContext();
      if (!ctx) return targetUrl;
      const u = new URL(targetUrl, window.location.origin);
      if (ctx.leadId) u.searchParams.set('lead_id', ctx.leadId);
      if (ctx.name) u.searchParams.set('name', ctx.name);
      if (ctx.email) u.searchParams.set('email', ctx.email);
      if (ctx.phone) u.searchParams.set('phone', ctx.phone);
      return u.toString();
    } catch (_) {
      return targetUrl;
    }
  }

  function propagateContextToTargets(ctx) {
    if (!ctx) return;
    try {
      document.querySelectorAll('a[data-tws-forward-lead]').forEach(function (anchor) {
        const baseHref = anchor.getAttribute('data-tws-base-href') || anchor.getAttribute('href');
        if (!baseHref) return;
        if (!anchor.getAttribute('data-tws-base-href')) {
          anchor.setAttribute('data-tws-base-href', baseHref);
        }
        anchor.setAttribute('href', buildContextUrl(baseHref, ctx));
      });
      document.querySelectorAll('iframe').forEach(function (frame) {
        if (frame.hasAttribute('data-tws-forward-lead')) {
          const baseSrc = frame.getAttribute('data-tws-base-src') || frame.getAttribute('src');
          if (baseSrc) {
            if (!frame.getAttribute('data-tws-base-src')) {
              frame.setAttribute('data-tws-base-src', baseSrc);
            }
            const nextSrc = buildContextUrl(baseSrc, ctx);
            if (frame.getAttribute('src') !== nextSrc) {
              frame.setAttribute('src', nextSrc);
            }
          }
        }
        try {
          if (frame.contentWindow) {
            frame.contentWindow.postMessage(
              {
                type: 'TWS_FORM_CONTEXT',
                leadId: ctx.leadId || null,
                name: ctx.name || null,
                email: ctx.email || null,
                phone: ctx.phone || null,
              },
              '*'
            );
          }
        } catch (_) {}
      });
    } catch (_) {}
  }

  window.TWSLeadTracker = {
    getContext: readSavedLeadContext,
    buildContextUrl: buildContextUrl,
    propagateContext: function () {
      propagateContextToTargets(readSavedLeadContext());
    },
  };

  // 6. Transmit to CRM
  let lastSubmitTime = 0;
  let lastSubmitFingerprint = '';

  function submitLead(lead) {
    if (!lead || (!lead.phone && !lead.email)) return;

    const now = Date.now();
    const fingerprint = `${lead.phone || ''}|${lead.email || ''}`.trim();

    if (fingerprint && fingerprint === lastSubmitFingerprint && (now - lastSubmitTime < 5000)) {
      return;
    }
    if (now - lastSubmitTime < 1500) {
      return;
    }

    lastSubmitTime = now;
    lastSubmitFingerprint = fingerprint;

    let utm = attribution;
    try {
      const cached = sessionStorage.getItem('bcl_utm_cache');
      if (cached) utm = JSON.parse(cached);
    } catch (_) {}

    const summaryParts = [];
    Object.keys(lead.formData || {}).forEach(function (k) {
      const val = lead.formData[k];
      summaryParts.push(`${k}: ${Array.isArray(val) ? val.join(', ') : val}`);
    });

    const baseCtx = {
      leadId: (readSavedLeadContext() && readSavedLeadContext().leadId) || null,
      name: lead.name,
      email: lead.email || null,
      phone: lead.phone || null,
      updatedAt: new Date().toISOString(),
    };
    try {
      sessionStorage.setItem('tws_crm_lead_context', JSON.stringify(baseCtx));
    } catch (_) {}

    const payload = {
      landingPageKey: landingPageKey,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      city: lead.city,
      message: summaryParts.length > 0 ? summaryParts.join(' | ') : undefined,
      questions: lead.questions,
      formData: lead.formData,
      landingPageUrl: window.location.href,
      utm: {
        source: utm.source,
        medium: utm.medium,
        campaign: utm.campaign,
        content: utm.content,
        term: utm.term,
      },
    };

    try {
      fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      })
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (json) {
          if (json && json.leadId) {
            const enrichedCtx = {
              leadId: String(json.leadId),
              name: lead.name,
              email: lead.email || null,
              phone: lead.phone || null,
              isDuplicateMerged: Boolean(json.isDuplicateMerged),
              updatedAt: new Date().toISOString(),
            };
            try {
              sessionStorage.setItem('tws_crm_lead_context', JSON.stringify(enrichedCtx));
            } catch (_) {}
            propagateContextToTargets(enrichedCtx);
            window.dispatchEvent(new CustomEvent('tws:lead-captured', { detail: enrichedCtx }));
          }
        })
        .catch(function (e) {
          console.warn('[BooClient Tracker] Dispatch error:', e);
        });
    } catch (err) {
      console.warn('[BooClient Tracker] Failed to send lead:', err);
    }
  }

  // 7. Event Interception (Runs on capture phase for universal compatibility)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      propagateContextToTargets(readSavedLeadContext());
    });
  } else {
    propagateContextToTargets(readSavedLeadContext());
  }

  document.addEventListener(
    'submit',
    function (e) {
      if (e.target && e.target.tagName === 'FORM') {
        submitLead(harvestForm(e.target));
      }
    },
    true
  );

  console.log('[BooClient Tracker] Active for client token:', landingPageKey);
})();
