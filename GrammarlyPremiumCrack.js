(function () {
  "use strict";

  var endpoint =
    /^https:\/\/auth\.grammarly\.com\/auth\/v5\/api\/userinfo(?:\?.*)?$/;

  if (!endpoint.test($request.url)) {
    $done({});
    return;
  }

  try {
    var user = JSON.parse($response.body);

    if (
      !user ||
      typeof user !== "object" ||
      Array.isArray(user) ||
      user.mock !== true
    ) {
      console.log("[Demo] Bỏ qua: response cần có mock:true");
      $done({});
      return;
    }

    var result = Object.assign({}, user, {
      mock: true,
      type: "Premium",
      free: false,
      freemium: false,
      rewrittenBy: "surge-demo-userinfo"
    });

    $done({
      body: JSON.stringify(result)
    });
  } catch (error) {
    console.log("[Demo] JSON không hợp lệ; giữ nguyên response");
    $done({});
  }
})();
