window.REVIEW_DATA = {
  "meta": {
    "title": "电动力学 · 10天复习站",
    "startDate": "2026-12-29",
    "examDate": "2027-01-08",
    "target": 75,
    "note": "按郭硕鸿《电动力学》第3版作业范围整理；第7章不纳入。公式为学习笔记，不含教材原文。",
    "scope": "第1章 1.1—1.6 全考；第2章 2.1—2.4（2.5 格林函数、2.6 电多极矩不考计算）；第3章 3.1—3.2；第4章 4.1—4.5；第5章 5.1；第6章 6.1—6.3。",
    "homeworkWeight": "作业占比 50%（可能变化）；复杂公式可能给出。",
    "scopeNote": "作业分 45/50 时，期末卷面 60 分即可到总分 75；作业 40/50 时，期末卷面需 70 分。先保作业，再保基础题。"
  },
  "chapters": [
    {
      "id": 1,
      "title": "电磁现象的普遍规律",
      "short": "场方程",
      "tagline": "全书的地基：把电荷、电流、场和能量写成同一套方程。",
      "exam": "第1章 1.1—1.6 全在范围；基础题与计算题都可能出，优先拿满。",
      "keyPoints": [
        "Maxwell 方程组与位移电流",
        "介质中的本构关系",
        "四条边值关系",
        "Poynting 定理",
        "介质极化/磁化的源"
      ],
      "hardPoints": [
        "位移电流为什么必须补上",
        "Poynting 定理的推导",
        "介质界面束缚电荷/电流"
      ],
      "pitfalls": [
        "D 与 E 混用",
        "法向方向写反",
        "漏掉 ∂D/∂t",
        "能量公式的适用条件"
      ],
      "mustDo": [
        "1.7",
        "1.9",
        "1.12",
        "能量守恒推导"
      ],
      "scope": "1.1—1.6（全章）"
    },
    {
      "id": 2,
      "title": "静电场",
      "short": "静电场",
      "tagline": "给定边界，求电势；分离变量和镜像法是两种最常考的“造解”方法。",
      "exam": "第2章 2.1—2.4；2.5 格林函数、2.6 电多极矩不考计算（2.6 至多概念）。",
      "keyPoints": [
        "E=−∇φ 与 Poisson 方程",
        "唯一性定理",
        "球坐标分离变量",
        "镜像法",
        "导体球/介质球"
      ],
      "hardPoints": [
        "球坐标通解中 r^l / r^(−l−1) 的取舍",
        "半球/直角楔形的像电荷",
        "介质球与导体球的边界差别"
      ],
      "pitfalls": [
        "镜像电荷放进求解区域",
        "孤立导体球球面电势不为 0（接地才是 0）",
        "漏 l=0 常数项",
        "介质界面漏 ε"
      ],
      "mustDo": [
        "2.2",
        "2.3",
        "2.9",
        "2.10",
        "2.11",
        "2.12"
      ],
      "scope": "2.1—2.4；2.5、2.6 不考计算"
    },
    {
      "id": 3,
      "title": "静磁场",
      "short": "静磁场",
      "tagline": "有电流用矢势 A，无电流区才用磁标势 φ_m；磁化球是标准模型。",
      "exam": "第3章 仅 3.1—3.2（矢势、磁标势）；3.3 磁多极、3.4 A–B、3.5 超导不考。",
      "keyPoints": [
        "B=∇×A 与库仑规范",
        "矢势积分",
        "磁标势",
        "磁化球",
        "B/H 边值关系"
      ],
      "hardPoints": [
        "无限长导线 A 的发散/参考点",
        "磁化球内外 H/B 的定系数",
        "磁标势的使用条件"
      ],
      "pitfalls": [
        "有电流还写 φ_m",
        "B=μ0H 忘加 M",
        "H_t 符号",
        "把磁荷当真实源"
      ],
      "mustDo": [
        "第五次作业两个例题",
        "无限长直导线",
        "磁化球"
      ],
      "scope": "3.1—3.2（前两节）"
    },
    {
      "id": 4,
      "title": "电磁波的传播",
      "short": "电磁波",
      "tagline": "平面波 → 界面反射折射 → 导体 → 波导/腔，是公式最成体系的一章。",
      "exam": "第4章 仅 4.1—4.5（平面波、反射折射、导体、腔、波导）；4.6*—4.9* 不考。",
      "keyPoints": [
        "平面波 E/B/k 关系",
        "平均能流与偏振",
        "Fresnel 公式",
        "Brewster/全反射",
        "趋肤深度",
        "波导截止",
        "谐振腔"
      ],
      "hardPoints": [
        "Fresnel 的边值联立与符号",
        "TE/TM 模式与 m,n 取值",
        "相速/群速",
        "导体中的复波矢"
      ],
      "pitfalls": [
        "平均能流漏 1/2",
        "T 不是 |t|²",
        "s/p 方向混",
        "TE10 截止公式记成 c/a",
        "TM 取 m=0"
      ],
      "mustDo": [
        "4.1",
        "4.5",
        "Fresnel 推导",
        "4.9",
        "4.12",
        "4.13",
        "4.14"
      ],
      "scope": "4.1—4.5"
    },
    {
      "id": 5,
      "title": "电磁波的辐射",
      "short": "辐射",
      "tagline": "先写势和规范，再用推迟势；考试重点是规范方程、推迟势和电偶极辐射。",
      "exam": "第5章 仅 5.1（势、规范、d’Alembert 方程）；5.2—5.7 的推迟势、偶极辐射、天线、衍射、动量均不考。",
      "keyPoints": [
        "A/φ 与规范变换",
        "Lorenz/Coulomb 规范",
        "d’Alembert 方程"
      ],
      "hardPoints": [
        "两种规范下方程的符号",
        "Coulomb 规范中 A 方程的梯度项",
        "规范变换的方向"
      ],
      "pitfalls": [
        "规范变换符号反",
        "Lorenz 条件漏 1/c²",
        "把 Coulomb 规范的 A 方程写成齐次波动方程",
        "把推迟势/偶极辐射当考点"
      ],
      "mustDo": [
        "第九次作业：两种规范"
      ],
      "scope": "仅 5.1"
    },
    {
      "id": 6,
      "title": "狭义相对论",
      "short": "相对论",
      "tagline": "从间隔不变出发，记 Lorentz、速度合成、四维动量和 E²=p²c²+m²c⁴。",
      "exam": "第6章 仅 6.1—6.3（实验基础、基本原理、Lorentz、时空效应、速度变换）；6.4—6.7 不考。",
      "keyPoints": [
        "间隔不变",
        "Lorentz 变换",
        "同时性的相对性",
        "钟慢/尺短",
        "速度变换"
      ],
      "hardPoints": [
        "哪个量是固有时间/固有长度",
        "同时性的相对性",
        "速度分母与横向 γ"
      ],
      "pitfalls": [
        "γ 用错对象",
        "速度分母符号",
        "钟慢/尺短反用",
        "把四维动量/质能关系当考点"
      ],
      "mustDo": [
        "第十次",
        "6.2—6.3 例题"
      ],
      "scope": "6.1—6.3"
    }
  ],
  "formulas": [
    {
      "id": "1-01",
      "ch": 1,
      "p": 3,
      "title": "Maxwell 方程组（介质中）",
      "formula": "∇·D = ρ_f\n∇×E = −∂B/∂t\n∇·B = 0\n∇×H = J_f + ∂D/∂t",
      "trigger": "介质中的场、自由电荷/自由电流、时变电场磁场",
      "derive": "真空 Maxwell + 介质本构；位移电流由电荷守恒补全。",
      "pitfall": "右边是自由源；D/H 与 E/B 不要混。",
      "example": "ex-1-1",
      "scope": true
    },
    {
      "id": "1-02",
      "ch": 1,
      "p": 3,
      "title": "本构关系",
      "formula": "D = εE，  B = μH，  J = σE",
      "trigger": "介质、导体、求 D/H 或电流",
      "derive": "宏观平均；线性各向同性介质。",
      "pitfall": "ε、μ、σ 是材料参数；非线性/色散时不能直接套。",
      "example": "ex-1-2",
      "scope": true
    },
    {
      "id": "1-03",
      "ch": 1,
      "p": 3,
      "title": "四条边值关系",
      "formula": "n·(D₂−D₁) = σ_f\nn×(E₂−E₁) = 0\nn·(B₂−B₁) = 0\nn×(H₂−H₁) = α_f",
      "trigger": "两种介质界面、导体表面、自由面电荷/面电流",
      "derive": "扁盒/回路积分得到。",
      "pitfall": "n 从 1 指向 2；无面自由电流时 H_t 连续。",
      "example": "ex-1-2",
      "scope": true
    },
    {
      "id": "1-04",
      "ch": 1,
      "p": 3,
      "title": "Poynting 定理",
      "formula": "w = 1/2(E·D + B·H)\nS = E×H\n∂w/∂t + ∇·S = −J_f·E",
      "trigger": "能量、能流、能量守恒证明",
      "derive": "∇·(E×H)=H·∇×E−E·∇×H，再代入 Maxwell。",
      "pitfall": "只对线性各向同性非色散介质；右边是场对自由电流做功的负值。",
      "example": "ex-1-3",
      "scope": true
    },
    {
      "id": "1-05",
      "ch": 1,
      "p": 2,
      "title": "极化/磁化产生的源",
      "formula": "ρ_p = −∇·P，  σ_p = P·n\nJ_m = ∇×M，  σ_m = M×n",
      "trigger": "求束缚电荷、磁化电流、介质内部源",
      "derive": "P 的散度=负束缚电荷；M 的旋度=磁化电流。",
      "pitfall": "σ_p 的法向由介质指向真空；均匀介质内部 ρ_p 看 ∇·E。",
      "example": "ex-1-1",
      "scope": true
    },
    {
      "id": "1-06",
      "ch": 1,
      "p": 2,
      "title": "电荷守恒与位移电流",
      "formula": "∇·J + ∂ρ/∂t = 0\n∇·(J_f + ∂D/∂t) = 0",
      "trigger": "时变电流、电容器充电、位移电流",
      "derive": "连续性 + ∇·(∇×H)=0。",
      "pitfall": "传导电流不连续时，位移电流补上。",
      "example": null,
      "scope": true
    },
    {
      "id": "1-07",
      "ch": 1,
      "p": 2,
      "title": "真空中的波动方程",
      "formula": "∇²E − (1/c²)∂²E/∂t² = 0\nc = 1/√(μ₀ε₀)",
      "trigger": "由 Maxwell 推波动方程、电磁波",
      "derive": "对 Faraday 取旋度，用 Ampere 消去 B。",
      "pitfall": "无源真空；介质中换 ε、μ。",
      "example": "ex-4-1",
      "scope": true
    },
    {
      "id": "1-08",
      "ch": 1,
      "p": 2,
      "title": "导体表面条件",
      "formula": "静电：E_t = 0， D_n = σ_f\n理想导体时变：B_n = 0",
      "trigger": "导体表面、静电平衡、理想导体边界",
      "derive": "导体内部 E=0；边值关系。",
      "pitfall": "通稳恒电流的导线内部 E 不一定为 0，B 也不为 0。",
      "example": null,
      "scope": true
    },
    {
      "id": "1-09",
      "ch": 1,
      "p": 1,
      "title": "电场线折射",
      "formula": "tanθ₁ / tanθ₂ = ε₁ / ε₂",
      "trigger": "界面两侧电场线方向、无自由电荷",
      "derive": "E_t 连续 + D_n 连续。",
      "pitfall": "只适用于无自由面电荷的绝缘介质界面。",
      "example": null,
      "scope": true
    },
    {
      "id": "1-10",
      "ch": 1,
      "p": 2,
      "title": "Lorentz 力",
      "formula": "F = q(E + v×B)",
      "trigger": "带电粒子在电磁场中运动",
      "derive": "实验规律；相对论中 F=dp/dt。",
      "pitfall": "磁力不做功；速度是粒子速度。",
      "example": null,
      "scope": true
    },
    {
      "id": "2-01",
      "ch": 2,
      "p": 3,
      "title": "静电势与 Poisson 方程",
      "formula": "E = −∇φ\n∇²φ = −ρ_f/ε",
      "trigger": "静电场、电势、边值问题",
      "derive": "E=−∇φ；代入 ∇·D=ρ_f。",
      "pitfall": "均匀介质中用 ε；真空 ε₀。",
      "example": "ex-2-1",
      "scope": true
    },
    {
      "id": "2-02",
      "ch": 2,
      "p": 3,
      "title": "介质界面边值",
      "formula": "φ₁ = φ₂\nε₁∂φ₁/∂n − ε₂∂φ₂/∂n = σ_f",
      "trigger": "介质球、介质界面、两层介质",
      "derive": "E_t 连续 + D_n 跳变。",
      "pitfall": "法向从 1 指向 2；切线连续。",
      "example": "ex-1-2",
      "scope": true
    },
    {
      "id": "2-03",
      "ch": 2,
      "p": 2,
      "title": "唯一性定理",
      "formula": "给定区域边界条件，Poisson 方程的解唯一",
      "trigger": "为什么可以设通解/为什么镜像法有效",
      "derive": "两个解之差满足齐次方程和零边值，只能为常数。",
      "pitfall": "导体边界上的总电荷/电势条件要数清楚。",
      "example": null,
      "scope": true
    },
    {
      "id": "2-04",
      "ch": 2,
      "p": 3,
      "title": "球坐标轴对称通解",
      "formula": "φ = Σ(A_l r^l + B_l r^(−l−1)) P_l(cosθ)",
      "trigger": "导体球/介质球、均匀场、轴对称边值",
      "derive": "分离变量；P_l 为 Legendre 多项式。",
      "pitfall": "球外（含无穷远）舍去 r^l（l≥1），保留常数 A₀；球内舍去 r^(−l−1)。先看原点/无穷远条件。",
      "example": "ex-2-1",
      "scope": true
    },
    {
      "id": "2-05",
      "ch": 2,
      "p": 3,
      "title": "接地球的镜像",
      "formula": "q′ = −qR/a\nb = R²/a\nφ = (1/4πε₀)[q/|r−a| + q′/|r−b|]",
      "trigger": "点电荷靠近接地导体球",
      "derive": "球面等势 + 距离比。",
      "pitfall": "只在球外区域使用；球内不能加像。",
      "example": "ex-2-2",
      "scope": true
    },
    {
      "id": "2-06",
      "ch": 2,
      "p": 3,
      "title": "孤立导体球",
      "formula": "中性（Q=0）：再加 +qR/a 于球心\n总电荷 Q：再加 Q+qR/a = Q−q′ 于球心\n给定电势 φ₀：再加 4πε₀Rφ₀ 于球心",
      "trigger": "导体球不接地、带总电荷 Q、给定电势",
      "derive": "在接地解上叠加球心电荷，只改变球外常数电势和总电荷。",
      "pitfall": "先分清接地/中性/带电 Q/给定电势；接地解已经含有感应电荷 q′，别重复加。",
      "example": "ex-2-4",
      "scope": true
    },
    {
      "id": "2-07",
      "ch": 2,
      "p": 2,
      "title": "平面/楔形镜像",
      "formula": "接地平面：q′ = −q，像在镜像点\n直角楔形：3 个像（±q）",
      "trigger": "接地平面、直角/半球组合",
      "derive": "使边界等势；多次镜像。",
      "pitfall": "先画区域；像电荷只能放区域外。",
      "example": "ex-2-3",
      "scope": true
    },
    {
      "id": "2-08",
      "ch": 2,
      "p": 3,
      "title": "均匀场中的接地导体球",
      "formula": "φ = −E₀r cosθ + E₀R³cosθ/r²\nσ = 3ε₀E₀cosθ\np = 4πε₀E₀R³",
      "trigger": "均匀场 + 导体球（接地）",
      "derive": "通解取 l=1；球面 φ=0。",
      "pitfall": "总感应电荷为 0；偶极矩不是总电荷乘距离。",
      "example": "ex-2-1",
      "scope": true
    },
    {
      "id": "2-09",
      "ch": 2,
      "p": 2,
      "title": "均匀场中的介质球",
      "formula": "φ_out = −E₀r cosθ + [(ε−ε₀)/(ε+2ε₀)]E₀R³cosθ/r²\nE_in = [3ε₀/(ε+2ε₀)]E₀ z",
      "trigger": "介质球 + 均匀场、求极化",
      "derive": "球内 l=1、球外 l=1；φ、D_n 连续。",
      "pitfall": "导体是 ε→∞ 的极限；别把 ε 写成 ε₀。",
      "example": null,
      "scope": true
    },
    {
      "id": "2-10",
      "ch": 2,
      "p": 2,
      "title": "电多极展开",
      "formula": "φ ≈ (1/4πε₀)[Q/r + p·r/r³ + …]\np = ∫ρr dV = Σq_i r_i",
      "trigger": "远区、中性体系、求偶极矩",
      "derive": "1/|r−r′| 的小 r′/r 展开。",
      "pitfall": "带电体系的 p 与原点有关；中性体系才只看 p。",
      "example": null,
      "scope": false
    },
    {
      "id": "2-11",
      "ch": 2,
      "p": 1,
      "title": "偶极子在外场中的能量/力矩",
      "formula": "W = −p·E，  τ = p×E",
      "trigger": "外场中偶极子、受力/力矩",
      "derive": "偶极近似；W 是相互作用能。",
      "pitfall": "符号与参考点；均匀场中净力为 0。",
      "example": null,
      "scope": false
    },
    {
      "id": "2-12",
      "ch": 2,
      "p": 1,
      "title": "Green 函数（了解）",
      "formula": "G = 1/(4π|r−r′|) − 1/(4π|r′−r′_image|)\nφ = (1/ε₀)∫ρG dV + 边值项",
      "trigger": "Green 函数法、边值问题",
      "derive": "点源 + 满足齐次边界的修正项。",
      "pitfall": "低频；先会概念，不要求推一般理论。",
      "example": null,
      "scope": false
    },
    {
      "id": "2-13",
      "ch": 2,
      "p": 2,
      "title": "静电能",
      "formula": "W = 1/2∫ρφ dV = (ε₀/2)∫E² dV",
      "trigger": "求静电能、能量法",
      "derive": "组装电荷做功；分部积分。",
      "pitfall": "真空全空间；介质中用 1/2∫D·E dV。",
      "example": null,
      "scope": true
    },
    {
      "id": "3-01",
      "ch": 3,
      "p": 3,
      "title": "矢势方程",
      "formula": "B = ∇×A\n∇²A = −μ₀J  （库仑规范 ∇·A=0）",
      "trigger": "有电流、求 A/B、磁场能量",
      "derive": "B=∇×A 代入 Ampere；库仑规范。",
      "pitfall": "规范选取；A 不唯一。",
      "example": "ex-3-1",
      "scope": true
    },
    {
      "id": "3-02",
      "ch": 3,
      "p": 3,
      "title": "矢势积分与无限长导线",
      "formula": "A = μ₀/(4π)∫J(r′)/|r−r′| dV′\nA_z = −(μ₀I/2π) ln(R/R₀)\nB = (μ₀I/2πR) e_φ",
      "trigger": "无限长直导线、对称电流",
      "derive": "J_z 积分；A 有对数发散，取差值/参考点。",
      "pitfall": "A 的常数不影响 B；别把 ln 的参考点当物理。",
      "example": "ex-3-1",
      "scope": true
    },
    {
      "id": "3-03",
      "ch": 3,
      "p": 3,
      "title": "磁标势",
      "formula": "H = −∇φ_m\n∇²φ_m = 0",
      "trigger": "无自由电流区、磁化球、永磁体",
      "derive": "∇×H=0 时可写梯度；无源区 Laplace。",
      "pitfall": "有电流区域不能用；B=μ₀(H+M)。",
      "example": "ex-3-2",
      "scope": true
    },
    {
      "id": "3-04",
      "ch": 3,
      "p": 3,
      "title": "磁场边值关系",
      "formula": "n·(B₂−B₁) = 0\nn×(H₂−H₁) = α_f",
      "trigger": "磁介质界面、磁化球",
      "derive": "磁通连续 + Ampere 回路。",
      "pitfall": "无面自由电流时 H_t 连续；B_t 一般不连续。",
      "example": "ex-3-2",
      "scope": true
    },
    {
      "id": "3-05",
      "ch": 3,
      "p": 3,
      "title": "均匀磁化球",
      "formula": "H_in = −M₀/3 z\nB_in = 2μ₀M₀/3 z\nm = 4πR³M₀/3\nφ_out = M₀R³cosθ/(3r²)",
      "trigger": "均匀磁化球、永磁球",
      "derive": "磁标势 + B_n、H_t 边值定系数。",
      "pitfall": "球内 B 是 μ₀(H+M)，别写成 μ₀H。",
      "example": "ex-3-2",
      "scope": true
    },
    {
      "id": "3-06",
      "ch": 3,
      "p": 2,
      "title": "磁偶极场",
      "formula": "B = μ₀/(4π)[3(m·r)r/r⁵ − m/r³]\nφ_m = m·r/(4πr³)",
      "trigger": "远区、磁偶极、电流环",
      "derive": "磁偶极近似；m=I S。",
      "pitfall": "轴线上/赤道面方向；与电偶极场形式类比。",
      "example": null,
      "scope": false
    },
    {
      "id": "3-07",
      "ch": 3,
      "p": 2,
      "title": "磁场能量",
      "formula": "W = 1/2∫J·A dV = 1/(2μ₀)∫B² dV",
      "trigger": "求磁场能量、电感",
      "derive": "场能密度 B²/(2μ₀)。",
      "pitfall": "积分全空间；有介质换 μ。",
      "example": null,
      "scope": true
    },
    {
      "id": "3-08",
      "ch": 3,
      "p": 1,
      "title": "A–B 效应",
      "formula": "相位差 = qΦ/ℏ，  Φ = ∮A·dl",
      "trigger": "矢势的量子效应、磁通",
      "derive": "波函数相位沿路径积累。",
      "pitfall": "低频考点；知道 A 的物理效应。",
      "example": null,
      "scope": false
    },
    {
      "id": "3-09",
      "ch": 3,
      "p": 1,
      "title": "超导 London 方程（了解）",
      "formula": "j_s = −(1/(μ₀λ_L²))A\nλ_L = √(m/(μ₀nq²))",
      "trigger": "超导、磁场穿透",
      "derive": "London 局域理论；B 在超导内按指数衰减。",
      "pitfall": "低频；不要求推。",
      "example": null,
      "scope": false
    },
    {
      "id": "4-01",
      "ch": 4,
      "p": 3,
      "title": "电磁波方程",
      "formula": "∇²E − (1/c²)∂²E/∂t² = 0",
      "trigger": "由 Maxwell 推波动、真空/介质波",
      "derive": "对 Faraday 取旋度；介质中 c→v=1/√(με)。",
      "pitfall": "无源；导体/色散介质要改。",
      "example": "ex-4-1",
      "scope": true
    },
    {
      "id": "4-02",
      "ch": 4,
      "p": 3,
      "title": "平面波关系",
      "formula": "E = E₀e^{i(k·r−ωt)}\nk·E = 0，  B = (1/ω)k×E\nk = ω/v",
      "trigger": "给 E 求 B、判断偏振、波传播方向",
      "derive": "代入波动方程 + ∇·E=0 + Faraday。",
      "pitfall": "k 与 E 垂直；B 相位与 E 同；别漏 1/ω。",
      "example": "ex-4-1",
      "scope": true
    },
    {
      "id": "4-03",
      "ch": 4,
      "p": 3,
      "title": "平均能量与能流",
      "formula": "⟨u⟩ = 1/2 ε|E₀|²\n⟨S⟩ = 1/2√(ε/μ)|E₀|² n",
      "trigger": "求强度、能流、辐射压",
      "derive": "复振幅取实部平均；E、H 各占一半。",
      "pitfall": "复振幅约定下别漏 1/2；实振幅公式不同。",
      "example": null,
      "scope": true
    },
    {
      "id": "4-04",
      "ch": 4,
      "p": 3,
      "title": "偏振",
      "formula": "线偏振：相位差 0 或 π\n圆偏振：等幅、相位差 ±π/2",
      "trigger": "两分量叠加、判断偏振",
      "derive": "E_x、E_y 的振幅/相位。",
      "pitfall": "看复振幅相位；不是看瞬时方向。",
      "example": "ex-4-1",
      "scope": true
    },
    {
      "id": "4-05",
      "ch": 4,
      "p": 2,
      "title": "相速与群速",
      "formula": "v_p = ω/k，  v_g = dω/dk\n等离子体：v_p v_g = c²",
      "trigger": "波包、色散、相速/群速",
      "derive": "相位等值线 vs 包络。",
      "pitfall": "波导中 v_p>c、v_g<c；别互相替代。",
      "example": "ex-4-3",
      "scope": true
    },
    {
      "id": "4-06",
      "ch": 4,
      "p": 3,
      "title": "Snell 定律",
      "formula": "n₁sinθ₁ = n₂sinθ₂",
      "trigger": "反射/折射、入射角",
      "derive": "界面处相位匹配（k_t 连续）。",
      "pitfall": "角从法线量；全反射在 n₁>n₂。",
      "example": "ex-4-2",
      "scope": true
    },
    {
      "id": "4-07",
      "ch": 4,
      "p": 3,
      "title": "Fresnel 公式（s 偏振）",
      "formula": "r_s = (n₁cosθ₁−n₂cosθ₂)/(n₁cosθ₁+n₂cosθ₂)\nt_s = 2n₁cosθ₁/(n₁cosθ₁+n₂cosθ₂)",
      "trigger": "垂直入射面的偏振、反射/透射振幅",
      "derive": "E_t、H_t 连续；s 的 E 垂直入射面。",
      "pitfall": "s/p 定义；符号约定。",
      "example": "ex-4-2",
      "scope": true
    },
    {
      "id": "4-08",
      "ch": 4,
      "p": 3,
      "title": "Fresnel 公式（p 偏振）",
      "formula": "r_p = (n₂cosθ₁−n₁cosθ₂)/(n₂cosθ₁+n₁cosθ₂)\nt_p = 2n₁cosθ₁/(n₂cosθ₁+n₁cosθ₂)",
      "trigger": "平行入射面的偏振、Brewster",
      "derive": "E_t、H_t 连续；注意 p 基矢方向。",
      "pitfall": "p 的符号约定；Brewster 时 r_p=0。",
      "example": "ex-4-2",
      "scope": true
    },
    {
      "id": "4-09",
      "ch": 4,
      "p": 3,
      "title": "Brewster 与全反射",
      "formula": "tanθ_B = n₂/n₁（p 偏振反射为 0）\nsinθ_c = n₂/n₁（n₁>n₂）",
      "trigger": "反射消失、全反射临界角",
      "derive": "Fresnel 分子为 0 / 折射角 90°。",
      "pitfall": "Brewster 是对 p 偏振；全反射需 n₁>n₂。",
      "example": "ex-4-2",
      "scope": true
    },
    {
      "id": "4-10",
      "ch": 4,
      "p": 2,
      "title": "反射率/透射率",
      "formula": "R = |r|²\nT = (n₂cosθ₂)/(n₁cosθ₁)|t|²\n无吸收：R+T=1",
      "trigger": "求反射/透射能量比例",
      "derive": "能流法向分量比。",
      "pitfall": "T 不是 |t|²；斜入射要乘折射率/角度因子。",
      "example": "ex-4-2",
      "scope": true
    },
    {
      "id": "4-11",
      "ch": 4,
      "p": 3,
      "title": "导体中的电磁波",
      "formula": "ε̃ = ε + iσ/ω\nk² = μεω² + iμσω\nδ = √(2/(μσω))",
      "trigger": "良导体、趋肤效应、衰减",
      "derive": "复介电常数代入 Helmholtz；良导体 σ≫ωε。",
      "pitfall": "δ 的 σ、ω 别漏；E 衰减 1/e 的距离。",
      "example": "ex-4-4",
      "scope": true
    },
    {
      "id": "4-12",
      "ch": 4,
      "p": 1,
      "title": "导体表面阻抗（了解）",
      "formula": "Z_s ≈ (1−i)√(ωμ/(2σ))（e^{−iωt} 约定）",
      "trigger": "导体反射、表面电阻",
      "derive": "良导体波阻抗 E_t/H_t；模 √(ωμ/(2σ))。",
      "pitfall": "符号随 e^{±iωt} 约定变；这题默认了解，认模和相位差即可。",
      "example": null,
      "scope": true
    },
    {
      "id": "4-13",
      "ch": 4,
      "p": 3,
      "title": "矩形波导截止",
      "formula": "k_c² = (mπ/a)² + (nπ/b)²\nf_c = (v/2)√((m/a)²+(n/b)²)\nk_z² = k² − k_c²",
      "trigger": "矩形波导、模式能否传播",
      "derive": "横向 Helmholtz + 导体边界。",
      "pitfall": "TM 的 m,n≥1；TE 不能同时为 0；介质中 v=1/√(με)。",
      "example": "ex-4-3",
      "scope": true
    },
    {
      "id": "4-14",
      "ch": 4,
      "p": 3,
      "title": "TE10 主模",
      "formula": "f_c = v/(2a)（a>b）\nE_y ∝ sin(πx/a)",
      "trigger": "TE10、主模、矩形波导",
      "derive": "TE 模 m=1,n=0；横向驻波。",
      "pitfall": "a 是宽边；截止公式不是 c/a。",
      "example": "ex-4-3",
      "scope": true
    },
    {
      "id": "4-15",
      "ch": 4,
      "p": 2,
      "title": "波导波长与速度",
      "formula": "λ_g = 2π/k_z\nv_p = ω/k_z\nv_g = v²/v_p",
      "trigger": "波导内波长、相速/群速",
      "derive": "k_z 定义；群速 dω/dk_z。",
      "pitfall": "v_p>v、v_g<v；v 是填充介质光速。",
      "example": "ex-4-3",
      "scope": true
    },
    {
      "id": "4-16",
      "ch": 4,
      "p": 2,
      "title": "矩形谐振腔",
      "formula": "k² = (mπ/a)² + (nπ/b)² + (pπ/L)²",
      "trigger": "谐振腔、本征频率",
      "derive": "三维 Helmholtz + 导体壁。",
      "pitfall": "是三维指标；TE/TM 模式；无 TEM。",
      "example": "ex-4-5",
      "scope": true
    },
    {
      "id": "4-17",
      "ch": 4,
      "p": 1,
      "title": "等离子体频率",
      "formula": "ω_p² = ne²/(ε₀m)\nk² = (ω²−ω_p²)/c²",
      "trigger": "等离子体、截止、色散",
      "derive": "电子集体振荡；介电函数。",
      "pitfall": "ω<ω_p 不能传播；低频反射。",
      "example": null,
      "scope": false
    },
    {
      "id": "4-18",
      "ch": 4,
      "p": 2,
      "title": "正入射反射率",
      "formula": "R = ((n₁−n₂)/(n₁+n₂))²",
      "trigger": "垂直入射、反射率",
      "derive": "Fresnel 取 θ=0。",
      "pitfall": "Brewster 不适用正入射；T=1−R（无吸收）。",
      "example": "ex-4-2",
      "scope": true
    },
    {
      "id": "5-01",
      "ch": 5,
      "p": 3,
      "title": "电磁势与规范变换",
      "formula": "B = ∇×A\nE = −∇φ − ∂A/∂t\nA→A+∇χ，  φ→φ−∂χ/∂t",
      "trigger": "时变场、用势描述、规范",
      "derive": "B=∇×A；E 的涡旋部分由 A 提供。",
      "pitfall": "规范变换符号；E 的负号。",
      "example": "ex-5-1",
      "scope": true
    },
    {
      "id": "5-02",
      "ch": 5,
      "p": 3,
      "title": "Lorenz 规范与 d’Alembert 方程",
      "formula": "∇·A + (1/c²)∂φ/∂t = 0\n□φ = −ρ/ε₀，  □A = −μ₀J\n□ = ∇² − (1/c²)∂²/∂t²",
      "trigger": "两种规范方程、波动方程、推迟势",
      "derive": "势代入 Maxwell；选 Lorenz 规范消去耦合。",
      "pitfall": "符号；规范条件里的 1/c²。",
      "example": "ex-5-1",
      "scope": true
    },
    {
      "id": "5-03",
      "ch": 5,
      "p": 3,
      "title": "Coulomb 规范",
      "formula": "∇·A = 0\n∇²φ = −ρ/ε₀\n∇²A − (1/c²)∂²A/∂t² − (1/c²)∇(∂φ/∂t) = −μ₀J",
      "trigger": "Coulomb 规范、瞬时库仑场",
      "derive": "势方程取 ∇·A=0；φ 瞬时。",
      "pitfall": "A 仍满足波动方程但带梯度项；不要写成齐次。",
      "example": "ex-5-1",
      "scope": true
    },
    {
      "id": "5-04",
      "ch": 5,
      "p": 3,
      "title": "推迟势",
      "formula": "φ = 1/(4πε₀)∫ρ(r′,t−R/c)/R dV′\nA = μ₀/(4π)∫J(r′,t−R/c)/R dV′",
      "trigger": "时变源、求辐射场、推迟效应",
      "derive": "Lorenz 规范下 d’Alembert 的 Green 函数解。",
      "pitfall": "时间是 t−R/c；R 是源点到场点。",
      "example": "ex-5-2",
      "scope": false
    },
    {
      "id": "5-05",
      "ch": 5,
      "p": 2,
      "title": "谐变场的矢势",
      "formula": "A = μ₀/(4π) e^{ikr}/r ∫J(r′)e^{−ik n·r′}dV′",
      "trigger": "频率 ω、远区展开、天线",
      "derive": "推迟势代入 J~e^{−iωt}；k=ω/c。",
      "pitfall": "远场近似 R≈r−n·r′；不要漏 e^{ikr}/r。",
      "example": "ex-5-2",
      "scope": false
    },
    {
      "id": "5-06",
      "ch": 5,
      "p": 3,
      "title": "电偶极矩与偶极矢势",
      "formula": "p = ∫ρr dV = Σq_i r_i\nA = μ₀e^{ikr}/(4πr) ∫J dV′ = −iωμ₀p e^{ikr}/(4πr)",
      "trigger": "电偶极、短天线、求 p",
      "derive": "∫J dV′=−iωp（连续性）。",
      "pitfall": "p 是矢量；e^{−iωt} 约定下 −iω。",
      "example": "ex-5-2",
      "scope": false
    },
    {
      "id": "5-07",
      "ch": 5,
      "p": 2,
      "title": "偶极远区场",
      "formula": "E ∝ [n×(n×p)] e^{ikr}/r\nB = (1/c) n×E",
      "trigger": "远区、偶极辐射场",
      "derive": "A 的横向部分；E=iωA_transverse。",
      "pitfall": "E 横向、∝sinθ；方向不要与 r 混。",
      "example": "ex-5-2",
      "scope": false
    },
    {
      "id": "5-08",
      "ch": 5,
      "p": 3,
      "title": "电偶极辐射功率",
      "formula": "⟨S⟩ = μ₀ω⁴p₀²/(32π²cr²) sin²θ e_r\nP = μ₀ω⁴p₀²/(12πc)",
      "trigger": "总辐射功率、角分布",
      "derive": "对球面积分；∫sin²θdΩ=8π/3。",
      "pitfall": "p₀ 是振幅；P∝ω⁴；θ 从偶极轴量。",
      "example": "ex-5-2",
      "scope": false
    },
    {
      "id": "5-09",
      "ch": 5,
      "p": 2,
      "title": "辐射压",
      "formula": "吸收：p_rad = I/c\n完全反射：p_rad = 2I/c",
      "trigger": "光压、辐射压、吸收/反射面",
      "derive": "动量流密度=能流/c；反射动量变号。",
      "pitfall": "斜入射乘 cos²；吸收面不是 2I/c。",
      "example": null,
      "scope": false
    },
    {
      "id": "5-10",
      "ch": 5,
      "p": 1,
      "title": "磁偶极/电四极（了解）",
      "formula": "P_m = μ₀ω⁴m₀²/(12πc³)",
      "trigger": "磁偶极辐射、四极辐射",
      "derive": "与电偶极类比；量级低 (ka)²。",
      "pitfall": "低频；先判断电偶极是否为零。",
      "example": null,
      "scope": false
    },
    {
      "id": "5-11",
      "ch": 5,
      "p": 2,
      "title": "近区/远区",
      "formula": "近区 r≪λ：准静态\n远区 r≫λ：辐射场 ∝1/r",
      "trigger": "区域判断、近似",
      "derive": "kr≪1 / kr≫1。",
      "pitfall": "感应区 r~λ；场强标度不同。",
      "example": null,
      "scope": false
    },
    {
      "id": "6-01",
      "ch": 6,
      "p": 3,
      "title": "间隔不变",
      "formula": "Δs² = c²Δt² − Δx² − Δy² − Δz²",
      "trigger": "两个事件、时空间隔、证明 Lorentz",
      "derive": "光速不变；间隔是标量。",
      "pitfall": "类时>0、类光=0、类空<0；用同号约定。",
      "example": "ex-6-1",
      "scope": true
    },
    {
      "id": "6-02",
      "ch": 6,
      "p": 3,
      "title": "Lorentz 变换",
      "formula": "x′ = γ(x−vt)\nt′ = γ(t−vx/c²)\ny′=y， z′=z\nγ = 1/√(1−β²)",
      "trigger": "两个惯性系、坐标变换",
      "derive": "间隔不变 + 线性；逆变换 v→−v。",
      "pitfall": "v 的方向；同时性会变。",
      "example": "ex-6-1",
      "scope": true
    },
    {
      "id": "6-03",
      "ch": 6,
      "p": 3,
      "title": "速度变换",
      "formula": "u_x′ = (u_x−v)/(1−vu_x/c²)\nu_y′ = u_y/[γ(1−vu_x/c²)]\nu_z′ = u_z/[γ(1−vu_x/c²)]",
      "trigger": "速度合成、相对运动",
      "derive": "对 Lorentz 微分。",
      "pitfall": "横向速度也有 γ；分母 1−vu_x/c²。",
      "example": "ex-6-1",
      "scope": true
    },
    {
      "id": "6-04",
      "ch": 6,
      "p": 3,
      "title": "钟慢与尺短",
      "formula": "Δt = γΔτ\nL = L₀/γ",
      "trigger": "固有时间/固有长度、寿命、长度",
      "derive": "Lorentz 变换。",
      "pitfall": "τ 是同一地点两事件的固有时间；L₀ 是静止长度。",
      "example": "ex-6-1",
      "scope": true
    },
    {
      "id": "6-05",
      "ch": 6,
      "p": 2,
      "title": "同时性的相对性",
      "formula": "Δt′ = γ(Δt − vΔx/c²)",
      "trigger": "同时事件、不同参考系",
      "derive": "Lorentz 变换。",
      "pitfall": "同时性依赖参考系；因果顺序不倒。",
      "example": null,
      "scope": true
    },
    {
      "id": "6-06",
      "ch": 6,
      "p": 3,
      "title": "四维速度/动量",
      "formula": "u^μ = γ(c, v)\np^μ = (E/c, p) = γm(c, v)",
      "trigger": "四维矢量、相对论动量",
      "derive": "τ 为固有时间；四维速度。",
      "pitfall": "m 是静止质量；p 不是 mv。",
      "example": "ex-6-2",
      "scope": false
    },
    {
      "id": "6-07",
      "ch": 6,
      "p": 3,
      "title": "能量-动量关系",
      "formula": "E = γmc²\np = γmv\nE² = p²c² + m²c⁴\nE_k = (γ−1)mc²",
      "trigger": "相对论能量、动量、碰撞",
      "derive": "四维动量不变量。",
      "pitfall": "光子 m=0、E=pc；有质量粒子 p≠E/c。",
      "example": "ex-6-2",
      "scope": false
    },
    {
      "id": "6-08",
      "ch": 6,
      "p": 2,
      "title": "Doppler 与光行差",
      "formula": "ω′ = γω(1−βcosθ)\ncosθ′ = (cosθ−β)/(1−βcosθ)",
      "trigger": "光频移、方向变换",
      "derive": "四维波矢变换。",
      "pitfall": "先确定 observer 相对 source 的方向；符号。",
      "example": null,
      "scope": false
    },
    {
      "id": "6-09",
      "ch": 6,
      "p": 2,
      "title": "场变换",
      "formula": "E′_∥ = E_∥，  B′_∥ = B_∥\nE′_⊥ = γ(E + v×B)_⊥\nB′_⊥ = γ(B − v×E/c²)_⊥",
      "trigger": "不同参考系中的 E/B",
      "derive": "场张量变换。",
      "pitfall": "平行不变、横向乘 γ；v 方向。",
      "example": null,
      "scope": false
    },
    {
      "id": "6-10",
      "ch": 6,
      "p": 2,
      "title": "场不变量",
      "formula": "E·B，  E² − c²B²",
      "trigger": "判断场类型、参考系变换",
      "derive": "场张量不变量。",
      "pitfall": "c² 别漏；不是 E²+B²。",
      "example": null,
      "scope": false
    },
    {
      "id": "6-11",
      "ch": 6,
      "p": 1,
      "title": "相对论动力学",
      "formula": "F = dp/dt\ndE/dt = F·v",
      "trigger": "力、加速度、能量变化",
      "derive": "四维力；平行/垂直方向加速度不同。",
      "pitfall": "F=ma 不成立；平行/垂直 γ 幂不同。",
      "example": null,
      "scope": false
    },
    {
      "id": "6-12",
      "ch": 6,
      "p": 1,
      "title": "四维电流/势",
      "formula": "j^μ = (cρ, J)\nA^μ = (φ/c, A)",
      "trigger": "相对论协变、四维形式",
      "derive": "连续性 → 四维散度；Lorenz 规范。",
      "pitfall": "低频；知道四维形式。",
      "example": null,
      "scope": false
    },
    {
      "id": "6-13",
      "ch": 6,
      "p": 2,
      "title": "不变质量",
      "formula": "(Σp^μ)² = M²c²",
      "trigger": "碰撞、衰变、阈值",
      "derive": "四维动量守恒 + 不变量。",
      "pitfall": "静止质量可以不守恒；先算总四维动量。",
      "example": "ex-6-2",
      "scope": false
    }
  ],
  "examples": [
    {
      "id": "ex-1-1",
      "ch": 1,
      "title": "均匀介质中的点电荷：极化体电荷",
      "problem": "均匀介质球（介电常数 ε）中心放点电荷 Q。求球内 r≠0 的极化体电荷密度，并说明点电荷处。",
      "trigger": "看到“介质中的点电荷 + 极化电荷”",
      "first": "先写 P=D−ε₀E，再用 ∇·D=ρ_f。",
      "steps": [
        "对 r>0，高斯定理给出 D=Q/(4πr²)e_r；介质中 E=D/ε。",
        "P=D−ε₀E=(ε−ε₀)E=(1−ε₀/ε)D。",
        "ρ_p=−∇·P；在 r>0 处 ρ_f=0，所以 ∇·E=0，ρ_p=0。",
        "点电荷处有 δ 型束缚电荷；总量为 −(1−ε₀/ε)Q（与介质球外表面/无穷远的面电荷配平）。"
      ],
      "answer": "r≠0：ρ_p=0；点电荷处：ρ_p=−(1−ε₀/ε)Qδ³(r)。",
      "pitfall": "最后一步的 δ 项别丢；ρ_p 是束缚电荷，不是总电荷。",
      "scope": true
    },
    {
      "id": "ex-1-2",
      "ch": 1,
      "title": "两层介质平行板：E 与束缚面电荷",
      "problem": "平行板电容器间充满两层介质 ε₁、ε₂，极板自由面电荷分别为 ±σ_f。求两层中的 E、界面束缚电荷。",
      "trigger": "看到“介质界面 + 自由面电荷”",
      "first": "先写 n·(D₂−D₁)=σ_f，取 n 从 1 指向 2。",
      "steps": [
        "下极板与介质 1：D₁n=σ_f，E₁=σ_f/ε₁；上极板与介质 2：D₂n=σ_f，E₂=σ_f/ε₂。",
        "两介质界面无自由电荷：D₁n=D₂n=σ_f，自动满足。",
        "束缚面电荷 σ_p=P_n(内侧)−P_n(外侧)，P_i=(ε_i−ε₀)E_i。",
        "下表面：σ_p1=−(1−ε₀/ε₁)σ_f；上表面：σ_p2=(1−ε₀/ε₂)σ_f；介质界面：σ_p0=(ε₀/ε₂−ε₀/ε₁)σ_f。"
      ],
      "answer": "E₁=σ_f/ε₁，E₂=σ_f/ε₂；三处束缚面电荷之和为 0。",
      "pitfall": "界面法向决定 σ_p 的符号；总束缚电荷为 0 可作检查。",
      "scope": true
    },
    {
      "id": "ex-1-3",
      "ch": 1,
      "title": "Poynting 定理的推导",
      "problem": "由介质中的 Maxwell 方程推导能量守恒定理，并说明各项意义。",
      "trigger": "看到“能量守恒/能流/证明”",
      "first": "从 ∇·(E×H)=H·∇×E−E·∇×H 开始。",
      "steps": [
        "代入 ∇×E=−∂B/∂t、∇×H=J_f+∂D/∂t。",
        "H·∂B/∂t = ∂(B·H/2)/∂t（线性介质）；E·∂D/∂t = ∂(D·E/2)/∂t。",
        "整理得 ∂(w)/∂t+∇·(E×H)=−J_f·E，w=1/2(E·D+B·H)。",
        "解释：S=E×H 是能流；右边是场对自由电流做功的负值。"
      ],
      "answer": "∂w/∂t+∇·S=−J_f·E。",
      "pitfall": "推导要求线性各向同性非色散介质；不要漏 −J·E 的负号。",
      "scope": true
    },
    {
      "id": "ex-2-1",
      "ch": 2,
      "title": "均匀场中的接地导体球",
      "problem": "半径 R 的接地导体球置于均匀外场 E₀z 中。求球外 φ、球面 σ、总感应电荷和偶极矩。",
      "trigger": "看到“导体球 + 均匀场 + 接地”",
      "first": "写球坐标轴对称通解；无穷远取 −E₀r cosθ。",
      "steps": [
        "φ=Σ(A_l r^l+B_l r^(−l−1))P_l；无穷远给 A₁=−E₀，其余 A_l=0。",
        "接地 φ(R)=0：l=0 常数取 0；l=1：−E₀R+B₁/R²=0 → B₁=E₀R³。",
        "φ=−E₀r cosθ+E₀R³cosθ/r²（r≥R）。",
        "σ=−ε₀∂φ/∂r|R=3ε₀E₀cosθ；总电荷 ∫σdS=0。",
        "偶极矩从远区项 p/(4πε₀r²)cosθ 读出：p=4πε₀E₀R³。"
      ],
      "answer": "φ=...；σ=3ε₀E₀cosθ；Q_ind=0；p=4πε₀E₀R³ z。",
      "pitfall": "总感应电荷为 0；均匀场不产生净力。",
      "scope": true
    },
    {
      "id": "ex-2-2",
      "ch": 2,
      "title": "接地空心导体球内的点电荷",
      "problem": "接地空心导体球内外半径 R₁、R₂，点电荷 Q 在离球心 a<R₁ 处。求球内电势和感应电荷分布。",
      "trigger": "看到“空心导体球 + 腔内点电荷 + 接地”",
      "first": "先确定区域：只求 r<R₁ 腔内；像电荷放在 R₁ 外。",
      "steps": [
        "像电荷 q′=−QR₁/a，位置 b=R₁²/a（在腔内区域之外）。",
        "腔内 φ=(Q/4πε₀)[1/|r−a| − (R₁/a)/|r−b|]。",
        "内表面感应电荷 Q_ind,in=−Q；外表面因为接地，Q_ind,out=0。",
        "球外 E=0（接地屏蔽）；球壳电势为 0。"
      ],
      "answer": "φ 如上；感应电荷 −Q 在内表面，外表面 0。",
      "pitfall": "像电荷不能放进腔内；外表面接地时没有电荷。",
      "scope": true
    },
    {
      "id": "ex-2-3",
      "ch": 2,
      "title": "两个垂直接地平面间的点电荷",
      "problem": "点电荷 Q 位于两个互相垂直的无限大接地导体平面内，到两平面距离为 a、b。求空间电势。",
      "trigger": "看到“两个垂直接地平面/直角楔形”",
      "first": "画图，标出 3 个像电荷；先定区域。",
      "steps": [
        "像电荷：−Q 在 (−a,b)，+Q 在 (−a,−b)，−Q 在 (a,−b)。",
        "电势为 4 项叠加：Q 在 (a,b) 加三个像。",
        "核对边界：x=0、y=0 上电势为 0。",
        "该表达式只适用于两平面之间区域。"
      ],
      "answer": "φ=(Q/4πε₀)Σ q_i/Q(1/|r−r_i|)，4 个电荷按上述符号。",
      "pitfall": "符号别只写 −Q；要 +、− 交替；只对区域内部有效。",
      "scope": true
    },
    {
      "id": "ex-2-4",
      "ch": 2,
      "title": "点电荷与孤立中性导体球",
      "problem": "半径 R 的孤立中性导体球，点电荷 q 距球心 a>R。求球外电势和球面感应电荷总量；若球带总电荷 Q，电势如何改？",
      "trigger": "看到“不接地/孤立/中性/带总电荷”",
      "first": "先取接地解：q′=−qR/a 在 b=R²/a；再在球心补电荷，使总电荷为 0 或 Q。",
      "steps": [
        "接地解：q′=−qR/a，位置 b=R²/a；接地时球上感应电荷总量就是 q′。",
        "中性 Q=0：在球心加 q_c=+qR/a=−q′，总感应电荷回到 0。",
        "球外 φ=(1/4πε₀)[q/|r−a|−(qR/a)/|r−b|+(qR/a)/r]。",
        "若球带总电荷 Q：q_c=Q+qR/a；φ 再加 q_c/(4πε₀r)。",
        "球面电势 φ₀=q_c/(4πε₀R)；中性时 φ₀=q/(4πε₀a)。"
      ],
      "answer": "中性 q_c=qR/a，总感应 0；带电 Q 时 q_c=Q+qR/a；φ₀=q_c/(4πε₀R)。",
      "pitfall": "接地解已含 −qR/a，孤立球要补到 0 或 Q；像电荷只在球外区域用。",
      "scope": true
    },
    {
      "id": "ex-3-1",
      "ch": 3,
      "title": "无限长直导线的矢势与磁场",
      "problem": "无限长直导线沿 z 轴通电流 I。求矢势 A 和磁感应强度 B。",
      "trigger": "看到“无限长直导线 + 矢势/磁场”",
      "first": "A 只有 z 分量；先写 A_z 的积分。",
      "steps": [
        "J=Iδ(x)δ(y)e_z；A_z=μ₀I/(4π)∫dz/√(R²+z²)。",
        "积分发散；取参考点 R₀ 的差值：A_z(R)−A_z(R₀)=−(μ₀I/2π)ln(R/R₀)。",
        "B=∇×A；圆柱坐标下 B_φ=−∂A_z/∂R=μ₀I/(2πR)。",
        "A 的常数/参考点不影响 B。"
      ],
      "answer": "A_z=−(μ₀I/2π)ln(R/R₀)；B=μ₀I/(2πR)e_φ。",
      "pitfall": "A 的对数发散是参考点问题；别把 A 的常数当物理。",
      "scope": true
    },
    {
      "id": "ex-3-2",
      "ch": 3,
      "title": "均匀磁化球",
      "problem": "半径 R 的球均匀磁化 M₀z。求球内、球外 H/B、磁偶极矩，并验证边值关系。",
      "trigger": "看到“磁化球/永磁球 + 无自由电流”",
      "first": "用磁标势；球内 l=1 取 r，球外取 r^(−2)。",
      "steps": [
        "设 φ_in=A r cosθ，φ_out=B cosθ/r²；H=−∇φ_m。",
        "球面 B_n 连续、H_t 连续：B_in=μ₀(H_in+M₀z)。",
        "解得 A=M₀/3，B=M₀R³/3。",
        "H_in=−M₀/3 z，B_in=2μ₀M₀/3 z；m=4πR³M₀/3。"
      ],
      "answer": "H_in=−M₀/3 z，B_in=2μ₀M₀/3 z，m=4πR³M₀/3 z。",
      "pitfall": "球内 B 要加 M；H_t 连续、B_n 连续。",
      "scope": true
    },
    {
      "id": "ex-4-1",
      "ch": 4,
      "title": "两个线偏振合成圆偏振",
      "problem": "两个频率、振幅相同的单色平面波沿 z 传播，一个沿 x 偏振，一个沿 y 偏振但相位超前 π/2。求合成偏振；反之圆偏振如何分解？",
      "trigger": "看到“两分量叠加 + 判断偏振”",
      "first": "写 E=E_x x + E_y y，保持同一 e^{i(kz−ωt)} 因子。",
      "steps": [
        "E=E₀[x + e^{iπ/2}y]e^{i(kz−ωt)}=E₀(x+iy)e^{i(kz−ωt)}。",
        "两分量等幅、相位差 π/2 → 圆偏振。",
        "反之，圆偏振可分解为等振幅、偏振方向垂直、相位差 ±π/2 的两个线偏振。"
      ],
      "answer": "圆偏振；分解为两个等幅、正交、相位差 ±π/2 的线偏振。",
      "pitfall": "相位差看复振幅；不是瞬时夹角。",
      "scope": true
    },
    {
      "id": "ex-4-2",
      "ch": 4,
      "title": "正入射、Brewster 与反射率",
      "problem": "空气（n₁=1）到玻璃（n₂=1.5）：求正入射 R、T；空气到玻璃的 Brewster 角；此时反射光偏振。",
      "trigger": "看到“正入射/Brewster/反射率”",
      "first": "正入射用 R=((n₁−n₂)/(n₁+n₂))²；Brewster 用 tanθ_B=n₂/n₁。",
      "steps": [
        "R=((1−1.5)/(1+1.5))²=(−0.2)²=0.04；无吸收 T=0.96。",
        "tanθ_B=1.5 → θ_B≈56.3°。",
        "Brewster 角时 p 反射为 0，反射光只有 s 偏振。"
      ],
      "answer": "R=0.04，T=0.96；θ_B≈56.3°；反射光 s 偏振。",
      "pitfall": "T=1−R 只对无吸收；Brewster 是 p 偏振反射为 0。",
      "scope": true
    },
    {
      "id": "ex-4-3",
      "ch": 4,
      "title": "矩形波导的模式与 TE10",
      "problem": "矩形波导 a=0.7 cm，b=0.4 cm，f=30 GHz。求 TE10、TE01、TE20、TE11 截止频率；哪些能传播？对 TE10 求 λ_g、v_p、v_g。",
      "trigger": "看到“矩形波导 + 频率 + 模式”",
      "first": "先写 f_c=(c/2)√((m/a)²+(n/b)²)，m,n 代入。",
      "steps": [
        "TE10：c/(2a)=21.4 GHz；TE01：c/(2b)=37.5 GHz；TE20：c/a=42.9 GHz；TE11：43.2 GHz。",
        "30 GHz 时只有 TE10 满足 f>f_c。",
        "k₀=628.3 m⁻¹，k_c=π/a=448.8 m⁻¹，k_z=439.6 m⁻¹。",
        "λ_g=2π/k_z=1.43 cm；v_p=ω/k_z=4.29×10⁸ m/s；v_g=c²/v_p=2.10×10⁸ m/s。"
      ],
      "answer": "只有 TE10 传播；λ_g≈1.43 cm；v_p≈1.43c；v_g≈0.70c。",
      "pitfall": "30 GHz 不能传播 TE01；TE10 截止用宽边 a。",
      "scope": true
    },
    {
      "id": "ex-4-4",
      "ch": 4,
      "title": "铜的趋肤深度",
      "problem": "铜 σ=5.8×10⁷ S/m，频率 f=1 GHz。判断良导体条件并求趋肤深度 δ。",
      "trigger": "看到“良导体 + 频率 + 趋肤深度”",
      "first": "先检查 σ≫ωε₀，再用 δ=√(2/(μ₀σω))。",
      "steps": [
        "ω=2π×10⁹≈6.28×10⁹ rad/s；ωε₀≈5.56×10⁻² S/m ≪σ，良导体成立。",
        "δ=√(2/(μ₀σω))；μ₀=4π×10⁻⁷。",
        "分母 μ₀σω≈4π×10⁻⁷×5.8×10⁷×6.28×10⁹≈4.58×10¹¹。",
        "δ≈√(4.37×10⁻¹²)≈2.09×10⁻⁶ m≈2.1 μm。"
      ],
      "answer": "δ≈2.1 μm；幅度按 e^{−z/δ} 衰减。",
      "pitfall": "σ、ω 单位；良导体条件别只看 σ 大。",
      "scope": true
    },
    {
      "id": "ex-4-5",
      "ch": 4,
      "title": "矩形谐振腔的最低模",
      "problem": "a=3 cm、b=2 cm、L=4 cm 的理想导体矩形腔。求最低谐振频率和模式指标；说明为什么没有 TEM 模。",
      "trigger": "看到“谐振腔 + 最低模/尺寸”",
      "first": "先写 f=(v/2)√((m/a)²+(n/b)²+(p/L)²)，再让两个最大尺寸各取 1、最小尺寸取 0（TE 允许 m 或 n 为 0）。",
      "steps": [
        "尺寸排序 L=4>a=3>b=2；TE 可令 n=0，但 p 不能为 0（端面切向 E 要为零）。",
        "取 m=1,n=0,p=1（TE101）：f=(c/2)√(1/a²+1/L²)。",
        "1/a≈33.33 m⁻¹，1/L=25 m⁻¹；√(1111+625)≈41.68。",
        "f≈1.5×10⁸×41.68≈6.25×10⁹ Hz=6.25 GHz。",
        "比较 TE011（用 b、L）≈8.39 GHz、TE110（用 a、b）≈9.02 GHz，故 TE101 最低；TM 指标全非零，起始更高。"
      ],
      "answer": "TE101，f≈6.25 GHz；空心腔无 TEM（边界条件迫使至少一个纵向分量非零）。",
      "pitfall": "指标对应 a,b,L；TE 允许 m/n 一个为 0，但 p 不能为 0；别漏 (v/2)；填充介质时 v=1/√(με)。",
      "scope": true
    },
    {
      "id": "ex-5-1",
      "ch": 5,
      "title": "两种规范下的势方程",
      "problem": "由 Maxwell 方程推导 Lorenz 规范与 Coulomb 规范下 A、φ 满足的方程。",
      "trigger": "看到“两种规范/用势表示 Maxwell”",
      "first": "先写 B=∇×A，E=−∇φ−∂A/∂t。",
      "steps": [
        "代入 Ampere/Faraday 得到 ∇²φ+∂(∇·A)/∂t=−ρ/ε₀；∇²A−(1/c²)∂²A/∂t²−∇(∇·A+(1/c²)∂φ/∂t)=−μ₀J。",
        "Lorenz：∇·A+(1/c²)∂φ/∂t=0 → □φ=−ρ/ε₀，□A=−μ₀J。",
        "Coulomb：∇·A=0 → ∇²φ=−ρ/ε₀；A 方程保留 −(1/c²)∇(∂φ/∂t) 项。",
        "说明：Coulomb 规范 φ 瞬时，A 仍波动。"
      ],
      "answer": "Lorenz：□φ=−ρ/ε₀，□A=−μ₀J；Coulomb：∇²φ=−ρ/ε₀，A 方程带梯度项。",
      "pitfall": "符号和 1/c²；Coulomb 的 A 方程不是齐次波动方程。",
      "scope": true
    },
    {
      "id": "ex-5-2",
      "ch": 5,
      "title": "电偶极辐射的功率与角分布",
      "problem": "p(t)=p₀cosωt e_z。求总辐射功率 P、θ=30°与90°的能流比；频率翻倍 P 变几倍？",
      "trigger": "看到“电偶极 + 总功率/角分布”",
      "first": "先写 P=μ₀ω⁴p₀²/(12πc)，角分布 ∝sin²θ。",
      "steps": [
        "总功率 P=μ₀ω⁴p₀²/(12πc)。",
        "dP/dΩ∝sin²θ；θ 从偶极轴 z 量。",
        "比值 S(30°)/S(90°)=sin²30°/sin²90°=1/4。",
        "P∝ω⁴；频率 2ω → 16 倍。"
      ],
      "answer": "P=μ₀ω⁴p₀²/(12πc)；比 1/4；16 倍。",
      "pitfall": "p₀ 是振幅；P 的 c 别丢；θ 不是与赤道面夹角。",
      "scope": false
    },
    {
      "id": "ex-6-1",
      "ch": 6,
      "title": "速度合成与钟慢",
      "problem": "飞船 A 相对地球 0.8c，B 相对 A 同向 0.6c。求 B 相对地球速度；说明为何不超过 c。",
      "trigger": "看到“同向速度合成”",
      "first": "用 u=(u′+v)/(1+u′v/c²)，先标清谁相对谁。",
      "steps": [
        "u=(0.8c+0.6c)/(1+0.8×0.6)=1.4c/1.48≈0.946c。",
        "速度合成公式分母保证 u<c；若 u′或 v 趋于 c，结果仍为 c。",
        "超过 c 会破坏光速不变/因果律。"
      ],
      "answer": "0.946c，沿 +x；不会超 c。",
      "pitfall": "同向相加仍用相对论分母；别直接 1.4c。",
      "scope": true
    },
    {
      "id": "ex-6-2",
      "ch": 6,
      "title": "对撞粘在一起的复合粒子",
      "problem": "两个静止质量 m 的粒子以 0.6c 相向对撞并粘在一起。求复合粒子静止质量。",
      "trigger": "看到“对撞/粘在一起/求静止质量”",
      "first": "用四维动量守恒；先算总能量和总动量。",
      "steps": [
        "每个 γ=1/√(1−0.6²)=1.25；总能量 E=2γmc²=2.5mc²。",
        "相向对撞总动量 p=0。",
        "碰后静止：Mc²=E=2.5mc² → M=2.5m。",
        "静止质量增加，动能转化为静能；质量不守恒但四维动量守恒。"
      ],
      "answer": "M=2.5m。",
      "pitfall": "不是 2m；动能变成了静止质量。",
      "scope": false
    }
  ],
  "plan": [
    {
      "day": 1,
      "date": "12-29",
      "weekday": "周二",
      "title": "第1章全章 + 作业1/2",
      "focus": "作业优先：边值、能量、介质",
      "tasks": [
        "默写 4 条 Maxwell+4 条边值",
        "看 ex-1-2：介质界面",
        "做 1.7、1.9；能量守恒推导"
      ],
      "pass": "4 条 Maxwell+4 条边值闭卷写对",
      "formulas": [
        "1-01",
        "1-02",
        "1-03",
        "1-04",
        "1-05",
        "1-06",
        "1-07",
        "1-08",
        "1-09",
        "1-10"
      ],
      "examples": [
        "ex-1-1",
        "ex-1-2",
        "ex-1-3"
      ]
    },
    {
      "day": 2,
      "date": "12-30",
      "weekday": "周三",
      "title": "第2章 2.1—2.3 + 作业3",
      "focus": "电势、唯一性、分离变量",
      "tasks": [
        "看 ex-2-1 的 5 步",
        "遮盖答案做 2.2",
        "做 2.3 检查介质球边界"
      ],
      "pass": "能写出球坐标通解并定系数",
      "formulas": [
        "2-01",
        "2-02",
        "2-03",
        "2-04",
        "2-08"
      ],
      "examples": [
        "ex-2-1"
      ]
    },
    {
      "day": 3,
      "date": "12-31",
      "weekday": "周四",
      "title": "第2章 2.4 镜像 + 作业4",
      "focus": "先写区域，再放像电荷",
      "tasks": [
        "看 ex-2-2：像电荷在区域外",
        "看 ex-2-4：孤立球在球心补电荷",
        "独立做 2.9 和 2.12",
        "画 2.11 的 4 个电荷图"
      ],
      "pass": "能说出区域、q′、b 和符号",
      "formulas": [
        "2-05",
        "2-06",
        "2-07"
      ],
      "examples": [
        "ex-2-2",
        "ex-2-3",
        "ex-2-4"
      ]
    },
    {
      "day": 4,
      "date": "01-01",
      "weekday": "周五",
      "title": "第3章 3.1—3.2 + 作业5",
      "focus": "有电流用 A，无电流用 φ_m",
      "tasks": [
        "看 ex-3-1：无限长导线 A",
        "看 ex-3-2：磁化球",
        "默写 B_n、H_t 边值"
      ],
      "pass": "能写球内外 H/B 和磁矩",
      "formulas": [
        "3-01",
        "3-02",
        "3-03",
        "3-04",
        "3-05",
        "3-07"
      ],
      "examples": [
        "ex-3-1",
        "ex-3-2"
      ]
    },
    {
      "day": 5,
      "date": "01-02",
      "weekday": "周六",
      "title": "第4章 4.1—4.2 + 作业6/7",
      "focus": "平面波、偏振、Fresnel",
      "tasks": [
        "看 ex-4-1：圆偏振",
        "看 ex-4-2：正入射/Brewster",
        "推导 r_s 的边值联立"
      ],
      "pass": "能写 E-B-S、R、Brewster",
      "formulas": [
        "4-01",
        "4-02",
        "4-03",
        "4-04",
        "4-06",
        "4-07",
        "4-08",
        "4-09",
        "4-10",
        "4-18"
      ],
      "examples": [
        "ex-4-1",
        "ex-4-2"
      ]
    },
    {
      "day": 6,
      "date": "01-03",
      "weekday": "周日",
      "title": "第4章 4.3—4.5 + 作业8",
      "focus": "导体、腔、波导",
      "tasks": [
        "看 ex-4-3 的 4 步",
        "看 ex-4-5：腔的最低模",
        "独立算 4.13",
        "做 4.12：为什么 TM_m0 不存在"
      ],
      "pass": "10 分钟算 f_c 和传播模式",
      "formulas": [
        "4-11",
        "4-12",
        "4-13",
        "4-14",
        "4-15",
        "4-16"
      ],
      "examples": [
        "ex-4-3",
        "ex-4-4",
        "ex-4-5"
      ]
    },
    {
      "day": 7,
      "date": "01-04",
      "weekday": "周一",
      "title": "第5章 5.1 + 作业9",
      "focus": "只有规范/势方程，不碰推迟势和偶极辐射",
      "tasks": [
        "看 ex-5-1：两种规范",
        "遮住答案重写 Lorenz/Coulomb 方程",
        "做第九次作业"
      ],
      "pass": "能默写两种规范下的 A/φ 方程",
      "formulas": [
        "5-01",
        "5-02",
        "5-03"
      ],
      "examples": [
        "ex-5-1"
      ]
    },
    {
      "day": 8,
      "date": "01-05",
      "weekday": "周二",
      "title": "第6章 6.1—6.3 + 作业10",
      "focus": "Lorentz、同时性、钟慢尺短、速度变换",
      "tasks": [
        "看 ex-6-1：速度合成",
        "默写 Lorentz 与速度变换",
        "做第十次作业"
      ],
      "pass": "能闭卷推 Lorentz 和速度变换",
      "formulas": [
        "6-01",
        "6-02",
        "6-03",
        "6-04",
        "6-05"
      ],
      "examples": [
        "ex-6-1"
      ]
    },
    {
      "day": 9,
      "date": "01-06",
      "weekday": "周三",
      "title": "混合识别 + 作业总复盘",
      "focus": "先判断哪张卡，再动笔",
      "tasks": [
        "限时 45 分钟做 3 题（或 90 分钟 6 题）",
        "每题先写“题眼/第一笔”",
        "对答案，只记错因"
      ],
      "pass": "能先识别题型再列式",
      "formulas": [
        "1-03",
        "2-05",
        "3-05",
        "4-07",
        "4-13",
        "5-02",
        "6-03"
      ],
      "examples": []
    },
    {
      "day": 10,
      "date": "01-07",
      "weekday": "周四",
      "title": "模拟 + 错因",
      "focus": "不学新知识",
      "tasks": [
        "2 小时模拟（按考纲 6 题）",
        "对答案，补 3 个错点",
        "只看错题本和种子公式"
      ],
      "pass": "错题能在 24 小时内重做",
      "formulas": [],
      "examples": []
    }
  ]
};
