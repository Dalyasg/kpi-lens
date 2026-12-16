<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 📊 KPI Lens | عدسة المؤشرات

A privacy-first mini BI dashboard for training departments. Drop a CSV of training records and instantly get:

- **KPI cards**: trainees, attendance rate, completion rate and average satisfaction
- **Charts drawn on `<canvas>`** with no chart library: attendance by course, a completion donut and a monthly trend
- **Auto-written insights**: best and weakest course, trend direction, at-risk trainees (attendance under 60%) and the attendance ↔ satisfaction correlation (Pearson r)

**▶ Open the dashboard:** https://dalyasg.github.io/kpi-lens/

## CSV format
```csv
trainee,course,month,attended,sessions,completed,satisfaction
T1,Networking,2026-10,10,12,1,4.5
```
Nothing leaves the browser, so it is safe for internal data. A realistic sample loads by default.

## Why
It is the same thinking as a Power BI report (clean data → KPIs → visuals → insights), packaged as a zero-setup web tool.

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
```

---
Built by **Dalia Alotibi** · Power BI & Training Analytics
