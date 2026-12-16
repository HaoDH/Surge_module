# Surge_module

Surge modules & scripts của HaoDH.

| Module | Mô tả | Script |
|---|---|---|
| [Grammarly.sgmodule](Grammarly.sgmodule) | Grammarly Premium cho Grammarly Desktop (macOS) & Web: subscription (endpoint cũ) + userinfo + passport | [GrammarlyPremium.js](GrammarlyPremium.js) |
| [Spokenly.sgmodule](Spokenly.sgmodule) | Spokenly | [SpokenlyUnlock.js](SpokenlyUnlock.js) |
| [VTVgoUnlock.sgmodule](VTVgoUnlock.sgmodule) | VTVgo Unlock | [VTVgoUnlock.js](VTVgoUnlock.js) |
| [All_In_One.sgmodule](All_In_One.sgmodule) | Tổng hợp | |
| [Premium.sgmodule](Premium.sgmodule) | Bộ rule Premium tham khảo | |

Cài module trên Surge: copy link raw rồi thêm trong Surge (Modules → + → Install from URL).

## Grammarly
- Endpoint xử lý: `subscription.grammarly.com/api/v1/subscription`, `gateway.grammarly.com/subscription/api/v1/subscription`, `auth.grammarly.com/auth/v5/api/userinfo`, `gateway.grammarly.com/passport/api/v1/passport`.
- Giá trị "Premium" cho `userinfo.type` / `passport.featureVisa.subscription_type` chưa đối chiếu với tài khoản Premium thật (lúc bắt luồng là tài khoản Free) — sửa trong `CONFIG` ở đầu `GrammarlyPremium.js` nếu cần.
