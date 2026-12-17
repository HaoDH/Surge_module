/**************************************
 * Grammarly Premium — Surge http-response script
 *
 * 1) subscription.grammarly.com/api/v1/subscription  (endpoint đời cũ, giữ nguyên payload Premium của
 *    Hausd0rff / yqc007 — GrammarlyPremiumCrack.js, 2022-07-16)
 * 2) auth.grammarly.com/auth/v5/api/userinfo         (Grammarly Desktop 1.218 — luồng bắt 2026-12-17)
 * 3) gateway.grammarly.com/passport/api/v1/passport  (Grammarly Desktop 1.218 — luồng bắt 2026-12-17)
 *
 * LƯU Ý: với 2 endpoint mới, các giá trị "Premium" (type, subscription_type...) CHƯA quan sát được
 * từ tài khoản Premium thật (lúc bắt tài khoản là Free). Nếu app không nhận, sửa các hằng ở CONFIG.
 * Không ghi đè gì nếu body không phải JSON → trả nguyên response.
 **************************************/
/* =====================================================================
 * Payload tĩnh cho subscription.grammarly.com/api/v1/subscription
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

  var CONFIG = {
    userinfoType: 'Premium',            // Fix: type thấy được khi bắt: "Free"
    passportSubscription: 'PREMIUM',    // Fix: subscription_type thấy được khi bắt: "FREE"
    enterpriseGo: true,                 // Fix: enterprise_go thấy được khi bắt: false
    brandingSet: 'subscription'         // 2026-12-17: với giá trị này authorizedUserType chuyển sang premium; mặc định API trả 'FREE'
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

  // ---------- 1) subscription API (v1: payload tĩnh; v2+: merge trạng thái Premium) ----------
  var subMatch = /^https?:\/\/subscription\.grammarly\.com\/api\/(v\d+)\/subscription(?:$|\?)/.exec(url);
  var isGatewaySub = /^https?:\/\/gateway\.grammarly\.com\/subscription\/api\/v1\/subscription(?:$|\?)/.test(url);

  if (subMatch || isGatewaySub) {
    if (isGatewaySub || subMatch[1] === 'v1') {
      $done({ body: JSON.stringify(SUBSCRIPTION) });
      return;
    }
    // v2+: giữ nguyên catalog plans/pricing của server, chỉ bơm trạng thái Premium
    var subJson;
    try { subJson = JSON.parse(raw); } catch (e) { $done({}); return; }
    if (subJson && typeof subJson === 'object') {
      subJson.isPremium = true;
      subJson.isFree = false;
      subJson.isFreebie = false;
      subJson.isCancelled = false;
      subJson.isDunning = false;
      subJson.isPaymentMethodFailed = false;
      subJson.isPremiumConversion = true;
      subJson.isOnTrial = false;
      subJson.canCancelPlanSwitch = false;
      subJson.isAppleSubscription = false;
      subJson.isGooglePlaySubscription = false;
      subJson.nextPayDate = SUBSCRIPTION.nextPayDate;
      subJson.currentPlan = SUBSCRIPTION.currentPlan;
      subJson.paymentMethod = SUBSCRIPTION.paymentMethod;
      subJson.subscriptionPaymentMethods = SUBSCRIPTION.subscriptionPaymentMethods;
      subJson.creditCard = SUBSCRIPTION.creditCard;
      subJson.customerSince = SUBSCRIPTION.customerSince;
      subJson.lastSubscribedDate = SUBSCRIPTION.lastSubscribedDate;
      subJson.state = SUBSCRIPTION.state;
    }
    $done({ body: JSON.stringify(subJson) });
    return;
  }

  var json;
  try { json = JSON.parse(raw); } catch (e) { $done({}); return; }

  // ---------- 2) userinfo: v5 api/userinfo (Desktop) + v3 user (web editor app.grammarly.com) ----------
  function applyUserinfo(u) {
    u.type = CONFIG.userinfoType;
    u.free = false;
    u.freemium = false;
    u.subscriptionFree = false;
    u.isPremium = true;
    u.plagiarismOn = true;
    u.grammarlyEdu = true;
    u.institutionAdmin = false;
    u.editorFeatures = Object.assign({}, u.editorFeatures, {
      plagiarismDisabled: false,
      scoreDisabled: false,
      quickReplacement: true,
      fullCards: true,
      proofit: true,
      msWordEnabled: true,
      msOutlookEnabled: true,
      docsDisabled: false
    });
    u.institutionPlagiarismDisabled = false;
    u.institutionScoreDisabled = false;
    u.institutionQuickReplacement = true;
    u.institutionFullCards = true;
    u.institutionProofit = true;
    return u;
  }

  if (/^https:\/\/auth\.grammarly\.com\/auth\/(?:v5\/api\/userinfo|v3\/user)(?:$|\?)/.test(url)) {
    $done({ body: JSON.stringify(applyUserinfo(json)) });
    return;
  }

  // ---------- 3) passport featureVisa ----------
  if (/^https:\/\/gateway\.grammarly\.com\/passport\/api\/v1\/passport(?:$|\?)/.test(url)) {
    var passport = json && json.passport;
    if (passport) {
      var visas = Array.isArray(passport.featureVisa) ? passport.featureVisa : [];
      var setVisa = function (ref, entitlement) {
        var found = false;
        visas.forEach(function (v) {
          if (v && v.featureReference === ref) { v.entitlement = entitlement; found = true; }
        });
        if (!found) visas.push({ featureReference: ref, entitlement: entitlement });
      };
      // Luôn thêm subscription_type/enterprise_go kể cả khi request chỉ hỏi branding_set
      // (app gọi passport?features=branding_set riêng, response thiếu subscription_type dễ reset trạng thái về Free)
      setVisa('subscription_type', { stringValue: CONFIG.passportSubscription });
      setVisa('enterprise_go', { boolValue: CONFIG.enterpriseGo });
      setVisa('branding_set', { stringValue: CONFIG.brandingSet });
      passport.featureVisa = visas;
    }
    $done({ body: JSON.stringify(json) });
    return;
  }

  // URL khác: không can thiệp
  $done({});
})();

