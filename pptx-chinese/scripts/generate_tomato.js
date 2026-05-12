const pptxgen = require("pptxgenjs");

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Claude";
pres.title = "番茄的奇妙世界";

// ── 配色：番茄红 + 叶绿 ──
const C = {
  primary: "C62828",
  darkBg: "7B1F1F",
  lightBg: "FFF8F0",
  accent: "388E3C",
  textDark: "1B1B1B",
  textLight: "FFFFFF",
  textMuted: "757575",
  cardBg: "FFFFFF",
  highlight: "FFCDD2",
};

const HF = "Calibri";
const BF = "Calibri";

function topBar(slide) {
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.primary } });
}
function bottomBar(slide) {
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.3, w: 10, h: 0.325, fill: { color: C.primary } });
}
function divider(slide, x, y, w) {
  slide.addShape(pres.shapes.RECTANGLE, { x: x, y: y, w: w, h: 0.035, fill: { color: C.primary } });
}
function slideTitle(slide, text) {
  slide.addText(text, { x: 0.8, y: 0.3, w: 9, h: 0.7, fontSize: 32, fontFace: HF, bold: true, color: C.textDark, margin: 0 });
  divider(slide, 0.8, 1.05, 1.2);
}
function card(slide, x, y, w, h) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: x, y: y, w: w, h: h, fill: { color: C.cardBg },
    shadow: { type: "outer", color: "000000", blur: 4, offset: 1, angle: 135, opacity: 0.08 }
  });
  slide.addShape(pres.shapes.RECTANGLE, { x: x, y: y, w: 0.06, h: h, fill: { color: C.primary } });
}

// ═══════ SLIDE 1: 标题 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.darkBg };
  s.addShape(pres.shapes.OVAL, { x: -0.6, y: -0.6, w: 3.2, h: 3.2, fill: { color: C.primary, transparency: 55 } });
  s.addShape(pres.shapes.OVAL, { x: 7.8, y: 3.2, w: 2.8, h: 2.8, fill: { color: C.primary, transparency: 55 } });
  s.addShape(pres.shapes.OVAL, { x: 8.5, y: -0.3, w: 1.2, h: 1.2, fill: { color: C.primary, transparency: 70 } });

  s.addText("番茄的奇妙世界", { x: 0.8, y: 1.1, w: 8.4, h: 1.5, fontSize: 44, fontFace: HF, bold: true, color: C.textLight, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.5, w: 1.8, h: 0.045, fill: { color: "66BB6A" } });
  s.addText("从安第斯山脉到全球餐桌的红色传奇", { x: 0.8, y: 2.75, w: 8, h: 0.8, fontSize: 18, fontFace: BF, color: "FFCDD2", margin: 0 });
  s.addText("2026年5月", { x: 0.8, y: 4.85, w: 3, h: 0.35, fontSize: 11, fontFace: BF, color: "EF9A9A", margin: 0 });
}

// ═══════ SLIDE 2: 历史 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.lightBg };
  topBar(s);
  slideTitle(s, "番茄的前世今生");

  const items = [
    { year: "公元前500年", text: "南美安第斯山脉地区开始驯化野生番茄" },
    { year: "16世纪", text: "西班牙殖民者将番茄带回欧洲，最初作为观赏植物栽培" },
    { year: "18世纪", text: "地中海地区开始食用番茄，意大利成为番茄美食文化中心" },
    { year: "19世纪", text: "番茄酱实现工业化生产，番茄逐步走向世界" },
    { year: "当今", text: "全球年产超过1.8亿吨，是最受欢迎的蔬果作物之一" },
  ];

  let y = 1.55;
  items.forEach((item, i) => {
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: y + 0.06, w: 0.26, h: 0.26, fill: { color: C.primary } });
    s.addText(item.year, { x: 1.3, y: y, w: 1.6, h: 0.32, fontSize: 12, fontFace: HF, bold: true, color: C.primary, margin: 0 });
    s.addText(item.text, { x: 1.3, y: y + 0.3, w: 7.5, h: 0.35, fontSize: 13, fontFace: BF, color: C.textDark, margin: 0 });
    if (i < 4) {
      s.addShape(pres.shapes.RECTANGLE, { x: 0.92, y: y + 0.32, w: 0.02, h: 0.42, fill: { color: "E0E0E0" } });
    }
    y += 0.78;
  });

  bottomBar(s);
}

// ═══════ SLIDE 3: 品种 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.lightBg };
  topBar(s);
  slideTitle(s, "千姿百态的番茄家族");

  const varieties = [
    { name: "樱桃番茄", desc: "小巧甜美，一口一个，适合沙拉与零食" },
    { name: "牛心番茄", desc: "肉质肥厚汁少，切片做三明治的首选" },
    { name: "罗马番茄", desc: "籽少肉实，制作意面酱料的经典品种" },
    { name: "牛排番茄", desc: "巨型品种，单果可达 500 克以上" },
    { name: "黑番茄", desc: "色泽深沉紫黑，风味浓郁，抗氧化更强" },
    { name: "绿斑马番茄", desc: "熟时仍带绿色条纹，酸甜层次分明" },
  ];

  const cw = 2.8, ch = 1.55;
  const gx = 0.3, gy = 0.22;
  varieties.forEach((v, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.5 + col * (cw + gx), y = 1.5 + row * (ch + gy);
    card(s, x, y, cw, ch);
    s.addText(v.name, { x: x + 0.25, y: y + 0.2, w: cw - 0.5, h: 0.38, fontSize: 16, fontFace: HF, bold: true, color: C.textDark, margin: 0 });
    s.addText(v.desc, { x: x + 0.25, y: y + 0.7, w: cw - 0.5, h: 0.7, fontSize: 11, fontFace: BF, color: C.textMuted, margin: 0 });
  });

  bottomBar(s);
}

// ═══════ SLIDE 4: 营养 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.lightBg };
  topBar(s);
  slideTitle(s, "番茄的营养密码");

  const stats = [
    { value: "95%", label: "含水量", sub: "极低热量，每100克仅18千卡" },
    { value: "番茄红素", label: "核心营养素", sub: "强效抗氧化，加热后更易吸收" },
    { value: "28%", label: "每日维C需求", sub: "一颗中等番茄即可提供" },
    { value: "富含钾", label: "有益心血管", sub: "有助于维持正常血压水平" },
  ];

  const sw = 2.2, sh = 1.6, sg = 0.2;
  stats.forEach((st, i) => {
    const x = 0.35 + i * (sw + sg), y = 1.45;
    card(s, x, y, sw, sh);
    s.addText(st.value, { x: x, y: y + 0.15, w: sw, h: 0.55, fontSize: 24, fontFace: HF, bold: true, color: C.primary, align: "center", margin: 0 });
    s.addText(st.label, { x: x, y: y + 0.7, w: sw, h: 0.35, fontSize: 13, fontFace: HF, bold: true, color: C.textDark, align: "center", margin: 0 });
    s.addText(st.sub, { x: x + 0.2, y: y + 1.05, w: sw - 0.4, h: 0.42, fontSize: 9.5, fontFace: BF, color: C.textMuted, align: "center", margin: 0 });
  });

  s.addText("数据来源：USDA FoodData Central。每 100 克生鲜番茄含量。", { x: 0.8, y: 5.05, w: 8, h: 0.3, fontSize: 9, fontFace: BF, color: C.textMuted, margin: 0 });
  bottomBar(s);
}

// ═══════ SLIDE 5: 烹饪 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.lightBg };
  topBar(s);
  slideTitle(s, "厨房里的番茄魔法");

  const uses = [
    { title: "生食鲜吃", desc: "切片拌沙拉、三明治夹层，保留最多维生素 C" },
    { title: "慢炖酱料", desc: "意大利红酱、披萨底酱，加热后番茄红素更易吸收" },
    { title: "烤制浓缩", desc: "烤箱低温慢烤，风味浓缩，搭配橄榄油更佳" },
    { title: "煲汤炖煮", desc: "番茄蛋汤、罗宋汤、番茄牛腩，温暖家常味道" },
  ];

  let cy = 1.45;
  uses.forEach((u, i) => {
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: cy + 0.03, w: 0.34, h: 0.34, fill: { color: C.accent } });
    s.addText(String(i + 1), { x: 0.8, y: cy + 0.03, w: 0.34, h: 0.34, fontSize: 12, fontFace: HF, bold: true, color: C.textLight, align: "center", valign: "middle", margin: 0 });
    s.addText(u.title, { x: 1.35, y: cy, w: 3.2, h: 0.32, fontSize: 15, fontFace: HF, bold: true, color: C.textDark, margin: 0 });
    s.addText(u.desc, { x: 1.35, y: cy + 0.32, w: 3.2, h: 0.42, fontSize: 11, fontFace: BF, color: C.textMuted, margin: 0 });
    cy += 1.02;
  });

  // 右栏装饰区
  s.addShape(pres.shapes.RECTANGLE, { x: 5.5, y: 1.45, w: 4, h: 3.55, fill: { color: C.highlight } });
  s.addShape(pres.shapes.OVAL, { x: 6.6, y: 2.0, w: 0.8, h: 0.8, fill: { color: C.primary, transparency: 30 } });
  s.addShape(pres.shapes.OVAL, { x: 7.5, y: 1.5, w: 0.5, h: 0.5, fill: { color: C.primary, transparency: 50 } });
  s.addShape(pres.shapes.OVAL, { x: 5.8, y: 3.5, w: 0.6, h: 0.6, fill: { color: C.accent, transparency: 40 } });
  s.addText("番茄料理\n创意无限", { x: 5.5, y: 1.45, w: 4, h: 3.55, fontSize: 18, fontFace: HF, bold: true, color: C.primary, align: "center", valign: "middle", margin: 0 });

  bottomBar(s);
}

// ═══════ SLIDE 6: 种植 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.lightBg };
  topBar(s);
  slideTitle(s, "在家种番茄");

  const steps = [
    { step: "01", title: "选种育苗", desc: "选择适合当地气候的品种，室内育苗 6-8 周" },
    { step: "02", title: "移栽定植", desc: "霜冻期结束后移栽室外，株距保持 40-60 厘米" },
    { step: "03", title: "阳光水肥", desc: "每日 6-8 小时直射光照，土壤保持湿润但不可积水" },
    { step: "04", title: "支架修剪", desc: "搭设支架引导植株生长，及时摘除侧枝与老叶" },
    { step: "05", title: "收获享用", desc: "播种后 60-80 天，果实饱满红艳即可采摘享用" },
  ];

  let sy = 1.45;
  steps.forEach((st, i) => {
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: sy, w: 0.42, h: 0.42, fill: { color: i < 4 ? C.primary : C.accent } });
    s.addText(st.step, { x: 0.8, y: sy, w: 0.42, h: 0.42, fontSize: 12, fontFace: HF, bold: true, color: C.textLight, align: "center", valign: "middle", margin: 0 });
    if (i < 4) {
      s.addShape(pres.shapes.RECTANGLE, { x: 1.0, y: sy + 0.42, w: 0.02, h: 0.36, fill: { color: "E0E0E0" } });
    }
    s.addText(st.title, { x: 1.5, y: sy, w: 2, h: 0.42, fontSize: 15, fontFace: HF, bold: true, color: C.textDark, margin: 0, valign: "middle" });
    s.addText(st.desc, { x: 3.6, y: sy, w: 5.6, h: 0.42, fontSize: 13, fontFace: BF, color: C.textMuted, margin: 0, valign: "middle" });
    sy += 0.82;
  });

  bottomBar(s);
}

// ═══════ SLIDE 7: 谢谢 ═══════
{
  let s = pres.addSlide();
  s.background = { color: C.darkBg };

  s.addShape(pres.shapes.OVAL, { x: -0.5, y: 4.2, w: 2.8, h: 2.8, fill: { color: C.primary, transparency: 55 } });
  s.addShape(pres.shapes.OVAL, { x: 8.2, y: -0.6, w: 2.2, h: 2.2, fill: { color: C.primary, transparency: 55 } });

  s.addText("谢谢", { x: 1, y: 1.5, w: 8, h: 1.4, fontSize: 52, fontFace: HF, bold: true, color: C.textLight, align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 3.5, y: 3.0, w: 3, h: 0.045, fill: { color: "66BB6A" } });
  s.addText("探索番茄的无限可能", { x: 1, y: 3.25, w: 8, h: 0.6, fontSize: 18, fontFace: BF, color: "FFCDD2", align: "center", margin: 0 });
  s.addText("每一颗番茄，都是大自然的红色奇迹", { x: 1, y: 4.0, w: 8, h: 0.5, fontSize: 13, fontFace: BF, color: "EF9A9A", align: "center", margin: 0 });
}

// ── 输出 ──
pres.writeFile({ fileName: "C:/Users/approx/Desktop/番茄的奇妙世界.pptx" })
  .then(() => console.log("SUCCESS: 桌面/番茄的奇妙世界.pptx"))
  .catch(err => console.error("FAIL:", err));
