# 编辑演示文稿

## 基于模板的工作流

使用现有演示文稿作为模板时：

1. **分析现有幻灯片**：
   ```bash
   python ../pptx/scripts/thumbnail.py template.pptx
   python -m markitdown template.pptx
   ```
   查看 `thumbnails.jpg` 了解布局，查看 markitdown 输出了解占位文本。

2. **规划幻灯片映射**：为每个内容区块选择一张模板幻灯片。

   ⚠️ **使用多样化的布局**——千篇一律的演示文稿是常见的失败模式。不要默认使用基础的标题+要点幻灯片。积极寻找：
   - 多栏布局（双栏、三栏）
   - 图片+文字组合
   - 全出血式图片配文字叠加
   - 引用或突出显示页
   - 章节分隔页
   - 数字/统计突出显示
   - 图标网格或图标+文字行

   **避免：** 每张幻灯片重复相同的文字密集型布局。

   将内容类型与布局风格匹配（如关键要点 → 要点型幻灯片，团队信息 → 多栏型，案例推荐 → 引用型）。

3. **解包**：`python ../pptx/scripts/office/unpack.py template.pptx unpacked/`

4. **构建演示文稿**（自己完成，不要用子代理）：
   - 删除不需要的幻灯片（从 `<p:sldIdLst>` 中移除）
   - 复制需要复用的幻灯片（`add_slide.py`）
   - 在 `<p:sldIdLst>` 中调整幻灯片顺序
   - **在第 5 步之前完成所有结构变更**

5. **编辑内容**：更新每个 `slide{N}.xml` 中的文字。
   **如有子代理可用，在此步骤使用**——幻灯片是独立的 XML 文件，子代理可以并行编辑。

6. **清理**：`python ../pptx/scripts/clean.py unpacked/`

7. **打包**：`python ../pptx/scripts/office/pack.py unpacked/ output.pptx --original template.pptx`

---

## 脚本

| 脚本 | 用途 |
|------|------|
| `unpack.py` | 提取并格式化 PPTX |
| `add_slide.py` | 复制幻灯片或基于布局创建 |
| `clean.py` | 移除孤立文件 |
| `pack.py` | 重新打包并验证 |
| `thumbnail.py` | 创建可视化幻灯片网格 |

### unpack.py

```bash
python ../pptx/scripts/office/unpack.py input.pptx unpacked/
```

提取 PPTX，格式化 XML，转义智能引号。

### add_slide.py

```bash
python ../pptx/scripts/add_slide.py unpacked/ slide2.xml       # 复制幻灯片
python ../pptx/scripts/add_slide.py unpacked/ slideLayout2.xml  # 基于布局创建
```

打印 `<p:sldId>` 以便添加到 `<p:sldIdLst>` 中的目标位置。

### clean.py

```bash
python ../pptx/scripts/clean.py unpacked/
```

移除不在 `<p:sldIdLst>` 中的幻灯片、未被引用的媒体文件、孤立的关联关系。

### pack.py

```bash
python ../pptx/scripts/office/pack.py unpacked/ output.pptx --original input.pptx
```

验证、修复、压缩 XML，重新编码智能引号。

### thumbnail.py

```bash
python ../pptx/scripts/thumbnail.py input.pptx [输出前缀] [--cols N]
```

创建 `thumbnails.jpg`，以幻灯片文件名作为标签。默认 3 列，每网格最多 12 张。

**仅用于模板分析**（选择布局）。进行视觉 QA 时，使用 `soffice` + `pdftoppm` 创建全分辨率单页幻灯片图片——参见 SKILL.md。

---

## 幻灯片操作

幻灯片顺序定义在 `ppt/presentation.xml` → `<p:sldIdLst>` 中。

**调整顺序**：重新排列 `<p:sldId>` 元素。

**删除**：移除 `<p:sldId>`，然后运行 `clean.py`。

**添加**：使用 `add_slide.py`。绝不要手动复制幻灯片文件——该脚本会处理注释引用、Content_Types.xml 和关联关系 ID，手动复制会遗漏这些。

---

## 编辑内容

**子代理：** 如有子代理可用，在此步骤使用（完成第 4 步之后）。每张幻灯片是独立的 XML 文件，所以子代理可以并行编辑。在给子代理的提示词中包含：
- 需要编辑的幻灯片文件路径
- **"所有修改使用 Edit 工具"**
- 下面的格式规则和常见陷阱

对每张幻灯片：
1. 读取幻灯片 XML
2. 识别所有占位内容——文字、图片、图表、图标、说明文字
3. 将每个占位符替换为最终内容

**使用 Edit 工具，而不是 sed 或 Python 脚本。** Edit 工具强制明确了替换的目标和内容，可靠性更好。

### 格式规则

- **所有标题、小标题和内联标签加粗**：在 `<a:rPr>` 上使用 `b="1"`。包括：
  - 幻灯片标题
  - 幻灯片内的章节标题
  - 行首的内联标签（如："状态："、"描述："）
- **绝不要使用 Unicode 项目符号（•）**：使用正确的列表格式 `<a:buChar>` 或 `<a:buAutoNum>`
- **项目符号一致性**：让项目符号继承自布局。仅在必要时通过 `<a:buChar>` 或 `<a:buNone>` 单独指定。

---

## 常见陷阱

### 模板适配

当源内容条目少于模板时：
- **完全删除多余的元素**（图片、形状、文本框），不要仅仅清除文字
- 清除文字后检查是否有孤立的视觉元素
- 运行视觉 QA 以检查数量不匹配

当用不同长度的内容替换文字时：
- **更短的替换**：通常安全
- **更长的替换**：可能溢出或意外换行
- 文字更改后通过视觉 QA 进行测试
- 考虑截断或拆分内容以适应模板的设计约束

**模板槽位 ≠ 源内容条目**：如果模板有 4 个团队成员但源只有 3 个用户，删除第 4 个成员的整个组合（图片 + 文本框），而不仅仅是文字。

### 多项内容

如果源内容包含多个项目（编号列表、多个段落），为每项创建独立的 `<a:p>` 元素——**绝不要拼接成一个字符串**。

**❌ 错误**——所有内容在一个段落中：
```xml
<a:p>
  <a:r><a:rPr .../><a:t>第一步：做第一件事。第二步：做第二件事。</a:t></a:r>
</a:p>
```

**✅ 正确**——独立段落加粗标题：
```xml
<a:p>
  <a:pPr algn="l"><a:lnSpc><a:spcPts val="3919"/></a:lnSpc></a:pPr>
  <a:r><a:rPr lang="en-US" sz="2799" b="1" .../><a:t>第一步</a:t></a:r>
</a:p>
<a:p>
  <a:pPr algn="l"><a:lnSpc><a:spcPts val="3919"/></a:lnSpc></a:pPr>
  <a:r><a:rPr lang="en-US" sz="2799" .../><a:t>做第一件事。</a:t></a:r>
</a:p>
<a:p>
  <a:pPr algn="l"><a:lnSpc><a:spcPts val="3919"/></a:lnSpc></a:pPr>
  <a:r><a:rPr lang="en-US" sz="2799" b="1" .../><a:t>第二步</a:t></a:r>
</a:p>
<!-- 继续此模式 -->
```

从原始段落复制 `<a:pPr>` 以保留行间距。标题使用 `b="1"`。

### 智能引号

由 unpack/pack 自动处理。但 Edit 工具会将智能引号转换为 ASCII 引号。

**添加带引号的新文字时，使用 XML 实体：**

```xml
<a:t>&#x201C;协议&#x201D;</a:t>
```

| 字符 | 名称 | Unicode | XML 实体 |
|------|------|---------|----------|
| `"` | 左双引号 | U+201C | `&#x201C;` |
| `"` | 右双引号 | U+201D | `&#x201D;` |
| `'` | 左单引号 | U+2018 | `&#x2018;` |
| `'` | 右单引号 | U+2019 | `&#x2019;` |
| `"` | 中文左双引号 | U+201C | `&#x201C;` |
| `"` | 中文右双引号 | U+201D | `&#x201D;` |

### 其他

- **空白字符**：在 `<a:t>` 上使用 `xml:space="preserve"` 来保留前导/尾部空格
- **XML 解析**：使用 `defusedxml.minidom`，不要使用 `xml.etree.ElementTree`（会损坏命名空间）
