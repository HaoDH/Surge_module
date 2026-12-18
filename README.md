# Surge_module

Surge modules & scripts của HaoDH.

| Module | Mô tả | Script |
|---|---|---|
| [Grammarly.sgmodule](Grammarly.sgmodule) | Grammarly Premium cho Grammarly Desktop (macOS) & Web: subscription v1/v2 + userinfo (v5/v3) + passport (giá trị Pro đối chiếu từ tài khoản Pro thật) | [GrammarlyPremium.js](GrammarlyPremium.js) |
| [Spokenly.sgmodule](Spokenly.sgmodule) | Spokenly | [SpokenlyUnlock.js](SpokenlyUnlock.js) |
| [VTVgoUnlock.sgmodule](VTVgoUnlock.sgmodule) | VTVgo Unlock | [VTVgoUnlock.js](VTVgoUnlock.js) |
| [All_In_One.sgmodule](All_In_One.sgmodule) | Tổng hợp | |
| [Premium.sgmodule](Premium.sgmodule) | Bộ rule Premium tham khảo | |

Cài module trên Surge: copy link raw rồi thêm trong Surge (Modules → + → Install from URL).

## Grammarly
- Endpoint xử lý: `subscription.grammarly.com/api/v1|v2/subscription`, `gateway.grammarly.com/subscription/api/v1/subscription`, `auth.grammarly.com/auth/v5/api/userinfo`, `auth.grammarly.com/auth/v3/user` (web editor), `gateway.grammarly.com/passport/api/v1/passport`.
- Giá trị "Pro" trong script lấy từ tài khoản Pro thật (capture 2026-12-18, Grammarly Desktop 1.219.1.1): userinfo `type=Premium`, `free=false`, `plagiarismOn=true`, `editorFeatures.plagiarismDisabled=false`, `institutionPlagiarismDisabled=false`; passport `subscription_type=PRO`, `branding_set=PRO`, `enterprise_go=false`.
- Subscription dạng catalog: tài khoản Pro thật trả `isPremium=true` + `expirationDate`; với tài khoản Free script bật `isPremium=true` và gán `expirationDate` mốc xa.
- Script chỉ sửa tài khoản Free; response của tài khoản đã có gói (Pro/Premium/Plus/Business…) được giữ nguyên.
