تعليمات تشغيل تطبيق افتقاد الشعب على GitHub + Firebase
=======================================================

أولا: Firebase (قاعدة البيانات وكلمة السر) - مجاني
1) ادخل console.firebase.google.com بحساب جوجل > Add project > اكتب اسم (مثلا efteqad) > وقّف Analytics > Create.
2) من القائمة: Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save.
3) تبويب Users > Add user:
   Email: efteqad@church.app   (نفس الإيميل اللي في ملف firebase-config.js)
   Password: كلمة السر اللي هتبعتها للخدام (6 حروف/أرقام على الأقل).
4) Build > Firestore Database > Create database > اختار Production mode > اختار أقرب Location > Enable.
   بعدها تبويب Rules: امسح اللي فيه والصق محتوى ملف firestore.rules > Publish.
5) اضغط على ترس الإعدادات (Project settings) > General > تحت "Your apps" اضغط أيقونة الويب </> > سجّل اسم > هتظهر firebaseConfig.
   انسخ القيم وحطها في ملف firebase-config.js مكان "ضع-القيمة-هنا" (من غير ما تغيّر باقي الملف).

ثانيا: GitHub Pages (الاستضافة) - مجاني
1) ادخل github.com > New repository > الاسم: efteqad > اختار Public > Create repository.
2) اضغط "uploading an existing file" وارفع كل الملفات اللي جوه الفولدر (مش الفولدر نفسه) > Commit changes.
3) Settings > Pages > Source: Deploy from a branch > Branch: main و / (root) > Save.
4) استنى دقيقة أو اتنين، الرابط هيبقى: https://اسم-حسابك.github.io/efteqad/

ثالثا: على الموبايل
- الآيفون: افتح الرابط في Safari > زر المشاركة > Add to Home Screen.
- الأندرويد: افتح الرابط في Chrome > النقط التلاتة > Install app أو Add to Home screen.
الاسم هيبقى "افتقاد" واللوجو بتاع الراعي.

ابعت للخدام الرابط وكلمة السر على واتساب. أول مرة التطبيق بيسأل مين حضرتك (أبونا دانييل / أبونا أباكير / خادم).
استيراد Excel: من صفحة المناطق > زر "استيراد من ملف Excel" (مرة واحدة بس).
