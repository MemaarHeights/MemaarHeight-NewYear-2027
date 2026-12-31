# تسجيل رسايل الموظفين
1. اعمل Google Sheet جديد، واكتب في أول صف: time | name | message | hide
2. من Extensions > Apps Script امسح اللي موجود، والصق محتوى wishes-apps-script.gs واحفظ.
3. Deploy > New deployment > Web app. اختار Execute as: Me و Who has access: Anyone.
4. انسخ اللينك اللي بينتهي بـ /exec وحطه في script.js:  const WISH_URL='...';
5. ارفع الموقع، وابعت رسالة تجربة واتأكد إنها ظهرت في الشيت.

ملاحظة: أي حد معاه لينك الموقع يقدر يكتب ويقرأ الرسايل. لإخفاء رسالة اكتب x في عمود hide.
