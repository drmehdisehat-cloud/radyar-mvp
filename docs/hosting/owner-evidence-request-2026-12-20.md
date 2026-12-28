

## تصحیح مرجع شاخه و Artifact، 2026-12-28 06:10 +0330
- در این بازخوانی، metadata زنده PR17 و PR16 هر دو `head=dadyar/ai-chat-private-20261101` و `head_sha=a27ed887632472287edd73d9c0cd8a7329987e80` را برگرداندند. فهرست Artifact اجرای Public Preview شماره `52051710895` نیز `head_branch` و `head_sha` را دقیقاً با همین مقدار ثبت می‌کند؛ بنابراین این SHA مبنای بسته فعلی است.
- Commit `a27ed887632472287edd73d9c0cd8a7329987e80` فقط مستندات میزبانی را تغییر می‌دهد و داخل متن آن، snapshot قبلی `4070d5f` نیز آمده است. آن snapshot را نباید با HEAD فعلی اشتباه گرفت.
- Push Stage-0 Run `52051710851`: Jobهای `verify-existing-frontend` و `audit-release-posture-after-ci` هر دو completed/success. Push Public Preview Run `52051710895`: Jobهای `build-public-preview` و `roundtrip-verify` هر دو completed/success؛ Chromium/mobile، سرو HTTP محلی زیرمسیر، ZIP verification، upload payload عمومی و دانلود مجدد با Artifact ID دقیق و تطبیق Manifest موفق‌اند.
- Artifact همان SHA: ID `17952841170`، اندازه 19,951 bytes، digest آرشیو `sha256:f8614d1a50b5a602583d23e3ac4f949747b84cb5c38495405cf17cc324294642`، ایجاد `2026-12-27T03:39:33Z`، انقضا `2027-01-03T03:39:31Z` و `expired=false`. این digest متعلق به ZIP است، نه فایل مقصد هاست.
- Combined status endpoint برای SHA `a27ed887` آرایه statuses خالی برگرداند؛ نتیجه CI در این گزارش از Workflow Runs و Jobهای exact-head بالا گرفته شده است، نه از combined status.
- PR16 و PR17 هر دو open/Draft و بدون Review submission هستند. PR8 نیز open/Draft است و منبع شاخص‌های ۱۴۰۵ آن هنوز مستقلاً احراز نشده است.
- اصلاح تاریخی `4d4f7530c47f438a1d89e18afef246cec026391f` مجدداً fetch شد؛ Run `42206234440` و Job `verify-existing-frontend` completed/success هستند.
- فایل رابط شاخه و قالب Restore بازخوانی شدند. قالب همچنان تمام شواهد Restore، مقصد، احراز هویت بازبین و مجوز انتشار را null/false دارد. Restore واقعی و مقصد هاست اثبات نشده‌اند.
- مسیر واقعی `https://mehdisehat.ir/dadyar-preview/` در بررسی وب 2026-12-28 قابل دسترسی نبود (Internal Error ابزار)؛ این نتیجه وضعیت HTTP سرور را اثبات نمی‌کند و لینک انتشار محسوب نمی‌شود.
- هیچ Restore یا استقرار میزبانی انجام نشد؛ هیچ تغییری در main، DNS، فایل‌های تولید یا دیتابیس اصلی انجام نشد؛ API عمومی خاموش است.
