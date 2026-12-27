const QUIZ_DATA = [
  {
    id: "q1", chapter: "ch0", type: "single",
    question: "本课程围绕的三条主线不包括下列哪一项？",
    options: ["什么是并行计算", "如何设计并行算法", "怎么实现并行算法", "如何证明 P=NP"],
    answer: 3,
    explain: "课程主线是：什么是并行计算、如何设计并行算法、怎么实现并行算法。P 与 NP 问题不属于本课程主线。"
  },
  {
    id: "q2", chapter: "ch0", type: "judge",
    question: "课程中将并行计算、高性能计算（HPC）、超级计算（Supercomputing）视为大致等价的概念。",
    answer: true,
    explain: "PPT 明确指出：并行计算 ≈ 高性能计算 ≈ 超级计算。"
  },
  {
    id: "q3", chapter: "ch1", type: "single",
    question: "CMOS 元件的动态功耗公式是？",
    options: ["P = A·C·V·f", "P = A·C·V²·f", "P = A·C²·V·f", "P = A·C·V²/f"],
    answer: 1,
    explain: "动态功耗 P = A·C·V²·f，其中 A 为活动因子，C 为被转相电容，V 为电压，f 为时钟频率。"
  },
  {
    id: "q4", chapter: "ch1", type: "single",
    question: "下列哪一项不属于 MIMD 类并行计算机结构模型？",
    options: ["PVP", "SMP", "SIMD", "COW"],
    answer: 2,
    explain: "SIMD 是单指令多数据流，单独一类；PVP、SMP、MPP、DSM、COW 都属于 MIMD。"
  },
  {
    id: "q5", chapter: "ch1", type: "single",
    question: "关于 COW（工作站集群），下列说法正确的是？",
    options: ["每个节点没有本地磁盘，使用微核操作系统", "每个节点是完整工作站，有本地磁盘并驻留完整操作系统", "节点间使用专门定制的存储总线网络", "它是 SIMD 结构的典型代表"],
    answer: 1,
    explain: "COW 节点是完整的无头工作站，有本地磁盘并驻留完整操作系统；MPP 通常没有本地磁盘、使用微核、专用网络接存储总线。"
  },
  {
    id: "q6", chapter: "ch1", type: "single",
    question: "在 COMA 访存模型中，全局地址空间由什么组成？",
    options: ["所有处理器的本地主存条", "全部高速缓存（Cache）", "磁盘阵列", "只读存储器 ROM"],
    answer: 1,
    explain: "COMA（Cache Only Memory Access）中各节点没有传统存储层次，全部高速缓存组成全局地址空间，数据在运行时迁移到使用地。"
  },
  {
    id: "q7", chapter: "ch1", type: "single",
    question: "使用目录记录共享数据的所有高速缓存行位置和状态，以维护 Cache 一致性的协议属于？",
    options: ["监听总线协议", "写更新协议", "基于目录的协议", "写直达协议"],
    answer: 2,
    explain: "基于目录的协议（Directory Based Protocol）用目录记录共享数据副本的位置与状态，适合可扩放系统。"
  },
  {
    id: "q8", chapter: "ch1", type: "judge",
    question: "MPP 使用标准的低成本商用以太网（LAN）作为节点间互连网络。",
    answer: false,
    explain: "MPP 使用专门设计的高带宽、低延迟定制互连网络；使用标准 LAN 的是 COW，这也是 MPP 与 COW 的关键差别之一。"
  },
  {
    id: "q9", chapter: "ch1", type: "judge",
    question: "UMA 模型要求所有处理器访问任何存储字都取相同的时间。",
    answer: true,
    explain: "UMA（Uniform Memory Access）中物理存储器被所有处理器均匀共享，所有处理器访问任何存储字取相同时间。"
  },
  {
    id: "q10", chapter: "ch1", type: "judge",
    question: "“存储墙”指的是超大规模系统总功耗越来越高的问题。",
    answer: false,
    explain: "总功耗越来越高是功耗墙（Power Wall）；存储墙指存储器访问能力与处理部件计算能力不平衡。"
  },
  {
    id: "q11", chapter: "ch2", type: "single",
    question: "互连网络的“对剖宽度（Bisection Width）”是指？",
    options: ["网络中任意两节点之间的最长距离", "将网络对分各半所必须移去的最少边数", "每秒通过最小对剖平面的最大信息位数", "射入或射出一个节点的边数"],
    answer: 1,
    explain: "对剖宽度 = 将对分网络各半必须移去的最少边数；每秒通过最小对剖平面的最大信息位数是对剖带宽。"
  },
  {
    id: "q12", chapter: "ch2", type: "single",
    question: "n 维超立方（n-cube）共有 N=2ⁿ 个顶点，其节点度、网络直径、对剖宽度分别为？",
    options: ["n、n、N/2", "2n、2n、N", "n、2n、N/2", "2、N/2、n"],
    answer: 0,
    explain: "n-立方的节点度为 n，网络直径也是 n，对剖宽度为 N/2。"
  },
  {
    id: "q13", chapter: "ch2", type: "single",
    question: "N 个节点的二维网孔（2-D Mesh，√N×√N）的网络直径是？",
    options: ["N−1", "2(√N−1)", "√N", "N/2"],
    answer: 1,
    explain: "二维网孔节点度 4，网络直径 2(√N−1)，对剖宽度 √N。"
  },
  {
    id: "q14", chapter: "ch2", type: "single",
    question: "传统二叉树互连网络（根、叶节点除外，每个内节点连父节点和两个子节点）的节点度与对剖宽度为？",
    options: ["节点度 3，对剖宽度 1", "节点度 2，对剖宽度 2", "节点度 3，对剖宽度 2", "节点度 N−1，对剖宽度 1"],
    answer: 0,
    explain: "二叉树节点度为 3，对剖宽度为 1，直径 O(log N)；缺点是根易成为通信瓶颈，胖树可使通路自叶向根逐渐变宽。"
  },
  {
    id: "q15", chapter: "ch2", type: "single",
    question: "关于 SMP 的特点，下列哪项不正确？",
    options: ["具有对称性，所有处理器等同访问共享存储与 I/O", "单地址空间，编程容易", "硬件维护 Cache 一致性", "可以几乎无限地扩展处理器数量而不损失性能"],
    answer: 3,
    explain: "SMP 可扩放性差，总线/共享存储/OS 易成瓶颈且欠可靠，因此需要转向 CC-NUMA；其余三项都是 SMP 的优点。"
  },
  {
    id: "q16", chapter: "ch2", type: "single",
    question: "MPP 与 COW 的关键差别在于？",
    options: ["处理器个数", "节点间通信网络", "是否使用 MIMD", "是否有操作系统"],
    answer: 1,
    explain: "PPT 指出 MPP 和 COW 的关键差别是节点间通信：COW 使用标准 LAN，MPP 使用高速、专用、高带宽、低延迟互连网络。"
  },
  {
    id: "q17", chapter: "ch2", type: "single",
    question: "在 NCC-NUMA 结构中，高速缓存一致性由谁维护？",
    options: ["系统硬件自动维护", "编译器或程序员维护", "由操作系统内核强制维护", "不需要维护一致性"],
    answer: 1,
    explain: "NCC-NUMA 是非高速缓存一致性非均匀存储系统；与 CC-NUMA 的区别是硬件不负责 Cache 一致性，而由编译器或程序员维护。"
  },
  {
    id: "q18", chapter: "ch2", type: "single",
    question: "系统域网络 SAN 的覆盖范围通常是？",
    options: ["3–25 米", "500–2000 米", "大于 25 千米", "全球范围"],
    answer: 0,
    explain: "SAN 为 3–25 米；LAN 500–2000 米；MAN 大于 25 千米；WAN 全球。"
  },
  {
    id: "q19", chapter: "ch2", type: "judge",
    question: "网格计算主要针对大量相互独立的作业进行优化，作业之间通常不需要共享数据。",
    answer: true,
    explain: "网格计算与集群的主要差别之一是：网格连接一组相关但不信任的计算机，面向大量独立作业，中间结果互不影响，资源可共享。"
  },
  {
    id: "q20", chapter: "ch2", type: "judge",
    question: "在异步分布式系统中，对进程执行速度、消息传递延迟和时钟漂移率都没有限制。",
    answer: true,
    explain: "异步分布式系统的定义就是对上述三个因素没有限制；对异步系统有效的解决方案对同步系统同样有效，反之不成立。"
  },
  {
    id: "q21", chapter: "ch2", type: "judge",
    question: "拜占庭（随机）故障可以通过查看进程是否应答调用而检测出来。",
    answer: false,
    explain: "随机/拜占庭故障可能出现任何错误行为，不能通过查看进程是否应答调用来检测；例如它可能返回错误值而仍正常应答。"
  },
  {
    id: "q22", chapter: "ch2", type: "judge",
    question: "安全通道应确保所传数据的私密性与完整性，并用时间戳防止消息被重放或重排序。",
    answer: true,
    explain: "安全通道的三个特征：确知对方主体身份；保证数据私密性与完整性；消息包含物理/逻辑时间戳以防重放或重排序。"
  },
  {
    id: "q23", chapter: "ch3", type: "single",
    question: "PRAM 模型的基本假设不包括下列哪一项？",
    options: ["存在容量无限大的共享存储器", "处理器功能相同且具有简单算术逻辑能力", "处理器通过共享存储单元交换数据", "每个处理器有局部存储器和局部时钟、无全局时钟"],
    answer: 3,
    explain: "“每处理器有局部存储、局部时钟、无全局时钟”是异步 PRAM（APRAM）的特征，不是 PRAM 的假设。"
  },
  {
    id: "q24", chapter: "ch3", type: "single",
    question: "下列 PRAM 模型中计算能力最强的是？",
    options: ["PRAM-EREW", "PRAM-CREW", "PRAM-CRCW", "顺序 RAM"],
    answer: 2,
    explain: "PRAM-CRCW（并发读并发写）最强；PRAM-EREW 可用 log p 倍模拟 CREW 和 CRCW。"
  },
  {
    id: "q25", chapter: "ch3", type: "single",
    question: "BSP 模型的三个主要参数 p、L、g 中，L 表示？",
    options: ["网络延迟", "同步障时间（Barrier synchronization time）", "带宽因子", "处理器数量"],
    answer: 1,
    explain: "BSP 中 p 为处理器数，L 为同步障时间，g 为带宽因子（time steps/packet）。注意 LogP 的 L 才是网络延迟。"
  },
  {
    id: "q26", chapter: "ch3", type: "single",
    question: "LogP 模型中，参数 g 的含义是？",
    options: ["网络延迟", "处理器收发一条消息的额外开销", "处理器连续进行消息发送或接收的最小时间间隔（=1/带宽）", "处理器/存储器模块数"],
    answer: 2,
    explain: "LogP：L=网络延迟，o=处理器发/收消息的额外开销，g=gap=1/bandwidth（连续发送/接收的最小时间间隔），P=处理器数。"
  },
  {
    id: "q27", chapter: "ch3", type: "single",
    question: "异步 PRAM（APRAM）的指令类型不包括？",
    options: ["全局读", "全局写", "局部操作", "全局广播"],
    answer: 3,
    explain: "APRAM 有四类指令：全局读、全局写、局部操作、同步。它通过共享存储通信，没有单独的全局广播指令。"
  },
  {
    id: "q28", chapter: "ch3", type: "judge",
    question: "PRAM-EREW 可以用 log p 倍的模拟代价来模拟 PRAM-CREW 和 PRAM-CRCW。",
    answer: true,
    explain: "PPT 结论：PRAM-CRCW 是最强模型，PRAM-EREW 可 log p 倍模拟 PRAM-CREW 和 PRAM-CRCW。"
  },
  {
    id: "q29", chapter: "ch3", type: "judge",
    question: "BSP 模型中的 L 和 LogP 模型中的 L 含义相同，都是指消息在网络中的延迟。",
    answer: false,
    explain: "BSP 的 L 是同步障时间（当前超级步的全局同步开销）；LogP 的 L 是网络延迟（消息从源到目的地的延迟），两者不同。"
  },
  {
    id: "q30", chapter: "ch3", type: "judge",
    question: "层次存储模型中的 DRAM(h) 可以看作 RAM(h) 与 LogP 的结合，即 DRAM(h) = RAM(h) + LogP。",
    answer: true,
    explain: "DRAM(h) 是分布式 RAM(h)，以 RAM(h) 为本地存储，节点间用点到点消息传递，消息传递视为另一层存储层次访问，因此 DRAM(h) = RAM(h) + LogP。"
  },
  {
    id: "q31", chapter: "ch4", type: "single",
    question: "按 Amdahl 定律，串行比例 f=0.2，使用 p=4 个处理器，加速比 S 约为？",
    options: ["2.5", "3.2", "4.0", "5.0"],
    answer: 0,
    explain: "S = 1 / (f + (1−f)/p) = 1 / (0.2 + 0.8/4) = 1 / 0.4 = 2.5。"
  },
  {
    id: "q32", chapter: "ch4", type: "single",
    question: "按 Amdahl 定律，若串行比例 f=0.1，则无论处理器数 p 多大，加速比的上限是？",
    options: ["10", "1.1", "100", "无上限"],
    answer: 0,
    explain: "当 p→∞ 时，S→1/f = 1/0.1 = 10，加速比受串行分量限制。"
  },
  {
    id: "q33", chapter: "ch4", type: "single",
    question: "按 Gustafson 定律，串行部分占并行执行时间的比例 f=0.1，处理器数 p=8，加速比 S 为？",
    options: ["7.3", "3.6", "8.0", "1.8"],
    answer: 0,
    explain: "Gustafson：S = f + p(1−f) = 0.1 + 8×0.9 = 7.3；等价于 p − f(p−1) = 8 − 0.1×7 = 7.3。"
  },
  {
    id: "q34", chapter: "ch4", type: "single",
    question: "在 Sun-Ni 定律 S = [f+(1−f)G(p)] / [f+(1−f)G(p)/p] 中，若 G(p)=1，则该定律退化为？",
    options: ["Gustafson 定律", "Amdahl 定律", "等效率定律", "线性加速"],
    answer: 1,
    explain: "G(p)=1 时 S = 1/[f+(1−f)/p]，正是 Amdahl 定律；G(p)=p 时退化为 Gustafson 定律。"
  },
  {
    id: "q35", chapter: "ch4", type: "single",
    question: "使用 Ping-Pong 方法测量点到点通信时间时，若一次往返总时间为 T，则单次发送或接收的时间为？",
    options: ["T", "T/2", "2T", "T/4"],
    answer: 1,
    explain: "Ping-Pong 中节点 0 发消息给节点 1，节点 1 立即发回；总时间除以 2 得到点到点通信时间（单一发送或接收操作时间）。"
  },
  {
    id: "q36", chapter: "ch4", type: "single",
    question: "点到点通信开销 t(m) = t₀ + m/r∞。已知渐近带宽 r∞ = 100 MB/s，半峰值长度 m₁/₂ = 100 B，则启动时间 t₀ 为？",
    options: ["1 μs", "10 μs", "0.1 μs", "100 μs"],
    answer: 0,
    explain: "t₀ = m₁/₂ / r∞ = 100 B / (100×10⁶ B/s) = 1×10⁻⁶ s = 1 μs。"
  },
  {
    id: "q37", chapter: "ch4", type: "single",
    question: "下列基准测试程序中，哪一个是着重测试浮点性能的综合型基准程序？",
    options: ["Dhrystone", "Whetstone", "LinPACK", "NPB-EP"],
    answer: 1,
    explain: "Whetstone 着重测试浮点性能；Dhrystone 测试整数与逻辑运算性能；LinPACK 是数学库评测；NPB 是并行评测程序。"
  },
  {
    id: "q38", chapter: "ch4", type: "single",
    question: "下列哪一项不属于 NAS Parallel Benchmark（NPB）的 5 个核心程序？",
    options: ["EP（Embarrassingly Parallel）", "MG（MultiGrid）", "CG（Conjugate Gradient）", "LinPACK"],
    answer: 3,
    explain: "NPB 五个核心程序是 EP、MG、CG、FT、IS；LinPACK 是求解线性方程组的数学库基准，不属于 NPB。"
  },
  {
    id: "q39", chapter: "ch4", type: "single",
    question: "关于等效率（Iso-efficiency）度量标准，下列说法正确的是？",
    options: ["等效率函数增长越快，可扩放性越好", "等效率函数描述保持效率不变时问题规模随处理器数的变化，增长越慢越好", "等效率函数与问题规模无关", "等效率标准适用于所有机器且计算 T_o 很容易"],
    answer: 1,
    explain: "等效率函数 f_E(p) 表示保持效率 E 不变时问题规模 W 随处理器数 p 的变化；增长越慢说明可扩放性越好；共享存储机中 T_o 难计算是其缺点。"
  },
  {
    id: "q40", chapter: "ch4", type: "judge",
    question: "并行加速比不可能超过处理器数 p，因此超线性加速比是不存在的。",
    answer: false,
    explain: "严格线性加速已经很困难，但在极个别条件下会出现超线性加速（如搜索在不同分支并行，某处理器发现结果后结束整个任务；或 Cache 效应）；经验范围为 p/log p ≤ S ≤ p。"
  },
  {
    id: "q41", chapter: "ch4", type: "judge",
    question: "Dhrystone 主要测试整数与逻辑运算性能，其主要缺点是对编译器比较敏感。",
    answer: true,
    explain: "Dhrystone 由整型与逻辑语句组成，测试整数与逻辑性能；主要缺点是对编译器优化比较敏感。"
  },
  {
    id: "q42", chapter: "ch4", type: "judge",
    question: "Gustafson 定律中的串行比例 f 是指串行部分占并行执行时间的比例。",
    answer: true,
    explain: "Gustafson 固定执行时间（并行时间为 1），f 是串行部分占并行执行时间的比例，故 S = f + p(1−f)；而 Amdahl 的 f 是串行部分占串行总时间的比例。"
  },
  {
    id: "q43", chapter: "ch5", type: "single",
    question: "下列哪一项不属于并行算法的三种基本设计策略？",
    options: ["串行算法的直接并行化", "从问题描述开始设计并行算法", "借用已有算法求解新问题", "PCAM 设计方法学"],
    answer: 3,
    explain: "三种基本设计策略：① 串行算法直接并行化；② 从问题描述出发设计并行算法；③ 借用已有算法求解新问题。PCAM 是并行算法的一般设计过程/方法学，不是与三者并列的基本策略。"
  },
  {
    id: "q44", chapter: "ch5", type: "single",
    question: "PSRS 排序中，每个处理器从自己的有序段中选取多少个样本，总共多少个样本？",
    options: ["每个处理器 p 个，共 p² 个", "每个处理器 1 个，共 p 个", "每个处理器 n/p 个，共 n 个", "每个处理器 p−1 个，共 p(p−1) 个"],
    answer: 0,
    explain: "PSRS 规则采样：p 个处理器各从有序段选 p 个样本，共 p² 个样本，由一台处理器串行排序后选取 p−1 个主元并播送。"
  },
  {
    id: "q45", chapter: "ch5", type: "single",
    question: "PSRS 排序中从排好序的样本序列中选取多少个主元？",
    options: ["p 个", "p−1 个", "p² 个", "n/p 个"],
    answer: 1,
    explain: "PSRS 从 p² 个有序样本中选取 p−1 个主元并播送给所有处理器，将每个有序段划分成 p 段。"
  },
  {
    id: "q46", chapter: "ch5", type: "single",
    question: "模式串 T = \"abcdex\" 的 KMP next 数组（幻灯片定义）是？",
    options: ["0 1 1 1 1 1", "0 0 0 0 0 0", "0 1 2 3 4 5", "0 1 1 2 2 3"],
    answer: 0,
    explain: "next[1]=0；j=2 时只有字符 a，next[2]=1；j=3 时 ab 中 a≠b，next[3]=1；同理后续均为 1，故 next=0 1 1 1 1 1。"
  },
  {
    id: "q47", chapter: "ch5", type: "single",
    question: "朴素串匹配算法的最坏时间复杂度是？",
    options: ["O(n+m)", "O(nm)", "O(n log m)", "O(m)"],
    answer: 1,
    explain: "朴素算法最坏情况 O((n−m+1)·m) = O(nm)；KMP 可做到 O(n+m)。"
  },
  {
    id: "q48", chapter: "ch5", type: "single",
    question: "利用矩阵乘法求所有点对最短路径时，是在什么代数结构上进行矩阵乘法？",
    options: ["普通 (+,×) 半环", "(min,+) 半环", "(max,min) 半环", "布尔 (AND,OR) 半环"],
    answer: 1,
    explain: "Floyd-Warshall 递推 D(k,i,j)=min{D(k−1,i,j), D(k−1,i,k)+D(k−1,k,j)}，把 “+” 换 “×”， “min” 换 “∑” 后即 (min,+) 半环矩阵乘法，可反复平方求 D^n。"
  },
  {
    id: "q49", chapter: "ch5", type: "single",
    question: "利用 (min,+) 矩阵乘法反复平方求所有点对最短路径，其处理器数与时间为？",
    options: ["n³ 个处理器，O(log n)", "n³ 个处理器，O(log² n)", "n² 个处理器，O(log n)", "n² 个处理器，O(n)"],
    answer: 1,
    explain: "每次 (min,+) 矩阵乘法用 n³ 个处理器 O(log n) 时间，共 O(log n) 次乘法（反复平方），故 t(n)=O(log² n)，p(n)=n³。"
  },
  {
    id: "q50", chapter: "ch5", type: "single",
    question: "链表表序问题（list ranking）采用倍增/指针跳跃技术，其时间和处理器数为？",
    options: ["O(n)，p=n", "O(log n)，p=n", "O(log² n)，p=n", "O(n log n)，p=n/2"],
    answer: 1,
    explain: "表序问题：初始化 p[k]、distance[k]，执行 ⌈log n⌉ 轮，每轮距离加倍；t(n)=O(log n)，p(n)=n。"
  },
  {
    id: "q51", chapter: "ch5", type: "single",
    question: "在 PCAM 组合阶段，“表面-容积效应”指的是？",
    options: ["计算量与任务子集的表面成正比，通信量与体积成正比", "通信量与任务子集的表面成正比，计算量与体积成正比", "通信量与处理器数成正比，计算量与问题规模成反比", "存储量与表面成正比，通信量与体积成正比"],
    answer: 1,
    explain: "表面-容积效应：通信量与任务子集表面成正比，计算量与任务子集体积成正比；因此合并任务增加粒度可减少通信成本。"
  },
  {
    id: "q52", chapter: "ch5", type: "judge",
    question: "PCAM 的划分阶段应忽略处理器数目和目标机器的体系结构，专注于开拓并发性和可扩放性。",
    answer: true,
    explain: "PCAM 前两阶段（划分、通信）考虑并发性与可扩放性，机器无关；划分阶段忽略处理器数与体系结构；后两阶段（组合、映射）考虑局部性与性能，机器相关。"
  },
  {
    id: "q53", chapter: "ch5", type: "judge",
    question: "Batcher 双调归并的第一步是将 x_i 与 x_{i+n/2} 比较，小者组成 MIN 序列、大者组成 MAX 序列，然后分别递归归并。",
    answer: true,
    explain: "双调归并：对 i=0..n/2−1，s_i=min{x_i,x_{i+n/2}}，l_i=max{x_i,x_{i+n/2}}；递归归并 MIN 和 MAX 序列；输出 MIN 后接 MAX。"
  },
  {
    id: "q54", chapter: "ch5", type: "judge",
    question: "PCAM 中的映射（Mapping）问题是一个可以在多项式时间内求得最优解的简单问题。",
    answer: false,
    explain: "映射需要在负载平衡与通信开销间权衡，属于 NP 完全问题；常用静态/概率/动态负载平衡与经理-雇员等启发式方法。"
  },
  {
    id: "q55", chapter: "ch6", type: "single",
    question: "Cannon 矩阵乘法中，初始对准步骤是？",
    options: ["A 的块向上循环移动 i 步，B 的块向左循环移动 j 步", "A 的块向左循环移动 i 步（按行），B 的块向上循环移动 j 步（按列）", "A 和 B 都向左循环移动一步", "A 沿行广播，B 沿列广播"],
    answer: 1,
    explain: "Cannon 初始对准：所有 A_ij 向左循环移动 i 步（按行移位），所有 B_ij 向上循环移动 j 步（按列移位）；之后每轮 A 左移一步、B 上移一步。"
  },
  {
    id: "q56", chapter: "ch6", type: "single",
    question: "Fox 矩阵乘法的做法是？",
    options: ["A_i,i 向所在行广播，各处理器与本地 B 乘加，B 向上循环移动一步", "A 沿列广播，B 向左循环移动一步", "A 和 B 同时做初始对准后循环移动", "a 向右传，b 向下传"],
    answer: 0,
    explain: "Fox：A_i,i 向所在行进行一到多播送 → 本地与 B 乘加 → B 块向上循环移动一步 → 选择下一 A 块播送，重复 √p 次。D 项是 Systolic 乘法。"
  },
  {
    id: "q57", chapter: "ch6", type: "single",
    question: "Systolic（脉动阵列）矩阵乘法中，数据流动方式是？",
    options: ["a 向下传，b 向右传", "a 向右传，b 向下传", "a 和 b 都向右传", "a 和 b 都向上传"],
    answer: 1,
    explain: "Systolic 乘法：每个单元 P_i,j 收到 a 和 b 后累加 c_ij += a*b，然后 b 向下传给 P_(i+1),j，a 向右传给 P_i,j+1。"
  },
  {
    id: "q58", chapter: "ch6", type: "single",
    question: "DNS 矩阵乘法使用的处理器数和运行时间是？",
    options: ["n² 个处理器，O(n)", "n³ 个处理器，O(log n)", "n³ 个处理器，O(n)", "n² 个处理器，O(log n)"],
    answer: 1,
    explain: "DNS 使用 n³ 个处理器，运行时间 O(log n)：数据复制 → 本地相乘 → 沿 k 方向单点积累求和，结果存于 (0,i,j)。"
  },
  {
    id: "q59", chapter: "ch6", type: "single",
    question: "采用行带状划分进行矩阵-向量乘法（p=n），每个处理器 P_i 的基本做法是？",
    options: ["P_i 向其他处理器播送 x_i，然后计算 y_i = Σ_j a_ij x_j", "P_i 向所在列广播 a_ii，再沿行累加", "每个处理器先对 A 做转置", "每个处理器只计算 C 的一个元素"],
    answer: 0,
    explain: "行带状划分 p=n：P_i 存放 x_i 与矩阵第 i 行；① 每个 P_i 向其他处理器播送 x_i（多到多播送）；② 每个 P_i 计算 y_i。"
  },
  {
    id: "q60", chapter: "ch6", type: "judge",
    question: "简单并行分块矩阵乘法（每行广播 A 块、每列广播 B 块）对处理器存储要求不高，与串行算法存储量相同。",
    answer: false,
    explain: "该算法缺点是处理器存储要求过大：每处理器需 √p 个块、每块 n²/p，p 个处理器总存储约是串行算法的 √p 倍。"
  },
  {
    id: "q61", chapter: "ch6", type: "judge",
    question: "DNS 矩阵乘法虽然运行时间 O(log n) 很快，但由于使用 n³ 个处理器，工作量 O(n³ log n)，不是成本最优算法。",
    answer: true,
    explain: "DNS 时间 O(log n)、处理器 n³，总线工作量 O(n³ log n) > O(n³) 串行时间，因此不是成本最优。"
  },
  {
    id: "q62", chapter: "ch6", type: "judge",
    question: "带状划分的矩阵转置中，每个处理器 P_i 需要把 p−1 个大小为 (n/p)×(n/p) 的子块发送到其他 p−1 个处理器。",
    answer: true,
    explain: "带状转置：A(n×n) 分 p 个 (n/p)×n 带；P_i 有 p−1 个 (n/p)×(n/p) 子块要发送到另外 p−1 个处理器，然后本地交换元素。"
  },
  {
    id: "q63", chapter: "ch7", type: "single",
    question: "关于进程与线程，下列说法正确的是？",
    options: ["进程是独立调度的基本单位，线程是资源分配的基本单位", "进程是资源分配的基本单位，线程是独立运行和独立调度的基本单位", "线程拥有独立的地址空间，进程内线程不共享资源", "线程可以独立于进程之外存在"],
    answer: 1,
    explain: "现代 OS 通常把进程作为资源分配的基本单位，把线程作为独立运行和独立调度的基本单位；线程共享所属进程的地址空间和资源，拥有自己的栈，不能独立于进程存在。"
  },
  {
    id: "q64", chapter: "ch7", type: "single",
    question: "信号量的 P 操作（Passeren）和 V 操作（Vrijgeven）分别对应？",
    options: ["释放资源/申请资源", "申请（减/监测）操作/释放（增量）操作", "创建线程/销毁线程", "加锁/解锁但只能用于计数信号量"],
    answer: 1,
    explain: "P 操作（监测/减）申请资源，若导致阻塞则进入等待队列；V 操作（增量）释放资源，必要时唤醒等待线程。P 可理解为加锁/等待，V 可理解为解锁/唤醒。"
  },
  {
    id: "q65", chapter: "ch7", type: "single",
    question: "条件变量的 Wait() 原子操作的作用是？",
    options: ["释放自身持有的锁并等待", "唤醒一个等待线程", "唤醒所有等待线程", "立即获取锁并继续执行"],
    answer: 0,
    explain: "条件变量三种原子操作：Wait() 释放自身持有的锁并等待；Signal() 唤醒一个等待线程；Broadcast() 唤醒所有等待线程。"
  },
  {
    id: "q66", chapter: "ch7", type: "single",
    question: "所有执行单元运行相同程序代码，但在不同数据上执行，这种执行方式称为？",
    options: ["MPMD", "SPMD", "SIMD", "MISD"],
    answer: 1,
    explain: "SPMD（Single Program Multiple Data）：并行程序各执行单元同构，运行同一程序、处理不同数据，属于数据并行；MPMD 是各执行单元在不同数据上执行不同代码（任务/控制并行）。"
  },
  {
    id: "q67", chapter: "ch7", type: "single",
    question: "两个处理器分别读写同一 Cache 行的不同部分，导致该 Cache 行在两个 Cache 之间来回移动，这种现象称为？",
    options: ["Cache 一致性协议", "Cache 伪共享（False Sharing）/Cache 乒乓", "数据竞争", "死锁"],
    answer: 1,
    explain: "逻辑上不同的数据共享同一个 Cache 行称为 Cache 伪共享；两个处理器读写同一 Cache 行不同部分时，Cache 行在两 Cache 间来回移动，即 Cache 乒乓现象。"
  },
  {
    id: "q68", chapter: "ch7", type: "single",
    question: "某并行模型具有多线程、异步并行、分开的地址空间、显式相互作用、显式数据映射和负载分配、常采用 SPMD 形式编码等特点，它属于？",
    options: ["数据并行模型", "消息传递模型", "共享变量模型", "隐式并行模型"],
    answer: 1,
    explain: "这些是消息传递模型（MPI、PVM）的特点；数据并行是单线程、松散同步、单一地址、隐式相互作用；共享变量是单一共享地址空间、显式同步、隐式通信。"
  },
  {
    id: "q69", chapter: "ch7", type: "judge",
    question: "同一进程内的多个线程各自拥有独立的地址空间，因此需要通过消息传递来通信。",
    answer: false,
    explain: "同进程的线程共享进程地址空间和系统资源，可直接读写共享变量通信；各自独立的是运行栈、局部变量和寄存器上下文等。"
  },
  {
    id: "q70", chapter: "ch7", type: "judge",
    question: "单核处理器上多个线程交替执行称为并发执行，多核处理器上多个线程同时执行称为并行执行。",
    answer: true,
    explain: "并发执行：多个线程在同一硬件资源/单核上交替执行，某时刻只有一个真正执行；并行执行：多个线程在不同硬件资源/多核上同时执行。"
  },
  {
    id: "q71", chapter: "ch8", type: "single",
    question: "OpenMP 中 firstprivate 子句与 private 子句的主要区别是？",
    options: ["firstprivate 让变量成为共享变量", "firstprivate 的私有副本会用并行区域外变量的值初始化，而 private 不初始化", "firstprivate 会把最后迭代值写回外部变量", "firstprivate 只能用于循环索引变量"],
    answer: 1,
    explain: "private 为每线程创建独立存储但不初始化；firstprivate 同样私有，但副本会初始化为外部变量的值，避免循环内使用未初始化值；lastprivate 才是把最后一次迭代值写回外部变量。"
  },
  {
    id: "q72", chapter: "ch8", type: "single",
    question: "OpenMP 中要让并行循环结束后外部变量获得“循环最后一次迭代”的值，应使用？",
    options: ["private", "firstprivate", "lastprivate", "shared"],
    answer: 2,
    explain: "lastprivate 同 private 作用，但当线程执行完顺序代码块的最后一次迭代时，将值赋给外部变量，与顺序执行结果一致。"
  },
  {
    id: "q73", chapter: "ch8", type: "single",
    question: "关于 OpenMP 的 task 指令，下列说法正确的是？",
    options: ["task 必须位于 parallel 指令内部，否则任务会被主线程串行执行", "task 只能用于 parallel for 的循环体", "task 会自动把所有任务按顺序执行", "task 指令必须配合 barrier 才能创建任务"],
    answer: 0,
    explain: "task 用于动态创建任务；task 必须在 parallel 指令内部，否则生成的任务会被主线程串行执行。"
  },
  {
    id: "q74", chapter: "ch8", type: "single",
    question: "OpenMP 的 sections 结构（包含多个 section）结束时？",
    options: ["无任何同步，线程立即继续后续代码", "存在隐式同步，只有所有 section 都执行完成后程序才能继续", "只同步 master 线程", "强制所有 section 串行执行"],
    answer: 1,
    explain: "sections/section 使不同代码块并行执行；每个 sections 代码块后隐含同步操作，所有 section 完成程序才能继续。"
  },
  {
    id: "q75", chapter: "ch8", type: "single",
    question: "OpenMP 调度方式中，分组大小随执行时间逐渐变短、以兼顾负载均衡和调度开销的是？",
    options: ["static", "dynamic", "guided", "runtime"],
    answer: 2,
    explain: "static 静态分组；dynamic 按 chunk 先到先服务；guided 使用大小可变的分组，随执行时间逐渐变短并保持负载均衡。"
  },
  {
    id: "q76", chapter: "ch8", type: "single",
    question: "OpenMP 默认情况下开启的线程数以及控制线程数的环境变量分别是？",
    options: ["默认 1 个线程；OMP_THREAD_COUNT", "默认与系统内核数相同；OMP_NUM_THREADS", "默认固定 8 个线程；OMP_CORES", "默认与处理器物理插槽数相同；OMP_MAX_THREADS"],
    answer: 1,
    explain: "OpenMP 默认开启与系统内核数目相同的线程；可通过环境变量 OMP_NUM_THREADS、函数 omp_set_num_threads、子句 num_threads(n) 控制。"
  },
  {
    id: "q77", chapter: "ch8", type: "single",
    question: "OpenMP 中 atomic 与 critical 的主要区别是？",
    options: ["atomic 用于并行循环调度，critical 用于任务划分", "atomic 使用硬件原子指令加速单条语句的临界区执行，critical 可保护任意代码块", "critical 只能用于 master 线程，atomic 可用于所有线程", "atomic 一定有隐式 barrier，critical 没有"],
    answer: 1,
    explain: "atomic 使用硬件平台相关原子指令，加速形如 x++、x binop= expr 等单条语句的临界区执行；critical 可保护任意代码块，同一时刻仅一个线程执行。"
  },
  {
    id: "q78", chapter: "ch8", type: "judge",
    question: "OpenMP 的 private 子句会为每个线程创建变量副本，并用并行区域外同名变量的值初始化该副本。",
    answer: false,
    explain: "private 只创建独立副本，不初始化；若需要初始化外部值应使用 firstprivate。"
  },
  {
    id: "q79", chapter: "ch8", type: "judge",
    question: "OpenMP 的 single 指令代码块后有隐式同步，而 master 指令没有隐式同步。",
    answer: true,
    explain: "single：仅一个线程执行，代码块后存在隐式同步；master：仅 master 线程执行，非 master 线程跳过继续执行后续代码，无隐式同步。"
  },
  {
    id: "q80", chapter: "ch8", type: "judge",
    question: "OpenMP parallel for 要求循环控制变量为整型、在循环体内不能被修改，且不能使用 break 等退出循环的操作。",
    answer: true,
    explain: "这些属于 OpenMP 规范形式（canonical form）的要求：控制变量整型且循环体不改、终止条件循环不变、步长循环不变、运算符合法、不能退出循环。"
  },
  {
    id: "q81", chapter: "ch9", type: "single",
    question: "关于 CUDA 中 __global__ 函数（kernel），下列说法正确的是？",
    options: ["从 GPU 调用、在 CPU 运行，返回类型任意", "从 Host（CPU）调用、在 GPU 运行，必须返回 void，且不能从 Device 调用", "只能返回 int，且可以被其他 kernel 递归调用", "只能访问 CPU 内存"],
    answer: 1,
    explain: "__global__：从 Host 调用、在 GPU 运行；不能从 Device 调用；必须返回 void；kernel 只能访问 GPU 内存，不可递归。"
  },
  {
    id: "q82", chapter: "ch9", type: "single",
    question: "CUDA 中用 __shared__ 声明的变量可以被谁访问？",
    options: ["GPU 上所有线程块中的所有线程", "同一线程块内的所有线程，生命周期为块生命周期", "仅当前线程自己", "仅 Host 线程"],
    answer: 1,
    explain: "__shared__ 变量位于共享内存（片上、快），同一线程块内所有线程可访问，生命周期为块生命周期；用于块内通信与数据复用。"
  },
  {
    id: "q83", chapter: "ch9", type: "single",
    question: "在 CUDA 中，SM 内部线程以多少个为一组组成 warp？",
    options: ["16", "32", "64", "128"],
    answer: 1,
    explain: "SM 内线程按 32 个一组成为 warp（compute capability 1.x 为 half-warp 16）；同一 warp 的线程执行同一条指令。"
  },
  {
    id: "q84", chapter: "ch9", type: "single",
    question: "哪种 CUDA 存储空间对线程是只读的、由 Host 写入，并且有缓存？",
    options: ["__shared__", "__constant__", "local memory", "global memory（__device__）"],
    answer: 1,
    explain: "__constant__ 存储在全局内存但有缓存；线程只读、Host 可写；生命周期为整个应用；适合存放只读常量数据。"
  },
  {
    id: "q85", chapter: "ch9", type: "single",
    question: "根据 CUDA 内存层次，以下访问延迟对比正确的是？",
    options: ["Shared memory 约 4 周期，Global memory 约 400 周期", "Global memory 约 4 周期，Shared memory 约 400 周期", "Registers 在片外且最慢", "Local memory 在片上且最快"],
    answer: 0,
    explain: "共享内存片上约 4 周期，全局内存片外约 400 周期；寄存器片上最快、每线程私有；局部内存片外慢（寄存器溢出/数组）。"
  },
  {
    id: "q86", chapter: "ch9", type: "single",
    question: "CUDA 程序执行的典型流程是？",
    options: ["cudaMalloc → kernel → cudaMemcpy H2D → cudaMemcpy D2H → cudaFree", "Host 分配初始化 → cudaMalloc → cudaMemcpy H2D → 启动 kernel → cudaMemcpy D2H → cudaFree", "kernel → cudaMalloc → cudaMemcpy → cudaFree", "cudaMemcpy H2D → cudaFree → kernel → cudaMalloc"],
    answer: 1,
    explain: "典型流程：Host 分配并初始化数据 → cudaMalloc 分配 GPU 内存 → cudaMemcpy H2D → kernel<<<...>>> 启动 → cudaMemcpy D2H → cudaFree 释放。"
  },
  {
    id: "q87", chapter: "ch9", type: "single",
    question: "CUDA 性能优化中的“内存合并（Memory Coalescing）”主要指？",
    options: ["把多个数组复制到 Host 内存", "同一个 warp 的线程访问连续且对齐的全局内存地址，从而合并为最少的内存事务", "把共享内存与全局内存合并使用", "把多个 kernel 合并为一个"],
    answer: 1,
    explain: "GPU 全局内存按事务访问；同一 warp 的 32 个线程访问连续且对齐的地址时会被合并为最少事务，否则拆成多次事务浪费带宽。"
  },
  {
    id: "q88", chapter: "ch9", type: "single",
    question: "同一个 warp 内的线程因条件分支走向不同执行路径，会导致什么后果？",
    options: ["硬件自动为每个线程分配独立控制单元，无影响", "硬件串行执行各分支路径（warp divergence），性能下降", "程序必然出错", "自动转换为多核并行执行"],
    answer: 1,
    explain: "warp 内线程执行同一指令；分支分歧（warp divergence）时硬件串行执行各路径，只有走该路径的线程活跃，性能下降。应尽量减少 warp 内分歧。"
  },
  {
    id: "q89", chapter: "ch9", type: "judge",
    question: "CUDA 中不同线程块之间可以通过共享内存相互通信，并且它们的执行顺序有保证。",
    answer: false,
    explain: "共享内存只在同一线程块内可见；线程块必须独立、运行到完成，执行顺序没有任何保证；块间通信需通过全局内存（并配合同步/多次 kernel）。"
  },
  {
    id: "q90", chapter: "ch9", type: "judge",
    question: "CUDA 中用 __device__ 限定的变量存储在全局内存中，所有线程可访问，不被缓存且延迟较高，生命周期为整个应用。",
    answer: true,
    explain: "按 PPT：__device__ 变量存于全局内存（not cached, high latency），所有线程可访问，生命周期为 application。"
  },
  {
    id: "q91", chapter: "ch10", type: "single",
    question: "关于 UDP 数据报通信，下列说法正确的是？",
    options: ["提供可靠字节流，自动重传丢失数据包", "不需要确认或重发，消息可能丢失或乱序，应用需自行提供可靠性检查", "只能用于服务器到客户端单向通信", "保证消息按发送方顺序到达"],
    answer: 1,
    explain: "UDP 无确认/重发，存在遗漏故障与乱序；应用需自行提供检查手段；优点是无需保证传递的开销；TCP 才是可靠字节流。"
  },
  {
    id: "q92", chapter: "ch10", type: "single",
    question: "TCP 流抽象可以隐藏网络中的许多特征，下列哪一项通常需要应用层自己处理？",
    options: ["消息丢失与重传", "消息重复与排序", "流控制", "流上传送的数据项如何匹配/解析（数据项匹配）"],
    answer: 3,
    explain: "TCP 隐藏消息大小、消息丢失、流控制、重复排序、目的地；但两个通信进程仍需对流传送的数据内容达成一致，即数据项匹配由应用处理。"
  },
  {
    id: "q93", chapter: "ch10", type: "single",
    question: "RPC 的“至多一次（At-most-once）”调用语义是指？",
    options: ["远程方法可能执行一次或根本不执行", "调用者可能收到返回结果或异常；收到结果则知道该方法恰好执行过一次", "远程方法至少执行一次，可能重复执行", "远程方法一定执行无限次"],
    answer: 1,
    explain: "至多一次：调用者收到结果则知恰好执行过一次，异常表示没有收到执行结果；实现通常需要重传请求 + 服务器过滤重复 + 重传结果。"
  },
  {
    id: "q94", chapter: "ch10", type: "single",
    question: "下列哪一项不属于 RPC 的调用语义？",
    options: ["或许（Maybe）", "至少一次（At-least-once）", "至多一次（At-most-once）", "恰好一次（Exactly-once）作为远程调用语义"],
    answer: 3,
    explain: "RPC 调用语义有 maybe、at-least-once、at-most-once；恰好一次是本地方法调用的语义，在分布式故障环境下难以直接实现。"
  },
  {
    id: "q95", chapter: "ch10", type: "single",
    question: "为什么 RPC 接口不支持引用传递？",
    options: ["因为引用类型无法序列化", "因为远程模块的内存地址在另一进程中无效，且客户不能直接访问另一进程模块的变量", "因为 IDL 不支持任何参数", "因为引用传递会导致死锁"],
    answer: 1,
    explain: "本地参数传递机制不适用于跨进程；内存地址对远程过程无效，不能作为参数或结果；in/out 参数在请求和应答消息中都必须传送值。"
  },
  {
    id: "q96", chapter: "ch10", type: "single",
    question: "MPI 程序中，MPI_Init 与 MPI_Finalize 的正确位置是？",
    options: ["MPI_Init 应是第一个 MPI 调用（除 MPI_Initialized），MPI_Finalize 应是最后一条可执行语句", "MPI_Finalize 在 MPI_Init 之前调用", "可在程序任意位置调用", "MPI_Init 可以省略，只调用 MPI_Send 即可"],
    answer: 0,
    explain: "MPI_Init 是 MPI 程序第一个调用（除 MPI_Initialized 外），启动 MPI 环境；MPI_Finalize 是最后一条可执行语句，结束并行代码；要求 main 带参数。"
  },
  {
    id: "q97", chapter: "ch10", type: "single",
    question: "在 MPI 中，若用 4 个进程运行程序，MPI_Comm_rank 得到的 rank 值范围以及缺省通信域分别是？",
    options: ["1 到 4；MPI_COMM_LOCAL", "0 到 3；MPI_COMM_WORLD", "0 到 4；MPI_COMM_WORLD", "1 到 3；MPI_COMM_WORLD"],
    answer: 1,
    explain: "MPI_Comm_rank 返回 0 到 p−1 的 rank；MPI_Init 后所有进程形成缺省组的通信域 MPI_COMM_WORLD，通信域 = 进程组 + 上下文。"
  },
  {
    id: "q98", chapter: "ch10", type: "single",
    question: "MPI_Send 函数 int MPI_Send(void* buf, int count, MPI_Datatype datatype, int dest, int tag, MPI_Comm comm) 中，dest 表示？",
    options: ["目标进程的 rank 值", "发送缓冲区起始地址", "消息标签", "要发送的元素个数"],
    answer: 0,
    explain: "buf 发送缓冲区；count 元素个数；datatype 数据类型；dest 目标进程 rank；tag 消息标签；comm 通信域。接收时需要 source/tag/comm 等匹配。"
  },
  {
    id: "q99", chapter: "ch10", type: "single",
    question: "将多个数据项组成合适消息传送格式的过程，以及消息到达后分解并生成相等数据项的过程，分别称为？",
    options: ["编码（Marshalling）/解码（Unmarshalling）", "加密/解密", "压缩/解压", "序列化/反序列化（仅 Java 术语，不适用于其他语言）"],
    answer: 0,
    explain: "Marshalling（编码）是将多个数据项组成合适消息传送格式的过程；Unmarshalling（解码）是消息到达后分解并在目的地生成相等数据项的过程。"
  },
  {
    id: "q100", chapter: "ch10", type: "single",
    question: "下列哪一项不是良构（well-formed）XML 文档的要求？",
    options: ["开始标记必须有匹配的结束标记", "所有标记必须正确嵌套", "必须有包围其他元素的唯一根元素", "每个元素必须有属性值且文档必须是二进制格式"],
    answer: 3,
    explain: "良构 XML：标记匹配、正确嵌套、唯一根元素、特殊字符用实体或 CDATA、第一行有序言；属性是可选的，XML 以文本形式存储而非二进制。"
  },
  {
    id: "q101", chapter: "ch10", type: "judge",
    question: "TCP 连接中断后，使用该连接的进程能够区分是网络故障还是另一端进程故障。",
    answer: false,
    explain: "TCP 连接中断后，通信进程不能区分网络故障还是另一端进程故障，也不能区分最近发送的消息是否已被接收。"
  },
  {
    id: "q102", chapter: "ch10", type: "judge",
    question: "MPI 是一种编程语言，并且特指某一个具体的实现版本。",
    answer: false,
    explain: "MPI 是消息传递函数库的标准/规范，支持 Fortran 和 C，不是一种语言，也不特指具体实现；具体实现包括 OpenMPI、MPICH2 等。"
  },
  {
    id: "q103", chapter: "ch11", type: "single",
    question: "MapReduce 编程模型中，map 与 reduce 函数的标准形式是？",
    options: ["map(k,v) → (k',v')；reduce(k',v') → (k',v')", "map(k,v) → <k',v'>*；reduce(k',v') → <k',v'>*", "map(k',v') → k；reduce(k,v) → v", "map 和 reduce 都只输出单个值"],
    answer: 1,
    explain: "程序员指定 map(k,v) → <k',v'>* 和 reduce(k',v') → <k',v'>*；所有相同 key 的 values 发送到同一 reducer。"
  },
  {
    id: "q104", chapter: "ch11", type: "single",
    question: "MapReduce 中，partition 函数的主要作用是？",
    options: ["决定中间 key 发送到哪个 reducer，常为 hash(k') mod R", "在 map 阶段做本地聚合", "管理 GFS 的元数据", "对输入文件进行切分"],
    answer: 0,
    explain: "partition(k', R) 将 key 空间划分给不同 reducer，常为 hash(k') mod R；combine 才用于本地聚合；输入切分由框架处理。"
  },
  {
    id: "q105", chapter: "ch11", type: "single",
    question: "关于 MapReduce 的 Combiner，下列说法正确的是？",
    options: ["Combiner 是必须运行的，且必须与 Reducer 结果完全相同", "Combiner 是可选优化，可能运行 0/1/多次，但不能影响算法正确性", "Combiner 在 Reduce 阶段之后运行", "Combiner 可以随意改变算法逻辑以提高速度"],
    answer: 1,
    explain: "Combiner 是 map 后在内存运行的 mini-reducer，可选优化，可能运行 0、1 或多次，不应影响正确性；用于减少网络流量。"
  },
  {
    id: "q106", chapter: "ch11", type: "single",
    question: "根据 GFS 的设计，文件通常按多大固定大小的 chunk 存储，并复制到多少个 chunkserver？",
    options: ["64MB；3 个以上", "4KB；2 个", "1GB；1 个", "64KB；5 个"],
    answer: 0,
    explain: "GFS 文件按固定 64MB chunk 存储；每个 chunk 复制到 3+ chunkserver 以保证可靠性；单个 master 管理元数据；无数据缓存。"
  },
  {
    id: "q107", chapter: "ch11", type: "single",
    question: "HDFS 中 NameNode 的职责不包括？",
    options: ["管理文件系统命名空间与元数据", "指引客户端到 DataNode 读写", "维护整体健康，触发块的重新复制与再平衡", "直接转发所有客户端与 DataNode 之间的块数据"],
    answer: 3,
    explain: "NameNode 只管理命名空间/元数据、协调文件操作、维护健康；数据不经过 NameNode，客户端直接与 DataNode 传输块数据。"
  },
  {
    id: "q108", chapter: "ch11", type: "single",
    question: "MapReduce 的“Big Ideas”中，关于数据与计算位置的核心思想是？",
    options: ["把数据移动到计算节点（Move data to workers）", "移动计算到数据所在节点（Move workers/processing to the data），数据存本地磁盘并在数据节点启动 worker", "所有数据集中到一台共享存储服务器", "使用昂贵的专用高速网络连接所有节点"],
    answer: 1,
    explain: "不要移动数据到 worker，而要移动 worker 到数据：数据存集群节点本地磁盘，在数据所在节点启动 worker；原因是内存装不下所有数据、磁盘 seek 慢但吞吐合理。"
  },
  {
    id: "q109", chapter: "ch11", type: "single",
    question: "In-mapper combining（在 mapper 中合并）的主要优点是？",
    options: ["实现最简单，不需要管理内存", "通过跨 map 调用保存状态做局部聚合，减少 spill/merge/网络传输，速度更快", "保证不会出现顺序相关 bug", "可以替代 Reducer"],
    answer: 1,
    explain: "In-mapper combining 将 Combiner 功能折叠进 Mapper，跨多次 map 调用保存状态（如 hashmap 局部计数），优点是速度快；缺点是需要显式内存管理、可能产生顺序相关 bug。"
  },
  {
    id: "q110", chapter: "ch11", type: "single",
    question: "与 Pairs 方式相比，Stripes 方式在词项共现计数中的主要特点是？",
    options: ["需要 shuffle 的 key-value 对更少，能更好利用 combiners，但实现更难、对象更重", "实现更简单且不需要排序", "适合事件空间任意大且不会受内存限制", "不能用于计算相对频率"],
    answer: 0,
    explain: "Stripes 输出 a → {b:count,...}，排序/shuffle 的键值对少得多，更好利用 combiners，但实现更难、关联数组更重、事件空间大小受内存限制；Pairs 简单但 pairs 数量多、combiner 机会少。"
  },
  {
    id: "q111", chapter: "ch11", type: "single",
    question: "用 Pairs 方式计算相对频率 f(B|A) 时，下列说法不正确的是？",
    options: ["需要额外为每个 b_n 发射 (a, *) 以得到 A 的总计数", "需要保证所有 a 相关 key 发送到同一 reducer", "需要定义排序顺序使 (a, *) 排在 (a, b_n) 之前，并在 reducer 中跨键值对保存状态", "由于 Pairs 已经按 (a,b) 聚合，不需要任何额外操作即可直接得到 f(B|A)"],
    answer: 3,
    explain: "Pairs 方式每个 (a,b) 只有局部计数，需要额外 (a,*) 总数、partitioner 保证同 reducer、排序让 (a,*) 先到、reducer 保存总数状态，即 order inversion 模式。"
  },
  {
    id: "q112", chapter: "ch11", type: "judge",
    question: "Combiner 可以直接用于求同一个 key 对应所有整数的平均值，不会影响正确性。",
    answer: false,
    explain: "平均值不是可结合的局部聚合：合并两个局部平均值不能得到整体平均。Combiner 必须不改变算法正确性，求均值需传 sum 与 count 或交给 Reducer。"
  },
  {
    id: "q113", chapter: "ch11", type: "judge",
    question: "MapReduce 既适合大规模索引构建，也适合对在线检索请求提供亚秒级响应。",
    answer: false,
    explain: "MapReduce 本质是批处理，优化吞吐量而非延迟，启动 mapper/reducer 开销大；索引构建适合 MapReduce，在线检索需亚秒级响应，应使用单独的基础设施。"
  },
  {
    id: "q114", chapter: "ch11", type: "judge",
    question: "MapReduce 中每个 reducer 接收到的 key 按排序顺序到达，但不同 reducer 之间没有强制的全局顺序。",
    answer: true,
    explain: "map 与 reduce 间有路障；shuffle/sort 后同一 reducer 的 key 有序到达；不同 reducer 之间无强制顺序。"
  },
  {
    id: "q115", chapter: "ch12", type: "single",
    question: "信息检索中 TF-IDF 权重的标准形式（按课程讲义）是？",
    options: ["tf_ij × log(N / df_i)", "tf_ij / df_i", "log(tf_ij) × df_i", "N / (tf_ij × df_i)"],
    answer: 0,
    explain: "词项 i 在文档 j 中的权重 w_ij = tf_ij × idf_i，idf_i = log(N/df_i)；N 为文档总数，df_i 为包含词 i 的文档数。"
  },
  {
    id: "q116", chapter: "ch12", type: "single",
    question: "关于布尔检索，下列说法正确的是？",
    options: ["按相关性得分对结果排序", "查询基于集合运算，纯布尔系统不定义结果排序，且无法控制结果集大小", "从最长的 postings list 开始遍历效率最高", "使用余弦相似度度量文档相关性"],
    answer: 1,
    explain: "布尔检索基于集合 AND/OR/NOT，把文档分为 retrieved/not-retrieved，不定义排序；所有结果同样好；查询处理应从最短 postings 开始；余弦相似度属于向量空间排序检索。"
  },
  {
    id: "q117", chapter: "ch12", type: "single",
    question: "向量空间模型（VSM）中常用的向量相似度度量是？",
    options: ["欧氏距离的倒数", "余弦相似度 cos(q,d) = (q·d)/(|q||d|)", "Jaccard 系数", "TF 值本身"],
    answer: 1,
    explain: "VSM 用向量夹角余弦（内积归一化）衡量查询与文档相似度：cos(q,d) = (q·d)/(|q|·|d|)。"
  },
  {
    id: "q118", chapter: "ch12", type: "single",
    question: "Heaps 定律描述的是？",
    options: ["词频分布满足少数词极频繁、多数词极罕见", "词表大小随文档集合大小增长的关系 M = k·T^b，在 log-log 空间近似线性", "检索响应时间与文档数量的关系", "倒排索引的压缩率"],
    answer: 1,
    explain: "Heaps 定律：M=k·T^b（M 词表大小，T 集合大小，k∈[30,100]，b∈[0.4,0.6]），log-log 线性，词表增长无界但亚线性；描述词频分布的是 Zipf 定律。"
  },
  {
    id: "q119", chapter: "ch12", type: "single",
    question: "Zipf 定律描述的词频分布特征是？",
    options: ["所有词出现频率大致相等", "少数元素出现极频繁，多数元素出现极不频繁，第 i 常见词频率约与 i 成反比", "词表大小随文档数指数增长", "文档长度服从正态分布"],
    answer: 1,
    explain: "Zipf 定律是 Power Law 特例：cf_i ∝ 1/i（或 c·i^(−s)），少数元素极频繁、多数极少；这是数据稀疏和长尾问题的根源。"
  },
  {
    id: "q120", chapter: "ch12", type: "single",
    question: "执行布尔查询 (blue AND fish) OR ham 时，为提高效率应优先遍历哪个 postings？",
    options: ["最长 postings", "最短 postings", "按字母顺序选择", "随机选择"],
    answer: 1,
    explain: "布尔查询处理通常从最短 posting list 开始，减少遍历与集合运算代价（假设 postings 已排序，遍历线性）。"
  },
  {
    id: "q121", chapter: "ch12", type: "single",
    question: "Document-at-a-Time（DAAT）检索方式的主要权衡是？",
    options: ["内存占用大，但可以提前终止", "内存占用小（好），但必须读遍所有 postings（可跳过），且磁盘 seek 较多（可 blocking）", "不需要任何累加器", "不需要访问 postings"],
    answer: 1,
    explain: "DAAT 逐文档评估所有查询词：内存占用小；需要读遍所有 postings（可用 skipping），磁盘 seek 较多（可用 blocking）；TAAT 逐词评估，内存大（hash），可提前终止。"
  },
  {
    id: "q122", chapter: "ch12", type: "single",
    question: "用 MapReduce 构建倒排索引时，初始实现（term 为 key、postings 为 value）的主要可扩放性瓶颈是？",
    options: ["Map 阶段无法解析文档", "Reducer 必须缓存同一 term 的所有 postings 才能排序，postings 可能超出内存", "shuffle 不支持字符串 key", "GFS 不支持大文件"],
    answer: 1,
    explain: "初始实现 Reducer 需要缓冲同一 key 的所有 postings 以排序，可能耗尽内存；改进是用复合 key（如 (term, docno)）让框架排序，Reducer 直接写 postings 到磁盘。"
  },
  {
    id: "q123", chapter: "ch12", type: "single",
    question: "Stupid Backoff 中，当 n-gram 计数为 0 时如何计算分数？",
    options: ["直接返回 0", "返回 α × 低一阶模型的分数，常取 α≈0.4", "使用 Laplace 加一平滑", "返回 1/V"],
    answer: 1,
    explain: "SB：若 C(w1...wn)>0 则 S=C(w1...wn)/C(w1...w_{n-1})；否则 S=α·S(w_n|w_2...w_{n-1})，常用 α=0.4；不追求真正概率分布，不做折扣。"
  },
  {
    id: "q124", chapter: "ch12", type: "single",
    question: "为什么不能用困惑度（Perplexity）来评价 Stupid Backoff 模型？",
    options: ["因为 SB 计算太慢", "因为 SB 不是真正的概率分布（所有分数之和不为 1），困惑度无定义", "因为 SB 只支持英文", "因为 SB 没有回退机制"],
    answer: 1,
    explain: "SB 不归一化为有效概率分布（不做折扣、单一 α 回退），所以无法计算困惑度；大规模机器翻译中可用 BLEU 等下游任务指标评价，SB 甚至超过 IKN。"
  },
  {
    id: "q125", chapter: "ch12", type: "judge",
    question: "训练 Interpolated Kneser-Ney（IKN）语言模型通常需要多个 MapReduce 作业（如 5 个），并使用绝对折扣与 unique single-word context 计数。",
    answer: true,
    explain: "IKN 训练：Step 0 词频、0.5 词 ID、1 n-gram counts、2 context counts、3 未平滑概率与插值权重、4 插值概率，约 5 个 MR 作业；IKN 使用绝对折扣、统计 unique single word contexts 并插值。"
  },
  {
    id: "q126", chapter: "ch12", type: "judge",
    question: "N-gram 模型中 N 越大越好，因为上下文更多且不会带来任何问题。",
    answer: false,
    explain: "N 越大上下文越多，但模型更复杂、参数更多（10 万词表 trigram 参数达 10^15），且数据稀疏问题更严重（更多未见 n-gram 概率为 0），需要平滑。"
  },
  {
    id: "q127", chapter: "ch12", type: "judge",
    question: "倒排索引的 postings 实际存储时常用 d-gap（文档号差值）代替绝对 docno，以利于压缩。",
    answer: true,
    explain: "Postings 编码：概念上存 docno 列表，实际常存 docno 之间的差值（d-gap），配合可变长编码可节省空间；位置也可存 gap。"
  },
  {
    id: "q128", chapter: "ch12", type: "judge",
    question: "MapReduce 面向吞吐量优化，启动 mapper/reducer 开销较大，因此不适合作为需要亚秒级响应的在线检索基础设施。",
    answer: true,
    explain: "MapReduce 本质是批处理，优化吞吐量而非延迟，启动开销大；索引构建适合，但在线检索需要单独基础设施（如基于分片/复制的检索集群）。"
  }
];
