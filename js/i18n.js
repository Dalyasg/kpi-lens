/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["KPI Lens","عدسة المؤشرات"],
lead:["Drop a CSV of training records (or use the built-in sample). Everything is calculated locally in your browser, and no data is uploaded anywhere.","اسحب ملف CSV لسجلات التدريب، أو استخدم العينة المدمجة. كل الحسابات تتم داخل متصفحك، ولا تُرفع أي بيانات لأي مكان."],
drop:["📂 Drop a CSV here or click to choose. Expected columns:","📂 اسحب ملف CSV هنا أو اضغط للاختيار. الأعمدة المتوقعة:"],
k1:["Trainees","المتدربون"],k2:["Attendance rate","نسبة الحضور"],k3:["Completion rate","نسبة الإتمام"],k4:["Avg. satisfaction / 5","متوسط الرضا / ٥"],
c1:["Attendance by course","الحضور حسب المقرر"],c2:["Completion","الإتمام"],c3:["Monthly attendance trend","اتجاه الحضور الشهري"],c4:["Auto insights","استنتاجات تلقائية"],
done:["completed","أتمّ"],notdone:["not yet","لم يتم"],
i1:["Highest attendance: {c} ({v}%).","أعلى حضور: {c} ({v}٪)."],i2:["Needs attention: {c} at {v}% attendance.","يحتاج متابعة: {c} بحضور {v}٪."],
i3:["Attendance trend is {d} by {v} points from first to last month.","اتجاه الحضور {d} بمقدار {v} نقطة من أول شهر لآخر شهر."],up:["up","صاعد"],down:["down","هابط"],
i4:["{n} trainees attended under 60% and may need follow-up.","{n} متدربين حضورهم أقل من ٦٠٪ وقد يحتاجون متابعة."],
i5:["Satisfaction correlates {s} with attendance (r = {r}).","الرضا مرتبط {s} بالحضور (r = {r})."],pos:["positively","إيجابياً"],neg:["negatively","سلبياً"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
