# 自动化执行记录 · 《大洲巡礼 · 每月之声》上新一期

## 2026-12-04（首次运行）
- 判定选题：MAGAZINE-PLAN 首条未进 ISSUES 的是 Vol.04 · 爱尔兰 · sean-nós（计划上线日 2026-12-18；本次提前执行，ISSUES 日期仍按计划登记）。
- 核实：`dist/countries/ireland/index.html` 存在（48 台）。硬事实落在 1905 Henebry 蜡筒、1957 Gael-Linn 78 转、1959 BBC Peter Kennedy、1965 Newport、1982 NEA 首届国家遗产奖、1984-05-01 卒于西雅图；另用 Corn Uí Riada 历届名单与 Nell Ní Chróinín 2014 得奖曲目。
- 配图：主图 Commons《Ceol ag Oireachtas na Samhna 26 Cill Airne》（Pdeburca / CC BY-SA 4.0，2026-10-30 摄）；插图《Atlantikküste und Häuser in Ard (Carna)》（JoachimKohler-HB / CC BY-SA 4.0）。Nell 单人肖像（2500×3150）横切 2.13:1 会切掉下巴，弃用。
- 改动面比注释写的多：首页焦点卡 `MagazineSpotlight.astro` 是写死的，不能只改 `issues.ts`；旧两期的 issueNav「最新一期 · Vol.0X」也要跟着改，否则各自指向 Vol.03。
- 结果：构建 209 页 0 error；320–1024 六档 × 四页 scrollWidth==clientWidth；已推 origin/main（08fb348）。
- 教训：Commons API 有速率限制（429），批量搜索要间隔；`Special:FilePath?width=` 比 API 更稳。python 的 numpy 在本机已损坏，图像度量改用 PIL ImageChops。
