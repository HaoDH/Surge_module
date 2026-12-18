/**************************************
 * Grammarly Premium — Surge http-response script
 *
 * Giá trị "Pro" dùng trong script là giá trị THẬT bắt được từ tài khoản Pro
 * (Grammarly Desktop 1.219.1.1, capture 2026-12-18, xem
 *  Documents/GrammarlyDesktop-research/grammarly-premium/pro-2026-12-18):
 *   userinfo (auth/v5/api/userinfo, auth/v3/user):
 *     Free : type=Free, free=true, plagiarismOn=false,
 *            editorFeatures.plagiarismDisabled=true, institutionPlagiarismDisabled=true
 *     Pro  : type=Premium, free=false, plagiarismOn=true,
 *            editorFeatures.plagiarismDisabled=false, institutionPlagiarismDisabled=false
 *     (freemium=true, subscriptionFree=false, grammarlyEdu=false, editorFeatures.proofit=false
 *      giống nhau ở cả Free và Pro → KHÔNG đụng tới)
 *   passport (gateway.grammarly.com/passport/api/v1/passport):
 *     Free : subscription_type=FREE, branding_set=FREE, enterprise_go=false
 *     Pro  : subscription_type=PRO,  branding_set=PRO,  enterprise_go=false
 *   Tài khoản Pro thật bắt được là team BUSINESS ("pro's Team", 3 seat, trial tới
 *   2026-12-31) nên response Pro còn có institutionInfo/institutionId/institutionDetails
 *   riêng của tổ chức đó — script KHÔNG bịa/chép các field tổ chức này.
 *
 * Nguyên tắc: chỉ sửa response khi tài khoản đang là FREE; tài khoản đã có gói
 * (isPremium/type/plan khác Free) thì để nguyên — tránh phá tài khoản Pro thật.
 *
 * 1) subscription.grammarly.com/api/v1|v2/subscription (+ gateway…/subscription/api/v1/subscription)
 *    - dạng catalog (có isPremium/plans/proPlans…): chỉ bật isPremium=true, isFree=false
 *    - dạng đơn (không có catalog): trả payload tĩnh Premium cũ của Hausd0rff/yqc007
 * 2) userinfo: auth/v5/api/userinfo (Desktop) + auth/v3/user (web editor app.grammarly.com)
 * 3) passport: gateway.grammarly.com/passport/api/v1/passport (mọi biến thể query)
 *
 * Không ghi đè gì nếu body không phải JSON → trả nguyên response.
 **************************************/
/* =====================================================================
 * Payload tĩnh cho subscription.grammarly.com/api/v1/subscription (dạng đơn cũ)
 * Nguồn: https://raw.githubusercontent.com/yqc007/QuantumultX/master/GrammarlyPremiumCrack.js
 * (tác giả Hausd0rff, cập nhật 2022-07-16)
 * ===================================================================== */
var SUBSCRIPTION = {
  "isPremium": true,
  "nextPayDate": "Oct 28, 2999 4:56:52 AM",
  "isCancelled": false,
  "isDunning": false,
  "isPaymentMethodFailed": false,
  "isFree": false,
  "canCancelPlanSwitch": false,
  "isFreebie": false,
  "isPremiumConversion": true,
  "isLegacyPayPal": false,
  "isOnTrial": false,
  "currentPlan": {
    "id": 1005,
    "regularPlanId": 1005,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 144.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "price": 144.0,
    "priceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  },
  "plans": [{
    "id": 1001,
    "regularPlanId": 1001,
    "title": "Monthly",
    "description": "1-month Grammarly Subscription",
    "regularPrice": 30.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 30.0
    },
    "price": 30.0,
    "priceMoney": {
      "currency": "USD",
      "value": 30.0
    },
    "periodMonths": 1,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }, {
    "id": 1003,
    "regularPlanId": 1003,
    "title": "Quarterly",
    "description": "3-month Grammarly Subscription",
    "regularPrice": 60.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 60.0
    },
    "price": 60.0,
    "priceMoney": {
      "currency": "USD",
      "value": 60.0
    },
    "periodMonths": 3,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }, {
    "id": 1005,
    "regularPlanId": 1005,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 144.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "price": 144.0,
    "priceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }],
  "institutionPlans": [{
    "id": 10200462,
    "regularPlanId": 10200462,
    "title": "Monthly",
    "description": "1-month Grammarly Subscription",
    "regularPrice": 25.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "price": 25.0,
    "priceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "periodMonths": 1,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }, {
    "id": 10200487,
    "regularPlanId": 10200487,
    "title": "Monthly",
    "description": "1-month Grammarly Subscription",
    "regularPrice": 25.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "price": 25.0,
    "priceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "periodMonths": 1,
    "hasTrial": true,
    "trialDays": 7,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }, {
    "id": 10200461,
    "regularPlanId": 10200461,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 180.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "price": 180.0,
    "priceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }, {
    "id": 10200486,
    "regularPlanId": 10200486,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 180.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "price": 180.0,
    "priceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "periodMonths": 12,
    "hasTrial": true,
    "trialDays": 7,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }],
  "institutionEduPlans": [{
    "id": 10201059,
    "regularPlanId": 10201059,
    "title": "flat_edu_plan",
    "description": "A plan for EDU with flat pricing per seat.",
    "regularPrice": 50.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 50.0
    },
    "price": 50.0,
    "priceMoney": {
      "currency": "USD",
      "value": 50.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }],
  "institutionDynamicPlans": [{
    "id": 10200578,
    "regularPlanId": 10200578,
    "title": "Annual",
    "description": "Annual tiered plan",
    "regularPrice": 150.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "price": 150.0,
    "priceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true,
    "priceTiers": [{
      "price": 150.0,
      "priceMoney": {
        "currency": "USD",
        "value": 150.0
      },
      "fromSeats": 0,
      "toSeats": 9
    }, {
      "price": 145.0,
      "priceMoney": {
        "currency": "USD",
        "value": 145.0
      },
      "fromSeats": 10,
      "toSeats": 49
    }, {
      "price": 140.0,
      "priceMoney": {
        "currency": "USD",
        "value": 140.0
      },
      "fromSeats": 50,
      "toSeats": 149
    }]
  }, {
    "id": 10200582,
    "regularPlanId": 10200582,
    "title": "Annual",
    "description": "Annual tiered plan",
    "regularPrice": 150.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "price": 150.0,
    "priceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "periodMonths": 12,
    "hasTrial": true,
    "trialDays": 7,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true,
    "priceTiers": [{
      "price": 150.0,
      "priceMoney": {
        "currency": "USD",
        "value": 150.0
      },
      "fromSeats": 0,
      "toSeats": 9
    }, {
      "price": 145.0,
      "priceMoney": {
        "currency": "USD",
        "value": 145.0
      },
      "fromSeats": 10,
      "toSeats": 49
    }, {
      "price": 140.0,
      "priceMoney": {
        "currency": "USD",
        "value": 140.0
      },
      "fromSeats": 50,
      "toSeats": 149
    }]
  }],
  "pricingOptions": {
    "discountSuppressed": false,
    "taxDisplayType": "none",
    "individualSubscriptionExclusivePricingEnabled": false,
    "renewalPriceType": "INCLUSIVE"
  },
  "paymentMethodOptions": {
    "payPalDisabled": false,
    "americanExpressDisabled": false,
    "disabledCardTypes": []
  },
  "paymentMethod": "creditCard",
  "subscriptionPaymentMethods": ["creditCard"],
  "creditCard": {
    "cardType": "Visa"
  },
  "isAppleSubscription": false,
  "isGooglePlaySubscription": false,
  "isSamsungPlan": false,
  "customerSince": "Aug 27, 2020 8:11:05 PM",
  "lastSubscribedDate": "Oct 20, 2021 4:56:55 AM",
  "state": "DEFAULT"
};

(function () {
  'use strict';

  // ----- Giá trị quan sát từ tài khoản Pro thật (capture 2026-12-18, app 1.219.1.1) -----
  var CONFIG = {
    userinfoType: 'Premium',
    passportSubscription: 'PRO',
    brandingSet: 'PRO'
  };

  var url = ($request && $request.url) || '';

  // ---------- Request phase (http-request): bỏ zstd/br khỏi Accept-Encoding ----------
  // Surge 5.x script không giải nén được zstd -> gặp header 'zstd' sẽ báo
  // "Decompress body data failed: zstd" và bỏ qua script. Ép trả gzip để đọc được body.
  if (typeof $response === 'undefined') {
    try {
      var hs = $request.headers || {};
      var keys = Object.keys(hs);
      var changed = false;
      keys.forEach(function (k) {
        if (String(k).toLowerCase() === 'accept-encoding') {
          var before = String(hs[k]);
          var after = before.split(',').map(function (s) { return s.trim(); })
            .filter(function (s) { return s && !/^(zstd|br)$/i.test(s); }).join(', ');
          if (!after) after = 'gzip';
          if (after !== before) { hs[k] = after; changed = true; }
        }
      });
      if (changed) { $done({ headers: hs }); return; }
    } catch (e) {}
    $done({});
    return;
  }

  var raw = $response && $response.body;
  if (!raw) { $done({}); return; }

  // ---------- 1) subscription API ----------
  var subMatch = /^https?:\/\/subscription\.grammarly\.com\/api\/(v\d+)\/subscription(?:$|\?)/.exec(url);
  var isGatewaySub = /^https?:\/\/gateway\.grammarly\.com\/subscription\/api\/v1\/subscription(?:$|\?)/.test(url);

  if (subMatch || isGatewaySub) {
    var subJson = null;
    try { subJson = JSON.parse(raw); } catch (e) { subJson = null; }
    var isCatalogue = subJson && typeof subJson === 'object' && !Array.isArray(subJson) &&
      ('plans' in subJson || 'proPlans' in subJson || 'pricingOptions' in subJson || 'countryCode' in subJson);

    if (!isCatalogue) {
      // dạng đơn cũ (không có catalog) → payload tĩnh Premium của bản gốc
      $done({ body: JSON.stringify(SUBSCRIPTION) });
      return;
    }
    if (subJson.isPremium === true) { $done({}); return; }   // đã là gói trả phí → để nguyên
    // Tài khoản Pro thật trả isPremium=true kèm expirationDate (vd "Dec 31, 2026, 12:00:00 AM");
    // tài khoản Free không có field này → gán mốc xa cho bản mock.
    subJson.isPremium = true;
    if (!subJson.expirationDate) subJson.expirationDate = 'Dec 31, 2099, 12:00:00 AM';
    if ('isFree' in subJson) subJson.isFree = false;
    if ('isFreebie' in subJson) subJson.isFreebie = false;
    $done({ body: JSON.stringify(subJson) });
    return;
  }

  var json;
  try { json = JSON.parse(raw); } catch (e) { $done({}); return; }

  // ---------- 2) userinfo: v5 api/userinfo (Desktop) + v3 user (web editor) ----------
  // Chỉ sửa khi tài khoản là Free; các bảng khác (Business/Enterprise/Plus…) giữ nguyên.
  if (/^https:\/\/auth\.grammarly\.com\/auth\/(?:v5\/api\/userinfo|v3\/user)(?:$|\?)/.test(url)) {
    var u = json;
    var isFree = !!u && (u.free === true || /^free$/i.test(String(u.type || '')));
    if (!isFree) { $done({}); return; }
    // Đúng các field khác nhau giữa Free và Pro thật:
    u.type = CONFIG.userinfoType;
    u.free = false;
    u.plagiarismOn = true;
    if (u.editorFeatures && typeof u.editorFeatures === 'object') {
      u.editorFeatures.plagiarismDisabled = false;
    }
    u.institutionPlagiarismDisabled = false;
    $done({ body: JSON.stringify(u) });
    return;
  }

  // ---------- 3) passport featureVisa ----------
  if (/^https:\/\/gateway\.grammarly\.com\/passport\/api\/v1\/passport(?:$|\?)/.test(url)) {
    var passport = json && json.passport;
    if (passport) {
      var visas = Array.isArray(passport.featureVisa) ? passport.featureVisa : [];
      var current = {};
      visas.forEach(function (v) {
        if (v && v.featureReference) current[v.featureReference] = v.entitlement || {};
      });
      var subType = current.subscription_type && String(current.subscription_type.stringValue || '');
      var brandType = current.branding_set && String(current.branding_set.stringValue || '');
      // đã có gói trả phí (PRO/PREMIUM/PLUS/BUSINESS/ENTERPRISE…) → không can thiệp
      if ((subType && !/^FREE$/i.test(subType)) || (brandType && !/^FREE$/i.test(brandType))) { $done({}); return; }

      var setVisa = function (ref, entitlement) {
        var found = false;
        visas.forEach(function (v) {
          if (v && v.featureReference === ref) { v.entitlement = entitlement; found = true; }
        });
        if (!found) visas.push({ featureReference: ref, entitlement: entitlement });
      };
      // Luôn set cả subscription_type + branding_set kể cả khi request chỉ hỏi branding_set
      // (app/WebKit gọi passport?features=branding_set riêng; thiếu subscription_type dễ reset về Free)
      setVisa('subscription_type', { stringValue: CONFIG.passportSubscription });
      setVisa('branding_set', { stringValue: CONFIG.brandingSet });
      passport.featureVisa = visas;
    }
    $done({ body: JSON.stringify(json) });
    return;
  }

  // URL khác: không can thiệp
  $done({});
})();
