window.course = {
  title: "连续介质力学",
  chapters: [
    {
      title: "第一章 绪论",
      lessons: [
        {
          id: "s1-1",
          code: "S1-1",
          title: "引言",
          description: "固体变形和流体流动可以遵循同一套守恒定律。连续介质力学从这些共同规律出发，再用本构关系描述不同材料如何响应。",
          video: "",
          notes: [
            {
              heading: "课程从哪些问题入手",
              paragraphs: [
                "先从变形与运动、应力与动力学方程入手，再学习虚功率、增量理论和连续介质热力学。这些工具会在讨论本构方程时汇合，用来描述材料在受力或受热时的响应。",
              ],
              figure: {
                src: "./assets/s1-1-course-outline.png", width: 742, height: 274,
                alt: "课程介绍所列六项基础主题，从引言到本构方程基本理论",
                caption: "课程的六项基础主题（PowerPoint 课程简介，原图见 Word 讲义）。",
              },
            },
            {
              heading: "为什么学习连续介质力学",
              paragraphs: [
                "在所研究的尺度上，可以把材料理想化为连续分布，用密度、位移、速度等场量描述它。借助这套语言，我们可以把一般力学、固体力学和流体力学里的共同问题放在同一个框架下讨论。",
              ],
              blocks: [
                { type: "p", text: "**连续介质力学任务：**" },
                {
                  type: "list",
                  ordered: true,
                  items: [
                    "**构建力学普遍适用规律：**质量守恒、能量守恒、熵产率恒正原理等。",
                    "**抓住不同{rb:本构方程}的共同准则：**确定性原理、客观性原理、局部作用和衰减原理等。",
                    "研究各分支学科之间的**内部联系**，以高度**统一的观点**去把握各分支学科。",
                    "引入**内变量**，将物质的**微观结构**结合，探讨**微观力学**：位错密度、相变程度、塑性应变、损伤力学、晶体塑性理论。",
                  ],
                },
              ],
              figure: {
                src: "./assets/s1-1-shared-laws.png", width: 473, height: 273,
                alt: "一般力学、固体力学与流体力学围绕共同规律相互联系",
                caption: "一般力学、固体力学与流体力学的共同规律（PowerPoint 第 4 页，原图见 Word 讲义）。",
              },
            },
            {
              heading: "普适规律和本构关系",
              paragraphs: [
                "**质量守恒**、**能量守恒**和**熵产率恒正原理**是这个框架里的普适约束。它们限定了物体可以怎样运动或变化，但要预测具体的材料响应，还需要一条材料自身的{rb:本构方程}。例如，在线弹性范围内，杆件的轴向应力与轴向应变通过杨氏模量联系起来。",
                "本构模型也有共同的建模准则。**确定性原理**关注哪些状态和历史足以确定响应；**客观性原理**要求本构规律在更换观察者时保持正确的变换关系；**局部作用**关注一个材料点附近的状态如何影响该点，**衰减原理**则描述较早的历史影响如何随时间减弱。",
              ],
            },
            {
              heading: "用内变量描述材料内部变化",
              paragraphs: [
                "材料内部的**微观结构**会随加载演化，并改变后续响应。可以引入**内变量**记录模型所需的内部状态，例如**位错密度**、**相变程度**或**塑性应变**；**损伤力学**和**晶体塑性理论**也常借助这类变量，把内部演化与宏观响应联系起来。",
              ],
            },
            {
              heading: "从物体到可检验的响应",
              paragraphs: [
                "以拉伸试验为例。先把试样理想化为一根杆，选定材料模型。再用轴向位移描述运动，用应变刻画变形。最后结合端部加载条件求出载荷与伸长的关系，并与试验数据比较。材料模型、运动描述和响应验证就是课件归纳的三项工作。",
              ],
              blocks: [
                { type: "p", text: "**连续介质力学研究内容：**" },
                {
                  type: "list",
                  ordered: true,
                  items: [
                    "现实物体抽象成理论模型，讨论本构关系",
                    "现实物体的运动抽象成理论运动模型",
                    "利用数学和实验的方法，在外界环境作用下，精确描述物体的运动响应",
                  ],
                },
              ],
              figure: {
                src: "./assets/s1-1-modeling-and-experiment.png", width: 385, height: 270,
                alt: "物体、运动与响应通过数学建模与实验相互联系",
                caption: "物体、运动与响应（PowerPoint 第 5 页，原图见 Word 讲义）。",
              },
            },
          ],
          question: "两根尺寸相同的杆在线弹性范围内承受相同拉力。只知道它们都满足质量守恒，能判断哪根伸得更长吗？",
          answer: "还需要能描述轴向应力与应变关系的材料参数。在同样的横截面积和拉力下，两根杆的轴向应力相同，杨氏模量较小的杆应变更大，伸长也更大。",
          source: "依据颜志淼《连续介质力学》课程 1（2026 年 9 月 23 日）第 3–5 页与《课堂》Word 讲义 §1-1 整理。拉伸例子与自测为补充。",
        },
        {
          id: "s1-2",
          code: "S1-2",
          title: "连续介质力学中的基元",
          description: "以拉伸试样为线索，认识描述物体的八类基本概念，并区分运动、载荷和能量交换。",
          video: "",
          notes: [
            {
              heading: "物体与连续介质模型",
              paragraphs: [
                "**1. 物体：**几何形状，质量，电磁、热容，可承受载荷和变形等。",
                "**物体抽象模型：**按性质分类包括质点、刚体、粘弹塑性体、流体、颗粒体等；按几何形状分类包括一维的弦和杆、二维的板壳和三维的块体等；物体组成**系统**和**环境**（根据研究对象区分）。",
                "以一根金属拉伸试样为例，可以选试样为系统，夹具和周围空气属于环境。若关注整体伸长，可理想化为一维杆；若关注夹持端附近的局部应力，则需采用三维块体模型。",
              ],
              blocks: [
                {
                  type: "p",
                  tone: "note",
                  text: String.raw`连续近似尺度（PPT 第 6 页）：较大原子占据空间 $< 10^{-28}\text{ m}^3$，一般 $10^3\text{ nm}^3$ 体积中约含 $10^4 \sim 10^7$ 个原子 → 在 $10^3\text{ nm}^3$（$10\text{ nm}$）量级上原子{r:数量较大}，可以相当准确采用数学中的连续概念，用{r:连续方程}建立物体数学模型。`,
                },
              ],
              figure: {
                src: "./assets/s1-2-continuum-scale.webp", width: 346, height: 272,
                alt: "课程课件中的氢原子示意图",
                caption: "从原子尺度思考连续近似（PowerPoint 第 6 页）。",
              },
            },
            {
              heading: "时空系",
              paragraphs: [
                "**2. 时空系：**为了定量地描写物体的运动，在时间和空间中选定的标架系。",
                "**空间：**物体的形状、大小和相互位置的关系。特点：{r:三维}，任意{r:三个相互不重合}的标架来描述，位置变动{r:可逆，正向和反向运动}。",
                "**时间：**物体运动的顺序。特点：{r:一维}，时间变化{r:不可逆}。例如以拉伸杆轴作为坐标轴、以加载开始为计时零点，就能记录标记点各时刻的位置并计算位移。",
              ],
              figure: {
                src: "./assets/s1-2-space-and-time.webp", width: 896, height: 358,
                alt: "建筑空间与时钟，用于说明空间和时间",
                caption: "描述运动需要空间位置和时间（PowerPoint 第 7 页）。",
              },
            },
            {
              heading: "质量与电荷",
              paragraphs: [
                "**3. 质量和电荷：**物体的基本属性，没有不具质量和电荷的物体。",
                "**质量：**物体机械{r:运动惯性}的量度——特征：{r:正数}。",
                "**电荷：**物体的质点所带的具有正电或负电的粒子——特征：{r:可正可负}，物体可以宏观表现电中性。",
                "**共同特性：**服从{r:守恒定律}，根据形状可理想化为：集中、线、面、体。对封闭物质系统，总质量守恒；电荷可穿过系统边界，分析时须把流入与流出计入电荷平衡。",
              ],
              figure: {
                src: "./assets/s1-2-mass-and-charge.webp", width: 960, height: 276,
                alt: "刹车时乘客因惯性前倾，以及原子组成示意",
                caption: "用惯性理解质量，用原子结构引出电荷（PowerPoint 第 8 页）。",
              },
            },
            {
              heading: "运动与状态变量",
              paragraphs: [
                "**4. 运动：**物体的状态随时间的变化过程。**物体的状态：**用{r:广义位移}来描述。",
                "**广义位移：**机械运动中，物体中各点位置的变化或者{r:位移与应变}，电场中的{r:电位移}与{r:磁感应强度}，热学中的{r:熵}等；生物体中，物体的诞生、成长和衰亡的高级过程。例如拉伸杆两端作相同刚体平移时只有位移而长度不变；两端位移不同时杆长才发生改变。",
                "物体的运动{r:服从}自然界的某些{r:普遍规律}：质量、电荷、能量守恒定律和动量方程、动量矩方程等。",
              ],
              figure: {
                src: "./assets/s1-2-motion.webp", width: 960, height: 289,
                alt: "受力变形的块体与电磁传感装置",
                caption: "课件用机械变形和电磁响应展示不同的状态变量（PowerPoint 第 9 页）。",
              },
            },
            {
              heading: "外力、内力与作用方式",
              paragraphs: [
                "**5. 力：**改变物体运动的原因。",
                "**广义力与广义位移：**{r:机械应力}——{b:应变}，{r:电场强度}——{b:电位移}，{r:磁场强度}——{b:磁感应强度}，{r:温度}——{b:熵}。",
                "**外力：**物体受外界环境作用的力（如夹具施加给整根试样的拉力）；**内力：**物体内部各部分之间的相互作用力（沿截面切开后截面上的作用力）。**作用方式：**集中力，线、面、体分布力（端面载荷可用面力表示，重力常以体力表示）。",
              ],
              figure: {
                src: "./assets/s1-2-forces.webp", width: 960, height: 240,
                alt: "推箱子、轴向应力作用下的微元及电荷受力示意",
                caption: "外力、微元受力与电场中的作用（PowerPoint 第 10 页）。",
              },
            },
            {
              heading: "功与能量",
              paragraphs: [
                "**6. 功和能——功：**微分功的总和。**微分功：**{r:广义力}和{r:广义位移}的点积（纯量积）得出的量。例如缓慢拉伸试样时，把每一步拉力与加载端位移增量的乘积累加即得外力功。",
                "**能量：**纯量，系统各部分能量的直接和（{r:能量极值原理}在连续介质力学中非常重要）。",
                "物体的内能和动能、热交换能量和外力的功，服从热力学第一定律中的{r:能量守恒}和{r:转化原理}（不能被消灭，也不能无中生有）。",
              ],
              figure: {
                src: "./assets/s1-2-energy.webp", width: 402, height: 340,
                alt: "物体吸热、放热、受外界做功以及对外做功的方向示意",
                caption: "系统可通过热传递和做功与环境交换能量（PowerPoint 第 11 页）。",
              },
            },
            {
              heading: "温度与热量",
              paragraphs: [
                "**7. 温度和热量——温度：**物体{r:冷热程度}的量度。较热的物体有较高的温度；处于热平衡状态的物体具有相同的温度。",
                "**热量：**从高温物体{r:自发}流向低温物体的能量以热量的形式表现出来。热量具有极其重要的位置，一切形式的{r:能量不可逆部分}最终都转化成热量而耗散。课件以火源周围的传热说明**传导**、**对流**与**辐射**三种机制。",
              ],
              figure: {
                src: "./assets/s1-2-heat-transfer.webp", width: 528, height: 360,
                alt: "火源加热金属杆、带动热空气上升并向外辐射热量",
                caption: "热传导、热对流与热辐射（PowerPoint 第 12 页）。",
              },
            },
            {
              heading: "熵与熵产率",
              paragraphs: [
                "**8. 熵：**环境供给物体的热量和物体内部不可逆过程产生的热量总和除以物体的温度。前者为{r:可逆熵}，后者为{r:不可逆熵}。",
                "**熵产率：**{r:不可逆熵}随时间的变化。根据热力学第二定律，{r:熵产率永不为负}。熵产率在{r:耗散系统的本构关系}的研究中具有重要意义（摩擦、塑性变形与跨有限温差传热都会产生熵）。",
              ],
              figure: {
                src: "./assets/s1-2-entropy.webp", width: 590, height: 504,
                alt: "课件列举的高熵合金粉体显微图，颗粒多呈球状",
                caption: "课件中的高熵合金粉体图属于材料实例（PowerPoint 第 13 页）。",
              },
            },
          ],
          question: "隔热条件下拉伸一根金属杆并使其发生塑性变形。若系统没有热交换，内部熵产率一定为零吗？",
          answer: "内部熵产率仍可为正。隔热条件消除了通过传热发生的边界熵交换，塑性变形仍可在试样内部产生熵。",
          source: "依据颜志淼《连续介质力学》课程 1（2026 年 9 月 23 日）第 6–13 页与《课堂》Word 讲义 §1-2 整理。配图取自 PowerPoint，拉伸串讲与自测为补充。",
        },
        {
          id: "s1-4",
          code: "S1-4",
          title: "欧式空间直角坐标系中的矢量与张量代数",
          description: String.raw`从右手直角坐标系的单位基矢量出发，掌握 Kronecker 符号 $\delta_{kl}$、Levi-Civita 置换符号 $e_{klm}$、并矢与高阶张量表示、张量间的点积与叉积运算，以及正交坐标变换（§1-4-4）。`,
          video: "",
          notes: [
            {
              heading: "符号约定与欧氏空间直角坐标系",
              paragraphs: [
                String.raw`在三维欧氏空间中取右手直角坐标系 $Ox_1x_2x_3$，沿三个坐标轴正方向的单位正交基矢记为 $\mathbf{i}_1, \mathbf{i}_2, \mathbf{i}_3$（简记为 $\mathbf{i}_k$，$k=1,2,3$）。`,
              ],
              blocks: [
                {
                  type: "legend",
                  items: [
                    { color: "red", text: "红框：作业 / 重点证明结论" },
                    { color: "blue", text: "蓝框：核心运算式" },
                    { color: "orange", text: "橙色注释：Word 补充说明与简证" },
                  ],
                },
                {
                  type: "p",
                  tone: "note",
                  text: String.raw`注：课堂板书中，一阶张量（矢量）在字母下划一道横线，二阶张量划两道横线；印刷体与网页讲义中统一用粗体表示（如 $\mathbf{u}$、$\mathbf{T}$）。`,
                },
                {
                  type: "figure",
                  src: "./assets/s1-4-cartesian-axes.png",
                  width: 211,
                  height: 260,
                  alt: "图 1-1 欧氏空间中的直角坐标系，坐标轴 x1, x2, x3 及基矢 i1, i2, i3，矢量 u, v 及叉积 u×v",
                  caption: "图 1-1 欧氏空间中的直角坐标系（Word 讲义 / PPT 课程 1 第 14 页、课程 2 第 2 页）。",
                },
              ],
            },
            {
              heading: "1. 点积或者纯量积",
              paragraphs: [
                String.raw`右手直角坐标系的基矢量两两正交且长度为 $1$，其点积（纯量积）由 Kronecker $\delta$ 符号给出：`,
              ],
              blocks: [
                {
                  type: "formula",
                  tex: String.raw`\mathbf{i}_k \cdot \mathbf{i}_l = \delta_{kl}`,
                  num: "（1）",
                },
                {
                  type: "formula",
                  tex: String.raw`\delta_{kl} = \begin{cases} 1, & k = l \\ 0, & k \neq l \end{cases} \quad (k, l = 1, 2, 3)`,
                  num: "（2）",
                },
              ],
            },
            {
              heading: "2. 矢量积或者叉积",
              paragraphs: [
                String.raw`基矢量的叉积借助三阶置换符号（Levi-Civita 符号）$e_{klm}$（有时也记为 $\varepsilon_{klm}$）表达。当 $(k,l,m)$ 为 $(1,2,3)$ 的偶排列 $(1,2,3),(2,3,1),(3,1,2)$ 时取 $+1$；为奇排列 $(1,3,2),(3,2,1),(2,1,3)$ 时取 $-1$；任意两个指标相同时取 $0$（PPT 第 14 页「介绍一下 $e$」：轮换指标不变号，对调相邻两指标变号）。`,
              ],
              blocks: [
                {
                  type: "formula",
                  tex: String.raw`\mathbf{i}_k \times \mathbf{i}_l = e_{klm}\mathbf{i}_m`,
                  num: "（3）",
                },
                {
                  type: "formula",
                  tex: String.raw`e_{klm} = \begin{cases} 1, & (k,l,m)\text{ 为 }(1,2,3)\text{ 的偶排列} \\ -1, & (k,l,m)\text{ 为 }(1,2,3)\text{ 的奇排列} \\ 0, & k,l,m\text{ 中有指标相同} \end{cases}`,
                  num: "（4）",
                },
                {
                  type: "formula",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`e_{ijk} e_{kqr} = \delta_{iq}\delta_{jr} - \delta_{ir}\delta_{jq}`,
                  num: "（5）",
                },
                {
                  type: "derivation",
                  title: "证明（四步法：定义 → 完备性 → 拉格朗日恒等式 → 正交归一）",
                  open: true,
                  steps: [
                    { type: "subhead", text: "第一步：利用 Levi-Civita 符号的定义" },
                    { type: "p", text: "在右手正交坐标系中：" },
                    {
                      type: "formula",
                      tex: String.raw`e_{ijk} = (\mathbf{i}_i \times \mathbf{i}_j) \cdot \mathbf{i}_k`,
                      num: "（6）",
                    },
                    {
                      type: "formula",
                      tex: String.raw`e_{kqr} = e_{qrk} = (\mathbf{i}_q \times \mathbf{i}_r) \cdot \mathbf{i}_k = \mathbf{i}_k \cdot (\mathbf{i}_q \times \mathbf{i}_r)`,
                      num: "（7）",
                    },
                    { type: "p", text: String.raw`因此，对重复指标 $k$ 求和：` },
                    {
                      type: "formula",
                      tex: String.raw`e_{ijk} e_{kqr} = \sum_{k=1}^{3} \left[(\mathbf{i}_i \times \mathbf{i}_j) \cdot \mathbf{i}_k\right]\left[\mathbf{i}_k \cdot (\mathbf{i}_q \times \mathbf{i}_r)\right]`,
                    },
                    { type: "subhead", text: "第二步：利用正交基的完备性" },
                    { type: "p", text: String.raw`对于任意两个矢量 $\mathbf{a}$、$\mathbf{b}$，有：` },
                    {
                      type: "formula",
                      tex: String.raw`\sum_{k=1}^{3} (\mathbf{a} \cdot \mathbf{i}_k)(\mathbf{i}_k \cdot \mathbf{b}) = \mathbf{a} \cdot \mathbf{b}`,
                      num: "（8）",
                    },
                    { type: "p", text: "因此，上式可化简为：" },
                    {
                      type: "formula",
                      tex: String.raw`e_{ijk} e_{kqr} = (\mathbf{i}_i \times \mathbf{i}_j) \cdot (\mathbf{i}_q \times \mathbf{i}_r)`,
                    },
                    { type: "subhead", text: "第三步：利用拉格朗日恒等式" },
                    { type: "p", text: "由矢量三重积公式：" },
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{b} \times (\mathbf{c} \times \mathbf{d}) = \mathbf{c}(\mathbf{b} \cdot \mathbf{d}) - \mathbf{d}(\mathbf{b} \cdot \mathbf{c})`,
                      num: "（9）",
                    },
                    { type: "p", text: "可得：" },
                    {
                      type: "formula",
                      tex: String.raw`(\mathbf{a} \times \mathbf{b}) \cdot (\mathbf{c} \times \mathbf{d}) = (\mathbf{a} \cdot \mathbf{c})(\mathbf{b} \cdot \mathbf{d}) - (\mathbf{a} \cdot \mathbf{d})(\mathbf{b} \cdot \mathbf{c})`,
                      num: "（10）",
                    },
                    { type: "p", text: "代入后：" },
                    {
                      type: "formula",
                      tex: String.raw`e_{ijk} e_{kqr} = (\mathbf{i}_i \cdot \mathbf{i}_q)(\mathbf{i}_j \cdot \mathbf{i}_r) - (\mathbf{i}_i \cdot \mathbf{i}_r)(\mathbf{i}_j \cdot \mathbf{i}_q)`,
                    },
                    { type: "subhead", text: "第四步：利用正交归一关系" },
                    { type: "p", text: "由于：" },
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{i}_i \cdot \mathbf{i}_j = \delta_{ij}`,
                      num: "（1）",
                    },
                    { type: "p", text: "所以：" },
                    {
                      type: "formula",
                      tex: String.raw`e_{ijk} e_{kqr} = \delta_{iq}\delta_{jr} - \delta_{ir}\delta_{jq}`,
                      num: "（5）",
                    },
                    { type: "p", text: "证毕。" },
                  ],
                },
                {
                  type: "derivation",
                  tone: "alt",
                  title: "更简单的证明（Word 橙色补充：ε-δ 行列式恒等式）",
                  open: true,
                  steps: [
                    { type: "p", tone: "note", text: String.raw`1. 首先利用 $\varepsilon$-$\delta$ 恒等式（$\varepsilon_{ijk}$ 与 $e_{ijk}$ 同义）：` },
                    {
                      type: "formula",
                      tex: String.raw`\varepsilon_{ijk}\varepsilon_{kqr} = \begin{vmatrix} \delta_{ik} & \delta_{iq} & \delta_{ir} \\ \delta_{jk} & \delta_{jq} & \delta_{jr} \\ \delta_{kk} & \delta_{kq} & \delta_{kr} \end{vmatrix}`,
                      num: "（11）",
                    },
                    { type: "p", tone: "note", text: "2. 按照行列式展开：" },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \varepsilon_{ijk}\varepsilon_{kqr} &= \delta_{ik}\delta_{jq}\delta_{kr} + \delta_{jk}\delta_{kq}\delta_{ir} + \delta_{kk}\delta_{iq}\delta_{jr} \\ &\quad - \delta_{kk}\delta_{jq}\delta_{ir} - \delta_{jk}\delta_{iq}\delta_{kr} - \delta_{ik}\delta_{kq}\delta_{jr} \end{aligned}`,
                    },
                    { type: "p", tone: "note", text: String.raw`3. 利用 Kronecker 符号的缩并性质，这里用到三个关系：` },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \delta_{ik}\delta_{kr} &= \delta_{ir} \\ \delta_{jk}\delta_{kq} &= \delta_{jq} \\ \delta_{kk} &= \delta_{11} + \delta_{22} + \delta_{33} = 3 \end{aligned}`,
                      num: "（12）",
                    },
                    { type: "p", tone: "note", text: "代入上面的六项：" },
                    {
                      type: "formula",
                      tex: String.raw`= \delta_{ir}\delta_{jq} + \delta_{ir}\delta_{jq} + 3\delta_{iq}\delta_{jr} - 3\delta_{ir}\delta_{jq} - \delta_{iq}\delta_{jr} - \delta_{iq}\delta_{jr}`,
                    },
                    { type: "p", tone: "note", text: "合并同类项：" },
                    {
                      type: "formula",
                      tex: String.raw`\varepsilon_{ijk}\varepsilon_{kqr} = \delta_{iq}\delta_{jr} - \delta_{ir}\delta_{jq}`,
                      num: "（5）",
                    },
                  ],
                },
              ],
            },
            {
              heading: "3–5. 矢量的表示方式、点积与矢量积（式 1-20）",
              paragraphs: [
                String.raw`采用爱因斯坦求和约定（同一项中成对出现的重复指标默认从 $1$ 到 $3$ 求和），可用分量或方向余弦 $\alpha_k, \beta_l$ 表示矢量 $\mathbf{u}, \mathbf{v}$ 及其点积、叉积。`,
              ],
              blocks: [
                { type: "subhead", text: String.raw`3. 矢量 $\mathbf{u}, \mathbf{v}$ 表示方式（教材式 1-20）` },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{u} = u_k \mathbf{i}_k = |\mathbf{u}|\alpha_k \mathbf{i}_k, \quad \alpha_k = \frac{u_k}{|\mathbf{u}|}`,
                  num: "（13）",
                },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{v} = v_l \mathbf{i}_l = |\mathbf{v}|\beta_l \mathbf{i}_l, \quad \beta_l = \frac{v_l}{|\mathbf{v}|}`,
                  num: "（14）",
                },
                { type: "subhead", text: String.raw`4. $\mathbf{u}, \mathbf{v}$ 点积` },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{u} \cdot \mathbf{v} = u_k v_k = |\mathbf{u}||\mathbf{v}|\cos\theta`,
                  num: "（15）",
                },
                { type: "subhead", text: String.raw`5. $\mathbf{u}, \mathbf{v}$ 矢量积` },
                {
                  type: "formula",
                  tex: String.raw`\begin{aligned} \mathbf{u} \times \mathbf{v} &= u_k v_l \mathbf{i}_k \times \mathbf{i}_l \\ &= e_{klm} u_k v_l \mathbf{i}_m \\ &= e_{klm}|\mathbf{u}||\mathbf{v}|\alpha_k\beta_l\mathbf{i}_m \\ &= |\mathbf{u}||\mathbf{v}|\sin\theta\,\mathbf{n} \end{aligned}`,
                  num: "（16）",
                },
                {
                  type: "p",
                  text: String.raw`$\varepsilon_{klm}\alpha_k\beta_l$ 这一整块，本质就是 $\sin\theta$ 乘以单位法向量 $\mathbf{n}$ 在 $\mathbf{i}_m$ 上的分量。`,
                },
              ],
            },
            {
              heading: "6–9. 二阶张量、单位张量、置换张量与任意阶张量（式 1-26）",
              paragraphs: [
                "将两个或多个矢量通过并矢积（张量积 $\\otimes$）组合，即可在直角坐标系基底下表示二阶张量、单位张量、置换张量及任意阶张量。",
              ],
              blocks: [
                { type: "subhead", text: "6. 二阶张量" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{T} = T_{kl}\mathbf{i}_k \otimes \mathbf{i}_l`,
                  num: "（17）",
                },
                { type: "p", tone: "note", text: String.raw`注：$\otimes$ 代表并矢（张量积）。` },
                {
                  type: "table",
                  headers: ["运算", "符号", "运算结果"],
                  rows: [
                    ["点积", String.raw`$\mathbf{a} \cdot \mathbf{b}$`, "标量"],
                    ["叉积", String.raw`$\mathbf{a} \times \mathbf{b}$`, "矢量"],
                    ["张量积（并矢积）", String.raw`$\mathbf{a} \otimes \mathbf{b}$`, "二阶张量"],
                  ],
                },
                {
                  type: "cards",
                  items: [
                    {
                      title: "点积：矢量 → 标量",
                      formula: "3 + 3 → 1",
                      accent: "green",
                      desc: "两个三维矢量运算，得到一个标量。",
                    },
                    {
                      title: "叉积：矢量 → 矢量",
                      formula: "3 + 3 → 3",
                      accent: "blue",
                      desc: "两个三维矢量运算，得到一个三维矢量。",
                    },
                    {
                      title: "张量积：矢量 → 二阶张量",
                      formula: "3 + 3 → 3 × 3",
                      accent: "orange",
                      desc: "两个三维矢量运算，得到一个 3×3 二阶张量。",
                    },
                  ],
                },
                {
                  type: "table",
                  caption: "还有三个性质值得记住：",
                  headers: ["运算", "交换顺序", "重要性质"],
                  rows: [
                    ["点积", "可以", String.raw`$\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$`],
                    ["叉积", "不可以", String.raw`$\mathbf{a} \times \mathbf{b} = -\mathbf{b} \times \mathbf{a}$`],
                    ["张量积", "一般不可以", String.raw`$\mathbf{a} \otimes \mathbf{b} \neq \mathbf{b} \otimes \mathbf{a}$`],
                  ],
                },
                {
                  type: "p",
                  text: "最后两条需要特别注意：叉积交换顺序会改变符号；张量积交换顺序通常会改变张量本身。",
                },
                { type: "subhead", text: "7. 单位张量" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{I} = \delta_{kl}\mathbf{i}_k \otimes \mathbf{i}_l`,
                  num: "（18）",
                },
                { type: "p", tone: "note", text: "即：" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{I} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}`,
                  num: "（19）",
                },
                { type: "subhead", text: "8. 置换张量" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{e} = e_{klm}\mathbf{i}_k \otimes \mathbf{i}_l \otimes \mathbf{i}_m`,
                  num: "（20）",
                },
                { type: "subhead", text: "9. 任意阶张量（教材式 1-26）" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{T} = T_{k_1 k_2 \cdots k_m}\mathbf{i}_{k_1} \otimes \mathbf{i}_{k_2} \otimes \cdots \otimes \mathbf{i}_{k_m}`,
                  num: "（21）",
                },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{S} = S_{l_1 l_2 \cdots l_n}\mathbf{i}_{l_1} \otimes \mathbf{i}_{l_2} \otimes \cdots \otimes \mathbf{i}_{l_n}`,
                  num: "（22）",
                },
                {
                  type: "formula",
                  tex: String.raw`\begin{aligned} \mathbf{T} \otimes \mathbf{S} &= T_{k_1 k_2 \cdots k_m} S_{l_1 l_2 \cdots l_n} \\ &\quad \cdot \mathbf{i}_{k_1} \otimes \mathbf{i}_{k_2} \otimes \cdots \otimes \mathbf{i}_{k_m} \otimes \mathbf{i}_{l_1} \otimes \cdots \otimes \mathbf{i}_{l_n} \end{aligned}`,
                  num: "（23）",
                },
              ],
            },
            {
              heading: "10. 张量间的点积（教材式 1-27）",
              paragraphs: [
                "张量点积会使相邻两个基矢量做内积并发生一次缩并，阶数共降低 2 阶（蓝框为基本运算法则，红框为作业证明公式）。",
              ],
              blocks: [
                {
                  type: "formula",
                  label: "①",
                  box: "blue",
                  tex: String.raw`\mathbf{u} \cdot \mathbf{T} = u_k T_{km}\mathbf{i}_m`,
                  num: "（24）",
                },
                {
                  type: "derivation",
                  title: "推导 ①：矢量左点乘二阶张量",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{u} \cdot \mathbf{T} &= u_k \mathbf{i}_k \cdot T_{mn}(\mathbf{i}_m \otimes \mathbf{i}_n) \\ &= u_k T_{mn}(\mathbf{i}_k \cdot \mathbf{i}_m)\mathbf{i}_n \\ &= u_k T_{mn}\delta_{km}\mathbf{i}_n \\ &= u_k T_{kn}\mathbf{i}_n \end{aligned}`,
                    },
                    { type: "p", text: String.raw`将哑指标 $n$ 改写为 $m$，即得 $\mathbf{u}\cdot\mathbf{T} = u_k T_{km}\mathbf{i}_m$。` },
                  ],
                },
                { type: "p", tone: "note", text: "注：并矢点积的缩并位置决定保留哪个矢量：" },
                {
                  type: "table",
                  headers: ["运算", "结果", "保留哪个矢量"],
                  rows: [
                    [String.raw`$\mathbf{a} \cdot (\mathbf{b} \otimes \mathbf{c})$`, String.raw`$(\mathbf{a} \cdot \mathbf{b})\mathbf{c}$`, String.raw`后面的 $\mathbf{c}$`],
                    [String.raw`$(\mathbf{a} \otimes \mathbf{b}) \cdot \mathbf{c}$`, String.raw`$\mathbf{a}(\mathbf{b} \cdot \mathbf{c})$`, String.raw`前面的 $\mathbf{a}$`],
                    [String.raw`$(\mathbf{a} \otimes \mathbf{b}) : (\mathbf{c} \otimes \mathbf{d})$`, String.raw`$(\mathbf{a} \cdot \mathbf{c})(\mathbf{b} \cdot \mathbf{d})$`, "标量"],
                  ],
                },
                {
                  type: "formula",
                  label: "②",
                  box: "blue",
                  tex: String.raw`\mathbf{T} \cdot \mathbf{S} = T_{kl} S_{ln}\mathbf{i}_k \otimes \mathbf{i}_n`,
                  num: "（25）",
                },
                {
                  type: "derivation",
                  title: "推导 ②：二阶张量与二阶张量点积",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{T} \cdot \mathbf{S} &= T_{kl} S_{mn}(\mathbf{i}_k \otimes \mathbf{i}_l) \cdot (\mathbf{i}_m \otimes \mathbf{i}_n) \\ &= T_{kl} S_{mn}(\mathbf{i}_l \cdot \mathbf{i}_m)(\mathbf{i}_k \otimes \mathbf{i}_n) \\ &= T_{kl} S_{mn}\delta_{lm}(\mathbf{i}_k \otimes \mathbf{i}_n) \\ &= T_{km} S_{mn}(\mathbf{i}_k \otimes \mathbf{i}_n) \end{aligned}`,
                    },
                    { type: "p", text: String.raw`将哑指标 $m$ 改写为 $l$，即得 $\mathbf{T}\cdot\mathbf{S} = T_{kl}S_{ln}\mathbf{i}_k\otimes\mathbf{i}_n$。` },
                  ],
                },
                {
                  type: "formula",
                  label: "③",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{u} \cdot \mathbf{T} \cdot \mathbf{v} = (\mathbf{u} \cdot \mathbf{T}) \cdot \mathbf{v} = \mathbf{u} \cdot (\mathbf{T} \cdot \mathbf{v})`,
                  num: "（26）",
                },
                {
                  type: "derivation",
                  title: "推导 ③：二次型点积结合律",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{u} = u_i\mathbf{i}_i, \quad \mathbf{T} = T_{ij}\mathbf{i}_i \otimes \mathbf{i}_j, \quad \mathbf{v} = v_j\mathbf{i}_j`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{u} \cdot \mathbf{T} = u_i T_{ij}\mathbf{i}_j`,
                      num: "（24）",
                    },
                    {
                      type: "formula",
                      tex: String.raw`(\mathbf{u} \cdot \mathbf{T}) \cdot \mathbf{v} = u_i T_{ij}\mathbf{i}_j \cdot v_k\mathbf{i}_k = u_i T_{ij} v_k \delta_{jk} = u_i T_{ij} v_j`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{T} \cdot \mathbf{v} = T_{ij} v_j\mathbf{i}_i`,
                      num: "（27）",
                    },
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{u} \cdot (\mathbf{T} \cdot \mathbf{v}) = u_k\mathbf{i}_k \cdot T_{ij} v_j\mathbf{i}_i = u_k T_{ij} v_j \delta_{ki} = u_i T_{ij} v_j`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "④",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{u}(\mathbf{v} \cdot \mathbf{w}) = (\mathbf{u} \otimes \mathbf{v}) \cdot \mathbf{w}`,
                  num: "（28）",
                },
                {
                  type: "derivation",
                  title: "推导 ④：并矢与矢量右点积",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} (\mathbf{u} \otimes \mathbf{v}) \cdot \mathbf{w} &= (u_i\mathbf{i}_i \otimes v_j\mathbf{i}_j) \cdot (w_k\mathbf{i}_k) \\ &= u_i v_j w_k \delta_{jk}\mathbf{i}_i \\ &= u_i (v_j w_j)\mathbf{i}_i \\ &= \mathbf{u}(\mathbf{v} \cdot \mathbf{w}) \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "p",
                  tone: "note",
                  text: String.raw`二阶张量与矢量进行点积时，会发生缩并，原来的二阶张量就变成了一阶张量（矢量）：$(\mathbf{a} \otimes \mathbf{b}) \cdot \mathbf{c} = \mathbf{a}(\mathbf{b} \cdot \mathbf{c})$（28）。（PPT 第 3 页式 1-27 印作 $\mathbf{u}\cdot(\mathbf{v}\cdot\mathbf{w})$，其中第一个点号意为标量数乘，Word 讲义规范写作 $\mathbf{u}(\mathbf{v}\cdot\mathbf{w})$。）`,
                },
              ],
            },
            {
              heading: "11. 张量间的叉积（教材式 1-29）",
              paragraphs: [
                "张量间的叉积发生在相邻两个基矢量之间，阶数为两张量阶数之和减 1。以下 ①②（蓝框）为基本展开式，③④⑤（红框）为作业证明恒等式。",
              ],
              blocks: [
                {
                  type: "formula",
                  label: "①",
                  box: "blue",
                  tex: String.raw`\mathbf{T} \times \mathbf{u} = T_{kl} u_m e_{lmn}\mathbf{i}_k \otimes \mathbf{i}_n`,
                  num: "（29）",
                },
                {
                  type: "derivation",
                  title: "推导 ①：二阶张量右叉乘矢量",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{T} \times \mathbf{u} &= T_{mn}\mathbf{i}_m \otimes \mathbf{i}_n \times u_k\mathbf{i}_k \\ &= T_{mn} u_k \mathbf{i}_m \otimes (\mathbf{i}_n \times \mathbf{i}_k) \\ &= T_{mn} u_k \mathbf{i}_m \otimes e_{nkl}\mathbf{i}_l \\ &= T_{mn} u_k e_{nkl}\mathbf{i}_m \otimes \mathbf{i}_l \end{aligned}`,
                    },
                    { type: "p", text: String.raw`将哑指标 $(m,n,k,l)$ 换名为 $(k,l,m,n)$，即得式（29）。` },
                  ],
                },
                {
                  type: "formula",
                  label: "②",
                  box: "blue",
                  tex: String.raw`\mathbf{T} \times \mathbf{S} = T_{kl} S_{mn} e_{lmr}\mathbf{i}_k \otimes \mathbf{i}_r \otimes \mathbf{i}_n`,
                  num: "（30）",
                },
                {
                  type: "derivation",
                  title: "推导 ②：二阶张量与二阶张量叉积",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{T} \times \mathbf{S} &= T_{kl}\mathbf{i}_k \otimes \mathbf{i}_l \times S_{mn}\mathbf{i}_m \otimes \mathbf{i}_n \\ &= T_{kl} S_{mn}\mathbf{i}_k \otimes (\mathbf{i}_l \times \mathbf{i}_m) \otimes \mathbf{i}_n \\ &= T_{kl} S_{mn}\mathbf{i}_k \otimes e_{lmp}\mathbf{i}_p \otimes \mathbf{i}_n \\ &= e_{lmp} T_{kl} S_{mn}\mathbf{i}_k \otimes \mathbf{i}_p \otimes \mathbf{i}_n \end{aligned}`,
                    },
                    { type: "p", text: String.raw`将哑指标 $p$ 记为 $r$，即得式（30）。` },
                  ],
                },
                {
                  type: "formula",
                  label: "③",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{u} \times \mathbf{T} \times \mathbf{v} = (\mathbf{u} \times \mathbf{T}) \times \mathbf{v} = \mathbf{u} \times (\mathbf{T} \times \mathbf{v})`,
                  num: "（31）",
                },
                {
                  type: "derivation",
                  title: "推导 ③：矢量与二阶张量双重叉积结合律",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} (\mathbf{u} \times \mathbf{T}) \times \mathbf{v} &= \left[(u_i\mathbf{i}_i) \times (T_{jk}\mathbf{i}_j \otimes \mathbf{i}_k)\right] \times (v_l\mathbf{i}_l) \\ &= \left[u_i T_{jk}(\mathbf{i}_i \times \mathbf{i}_j) \otimes \mathbf{i}_k\right] \times (v_l\mathbf{i}_l) \\ &= u_i T_{jk} v_l (\mathbf{i}_i \times \mathbf{i}_j) \otimes (\mathbf{i}_k \times \mathbf{i}_l) \\ &= u_i T_{jk} v_l \varepsilon_{ijm}\varepsilon_{kln}\mathbf{i}_m \otimes \mathbf{i}_n \end{aligned}`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{u} \times (\mathbf{T} \times \mathbf{v}) &= (u_i\mathbf{i}_i) \times \left[(T_{jk}\mathbf{i}_j \otimes \mathbf{i}_k) \times (v_l\mathbf{i}_l)\right] \\ &= (u_i\mathbf{i}_i) \times \left[T_{jk} v_l \mathbf{i}_j \otimes (\mathbf{i}_k \times \mathbf{i}_l)\right] \\ &= u_i T_{jk} v_l (\mathbf{i}_i \times \mathbf{i}_j) \otimes (\mathbf{i}_k \times \mathbf{i}_l) \\ &= u_i T_{jk} v_l \varepsilon_{ijm}\varepsilon_{kln}\mathbf{i}_m \otimes \mathbf{i}_n \end{aligned}`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\therefore (\mathbf{u} \times \mathbf{T}) \times \mathbf{v} = \mathbf{u} \times (\mathbf{T} \times \mathbf{v})`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "④",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{u} \times (\mathbf{v} \times \mathbf{T}) = \mathbf{v} \otimes (\mathbf{u} \cdot \mathbf{T}) - (\mathbf{u} \cdot \mathbf{v})\mathbf{T}`,
                  num: "（32）",
                },
                {
                  type: "derivation",
                  title: "推导 ④：张量形式的三重叉积展开",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{u} \times (\mathbf{v} \times \mathbf{T}) &= (u_i\mathbf{i}_i) \times \left[(v_j\mathbf{i}_j) \times (T_{kl}\mathbf{i}_k \otimes \mathbf{i}_l)\right] \\ &= u_i v_j T_{kl}\left[\mathbf{i}_i \times (\mathbf{i}_j \times \mathbf{i}_k)\right] \otimes \mathbf{i}_l \\ &= u_i v_j T_{kl}(\delta_{ik}\mathbf{i}_j - \delta_{ij}\mathbf{i}_k) \otimes \mathbf{i}_l \\ &= u_i v_j T_{kl}\delta_{ik}\mathbf{i}_j \otimes \mathbf{i}_l - u_i v_j T_{kl}\delta_{ij}\mathbf{i}_k \otimes \mathbf{i}_l \\ &= u_k v_j T_{kl}\mathbf{i}_j \otimes \mathbf{i}_l - u_i v_i T_{kl}\mathbf{i}_k \otimes \mathbf{i}_l \\ &= v_j\mathbf{i}_j \otimes (u_k T_{kl}\mathbf{i}_l) - (u_i v_i) T_{kl}\mathbf{i}_k \otimes \mathbf{i}_l \\ &= \mathbf{v} \otimes (\mathbf{u} \cdot \mathbf{T}) - (\mathbf{u} \cdot \mathbf{v})\mathbf{T} \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "⑤",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`(\mathbf{u} \times \mathbf{v}) \cdot \mathbf{T} = \mathbf{u} \cdot (\mathbf{v} \times \mathbf{T}) = -\mathbf{v} \cdot (\mathbf{u} \times \mathbf{T})`,
                  num: "（33）",
                },
                {
                  type: "derivation",
                  title: "推导 ⑤：矢量与张量混合积轮换关系",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} (\mathbf{u} \times \mathbf{v}) \cdot \mathbf{T} &= (\varepsilon_{kij} u_i v_j \mathbf{i}_k) \cdot (T_{lm}\mathbf{i}_l \otimes \mathbf{i}_m) \\ &= \varepsilon_{kij} u_i v_j T_{lm}\left[\mathbf{i}_k \cdot (\mathbf{i}_l \otimes \mathbf{i}_m)\right] \\ &= \varepsilon_{kij} u_i v_j T_{lm}(\mathbf{i}_k \cdot \mathbf{i}_l)\mathbf{i}_m \\ &= \varepsilon_{kij} u_i v_j T_{lm}\delta_{kl}\mathbf{i}_m \\ &= \varepsilon_{kij} u_i v_j T_{km}\mathbf{i}_m \end{aligned}`,
                    },
                    { type: "p", text: "记作：" },
                    {
                      type: "formula",
                      tex: String.raw`A = \varepsilon_{kij} u_i v_j T_{km}\mathbf{i}_m`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{u} \cdot (\mathbf{v} \times \mathbf{T}) &= (u_p\mathbf{i}_p) \cdot \left[\varepsilon_{ijk} v_j T_{kl}(\mathbf{i}_i \otimes \mathbf{i}_l)\right] \\ &= u_p \varepsilon_{ijk} v_j T_{kl}\left[\mathbf{i}_p \cdot (\mathbf{i}_i \otimes \mathbf{i}_l)\right] \\ &= u_p \varepsilon_{ijk} v_j T_{kl}(\mathbf{i}_p \cdot \mathbf{i}_i)\mathbf{i}_l \\ &= u_p \varepsilon_{ijk} v_j T_{kl}\delta_{pi}\mathbf{i}_l \\ &= \varepsilon_{ijk} u_i v_j T_{kl}\mathbf{i}_l \\ &= \varepsilon_{kij} u_i v_j T_{km}\mathbf{i}_m \end{aligned}`,
                    },
                    { type: "p", text: "记作：" },
                    {
                      type: "formula",
                      tex: String.raw`A = \varepsilon_{kij} u_i v_j T_{km}\mathbf{i}_m`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{v} \cdot (\mathbf{u} \times \mathbf{T}) &= (v_p\mathbf{i}_p) \cdot \left[\varepsilon_{ijk} u_j T_{kl}(\mathbf{i}_i \otimes \mathbf{i}_l)\right] \\ &= v_p \varepsilon_{ijk} u_j T_{kl}(\mathbf{i}_p \cdot \mathbf{i}_i)\mathbf{i}_l \\ &= v_p \varepsilon_{ijk} u_j T_{kl}\delta_{pi}\mathbf{i}_l \\ &= v_i \varepsilon_{ijk} u_j T_{kl}\mathbf{i}_l \\ &= v_j \varepsilon_{jik} u_i T_{kl}\mathbf{i}_l \\ &= -\varepsilon_{ijk} u_i v_j T_{kl}\mathbf{i}_l \\ &= -\varepsilon_{kij} u_i v_j T_{km}\mathbf{i}_m \end{aligned}`,
                    },
                    { type: "p", text: "记作：" },
                    {
                      type: "formula",
                      tex: String.raw`-A = -\varepsilon_{kij} u_i v_j T_{km}\mathbf{i}_m`,
                    },
                    { type: "p", text: String.raw`由此即证 $(\mathbf{u}\times\mathbf{v})\cdot\mathbf{T} = \mathbf{u}\cdot(\mathbf{v}\times\mathbf{T}) = -\mathbf{v}\cdot(\mathbf{u}\times\mathbf{T})$。` },
                  ],
                },
              ],
            },
            {
              heading: "补充（§1-4-4）：坐标变换",
              paragraphs: [
                String.raw`研究同一矢量 $\mathbf{x} = x_k\mathbf{i}_k = \bar{x}_k\bar{\mathbf{i}}_k$ 在旧直角坐标系 $Ox_1x_2x_3$ 与旋转后的新直角坐标系 $O\bar{x}_1\bar{x}_2\bar{x}_3$ 之间的转换关系（对应 Word 讲义 §1-4-4 及课程 2 PPT 第 6 页）。`,
              ],
              blocks: [
                {
                  type: "figure",
                  src: "./assets/s1-4-coordinate-transform.png",
                  width: 396,
                  height: 465,
                  alt: "图 1-2 坐标变换，展示旧坐标系 x1, x2, x3（基矢 i1, i2, i3）与新坐标系 x̄1, x̄2, x̄3（基矢 ī1, ī2, ī3）以及同一矢量 x 的两种分解",
                  caption: "图 1-2 坐标变换（Word 讲义 §1-4-4 / PPT 课程 2 第 6 页）。",
                },
                { type: "subhead", text: "1. 新旧坐标轴夹角的方向余弦" },
                { type: "p", text: "这里的方向余弦就是两个单位基向量之间夹角的余弦。" },
                {
                  type: "formula",
                  tex: String.raw`Q_{kl} = \bar{\mathbf{i}}_k \cdot \mathbf{i}_l = \mathbf{i}_l \cdot \bar{\mathbf{i}}_k`,
                },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{Q} = Q_{kl}\bar{\mathbf{i}}_k \otimes \mathbf{i}_l`,
                },
                {
                  type: "formula",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\bar{\mathbf{i}}_k = Q_{kl}\mathbf{i}_l`,
                },
                {
                  type: "derivation",
                  title: "推导：新基矢用旧基矢展开",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\bar{\mathbf{i}}_k = (\bar{\mathbf{i}}_k \cdot \mathbf{i}_l)\mathbf{i}_l = Q_{kl}\mathbf{i}_l`,
                    },
                  ],
                },
                {
                  type: "formula",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{i}_k = Q_{lk}\bar{\mathbf{i}}_l`,
                },
                {
                  type: "derivation",
                  title: "推导：旧基矢用新基矢展开",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{i}_k = (\mathbf{i}_k \cdot \bar{\mathbf{i}}_l)\bar{\mathbf{i}}_l = Q_{lk}\bar{\mathbf{i}}_l`,
                    },
                  ],
                },
                {
                  type: "p",
                  tone: "note",
                  text: String.raw`注：$Q_{kl}$ 中变化后（字母上面带横杆）的坐标轴指标写在前面，如 $k$ 就是变化后的坐标轴 $\bar{\mathbf{i}}_k$，$l$ 是原坐标轴 $\mathbf{i}_l$。`,
                },
                { type: "subhead", text: "2. 特性（张量表示与矩阵表示）" },
                {
                  type: "formula",
                  label: "①",
                  box: "blue",
                  tex: String.raw`Q_{km} Q_{lm} = \delta_{kl}`,
                },
                {
                  type: "derivation",
                  title: "推导 ①：行正交关系",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \delta_{kl} &= \bar{\mathbf{i}}_k \cdot \bar{\mathbf{i}}_l \\ &= (Q_{km}\mathbf{i}_m) \cdot (Q_{ln}\mathbf{i}_n) \\ &= Q_{km} Q_{ln}(\mathbf{i}_m \cdot \mathbf{i}_n) \\ &= Q_{km} Q_{ln}\delta_{mn} \\ &= Q_{km} Q_{lm} \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "②",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`Q_{km} Q_{kl} = \delta_{lm}`,
                },
                {
                  type: "derivation",
                  title: "推导 ②：列正交关系（PPT 记作 $Q_{kl}Q_{km} = \\delta_{lm}$）",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \delta_{lm} &= \mathbf{i}_l \cdot \mathbf{i}_m \\ &= (Q_{kl}\bar{\mathbf{i}}_k) \cdot (Q_{nm}\bar{\mathbf{i}}_n) \\ &= Q_{kl} Q_{nm}(\bar{\mathbf{i}}_k \cdot \bar{\mathbf{i}}_n) \\ &= Q_{kl} Q_{nm}\delta_{kn} \\ &= Q_{kl} Q_{km} \end{aligned}`,
                    },
                  ],
                },
                { type: "p", text: "矩阵表示：" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{Q} \cdot \mathbf{Q}^{\mathrm{T}} = \mathbf{Q}^{\mathrm{T}} \cdot \mathbf{Q} = \mathbf{I}`,
                },
                {
                  type: "derivation",
                  tone: "alt",
                  title: "注：矩阵乘积与正交性对照（Word 橙色补充）",
                  open: true,
                  steps: [
                    { type: "p", tone: "note", text: String.raw`矩阵 $A$ 乘矩阵 $B$，第 $k$ 行、第 $l$ 列的元素为：` },
                    {
                      type: "formula",
                      tex: String.raw`(AB)_{kl} = \sum_m A_{km} B_{ml}`,
                    },
                    { type: "p", tone: "note", text: String.raw`现在令 $A$ 为 $\mathbf{Q}$，$B$ 为 $\mathbf{Q}$ 的转置：` },
                    {
                      type: "formula",
                      tex: String.raw`(\mathbf{Q}\mathbf{Q}^{\mathrm{T}})_{kl} = \sum_m Q_{km}(Q^{\mathrm{T}})_{ml}`,
                    },
                    { type: "p", tone: "note", text: "而转置矩阵有一个性质：" },
                    {
                      type: "formula",
                      tex: String.raw`(Q^{\mathrm{T}})_{ml} = Q_{lm}`,
                    },
                    { type: "p", tone: "note", text: "因此：" },
                    {
                      type: "formula",
                      tex: String.raw`(\mathbf{Q}\mathbf{Q}^{\mathrm{T}})_{kl} = \sum_m Q_{km} Q_{lm} = \delta_{kl}`,
                    },
                  ],
                },
              ],
            },
          ],
          question: String.raw`设三维空间中有不共线的单位矢量 $\mathbf{u}, \mathbf{v}, \mathbf{w}$，试问 $(\mathbf{u}\otimes\mathbf{v})\cdot\mathbf{w}$ 与 $\mathbf{u}\cdot(\mathbf{v}\otimes\mathbf{w})$ 是否总是相等？一般二阶张量 $\mathbf{T}$ 与矢量 $\mathbf{u}$ 的点积 $\mathbf{u}\cdot\mathbf{T}$ 与 $\mathbf{T}\cdot\mathbf{u}$ 又在什么条件下相等？`,
          answer: String.raw`一般不相等。$(\mathbf{u}\otimes\mathbf{v})\cdot\mathbf{w} = \mathbf{u}(\mathbf{v}\cdot\mathbf{w})$ 沿 $\mathbf{u}$ 方向，而 $\mathbf{u}\cdot(\mathbf{v}\otimes\mathbf{w}) = (\mathbf{u}\cdot\mathbf{v})\mathbf{w}$ 沿 $\mathbf{w}$ 方向；由于 $\mathbf{u}$ 与 $\mathbf{w}$ 不共线，二者仅在 $\mathbf{v}\cdot\mathbf{w}=0$ 且 $\mathbf{u}\cdot\mathbf{v}=0$ 时同时为零矢量。同理，由 $(\mathbf{u}\cdot\mathbf{T})_m = u_k T_{km}$、$(\mathbf{T}\cdot\mathbf{u})_m = T_{mk} u_k$ 可知，只有当 $\mathbf{T}$ 为对称张量（$T_{km}=T_{mk}$）或 $\mathbf{u}$ 恰好属于 $\mathbf{T}-\mathbf{T}^{\mathrm{T}}$ 的零空间时，才有 $\mathbf{u}\cdot\mathbf{T} = \mathbf{T}\cdot\mathbf{u}$。`,
          source: "依据颜志淼《连续介质力学》课程 1（2026 年 9 月 23 日）第 14 页、课程 2（2026 年 9 月 30 日）第 2–3、6 页与《课堂》Word 讲义 §1-4、§1-4-4 整理。配图取自 Word 讲义原图，课堂自测为补充。",
        },
      ],
    },
    {
      title: "第二章 直角坐标系中的变形与运动",
      lessons: [
        {
          id: "s2-1",
          code: "S2-1",
          title: "物体的构形和坐标系，运动和变形的描述方法",
          level: 1,
          description: "建立连续介质的构形与运动概念，为后续在 Lagrange（物质）坐标系和 Euler（空间）坐标系中定量描述变形与运动打下基础。",
          video: "",
          notes: [
            {
              heading: "物体构形与运动（Word 第 14 页 / PPT 课程 2 第 4 页）",
              paragraphs: [
                "**物体构形：**物体在空间占据一定的区域，构成{r:空间的几何形状}。",
                "**运动：**物体的空间位置随{r:时间}的变化，物体运动时，{r:构形发生变化}。",
              ],
              blocks: [
                {
                  type: "figure",
                  src: "./assets/s2-1-configuration-taihedian.png",
                  width: 392,
                  height: 230,
                  alt: "紫禁城太和殿正主面图，用于类比物体在空间所占据的几何形状（构形）",
                  caption: "以紫禁城太和殿正主面图直观理解「物体构形」——物体在空间所占据的几何形状（PowerPoint 课程 2 第 4 页）。",
                },
                {
                  type: "figure",
                  src: "./assets/s2-1-motion-dog.png",
                  width: 429,
                  height: 242,
                  alt: "伸展的小狗简笔画，用于示意物体空间位置随时间变化且构形随之改变",
                  caption: "以伸展过程示意「运动」——物体空间位置随时间变化且构形随之改变（PowerPoint 课程 2 第 4 页）。",
                },
              ],
            },
            {
              heading: "本节学习路径",
              paragraphs: [
                "围绕「物体构形随时间变化」这一核心，§2-1 分两步展开定量描述：",
              ],
              blocks: [
                {
                  type: "list",
                  ordered: true,
                  items: [
                    String.raw`**§2-1-1 Lagrange 与 Euler 坐标系：**区分初始构形、现时构形与中间构形，建立 L/E 坐标系及两点转移张量 $\boldsymbol{\delta}$。`,
                    "**§2-1-2 运动和变形的描述：**分别在 L 法与 E 法下写出物理量的物质导数（含局部变化率与对流项）。",
                  ],
                },
              ],
            },
          ],
          question: "某刚体在三维空间中发生纯平移与纯转动（无内部变形），从连续介质力学的角度来看，它是否发生了「运动」？它的「构形」有没有变化？",
          answer: "发生了运动，且空间构形（即物体在空间中所占据的位置与朝向区域）发生了变化；但物体内部各质点之间的相对距离和局部形状保持不变（属于无应变的刚体运动）。更一般的变形体运动则同时改变物体的空间位置、朝向与局部几何形状。",
          source: "依据颜志淼《连续介质力学》课程 2（2026 年 9 月 30 日）第 4 页与《课堂》Word 讲义第二章 §2-1（第 14 页）整理；配图取自 PowerPoint，自测为补充。",
        },
        {
          id: "s2-1-1",
          code: "S2-1-1",
          title: "Lagrange 与 Euler 坐标系",
          level: 2,
          description: String.raw`区分初始构形 $B$、现时构形 $b$ 与中间构形，掌握 Lagrange（物质）坐标系与 Euler（空间）坐标系的表示方法，并推导连接两套直角坐标系的两点转移张量 $\boldsymbol{\delta}$ 及其正交规律。`,
          video: "",
          notes: [
            {
              heading: "三类构形与 L / E 坐标系定义（Word 第 14 页 / PPT 课程 2 第 5 页）",
              paragraphs: [
                "为了定量追踪同一物质点在不同时刻的空间位置，需要同时引入固结于初始构形的物质坐标系与固结于空间的空间坐标系。",
              ],
              blocks: [
                {
                  type: "legend",
                  items: [
                    { color: "red", text: "红框：作业 / 重点证明结论" },
                    { color: "blue", text: "蓝框：核心表达式" },
                    { color: "orange", text: "红字重点：关键转换结论" },
                  ],
                },
                {
                  type: "figure",
                  src: "./assets/s2-1-1-l-e-coords.png",
                  width: 813,
                  height: 514,
                  alt: "图 2-1 L 和 E 坐标系，展示初始构形 B（原点 O，基矢 I_I, I_II, I_III，质点 X）与现时构形 b（原点 o，基矢 i_1, i_2, i_3，质点 x），偏移矢量 d 与位移矢量 u",
                  caption: "图 2-1 L 和 E 坐标系（Word 讲义第 14 页 / PPT 课程 2 第 5、7 页）。",
                },
                { type: "subhead", text: "构形分类与字母约定" },
                {
                  type: "list",
                  ordered: true,
                  items: [
                    String.raw`**初始构形 $B$：**物体即将开始但尚未运动的时刻 $t_0$；**大写字母**：$B,\ \mathbf{X},\ U_K,\ E_{KL}$（讲义记作 $B,\ X,\ U_K,\ E_{kl}$）。`,
                    String.raw`**现时构形 $b$：**瞬时的物体空间图形 $t$；**小写字母**：$b,\ \mathbf{x},\ u_k$。`,
                    "**中间构形：**初始构形和现时构形之间的任一构形。",
                  ],
                },
                { type: "subhead", text: "Lagrange 坐标系（物质坐标系），简写 L 坐标系" },
                { type: "p", text: String.raw`与初始构形固结在一起，用物质坐标 $X_K$ 标识质点：` },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{x} = \mathbf{x}(\mathbf{X}, t) \quad \text{或} \quad x_k = x_k(X_K, t)`,
                },
                { type: "subhead", text: "Euler 坐标系（空间坐标系），简写 E 坐标系" },
                { type: "p", text: String.raw`与空间固结在一起，用空间坐标 $x_k$ 观察流场（流体力学常用）：` },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{X} = \mathbf{X}(\mathbf{x}, t) \quad \text{或} \quad X_K = X_K(x_k, t)`,
                },
              ],
            },
            {
              heading: "1. 基矢关系（Word 第 15 页 / PPT 课程 2 第 7 页）",
              paragraphs: [
                "参考构形（L 坐标系）的基矢 $\\mathbf{I}_K$ 与当前构形（E 坐标系）的基矢 $\\mathbf{i}_k$ 各自构成三维右手正交归一基：",
              ],
              blocks: [
                {
                  type: "formula",
                  tex: String.raw`\begin{aligned} \mathbf{I}_K \cdot \mathbf{I}_L &= \delta_{KL} \\ \mathbf{i}_k \cdot \mathbf{i}_l &= \delta_{kl} \end{aligned}`,
                },
                {
                  type: "figure",
                  src: "./assets/s2-1-1-basis-orthogonality.png",
                  width: 770,
                  height: 323,
                  alt: "参考构形 I_K·I_L 与当前构形 i_k·i_l 的单位矩阵热力图",
                  caption: String.raw`参考构形 $\mathbf{I}_K \cdot \mathbf{I}_L$ 与当前构形 $\mathbf{i}_k \cdot \mathbf{i}_l$ 的正交归一矩阵示意（Word 讲义第 15 页）。`,
                },
              ],
            },
            {
              heading: "2. 转移张量（坐标轴夹角的方向余弦）",
              paragraphs: [
                "连接参考构形与当前构形两套不同直角坐标系的桥梁，是两套单位基矢量之间夹角的方向余弦：",
              ],
              blocks: [
                {
                  type: "formula",
                  tex: String.raw`\hat{\delta}_{kK} = \mathbf{i}_k \cdot \mathbf{I}_K = \mathbf{I}_K \cdot \mathbf{i}_k = \hat{\delta}_{Kk}`,
                },
                {
                  type: "p",
                  tone: "note",
                  text: String.raw`注：Word 讲义在定义处记作 $\hat{\delta}_{kK}$ 以区别于同一坐标系内的 Kronecker 符号 $\delta_{kl}$，PPT 与后续推导中常简记为 $\delta_{kK}$。`,
                },
                {
                  type: "widget",
                  name: "shifter-3d",
                  title: "交互实验 ①：3D 双坐标系与转移张量实时矩阵",
                  subtitle: String.raw`拖动滑块旋转当前坐标系 $\mathbf{i}_k$，悬停或点击右侧热力图单元格，即可在 3D 空间中实时高亮夹角 $\theta_{kK}$ 与方向余弦投影 $\delta_{kK}$。`,
                  staticFigures: [
                    {
                      src: "./assets/s2-1-1-two-bases-3d.png",
                      width: 745,
                      height: 653,
                      alt: "三维坐标系中参考基矢量 I_K（蓝色）与当前基矢量 i_k（红色）的两组正交归一基矢量图",
                      caption: String.raw`参考基矢量 $\mathbf{I}_K$（蓝）与当前基矢量 $\mathbf{i}_k$（红）两组正交归一基矢量三维示意（Word 讲义第 15 页）。`,
                    },
                    {
                      src: "./assets/s2-1-1-direction-cosine-heatmaps.png",
                      width: 1114,
                      height: 521,
                      alt: "方向余弦矩阵数值与两组坐标轴之间的夹角（度）对照热力图",
                      caption: "方向余弦矩阵与两组坐标轴之间的夹角（度）热力图（Word 讲义第 15 页）。",
                    },
                    {
                      src: "./assets/s2-1-1-direction-cosines-3d.png",
                      width: 1000,
                      height: 650,
                      alt: "参考坐标轴 I_K（蓝）与当前坐标轴 i_k（红）在三维空间中的夹角与方向余弦示意",
                      caption: "两组坐标系之间的方向余弦三维示意（Word 讲义第 15 页）。",
                    },
                  ],
                },
              ],
            },
            {
              heading: "3. 坐标变换（Word 第 16 页 / PPT 课程 2 第 7 页）",
              paragraphs: [
                "将转移张量写成两套基矢量的并矢展开形式，即可直接实现基矢量之间的正交投影展开：",
              ],
              blocks: [
                {
                  type: "formula",
                  box: "blue",
                  tex: String.raw`\boldsymbol{\delta} = \hat{\delta}_{kK}\,\mathbf{i}_k \otimes \mathbf{I}_K`,
                },
                {
                  type: "p",
                  text: "当 L 坐标系与 E 坐标系各自作坐标旋转变换时（PPT 课程 2 第 7 页）：",
                },
                {
                  type: "formula",
                  tex: String.raw`\bar{\delta}_{kK} = q_{kl} Q_{KL}\delta_{lL}, \qquad \bar{\boldsymbol{\delta}} = \mathbf{q}\boldsymbol{\delta}\mathbf{Q}^{\mathrm{T}}`,
                },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{i}_k = \delta_{kK}\mathbf{I}_K`,
                },
                {
                  type: "formula",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{I}_K = \delta_{kK}\mathbf{i}_k`,
                },
                {
                  type: "derivation",
                  title: "推导过程：基矢量展开与转移张量表达式",
                  open: true,
                  steps: [
                    { type: "p", text: String.raw`已知：$\delta_{kK} = \mathbf{i}_k \cdot \mathbf{I}_K$，$\mathbf{I}_K \cdot \mathbf{I}_L = \delta_{KL}$。` },
                    {
                      type: "p",
                      text: String.raw`由于当前构形的基矢量构成一组正交归一基，因此任意矢量都可以用这组基矢量展开。对于参考构形的基矢量 $\mathbf{I}_K$，有：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{I}_K = (\mathbf{I}_K \cdot \mathbf{i}_k)\mathbf{i}_k = (\mathbf{i}_k \cdot \mathbf{I}_K)\mathbf{i}_k = \delta_{kK}\mathbf{i}_k`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \boldsymbol{\delta} &= \mathbf{I}_K \otimes \mathbf{I}_K = \left[(\mathbf{I}_K \cdot \mathbf{i}_k)\mathbf{i}_k\right] \otimes \mathbf{I}_K \\ &= (\mathbf{I}_K \cdot \mathbf{i}_k)(\mathbf{i}_k \otimes \mathbf{I}_K) = \delta_{kK}\mathbf{i}_k \otimes \mathbf{I}_K \end{aligned}`,
                    },
                  ],
                },
              ],
            },
            {
              heading: String.raw`4. $\mathbf{u}$ 两坐标系表达方式（Word 第 16–17 页 / PPT 课程 2 第 7 页）`,
              paragraphs: [
                String.raw`同一矢量 $\mathbf{u}$ 是客观存在的几何量，在当前构形基底与参考构形基底下具有不同的分量表示：`,
              ],
              blocks: [
                {
                  type: "formula",
                  box: "blue",
                  badge: "作业",
                  tex: String.raw`\mathbf{u} = u_k\mathbf{i}_k = U_K\mathbf{I}_K`,
                },
                {
                  type: "derivation",
                  title: "推导：用基矢变换联系两套坐标分量",
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\mathbf{u} = u_k\mathbf{i}_k = u_k\delta_{kK}\mathbf{I}_K \implies U_K = \delta_{kK} u_k`,
                    },
                    {
                      type: "p",
                      text: String.raw`同理，将 $\mathbf{I}_K = \delta_{kK}\mathbf{i}_k$ 代入 $\mathbf{u} = U_K\mathbf{I}_K$，得 $u_k = \delta_{kK} U_K$。`,
                    },
                  ],
                },
                { type: "p", text: "写成张量 / 矩阵形式的关系：" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{u} = \boldsymbol{\delta}\mathbf{U}`,
                },
                {
                  type: "p",
                  text: "{rb:（转移张量实现两坐标系量转换）}",
                },
                {
                  type: "formula",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathbf{U} = \boldsymbol{\delta}^{\mathrm{T}}\mathbf{u}`,
                },
                {
                  type: "derivation",
                  title: String.raw`推导：由 $\mathbf{u} = \boldsymbol{\delta}\mathbf{U}$ 推证 $\mathbf{U} = \boldsymbol{\delta}^{\mathrm{T}}\mathbf{u}$（PPT「展开讲一下」）`,
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathbf{u} &= \boldsymbol{\delta}\mathbf{U} \\ \Rightarrow\ \boldsymbol{\delta}^{\mathrm{T}}\mathbf{u} &= \boldsymbol{\delta}^{\mathrm{T}}\boldsymbol{\delta}\mathbf{U} = \mathbf{I}\mathbf{U} = \mathbf{U} \\ \Rightarrow\ \mathbf{U} &= \boldsymbol{\delta}^{\mathrm{T}}\mathbf{u} \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "widget",
                  name: "vector-decomp-3d",
                  title: "交互实验 ②：同一矢量 u 的双坐标系分解与基矢投影",
                  subtitle: String.raw`切换「只看基矢 $\mathbf{I}_1/\mathbf{I}_2/\mathbf{I}_3$」或开启「自动旋转坐标系」，直观看到：物理矢量 $\mathbf{u}$ 在空间中纹丝不动，只有它在两套坐标轴上的分量在随 $\boldsymbol{\delta}$ 变换。`,
                  staticFigures: [
                    {
                      src: "./assets/s2-1-1-vector-decomposition.png",
                      width: 1200,
                      height: 600,
                      alt: "同一个矢量 u 在参考构形 B（U_K I_K）与当前构形 b（u_i i_i）两套坐标系中的分量分解对比图",
                      caption: String.raw`同一个矢量 $\mathbf{u}$ 在参考构形 $B$（$U_K\mathbf{I}_K$）与当前构形 $b$（$u_i\mathbf{i}_i$）两套坐标系中的分解（Word 讲义第 16 页）。`,
                    },
                    {
                      src: "./assets/s2-1-1-shifter-basis-decomp.png",
                      width: 1350,
                      height: 900,
                      alt: "转移张量将参考基矢量 I_1, I_2, I_3 在当前基底 i_1, i_2, i_3 中分解的四联三维图",
                      caption: String.raw`转移张量：方向余弦及参考基矢 $\mathbf{I}_1, \mathbf{I}_2, \mathbf{I}_3$ 在当前基底中的分解（Word 讲义第 17 页）。`,
                    },
                  ],
                },
              ],
            },
            {
              heading: "5. 转移张量服从规律（Word 第 17 页 / PPT 课程 2 第 7 页）",
              paragraphs: [
                "转移张量满足正交缩并律：分别对大写指标 $K$ 或小写指标 $k$ 缩并后，退化为各自坐标系内的 Kronecker $\\delta$ 符号。",
              ],
              blocks: [
                {
                  type: "formula",
                  label: "①",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\delta_{lK}\delta_{kK} = \delta_{lk}`,
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ①：对大写指标 $K$ 缩并`,
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \delta_{lK}\delta_{kK} &= (\mathbf{i}_l \cdot \mathbf{I}_K)(\mathbf{i}_k \cdot \mathbf{I}_K) \\ &= \mathbf{i}_l \cdot (\mathbf{I}_K \otimes \mathbf{I}_K) \cdot \mathbf{i}_k \\ &= \mathbf{i}_l \cdot \mathbf{I} \cdot \mathbf{i}_k \\ &= \mathbf{i}_l \cdot \mathbf{i}_k = \delta_{lk} \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "②",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\delta_{kL}\delta_{kK} = \delta_{LK}`,
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ②：对小写指标 $k$ 缩并`,
                  open: true,
                  steps: [
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \delta_{kL}\delta_{kK} &= (\mathbf{i}_k \cdot \mathbf{I}_L)(\mathbf{i}_k \cdot \mathbf{I}_K) \\ &= \mathbf{I}_L \cdot (\mathbf{i}_k \otimes \mathbf{i}_k) \cdot \mathbf{I}_K \\ &= \mathbf{I}_L \cdot \mathbf{I} \cdot \mathbf{I}_K \\ &= \mathbf{I}_L \cdot \mathbf{I}_K = \delta_{LK} \end{aligned}`,
                    },
                  ],
                },
              ],
            },
          ],
          question: String.raw`两点转移张量 $\delta_{kK}$ 与同一坐标系内的 Kronecker 符号 $\delta_{kl}$（或 $\delta_{KL}$）有什么本质区别？在什么情况下 $\delta_{kK}$ 的矩阵恰好等于单位矩阵 $\mathbf{I}$？`,
          answer: String.raw`$\delta_{kl}$ 和 $\delta_{KL}$ 度量同一套正交归一基内部基矢的点积，取值只能是 $1$ 或 $0$（单位矩阵）；而 $\delta_{kK} = \mathbf{i}_k \cdot \mathbf{I}_K$ 连接现时与初始两套不同的直角坐标系，是一般正交矩阵（元素为两套坐标轴夹角的方向余弦，可取 $[-1, 1]$ 之间的实数，如讲义图中的 $0.770, -0.401$ 等）。只有当两套坐标系的坐标轴方向完全重合（$\mathbf{i}_k = \mathbf{I}_K$，$k=K=1,2,3$）时，$\delta_{kK}$ 才退化为单位矩阵（即两坐标系重合、只保留坐标原点平移时）。`,
          source: "依据颜志淼《连续介质力学》课程 2（2026 年 9 月 30 日）第 5、7 页与新版《课堂》Word 讲义 §2-1-1（第 14–17 页）整理；配图取自 Word 讲义原图及三维数值可视化图，课堂自测为补充。",
        },
        {
          id: "s2-1-2",
          code: "S2-1-2",
          title: "运动和变形的描述",
          level: 2,
          description: String.raw`对照 Lagrange（L 法）与 Euler（E 法）下物理量随时间的变化率，推导包含局部变化率与对流项的物质导数公式 $\frac{\mathrm{D}\varphi}{\mathrm{D}t} = \frac{\partial\varphi}{\partial t} + v_k\frac{\partial\varphi}{\partial x_k}$，并结合岩石单轴压缩裂纹损伤图景、73 秒配套动画与二维交互实验室完成数值对账。`,
          duration: "1:13",
          poster: "./assets/s2-1-2-poster.jpg",
          video: "./videos/s2-1-2.mp4",
          notes: [
            {
              heading: "1. L 法与 E 法：时间变化率的两种描述方式（Word 第 18–19 页）",
              paragraphs: [
                String.raw`连续介质内的物理量 $\varphi$（如温度、密度、应力分量或损伤度）在不同观察基准下具有不同的自变量与时间求导规则。如图 2-1 所示，L 法固结于参考构形并用物质坐标 $\mathbf{X}$ 追踪质点，E 法固结于空间并用现时空间坐标 $\mathbf{x}$ 观测瞬时场分布。`,
              ],
              blocks: [
                {
                  type: "legend",
                  items: [
                    { color: "blue", text: "蓝框：核心表达式（L 法 / E 法导数）" },
                    { color: "orange", text: "橙字与方框：讲义原批注与关键标签概念" },
                  ],
                },
                {
                  type: "figure",
                  src: "./assets/s2-1-1-l-e-coords.png",
                  width: 813,
                  height: 514,
                  alt: "图 2-1 L 和 E 坐标系对照图",
                  caption: String.raw`图 2-1 L 坐标系与 E 坐标系（Word 讲义 §2-1-2 第 18 页沿用）：$\mathbf{X}$ 为参考构形物质坐标，$\mathbf{x}$ 为现时构形空间坐标。`,
                },
                { type: "subhead", text: "（1）L 法（Lagrange 物质描述）" },
                {
                  type: "p",
                  text: String.raw`物理量直接写作物质坐标 $\mathbf{X}$ 与时间 $t$ 的函数 $\varphi = \varphi(\mathbf{X}, t)$（讲义在时间导数处亦简写为 $\dot{\varphi}(\mathbf{X}, t)$）：`,
                },
                {
                  type: "formula",
                  box: "blue",
                  tex: String.raw`\begin{aligned} \dot{\varphi}(\mathbf{X}, t) = \frac{\mathrm{d}\varphi(\mathbf{X}, t)}{\mathrm{d}t} &= \frac{\partial\varphi(\mathbf{X}, t)}{\partial t} + \frac{\partial\varphi(\mathbf{X}, t)}{\partial X_K}\frac{\mathrm{d}X_K}{\mathrm{d}t} \\ &= \frac{\partial\varphi(\mathbf{X}, t)}{\partial t}, \qquad \left(\text{其中 }\frac{\mathrm{d}X_K}{\mathrm{d}t} = 0\right) \end{aligned}`,
                },
                {
                  type: "p",
                  tone: "note",
                  text: "{o:L 法跟踪特定质点，其 }{box:物质坐标标签}{o: }$\\mathbf{X}${o: 是质点在参考构形中的永久编号，不随时间改变（}$\\frac{\\mathrm{d}X_K}{\\mathrm{d}t} = 0${o:）；因此对时间求全导数就等于直接对 }$t${o: 求偏导数，不出现额外对流项。}",
                },
                { type: "subhead", text: "（2）E 法（Euler 空间描述）与物质导数" },
                {
                  type: "p",
                  text: String.raw`物理量写作现时空间坐标 $\mathbf{x}$ 与时间 $t$ 的函数 $\varphi = \varphi(\mathbf{x}, t)$。若追踪某时刻正在经过空间点 $\mathbf{x} = \mathbf{x}(\mathbf{X}, t)$ 的同一质点求时间全导数，必须对 $\mathbf{x}(\mathbf{X}, t)$ 使用链式求导法则：`,
                },
                {
                  type: "formula",
                  box: "blue",
                  tex: String.raw`\begin{aligned} \dot{\varphi}(\mathbf{x}, t) = \frac{\mathrm{d}\varphi(\mathbf{x}, t)}{\mathrm{d}t} &= \frac{\partial\varphi(\mathbf{x}, t)}{\partial t} + \frac{\partial\varphi(\mathbf{x}, t)}{\partial x_k}\frac{\mathrm{d}x_k(\mathbf{X}, t)}{\mathrm{d}t} \\ &= \varphi_{,t}(\mathbf{x}, t) + \varphi_{,k}(\mathbf{x}, t)\,v_k(\mathbf{x}, t) \end{aligned}`,
                },
                {
                  type: "p",
                  text: String.raw`其中现时速度场满足欧拉—拉格朗日对应关系 $v_k(x_l, t) = v_k(X_L, t)$；逗号下标 $\varphi_{,t} \equiv \frac{\partial\varphi}{\partial t}$、$\varphi_{,k} \equiv \frac{\partial\varphi}{\partial x_k}$ 分别表示对时间和现时空间坐标的偏导数。`,
                },
                {
                  type: "derivation",
                  tone: "alt",
                  title: String.raw`讲义橙字批注与岩石单轴压缩算例详解（Word 第 18–19 页，链式推导与物理图景）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`{o:Euler 法}{bb:以固定的空间位置为观察基准，描述连续介质内部物理量随空间位置和时间的变化}{o:。与盯住固定颗粒的 L 法不同，它更像固定在实验台某一空间点上的传感器。}`,
                    },
                    {
                      type: "p",
                      text: "{o:**岩石单轴压缩物理图景：**在岩石单轴压缩试验中，设岩石内部标量物理量场为 }$\\varphi(\\mathbf{x}, t)${o:，关注某一特定岩石颗粒 $A$，它在时刻 $t$ 的空间位置记为 }$\\mathbf{x} = \\mathbf{x}_A(t)${o:，该颗粒随时间亲历的物理量就是 }$\\varphi_A(t) = \\varphi(\\mathbf{x}_A(t), t)${o:。}",
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \frac{\mathrm{d}\varphi_A}{\mathrm{d}t} &= \frac{\partial\varphi}{\partial t} + \frac{\partial\varphi}{\partial x_k}\frac{\mathrm{d}x_{A,k}}{\mathrm{d}t}, \qquad \frac{\mathrm{d}x_{A,k}}{\mathrm{d}t} = v_k \\ \Rightarrow\ \frac{\mathrm{D}\varphi}{\mathrm{D}t} &= \frac{\partial\varphi}{\partial t} + v_k\frac{\partial\varphi}{\partial x_k} = \frac{\partial\varphi}{\partial t} + \mathbf{v}\cdot\nabla\varphi \end{aligned}`,
                    },
                    {
                      type: "list",
                      ordered: false,
                      items: [
                        "**{o:局部变化率 }$\\frac{\\partial\\varphi}{\\partial t}${o:：}**{o:假想介质突然“冻结不动”，固定空间点 }$\\mathbf{x}${o: 自身随时间演化带来的变化率（如试样整体加载升级导致的均质损伤增加）。}",
                        "**{o:对流项（运动引起的变化项）}$v_k\\frac{\\partial\\varphi}{\\partial x_k} = \\mathbf{v}\\cdot\\nabla\\varphi${o:：}**{o:即便空间场本身稳态不变，质点以速度 }$\\mathbf{v}${o: 穿过空间梯度 }$\\nabla\\varphi${o: 时，自身经历的物理量仍会变化。}",
                      ],
                    },
                    {
                      type: "p",
                      text: "{o:**裂纹尖端非均匀损伤演化：**在岩石裂纹尖端附近，损伤分布呈现强烈非均匀性（存在显著 }$\\nabla\\varphi${o:）。岩石颗粒既处于整体持续加压中（}$\\frac{\\partial\\varphi}{\\partial t} \\neq 0${o:），又随着压缩和横向扩展迁移穿过损伤梯度区（}$v_k\\frac{\\partial\\varphi}{\\partial x_k} \\neq 0${o:），故总变化率必须由两项叠加。}",
                    },
                    {
                      type: "p",
                      text: "{o:**为何工程中广泛采用 E 法？**L 法直接跟踪“颗粒”，物理解释最直接，但在大变形或流动问题中持续追踪海量质点轨迹极其困难；实际实验测点与数值网格常固定在空间中，利用物质导数 }$\\frac{\\mathrm{D}}{\\mathrm{D}t}${o: 即可从固定的空间观测场反推出真实微元的演化率。}",
                    },
                  ],
                },
              ],
            },
            {
              heading: "2. L 法与 E 法时间变化率对照",
              paragraphs: [
                "下表对比了同一物质导数在两种描述视角下的数学结构与工程侧重：",
              ],
              blocks: [
                {
                  type: "table",
                  caption: "表 2-1  Lagrange 法与 Euler 法物理量时间变化率对比",
                  headers: ["比较维度", "Lagrange 法（L 法）", "Euler 法（E 法）"],
                  rows: [
                    ["观察基准", "固定于参考构形中的同一质点", "固定于现时空间坐标系中的空间点"],
                    ["独立自变量", String.raw`物质坐标 $\mathbf{X}$ 与时间 $t$`, String.raw`空间坐标 $\mathbf{x}$ 与时间 $t$`],
                    ["位置与时间关系", String.raw`$\frac{\mathrm{d}X_K}{\mathrm{d}t} \equiv 0$`, String.raw`$\frac{\mathrm{d}x_k}{\mathrm{d}t} = v_k(\mathbf{x}, t)$`],
                    ["物质导数表达", String.raw`$\frac{\mathrm{D}\varphi}{\mathrm{D}t} = \frac{\partial\varphi(\mathbf{X},t)}{\partial t}$`, String.raw`$\frac{\mathrm{D}\varphi}{\mathrm{D}t} = \frac{\partial\varphi}{\partial t} + v_k\frac{\partial\varphi}{\partial x_k}$`],
                    ["物理内涵", "直接记录物质微元的全程历史", "局部非定常变化与对流迁移两项耦合"],
                  ],
                },
              ],
            },
            {
              heading: "3. 物质导数二维互动实验室与视频算例对账",
              paragraphs: [
                String.raw`上方 73 秒配套动画展示了两种描述视角以及一个可解析手算的二维岩石损伤场算例；下方交互实验室把**裂纹尖端非均匀场**、**动画数值算例（$0.150 + 0.110 = 0.260$）**、**纯对流稳态场**与**对流相消零变化**做成可拖拽探针的实时验证工具。`,
              ],
              blocks: [
                {
                  type: "widget",
                  name: "material-derivative-lab",
                  title: "交互实验：L 视角 vs E 视角与物质导数三项实时拆解",
                  subtitle: String.raw`在左侧标量场中点击或拖动蓝色固定测点 $P_0$，观察橙色质点 $A(t)$ 沿变形路径穿越 $P_0$ 时的时间历程曲线交汇，以及右下方链式法则与数值全导数对账。`,
                },
              ],
            },
          ],
          question: String.raw`在岩石裂纹尖端非均匀损伤场中，若某固定传感器（E 法）测得局部损伤随时间增长率 $\frac{\partial\varphi}{\partial t} > 0$，请问随材料一起运动的某一颗粒 $A$ 的物质导数 $\frac{\mathrm{D}\varphi}{\mathrm{D}t}$ 是否一定大于 $0$？请结合对流项 $v_k\frac{\partial\varphi}{\partial x_k}$ 给出反例或极端情景。`,
          answer: String.raw`不一定。物质导数 $\frac{\mathrm{D}\varphi}{\mathrm{D}t} = \frac{\partial\varphi}{\partial t} + \mathbf{v}\cdot\nabla\varphi$ 是局部变化率与对流项的代数和。虽然 $\frac{\partial\varphi}{\partial t} > 0$，但若质点速度 $\mathbf{v}$ 指向损伤梯度 $\nabla\varphi$ 减小的方向（夹角大于 $90^\circ$，即离开高损伤核心向低损伤区移动），则对流项 $\mathbf{v}\cdot\nabla\varphi < 0$；当 $|\mathbf{v}\cdot\nabla\varphi| = \frac{\partial\varphi}{\partial t}$ 时 $\frac{\mathrm{D}\varphi}{\mathrm{D}t} = 0$（交互实验室「对流相消零变化」预设），甚至 $|\mathbf{v}\cdot\nabla\varphi| > \frac{\partial\varphi}{\partial t}$ 时可出现 $\frac{\mathrm{D}\varphi}{\mathrm{D}t} < 0$。`,
          source: "依据新版《课堂》Word 讲义 §2-1-2（第 18–19 页）及配套 Manim 动画（MaterialDerivativeScene）整理；二维交互实验室与自测为补充。",
        },
        {
          id: "s2-2",
          code: "S2-2",
          title: "变形梯度、变形张量和应变张量",
          level: 1,
          description: "从物体运动的位置、方向与形状改变出发，厘清纯变形几何刻画的物理核心，并引入连续介质力学的三大描述工具：变形梯度、变形张量与应变张量。",
          video: "",
          notes: [
            {
              heading: "1. 物体的运动与形状改变（PPT 课程 3 第 2 页 / Word 第 19 页）",
              paragraphs: [
                "连续介质运动过程中同时包含刚体平移、刚体转动与材料微元的真实形状改变；将纯变形从整体刚体运动中剥离出来，是本节建立变形梯度与应变张量的出发点。",
              ],
              blocks: [
                {
                  type: "legend",
                  items: [
                    { color: "red", text: "红字 / 红字加粗：PPT 原件核心概念强调" },
                  ],
                },
                {
                  type: "list",
                  ordered: false,
                  items: [
                    "**物体运动：**{r:位置}，{r:方向}，{rb:形状}改变。",
                    "**形状变化：**微单元体的畸变，微小线元大小和方向的变化，质点间距离变化。",
                    "**连续介质力学描述方式：**{rb:变形梯度}，{rb:变形张量}和{rb:应变张量}。",
                  ],
                },
                {
                  type: "figure",
                  src: "./assets/s2-2-stretch-dog.gif",
                  width: 600,
                  height: 338,
                  alt: "物体拉伸与变形直观示意动图",
                  caption: "拉伸变形直观示意（取自 2026-10-14 课程 PPT 第 2 页）。",
                },
                {
                  type: "figure",
                  src: "./assets/s2-2-1-body-deformation.png",
                  width: 1100,
                  height: 568,
                  alt: "图 2-3 物体的变形，展示初始构形与现时构形的位置矢量、位移矢量及微线元变化",
                  caption: String.raw`图 2-3  物体的变形（Word 讲义第 19 页 / PPT 第 2 页）：微线元从 $\mathrm{d}\mathbf{X}$ 变为 $\mathrm{d}\mathbf{x}$。`,
                },
              ],
            },
            {
              heading: "2. 本节后续知识脉络",
              paragraphs: [
                "围绕上述三个描述工具，第二章第 2 节按如下四个子节逐步展开：",
              ],
              blocks: [
                {
                  type: "list",
                  ordered: true,
                  items: [
                    String.raw`**§2-2-1 变形几何：**建立初始构形微线元 $\mathrm{d}\mathbf{X}$ 与现时构形微线元 $\mathrm{d}\mathbf{x}$ 的闭合关系，并在两套坐标系下推导位移及其微分的张量表达式（式 2-13）。`,
                    String.raw`**§2-2-2 变形梯度：**定义物质变形梯度 $\mathbf{F} = \frac{\partial\mathbf{x}}{\partial\mathbf{X}}$（$\mathrm{d}\mathbf{x} = \mathbf{F}\,\mathrm{d}\mathbf{X}$）与空间变形梯度 $\mathbf{F}^{-1}$。`,
                    String.raw`**§2-2-3 变形张量：**利用 $\mathrm{d}l^2$ 与 $\mathrm{d}L^2$ 消去刚体转动，定义右 Cauchy-Green 变形张量 $\mathbf{C} = \mathbf{F}^{\mathrm{T}}\cdot\mathbf{F}$ 与左 Cauchy-Green 变形张量 $\mathbf{B}$。`,
                    String.raw`**§2-2-4 应变张量：**使无变形时张量严格归零，构造 Green-Lagrange 应变张量 $\mathbf{E}$ 与 Euler-Almansi 应变张量 $\boldsymbol{\varepsilon}$。`,
                  ],
                },
              ],
            },
          ],
          question: "如何从「微小线元」的变化上区分刚体转动与材料真实形状改变？连续介质力学用哪三类核心张量来定量描述它们？",
          answer: "刚体平动不改变任何微线元 dX 的长度与方向；纯刚体转动改变微线元的空间指向，但严格保持所有微线元长度及夹角不变；只有当微单元体发生畸变、微线元长度或质点间距离发生改变时才产生真实变形。连续介质力学依次用变形梯度（包含伸长与转动）、变形张量（剥离转动保留纯变形度）和应变张量（无变形时为零）定量刻画。",
          source: "依据颜志淼《连续介质力学》课程 3（2026 年 10 月 14 日）第 2 页与新版《课堂》Word 讲义 §2-2（第 19 页）整理；配图取自 PPT 与 Word 原件。",
        },
        {
          id: "s2-2-1",
          code: "S2-2-1",
          title: "变形几何",
          level: 2,
          description: String.raw`依据图 2-3 建立初始构形微线元 $\mathrm{d}\mathbf{X}$ 与现时构形微线元 $\mathrm{d}\mathbf{x}$ 的几何闭合方程，借助两套坐标系的转移张量 $\delta_{kK}$ 完整推导位移分量的张量表达式（式 2-13）及其微分消去原点偏移的性质，并配备可拖拽交互实验室。`,
          duration: "1:02",
          poster: "./assets/s2-2-1-poster.jpg",
          video: "./videos/s2-2-1.mp4",
          notes: [
            {
              heading: "1. 初始构形、现时构形与重要几何关系（Word 第 19 页 / PPT 第 3 页）",
              paragraphs: [
                "研究物体内部微单元的变形，必须在初始构形与现时构形中分别选取邻近质点对构成微线元，并用位移矢量及其微分衔接两幅几何图形。",
              ],
              blocks: [
                {
                  type: "legend",
                  items: [
                    { color: "blue", text: "蓝框：核心表达式" },
                    { color: "red", text: "红框：作业 / 重点推导结论" },
                    { color: "orange", text: "橙字：讲义批注与符号说明" },
                  ],
                },
                {
                  type: "figure",
                  src: "./assets/s2-2-1-body-deformation.png",
                  width: 1100,
                  height: 568,
                  alt: "图 2-3 物体的变形，标出 O, o, X, X', dX, x, x', dx, d, u, u+du",
                  caption: String.raw`图 2-3  物体的变形（Word 讲义第 19 页 / PPT 第 3 页）。`,
                },
                { type: "subhead", text: "1. 初始构形与 2. 现时构形" },
                {
                  type: "list",
                  ordered: true,
                  items: [
                    String.raw`**初始构形 $B$：**坐标原点 $O$，邻近质点 $\mathbf{X}$ 和 $\mathbf{X}'$，微线元 $\mathrm{d}\mathbf{X} = \mathbf{X}' - \mathbf{X}$。`,
                    String.raw`**现时构形 $b$：**坐标原点 $o$，对应质点 $\mathbf{x}$ 和 $\mathbf{x}'$，微线元 $\mathrm{d}\mathbf{x} = \mathbf{x}' - \mathbf{x}$。`,
                  ],
                },
                { type: "subhead", text: "3. 重要几何关系（u 为位移，d 为原点间固定偏移矢量）" },
                {
                  type: "formula",
                  tex: String.raw`\begin{aligned} \mathbf{x} &= \mathbf{X} + \mathbf{u} - \mathbf{d} \\ \mathrm{d}\mathbf{x} &= \mathrm{d}\mathbf{X} + \mathrm{d}\mathbf{u} \end{aligned}`,
                },
                {
                  type: "p",
                  tone: "note",
                  text: "{o:由于 }$\\mathbf{d}${o: 是固定矢量，不随位置或时间变化，因此：}$\\mathrm{d}\\mathbf{d} = \\mathbf{0}${o:。这里的粗体矢量 }$\\mathbf{d}${o: 表示两个坐标原点 }$O${o: 和 }$o${o: 之间的固定位置偏移量，它不是岩石内部物质点的位移，因此在当前坐标设置下不随时间变化。}",
                },
              ],
            },
            {
              heading: "2. 位移 u 的张量表示方式（式 (2-13) 四式完整推导，Word 第 21–22 页）",
              paragraphs: [
                String.raw`已知矢量关系 $\mathbf{x} = \mathbf{X} + \mathbf{u} - \mathbf{d}$ 与 $\mathrm{d}\mathbf{x} = \mathrm{d}\mathbf{X} + \mathrm{d}\mathbf{u}$，利用上节两点转移张量 $\delta_{kK} = \mathbf{i}_k \cdot \mathbf{I}_K$ 分别向现时基矢 $\mathbf{i}_k$ 和初始基矢 $\mathbf{I}_K$ 投影，可得四组分量关系：`,
              ],
              blocks: [
                {
                  type: "formula",
                  label: "①",
                  box: "blue",
                  tex: String.raw`u_k = \mathbf{u} \cdot \mathbf{i}_k = x_k - X_L \delta_{kL} + d_k`,
                  num: "(2-13a)",
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ①：向现时基矢 $\mathbf{i}_k$ 投影得到 $u_k$（Word 第 21 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`对已知矢量式 $\mathbf{x} = \mathbf{X} + \mathbf{u} - \mathbf{d}$ 两边点乘现时基矢 $\mathbf{i}_k$（利用哑指标 $K$ 可改写为 $L$）：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} x_k = \mathbf{x}\cdot\mathbf{i}_k &= (\mathbf{X} + \mathbf{u} - \mathbf{d})\cdot\mathbf{i}_k \\ &= \mathbf{X}\cdot\mathbf{i}_k + \mathbf{u}\cdot\mathbf{i}_k - \mathbf{d}\cdot\mathbf{i}_k \\ &= X_K (\mathbf{I}_K \cdot \mathbf{i}_k) + u_m (\mathbf{i}_m \cdot \mathbf{i}_k) - d_p (\mathbf{i}_p \cdot \mathbf{i}_k) \\ &= X_K \delta_{kK} + u_m \delta_{mk} - d_p \delta_{pk} \\ &= X_K \delta_{kK} + u_k - d_k \\ \Rightarrow\ u_k &= x_k - X_K \delta_{kK} + d_k = x_k - X_L \delta_{kL} + d_k \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "②",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathrm{d}u_k = \mathrm{d}x_k - \delta_{kL}\mathrm{d}X_L`,
                  num: "(2-13b)",
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ②：对 $u_k$ 取微分消去常原点偏移 $d_k$（Word 第 21 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`因参考系与现时系坐标轴方向在求空间微分时保持常夹角（$\mathrm{d}\delta_{kK} = 0$），且固定原点偏移满足 $\mathrm{d}d_k = 0$：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \mathrm{d}u_k &= \mathrm{d}\left(x_k - X_K \delta_{kK} + d_k\right) \\ &= \mathrm{d}x_k - \delta_{kK}\mathrm{d}X_K + \mathrm{d}d_k \\ &= \mathrm{d}x_k - \delta_{kL}\mathrm{d}X_L \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "③",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`U_K = \mathbf{u}\cdot\mathbf{I}_K = x_k \delta_{kK} - X_K + D_K`,
                  num: "(2-13c)",
                },
                {
                  type: "list",
                  ordered: false,
                  items: [
                    "**$\\mathbf{u}$：**{o:完整的位移矢量。}",
                    "**$\\mathbf{I}_K$：**{o:初始构形中第 $K$ 个方向的单位基矢。}",
                    "**$U_K$：**{o:位移矢量在第 $K$ 个方向上的分量（即 }$U_K = \\mathbf{u}\\cdot\\mathbf{I}_K${o:）。}",
                  ],
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ③：向初始基矢 $\mathbf{I}_K$ 投影得到 $U_K$（Word 第 21 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`将位置闭环 $\mathbf{u} = \mathbf{x} - \mathbf{X} + \mathbf{d}$ 直接与参考基矢 $\mathbf{I}_K$ 点乘，并把 $\mathbf{x}, \mathbf{X}, \mathbf{d}$ 各自展开在自身坐标系基矢上：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} U_K = \mathbf{u}\cdot\mathbf{I}_K &= (\mathbf{x} - \mathbf{X} + \mathbf{d})\cdot\mathbf{I}_K \\ &= \left(x_k \mathbf{i}_k - X_L \mathbf{I}_L + D_L \mathbf{I}_L\right)\cdot\mathbf{I}_K \\ &= x_k(\mathbf{i}_k\cdot\mathbf{I}_K) - X_L(\mathbf{I}_L\cdot\mathbf{I}_K) + D_L(\mathbf{I}_L\cdot\mathbf{I}_K) \\ &= x_k \delta_{kK} - X_L \delta_{LK} + D_L \delta_{LK} \\ &= x_k \delta_{kK} - X_K + D_K \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "④",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`\mathrm{d}U_K = \delta_{kK}\mathrm{d}x_k - \mathrm{d}X_K`,
                  num: "(2-13d)",
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ④：由 $x_k\delta_{kK}$ 与微分导出 $\mathrm{d}U_K$（Word 第 22 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`讲义第 22 页从 $x_k\delta_{kK} = \mathbf{x}\cdot\mathbf{I}_K$ 出发另证 $U_K$ 并紧接着取全微分（因 $\mathrm{d}D_K = 0$）：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} x_k \delta_{kK} &= \mathbf{x}\cdot\mathbf{I}_K = (\mathbf{X} + \mathbf{u} - \mathbf{d})\cdot\mathbf{I}_K \\ &= X_L \mathbf{I}_L\cdot\mathbf{I}_K + U_M \mathbf{I}_M\cdot\mathbf{I}_K - D_P \mathbf{I}_P\cdot\mathbf{I}_K \\ &= X_L \delta_{LK} + U_M \delta_{MK} - D_P \delta_{PK} = X_K + U_K - D_K \\ \Rightarrow\ U_K &= x_k \delta_{kK} - X_K + D_K \\ \Rightarrow\ \mathrm{d}U_K &= \delta_{kK}\mathrm{d}x_k - \mathrm{d}X_K \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "table",
                  caption: "表 2-2  位移及其微分的双坐标系张量表示对照（式 2-13 汇总）",
                  headers: ["分量所在基", "位移分量表达式", "微位移差分表达式", "原点偏移影响"],
                  rows: [
                    [
                      String.raw`现时基 $\mathbf{i}_k$`,
                      String.raw`$u_k = x_k - X_L \delta_{kL} + d_k$`,
                      String.raw`$\mathrm{d}u_k = \mathrm{d}x_k - \delta_{kL}\mathrm{d}X_L$`,
                      String.raw`$d_k = \mathbf{d}\cdot\mathbf{i}_k$；微分时 $\mathrm{d}d_k = 0$ 消去`,
                    ],
                    [
                      String.raw`参考基 $\mathbf{I}_K$`,
                      String.raw`$U_K = x_k \delta_{kK} - X_K + D_K$`,
                      String.raw`$\mathrm{d}U_K = \delta_{kK}\mathrm{d}x_k - \mathrm{d}X_K$`,
                      String.raw`$D_K = \mathbf{d}\cdot\mathbf{I}_K$；微分时 $\mathrm{d}D_K = 0$ 消去`,
                    ],
                  ],
                },
              ],
            },
            {
              heading: "3. 二维变形几何交互实验室（实时验证式 2-13）",
              paragraphs: [
                String.raw`拖动图中质点 $X$、$X'$、$x'$ 或现时原点 $o$，或切换下方 4 组实验预设，实时观察蓝框 $u_k$ 与红框 $\mathrm{d}u_k, U_K, \mathrm{d}U_K$ 如何在任意坐标旋转 $\theta$ 与原点平移 $\mathbf{d}$ 下保持矢量等价与模长客观性。`,
              ],
              blocks: [
                {
                  type: "widget",
                  name: "deformation-geom-lab",
                  title: "交互实验：图 2-3 构形几何与式 (2-13) 四式实时对账",
                  subtitle: String.raw`切换「纯刚体平动」「移动原点 o 对比」「两系重合简化」，亲眼验证为什么 $\mathbf{d}$ 保留在 $u_k, U_K$ 中却从 $\mathrm{d}u_k, \mathrm{d}U_K$ 里彻底消失。`,
                },
              ],
            },
          ],
          question: String.raw`在一般大变形问题中，为什么在表示单点位移分量 $u_k$ 和 $U_K$ 时必须保留坐标原点偏移量 $d_k$（或 $D_K$）以及两点转移张量 $\delta_{kK}$，而在微位移表达式 $\mathrm{d}u_k$ 与 $\mathrm{d}U_K$ 中原点偏移量却彻底消失了？`,
          answer: String.raw`单点位移 $\mathbf{u}$ 连接参考点与现时点，当参考坐标原点 $O$ 与现时坐标原点 $o$ 相距固定矢量 $\mathbf{d}$ 时，位置矢量差必须补回原点间距 $\mathbf{d}$，否则把「选坐标原点的平移」混成了「物体位移」；而微位移 $\mathrm{d}\mathbf{u} = (\mathbf{u} + \mathrm{d}\mathbf{u}) - \mathbf{u} = \mathrm{d}\mathbf{x} - \mathrm{d}\mathbf{X}$ 刻画同一物质微线元两端点的相对位移差，取微分时常矢量 $\mathbf{d}$ 的导数为零（$\mathrm{d}\mathbf{d}=\mathbf{0}$），因此从 $\mathrm{d}u_k$ 与 $\mathrm{d}U_K$ 中自动消去。由于两套直角坐标系还可能存在夹角 $\theta$，跨基矢分量相加减必须用 $\delta_{kK}$ 先投影到同一组基矢上，仅当两坐标系方向与原点均重合（$\boldsymbol{\delta}=\mathbf{I},\ \mathbf{d}=\mathbf{0}$）时才退化为 $u_k = x_k - X_k$。`,
          source: "依据颜志淼《连续介质力学》课程 3（2026 年 10 月 14 日）第 3 页与新版《课堂》Word 讲义 §2-2-1（第 19–22 页）整理；二维交互实验室与自测为补充。",
        },
        {
          id: "s2-2-2",
          code: "S2-2-2",
          title: "变形梯度",
          level: 2,
          description: String.raw`由运动方程一阶线性展开引入物质变形梯度张量 $\mathbf{F} = \mathrm{Grad}\,\mathbf{x}$ 与微线元映射 $\mathrm{d}\mathbf{x} = \mathbf{F}\,\mathrm{d}\mathbf{X}$，推导 $\mathbf{F}$ 与空间变形梯度 $\mathbf{F}^{-1}$ 的位移梯度表达及 Levi-Civita 代数余子式求逆公式，最后证明两点张量的正交坐标变换律 $\bar{\mathbf{F}} = \mathbf{q}\mathbf{F}\mathbf{Q}^{\mathrm{T}}$。`,
          video: "",
          notes: [
            {
              heading: "1. 定义、变形量与物质变形梯度张量 F（Word 第 22 页 / PPT 第 4 页）",
              paragraphs: [
                String.raw`在图 2-3 中追踪同一物质微线元 $\mathrm{d}\mathbf{X} = \mathbf{X}' - \mathbf{X}$ 在时刻 $t$ 的变形演化：设参考点坐标映射为公式 (2-1) 所示的 Lagrange 运动方程，则邻近点 $\mathbf{X} + \mathrm{d}\mathbf{X}$ 经一阶泰勒展开后决定微线元的线性变换规律。`,
              ],
              blocks: [
                {
                  type: "legend",
                  items: [
                    { color: "blue", text: "蓝框：核心表达式与坐标变换" },
                    { color: "red", text: "红框：核心定义与作业推导结论" },
                    { color: "orange", text: "红字 / 橙字：讲义重点提问与符号勘误说明" },
                  ],
                },
                {
                  type: "figure",
                  src: "./assets/s2-2-1-body-deformation.png",
                  width: 1100,
                  height: 568,
                  alt: "图 2-3 物体的变形，展示初始微线元 dX 到现时微线元 dx 的线性切映射",
                  caption: String.raw`图 2-3  物体的变形（Word 讲义第 22 页 / PPT 第 4 页沿用）：物质变形梯度 $\mathbf{F}$ 把微线元 $\mathrm{d}\mathbf{X}$ 线性映成 $\mathrm{d}\mathbf{x}$。`,
                },
                { type: "subhead", text: "1. 定义（{r:公式 2-1}）与 2. 变形量" },
                {
                  type: "p",
                  text: String.raw`坐标原点 $O$ 下邻近质点 $\mathbf{X}$ 与 $\mathbf{X}' = \mathbf{X} + \mathrm{d}\mathbf{X}$ 的现时坐标分别为：`,
                },
                {
                  type: "formula",
                  tex: String.raw`\begin{aligned} x_k &= x_k(X_K, t), \qquad x'_k = x_k + \mathrm{d}x_k = x_k(X_K + \mathrm{d}X_K, t) \\ \mathrm{d}x_k &= x_k(X_K + \mathrm{d}X_K, t) - x_k(X_K, t) = {x_{k,K}}\,\mathrm{d}X_K \end{aligned}`,
                },
                { type: "subhead", text: "3. 物质变形梯度张量 F 与 4. 微线元关系" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{F} = \frac{\partial\mathbf{x}}{\partial\mathbf{X}} = \mathrm{Grad}\,\mathbf{x} = F_{kK}\,\mathbf{i}_k \otimes \mathbf{I}_K`,
                },
                {
                  type: "formula",
                  box: "red",
                  tex: String.raw`F_{kK} = x_{k,K} \equiv \frac{\partial x_k}{\partial X_K}`,
                },
                {
                  type: "formula",
                  box: "red",
                  tex: String.raw`\mathrm{d}\mathbf{x} = \left(\frac{\partial\mathbf{x}}{\partial\mathbf{X}}\right)\cdot\mathrm{d}\mathbf{X} = \mathbf{F}\,\mathrm{d}\mathbf{X}`,
                },
                {
                  type: "p",
                  tone: "note",
                  text: "{o:物体变形前，一小段材料有多长、朝哪个方向；变形后，它变成了多长、朝哪个方向？——这正是两点张量 }$\\mathbf{F}${o: 作为微线元切映射算子的全部几何含义。}",
                },
              ],
            },
            {
              heading: "2. 物质变形梯度 F 的位移梯度与代数余子式表达（Word 第 22–24 页 / PPT 第 4–5 页）",
              paragraphs: [
                String.raw`利用上节已知微位移关系 $\mathrm{d}u_k = \mathrm{d}x_k - \delta_{kL}\mathrm{d}X_L$，可以把 $F_{kK} = x_{k,K}$ 写成现时位移梯度 $u_{k,K}$、参考位移梯度 $U_{M,K}$，或用空间变形梯度行列式 $J$ 与 Levi-Civita 符号表达：`,
              ],
              blocks: [
                {
                  type: "formula",
                  label: "①",
                  box: "blue",
                  tex: String.raw`F_{kK} = x_{k,K} = \delta_{kK} + u_{k,K}`,
                },
                {
                  type: "formula",
                  label: "②",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`F_{kK} = \delta_{kK} + U_{M,K}\delta_{kM}`,
                },
                {
                  type: "p",
                  tone: "note",
                  text: "{o:勘误注记：教材局部印刷及 PPT 第 5 页曾将上式末项误印为 }$\\delta_{kK}${o:（导致自由指标 }$K${o: 重复三次），按 PPT 第 4 页修正贴与 Word 第 23 页严格推导，求和指标应为 }$\\delta_{kM}${o:。}",
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ①②：由 $\mathrm{d}u_k = \mathrm{d}x_k - \delta_{kL}\mathrm{d}X_L$ 推证 $F_{kK}$ 的位移梯度形式（Word 第 23 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`第一步对 $\mathrm{d}x_k = \mathrm{d}u_k + \delta_{kL}\mathrm{d}X_L$ 两边对 $X_K$ 求偏导（并利用 $\frac{\partial X_L}{\partial X_K} = \delta_{LK}$ 与 $\delta_{kL}\delta_{LK} = \delta_{kK}$）：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} F_{kK} = x_{k,K} &= \frac{\mathrm{d}x_k}{\mathrm{d}X_K} = \frac{\mathrm{d}u_k + \delta_{kL}\mathrm{d}X_L}{\mathrm{d}X_K} \\ &= \frac{\mathrm{d}u_k}{\mathrm{d}X_K} + \delta_{kL}\frac{\mathrm{d}X_L}{\mathrm{d}X_K} = u_{k,K} + \delta_{kL}\delta_{LK} = \delta_{kK} + u_{k,K} \end{aligned}`,
                    },
                    {
                      type: "p",
                      text: String.raw`第二步将 $u_k = \mathbf{u}\cdot\mathbf{i}_k = (U_M\mathbf{I}_M)\cdot\mathbf{i}_k = U_M\delta_{kM}$ 对 $X_K$ 求偏导（直角系转移张量 $\frac{\partial\delta_{kM}}{\partial X_K} = 0$）：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} u_{k,K} &= \frac{\partial (U_M \delta_{kM})}{\partial X_K} = \frac{\partial U_M}{\partial X_K}\delta_{kM} + U_M \frac{\partial\delta_{kM}}{\partial X_K} = U_{M,K}\delta_{kM} \\ \Rightarrow\ F_{kK} &= x_{k,K} = \delta_{kK} + u_{k,K} = \delta_{kK} + U_{M,K}\delta_{kM} \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "formula",
                  label: "③",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`F_{kK} = \frac{1}{J}\left(X_{K,k}\text{ 的代数余子式}\right) = \frac{1}{2J}e_{klm}e_{KLM}X_{L,l}X_{M,m}`,
                },
                {
                  type: "derivation",
                  title: String.raw`推导 ③：用伴随矩阵与 Levi-Civita 置换符号证明 $F_{kK} = \frac{1}{2J}e_{klm}e_{KLM}X_{L,l}X_{M,m}$（Word 第 23–24 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`设逆映射矩阵 $\mathbf{A} = (X_{K,k})$ 的行列式 $J = \det\mathbf{A} = \det(X_{K,k}) \neq 0$（注意此处的 $J = \det\mathbf{F}^{-1}$，而后面记号 $j = \det\mathbf{F} = \det(x_{k,K}) = 1/J$），需证明 $(\mathbf{A}^{-1})_{kK} = \frac{1}{J}C_{Kk} = \frac{1}{2J}e_{klm}e_{KLM}X_{L,l}X_{M,m}$。`,
                    },
                    {
                      type: "p",
                      text: String.raw`先以代数余子式 $C_{11}$ 为例对照检验：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} C_{11} = (-1)^{1+1}\begin{vmatrix} X_{2,2} & X_{2,3} \\ X_{3,2} & X_{3,3} \end{vmatrix} &= X_{2,2}X_{3,3} - X_{2,3}X_{3,2} \\ e_{1lm}e_{1LM}X_{L,l}X_{M,m} &= 2X_{2,2}X_{3,3} - 2X_{2,3}X_{3,2} = 2C_{11} \\ \Rightarrow\ C_{11} &= \frac{1}{2}e_{1lm}e_{1LM}X_{L,l}X_{M,m} \end{aligned}`,
                    },
                    {
                      type: "p",
                      text: String.raw`一般地，三维矩阵行列式可用两个 Levi-Civita 符号写成 $J = \frac{1}{6}e_{ABC}e_{abc}X_{A,a}X_{B,b}X_{C,c}$（之所以出现 $\frac{1}{6}$，是因为三阶行列式展开共 $6$ 个排列项，而两组置换符号的独立全缩并会把每一项重复累加 $3! = 6$ 次）。对 $J$ 关于矩阵元 $X_{K,k}$ 求偏导即得代数余子式 $C_{Kk}$：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} C_{Kk} = \frac{\partial J}{\partial X_{K,k}} &= \frac{1}{6}\left(e_{KLM}e_{klm}X_{L,l}X_{M,m} + e_{LKM}e_{lkm}X_{L,l}X_{M,m} + e_{LMK}e_{lmk}X_{L,l}X_{M,m}\right) \\ &= \frac{3}{6}e_{KLM}e_{klm}X_{L,l}X_{M,m} = \frac{1}{2}e_{klm}e_{KLM}X_{L,l}X_{M,m} \end{aligned}`,
                    },
                    {
                      type: "p",
                      text: String.raw`最后代入伴随矩阵求逆公式 $F_{kK} = (\mathbf{A}^{-1})_{kK} = \frac{C_{Kk}}{J}$，即证得 $\frac{1}{2J}e_{klm}e_{KLM}X_{L,l}X_{M,m}$。`,
                    },
                  ],
                },
              ],
            },
            {
              heading: "3. 空间变形梯度 F⁻¹ 与坐标变换律（Word 第 24–26 页 / PPT 第 5 页）",
              paragraphs: [
                String.raw`由逆运动 $\mathbf{X} = \mathbf{X}(\mathbf{x}, t)$ 定义空间变形梯度 $\mathbf{F}^{-1} = \frac{\partial\mathbf{X}}{\partial\mathbf{x}} = \mathrm{grad}\,\mathbf{X}$，它把现时微线元映回初始微线元 $\mathrm{d}\mathbf{X} = \mathbf{F}^{-1}\,\mathrm{d}\mathbf{x}$，并与 $\mathbf{F}$ 构成互逆两点张量：`,
              ],
              blocks: [
                { type: "subhead", text: "5. 空间变形梯度 F⁻¹" },
                {
                  type: "formula",
                  tex: String.raw`\mathbf{F}^{-1} = X_{K,k}\,\mathbf{I}_K \otimes \mathbf{i}_k, \qquad \mathbf{F}\mathbf{F}^{-1} = \mathbf{I}, \qquad x_{k,K}X_{K,l} = \delta_{kl}`,
                },
                {
                  type: "formula",
                  box: "red",
                  badge: "作业",
                  tex: String.raw`F^{-1}_{Kk} = X_{K,k} = \delta_{kK} - u_{m,k}\delta_{mK} = \delta_{kK} - U_{K,k}`,
                },
                {
                  type: "formula",
                  tex: String.raw`F^{-1}_{Kk} = \frac{1}{j}\left(x_{k,K}\text{ 的代数余子式}\right) = \frac{1}{2j}e_{klm}e_{KLM}x_{l,L}x_{m,M}`,
                },
                {
                  type: "p",
                  tone: "note",
                  text: "{o:勘误注记：上式中 }$j = \\det(x_{k,K}) = \\det\\mathbf{F} = 1/J${o:；Word 讲义第 25 页末行将右侧小 }$x_{l,L}x_{m,M}${o: 误排作大写 }$X_{l,L}X_{m,M}${o:，此处已按 PPT 第 5 页及伴随矩阵对偶性（将 }$x\\leftrightarrow X, j\\leftrightarrow J${o: 互换）予以更正。}",
                },
                {
                  type: "derivation",
                  title: String.raw`推导：由 $\mathbf{x} = \mathbf{X} + \mathbf{u} - \mathbf{d}$ 推证 $F^{-1}_{Kk} = \delta_{kK} - u_{m,k}\delta_{mK} = \delta_{kK} - U_{K,k}$（Word 第 24–25 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`从 $\mathbf{X} = \mathbf{x} - \mathbf{u} + \mathbf{d}$ 出发，两边点乘初始单位基矢 $\mathbf{I}_K$（注意 $\mathbf{I}_L\cdot\mathbf{I}_K = \delta_{LK}$）：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} X_K = \mathbf{X}\cdot\mathbf{I}_K &= (\mathbf{x} - \mathbf{u} + \mathbf{d})\cdot\mathbf{I}_K \\ &= (x_m\mathbf{i}_m - u_m\mathbf{i}_m + D_L\mathbf{I}_L)\cdot\mathbf{I}_K \\ &= x_m\delta_{mK} - u_m\delta_{mK} + D_K \end{aligned}`,
                    },
                    {
                      type: "p",
                      text: String.raw`两边对现时坐标 $x_k$ 求偏导（$\frac{\partial x_m}{\partial x_k} = \delta_{mk}$ 且 $\frac{\partial D_K}{\partial x_k} = 0$）：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} F^{-1}_{Kk} = X_{K,k} &= \frac{\partial}{\partial x_k}\left(x_m\delta_{mK} - u_m\delta_{mK} + D_K\right) \\ &= \delta_{mk}\delta_{mK} - u_{m,k}\delta_{mK} = \delta_{kK} - u_{m,k}\delta_{mK} \end{aligned}`,
                    },
                    {
                      type: "p",
                      text: String.raw`再将位移坐标变换关系 $U_K = \mathbf{u}\cdot\mathbf{I}_K = (u_m\mathbf{i}_m)\cdot\mathbf{I}_K = u_m\delta_{mK}$ 对 $x_k$ 求偏导得 $U_{K,k} = u_{m,k}\delta_{mK}$，代入即得 $\delta_{kK} - U_{K,k}$。`,
                    },
                  ],
                },
                { type: "subhead", text: "6. 两点张量的坐标变换律" },
                {
                  type: "formula",
                  box: "blue",
                  badge: "推导",
                  tex: String.raw`\bar{\mathbf{F}} = \mathbf{q}\mathbf{F}\mathbf{Q}^{\mathrm{T}}`,
                },
                {
                  type: "derivation",
                  title: String.raw`推导：新旧两套坐标系分别旋转 $\mathbf{q}$ 与 $\mathbf{Q}$ 时的链式变换（Word 第 26 页 / PPT 第 5 页）`,
                  open: true,
                  steps: [
                    {
                      type: "p",
                      text: String.raw`设现时空间新旧坐标系由正交矩阵 $\mathbf{q}$ 相连（$\frac{\partial\bar{x}_k}{\partial x_l} = q_{kl}$），初始物质新旧坐标系由正交矩阵 $\mathbf{Q}$ 相连（$\bar{X}_K = Q_{KL}X_L \Rightarrow \frac{\partial X_L}{\partial\bar{X}_K} = Q_{KL} = (\mathbf{Q}^{\mathrm{T}})_{LK}$），对 $\bar{F}_{kK} = \frac{\partial\bar{x}_k}{\partial\bar{X}_K}$ 连续使用链式法则：`,
                    },
                    {
                      type: "formula",
                      tex: String.raw`\begin{aligned} \bar{F}_{kK} = \frac{\partial\bar{x}_k}{\partial\bar{X}_K} &= \frac{\partial\bar{x}_k}{\partial x_l}\frac{\partial x_l}{\partial X_L}\frac{\partial X_L}{\partial\bar{X}_K} \\ &= q_{kl}\,F_{lL}\,Q_{KL} = \left(\mathbf{q}\mathbf{F}\mathbf{Q}^{\mathrm{T}}\right)_{kK} \end{aligned}`,
                    },
                  ],
                },
                {
                  type: "table",
                  caption: "表 2-3  物质变形梯度 F 与空间变形梯度 F⁻¹ 核心性质对比",
                  headers: ["比较项目", "物质变形梯度 F", "空间变形梯度 F⁻¹"],
                  rows: [
                    ["并矢基与映射", String.raw`$\mathbf{F} = x_{k,K}\mathbf{i}_k\otimes\mathbf{I}_K$（$\mathrm{d}\mathbf{x} = \mathbf{F}\mathrm{d}\mathbf{X}$）`, String.raw`$\mathbf{F}^{-1} = X_{K,k}\mathbf{I}_K\otimes\mathbf{i}_k$（$\mathrm{d}\mathbf{X} = \mathbf{F}^{-1}\mathrm{d}\mathbf{x}$）`],
                    ["位移梯度表达", String.raw`$\delta_{kK} + u_{k,K} = \delta_{kK} + U_{M,K}\delta_{kM}$`, String.raw`$\delta_{kK} - u_{m,k}\delta_{mK} = \delta_{kK} - U_{K,k}$`],
                    ["行列式与置换逆", String.raw`$j = \det\mathbf{F}$，用 $X_{L,l}, J$ 表示 $F_{kK}$`, String.raw`$J = \det\mathbf{F}^{-1} = 1/j$，用 $x_{l,L}, j$ 表示 $F^{-1}_{Kk}$`],
                    ["两点坐标变换", String.raw`$\bar{\mathbf{F}} = \mathbf{q}\mathbf{F}\mathbf{Q}^{\mathrm{T}}$`, String.raw`$\bar{\mathbf{F}}^{-1} = \mathbf{Q}\mathbf{F}^{-1}\mathbf{q}^{\mathrm{T}}$`],
                  ],
                },
              ],
            },
            {
              heading: "4. 二维变形梯度交互实验室（映射、求逆与换基对账）",
              paragraphs: [
                String.raw`在左侧参考构形中拖动单位微线元 $\mathrm{d}\mathbf{X}$（或用右侧滑块调节矩阵元 $F_{kK}$ 与换基角 $\theta_q, \theta_Q$），实时观察单位方格如何变成面积为 $|j|$ 的平行四边形、单位圆如何映成应变椭圆，并核对 $\mathbf{F}\mathbf{F}^{-1} = \mathbf{I}$ 与 $\det(\bar{\mathbf{F}}) = \det(\mathbf{F})$。`,
              ],
              blocks: [
                {
                  type: "widget",
                  name: "deform-gradient-lab",
                  title: "交互实验：变形梯度 F、空间逆矩阵 F⁻¹ 与两点坐标变换 qFQᵀ",
                  subtitle: String.raw`对比「简单剪切 · 等体积（$j=1$ 仍有拉伸与转动）」「纯刚体转动（$F\neq I$ 但 $\lambda\equiv 1$）」与「两点张量换基 $\mathbf{q}\mathbf{F}\mathbf{Q}^{\mathrm{T}}$」。`,
                },
              ],
            },
          ],
          question: String.raw`（1）为什么变形梯度在坐标系同时旋转时的变换律写作 $\bar{\mathbf{F}} = \mathbf{q}\mathbf{F}\mathbf{Q}^{\mathrm{T}}$（两边分别乘不同的正交矩阵），而不是普通二阶张量的 $\mathbf{q}\mathbf{F}\mathbf{q}^{\mathrm{T}}$？（2）若在某变形中雅可比行列式 $j = \det(\mathbf{F}) = 1$（例如简单剪切），能否断定材料完全没有发生变形？`,
          answer: String.raw`（1）$\mathbf{F} = F_{kK}\mathbf{i}_k\otimes\mathbf{I}_K$ 是连接现时构形基矢 $\mathbf{i}_k$ 与初始参考基矢 $\mathbf{I}_K$ 的「两点张量」：左指标 $k$ 附着于现时坐标系（随正交阵 $\mathbf{q}$ 变换），右指标 $K$ 附着于参考坐标系（随独立正交阵 $\mathbf{Q}$ 变换），因此左乘 $\mathbf{q}$、右乘 $\mathbf{Q}^{\mathrm{T}}$；只有当两套坐标系始终绑定并做同一组转动（$\mathbf{q} = \mathbf{Q}$）时才退化为 $\mathbf{q}\mathbf{F}\mathbf{q}^{\mathrm{T}}$。（2）不能。$j = \det(\mathbf{F}) = 1$ 仅说明变形前后的局部微体积（二维下为微面积）保持不变（等容变形）；以简单剪切 $\mathbf{F} = \begin{pmatrix}1 & \gamma \\ 0 & 1\end{pmatrix}$ 为例，虽然 $j = 1$，但 $45^\circ$ 方向微线元明显被拉长、$135^\circ$ 方向被压缩，微单元体发生了显著畸变（可在交互实验室「简单剪切 · 等体积」预设中直观看到）。`,
          source: "依据颜志淼《连续介质力学》课程 3（2026 年 10 月 14 日）第 4–5 页与新版《课堂》Word 讲义 §2-2-2（第 22–26 页）整理；Levi-Civita 逆矩阵与坐标变换已由 SymPy 符号验证，二维交互实验室与自测为补充。",
        },
      ],
    },
  ],
};
