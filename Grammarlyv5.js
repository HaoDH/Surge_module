/*
Lưu thành: surge-local-full.js

[Script]
local-account-mock = type=http-response,pattern=^http://localhost:3000/(?:auth/v5/api/userinfo|api/v1/subscription)(?:\?.*)?$,requires-body=1,script-path=surge-local-full.js

Endpoint:
http://localhost:3000/auth/v5/api/userinfo
http://localhost:3000/api/v1/subscription

Response đầu vào tối thiểu:
{"mock":true}

Các trường và giá tiền dưới đây là dữ liệu giả để test UI.
*/

(function () {
  "use strict";

  var match = /^http:\/\/localhost:3000\/(auth\/v5\/api\/userinfo|api\/v1\/subscription)(?:\?.*)?$/
    .exec($request.url);

  if (!match) {
    $done({});
    return;
  }

  function money(value) {
    return {
      currency: "USD",
      value: value
    };
  }

  function plan(id, title, months, price) {
    return {
      id: id,
      regularPlanId: id,
      title: title,
      description: months + "-month local test subscription",
      regularPrice: price,
      regularPriceMoney: money(price),
      price: price,
      priceMoney: money(price),
      periodMonths: months,
      hasTrial: false,
      trialDays: 0,
      firstThreeMonthsPromo: 0,
      baseInstitutionCampaign: false
    };
  }

  try {
    var original = JSON.parse($response.body);

    if (
      !original ||
      typeof original !== "object" ||
      Array.isArray(original) ||
      original.mock !== true
    ) {
      console.log("[Local mock] Response phải có mock:true.");
      $done({});
      return;
    }

    var result;

    if (match[1] === "auth/v5/api/userinfo") {
      result = Object.assign({}, original, {
        mock: true,
        anonymous: false,
        id: "local-test-user",
        name: "Local Test User",
        firstName: "Local",
        lastName: "Test User",
        email: "tester@example.test",
        type: "Premium",
        free: false,
        freemium: false,
        disabled: false,
        confirmed: true,
        grammarlyEdu: false,
        institutionAdmin: false,
        groups: ["local-test"],
        roles: [],
        permissions: [],
        settings: {},
        editorFeatures: {
          msOutlookEnabled: true,
          msWordEnabled: true,
          quickReplacement: true,
          docsDisabled: false,
          scoreDisabled: false,
          fullCards: true,
          plagiarismDisabled: false,
          proofit: false
        },
        plagiarismOn: true,
        institutionPlagiarismDisabled: false,
        rewrittenBy: "surge-local-full"
      });
    } else {
      var monthly = plan("mock-monthly", "Monthly", 1, 10);
      var quarterly = plan("mock-quarterly", "Quarterly", 3, 25);
      var annual = plan("mock-annual", "Annual", 12, 90);

      result = Object.assign({}, original, {
        mock: true,
        isPremium: true,
        isFree: false,
        isCancelled: false,
        isDunning: false,
        isPaymentMethodFailed: false,
        isOnTrial: false,
        isFreebie: false,
        isPremiumConversion: false,
        canCancelPlanSwitch: false,
        isLegacyPayPal: false,

        // Ngày giả, không đại diện cho giao dịch thật.
        nextPayDate: "2099-01-01T00:00:00.000Z",
        customerSince: "2026-01-01T00:00:00.000Z",
        lastSubscribedDate: "2026-01-01T00:00:00.000Z",

        currentPlan: annual,
        plans: [monthly, quarterly, annual],
        institutionPlans: [],
        institutionEduPlans: [],
        institutionDynamicPlans: [],

        pricingOptions: {
          discountSuppressed: false,
          taxDisplayType: "none",
          individualSubscriptionExclusivePricingEnabled: false,
          renewalPriceType: "INCLUSIVE"
        },

        paymentMethodOptions: {
          payPalDisabled: true,
          americanExpressDisabled: true,
          disabledCardTypes: []
        },

        // Không giả mạo thông tin thanh toán.
        paymentMethod: null,
        subscriptionPaymentMethods: [],
        creditCard: null,

        isAppleSubscription: false,
        isGooglePlaySubscription: false,
        isSamsungPlan: false,
        state: "LOCAL_TEST",
        rewrittenBy: "surge-local-full"
      });
    }

    $done({
      body: JSON.stringify(result)
    });
  } catch (error) {
    console.log("[Local mock] Lỗi: " + error.message);
    $done({});
  }
})();
