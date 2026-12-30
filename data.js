/* 由《并行分布式计算_期末背诵版.md》生成：只保留期末背诵版内容 */
const COURSE_DATA = {
  "chapters": [
    {
      "id": "ch1",
      "num": "第 1 章",
      "title": "必背公式：性能评价",
      "intro": "性能评价：加速比、Amdahl、Gustafson、Sun-Ni + 例题。",
      "sections": [
        {
          "title": "1.1 加速比与效率",
          "html": "<ul><li>加速比：$S = T_1 / T_p$</li><li>效率：$E = S / p$</li></ul>"
        },
        {
          "title": "1.2 Amdahl 定律（固定问题规模）",
          "html": "<p>设串行比例为 $f$，处理器（卡）数为 $p$：</p>\n<div class=\"formula\">$$S = \\frac{1}{f + \\frac{1-f}{p}},\\qquad S \\le \\frac{1}{f}$$</div>\n<p>考虑通信、同步等额外开销 $W_o$：</p>\n<div class=\"formula\">$$S = \\frac{1}{f + \\frac{1-f}{p} + \\frac{W_o}{W}}$$</div>\n<ul><li>例题：$f=0.08,\\ p=256$，则 $S=\\frac{1}{0.08+0.92/256}\\approx 11.96$。</li></ul>"
        },
        {
          "title": "1.3 Gustafson 定律（弱扩展）",
          "html": "<div class=\"formula\">$$S = p - f(p-1) = f + (1-f)p$$</div>\n<ul><li>例题：$f=0.08,\\ p=256$，则 $S=256-0.08\\times255=235.6$。</li></ul>"
        },
        {
          "title": "1.4 Sun-Ni 定律（存储受限）",
          "html": "<div class=\"formula\">$$S = \\frac{f + (1-f)G(p)}{f + (1-f)G(p)/p}$$</div>\n<ul><li>$G(p)$ 表示存储扩大 $p$ 倍时工作负载扩大的倍数；$G(p)=1$ 退化为 Amdahl，$G(p)=p$ 退化为 Gustafson。</li></ul>"
        }
      ]
    },
    {
      "id": "ch2",
      "num": "第 2 章",
      "title": "去年真题简答题标准答案（2026/01）",
      "intro": "2026/01 回忆版 5 道简答标准答案：Amdahl、Shared Memory、Barrier、Lamport、环选举。",
      "sections": [
        {
          "title": "简答 1：Amdahl 定律及意义",
          "html": "<p><strong>内容与公式：</strong> 固定问题规模 $W$，串行比例 $f=W_s/W$，可并行部分 $1-f$，使用 $p$ 个处理器：</p>\n<div class=\"formula\">$$T_p = W\\left(f+\\frac{1-f}{p}\\right),\\qquad\nS=\\frac{T_1}{T_p}=\\frac{1}{f+\\frac{1-f}{p}}$$</div>\n<p><strong>意义：</strong></p>\n<ol><li>揭示串行瓶颈：$p\\to\\infty$ 时 $S\\to 1/f$，加速比有上界，处理器再多也不能突破。</li><li>指导优化：不能只靠增加处理器，必须减少串行部分以及通信、同步、空闲等待等开销。</li><li>适用范围：固定问题规模的强扩展；与 Gustafson 弱扩展定律互补：$S=p-f(p-1)$。</li><li>局限：假设问题规模不变，未考虑可扩放性；实际大系统可用 Gustafson / Sun-Ni 描述。</li></ol>"
        },
        {
          "title": "简答 2：Shared Memory 是什么",
          "html": "<p><strong>通用定义：</strong> 多个处理器/线程共享同一全局地址空间，通过 Load/Store 直接访问共享内存，通信由读写共享变量隐式完成；线程有私有寄存器/栈，共享代码、堆和全局数据。</p>\n<p><strong>要点：</strong></p>\n<ul><li>典型系统：UMA/SMP（访问时间相同、硬件维护 Cache 一致性）、DSM（物理分布、逻辑共享）。</li><li>编程模型：OpenMP、Pthreads、Qt 线程等。</li><li>必须用锁、原子操作、临界区、barrier 等同步机制避免数据竞争；注意伪共享。</li><li>对比消息传递 MPI：共享内存编程简单、延迟低，但共享区和 Cache 一致性是扩展瓶颈；MPI 地址空间独立，需要显式 Send/Recv。</li></ul>\n<p><strong>CUDA 语境：</strong> <code>__shared__</code> 是同一 block 内线程可见的片上共享内存，生命周期为 block，速度远快于 Global Memory；用于 tiling、数据复用、块内通信；读写前后常用 <code>__syncthreads()</code>，注意 bank conflict。</p>"
        },
        {
          "title": "简答 3：屏障 Barrier 是什么及使用场景",
          "html": "<p><strong>定义：</strong> Barrier 是一种同步点：所有参与线程/进程必须全部到达该点后，任何一个才能继续执行；它保证 barrier 之前的操作（尤其共享内存写）对所有人可见。它同步“整体进度”，不是互斥锁。</p>\n<p><strong>API 例子：</strong> OpenMP <code>#pragma omp barrier</code>；CUDA <code>__syncthreads()</code>；MPI <code>MPI_Barrier(MPI_COMM_WORLD)</code>；BSP 超级步。</p>\n<p><strong>使用场景：</strong></p>\n<ol><li>阶段间依赖：前一阶段写共享数组，后一阶段要读其他线程的结果。</li><li>CUDA 共享内存加载后：先 <code>__syncthreads()</code> 再读；覆盖共享内存前也要同步。</li><li>并行算法分阶段：并行归并、前缀和、迭代算法每轮末尾。</li><li>归约前：各线程写局部结果到共享数组后同步，再由部分线程合并。</li><li>BSP 超级步；数据并行中的梯度 AllReduce 也起到隐式 barrier 作用。</li></ol>\n<p><strong>注意：</strong> 所有参与者必须到达同一个 barrier；放在只有部分线程进入的分支中会死锁；barrier 有同步开销，不能滥用；只保证顺序/可见性，不提供互斥。</p>"
        },
        {
          "title": "简答 4：Lamport 时间的意义",
          "html": "<p><strong>背景：</strong> 分布式系统无全局物理时钟，各节点时钟存在偏移和漂移；Lamport 提出逻辑时钟，用单调递增计数器给事件打时间戳，刻画 happened-before（→）因果顺序。</p>\n<p><strong>happened-before：</strong> HB1 同进程内按先后；HB2 消息发送→接收；HB3 传递性；无 → 关系则并发。</p>\n<p><strong>规则：</strong></p>\n<ul><li>LC1：进程每执行一个事件前 $L_i \\leftarrow L_i + 1$，用新值作时间戳。</li><li>LC2：发送消息附带当前 $L_i$；接收消息 $(m,t)$ 时先 $L_j \\leftarrow \\max(L_j,t)$，再执行 LC1（加 1）。</li></ul>\n<p><strong>性质：</strong> $e\\to e&#39; \\Rightarrow L(e)&lt;L(e&#39;)$；反之不成立（并发事件的时间戳也可能一大一小）。用 $(时间戳, 进程号)$ 排序可得全局全序。</p>\n<p><strong>意义/用途：</strong></p>\n<ol><li>在无全局物理时钟的条件下提供因果顺序，是分布式排序、一致性和因果分析的基础。</li><li>用于分布式互斥（按 $(T,pid)$ 排序避免死锁）、日志/调试、冲突检测、快照等。</li><li>引出向量时钟：$e\\to e&#39; \\Leftrightarrow V(e)&lt;V(e&#39;)$，更精确但开销更大。</li></ol>\n<p><strong>注意：</strong> 逻辑时间不代表真实物理时刻；并发事件的顺序没有物理意义。</p>"
        },
        {
          "title": "简答 5：基于环的选举算法",
          "html": "<p><strong>目标：</strong> $N$ 个进程按逻辑环排列，选举具有最大标识符的进程作为协调者；每个进程只与后继通信。</p>\n<p><strong>步骤：</strong></p>\n<ol><li>初始所有进程为非参与者；任意进程可发起选举。</li><li>发起者标记为参与者，令 <code>idmsg = 自己的 ID</code>，向后继发送 <code>{elect, idmsg}</code>。</li><li>收到 elect 的进程标记参与者，取 <code>idmsg = max(idmsg, 自己的 ID)</code> 继续转发。</li><li>当某进程收到 <code>idmsg == 自己的 ID</code>，说明自己的 ID 已绕环一周且未被更大 ID 取代：该进程成为协调者，标记非参与者，向邻居发送 <code>{elected, id}</code>。</li><li>其他进程收到 elected 后记录协调者、标记非参与者并转发，直到所有进程都知道结果。</li></ol>\n<p><strong>正确性：</strong> 无故障时最大 ID 的消息必绕环回到自己，只有最大 ID 会看到 <code>idmsg == id</code>，协调者唯一；elected 绕环一周使所有进程获知。</p>\n<p><strong>性能：</strong> 最坏约 $3N-1$ 个消息、回转时间 $3N-1$；最好回转时间 $2N$。</p>\n<p><strong>缺点：</strong> 无容错，环上任一进程崩溃则环断裂、算法可能无法终止；需要故障检测和重构环。</p>"
        }
      ]
    },
    {
      "id": "ch3",
      "num": "第 3 章",
      "title": "高频概念速记",
      "intro": "PCAM、PRAM/BSP/LogP、CUDA、MapReduce、MPI、稠密矩阵。",
      "sections": [
        {
          "title": "3.1 并行计算机结构模型（6 种）",
          "html": "<ul><li><strong>SIMD</strong>：单指令多数据流。</li><li><strong>PVP</strong>：并行向量处理机，定制向量处理器 + 高带宽交叉开关 + 共享存储器。</li><li><strong>SMP</strong>：对称多处理机，商用处理器 + 总线/交叉开关 + 共享存储器，对称访问。</li><li><strong>MPP</strong>：大规模并行处理机，物理分布存储、私有地址空间、消息传递、定制高带宽低延迟网络。</li><li><strong>DSM</strong>：分布式共享存储，物理分布、逻辑共享、单一地址空间，目录维护 Cache 一致性。</li><li><strong>COW</strong>：工作站机群，低成本 MPP，商品网络、完整 OS、有本地磁盘。</li><li><strong>记忆：</strong> MIMD 包含 PVP、SMP、MPP、DSM、COW；SIMD 单独一类。</li></ul>"
        },
        {
          "title": "3.2 访存模型与 Cache 一致性（5 种）",
          "html": "<ul><li><strong>UMA</strong>：均匀访存，所有处理器访问共享内存时间相同；含 SMP 与非对称 USMP。</li><li><strong>NUMA</strong>：非均匀访存，访问本地内存快、访问远程内存慢。</li><li><strong>COMA</strong>：全 Cache 存储，无传统存储层次，数据可迁移到使用地。</li><li><strong>CC-NUMA</strong>：带 Cache 一致性的 NUMA，多用目录协议，属于 DSM。</li><li><strong>NORMA</strong>：无远程访存，所有存储器私有，仅本处理器可访问。</li><li><strong>Cache 一致性：</strong> 监听总线协议 Snoopy（靠总线广播，适合小规模总线系统）；基于目录协议 Directory（记录副本位置，避免全局广播，可扩放性好）。</li></ul>"
        },
        {
          "title": "3.3 互连网络指标与拓扑",
          "html": "<ul><li><strong>指标：</strong> 节点度、网络直径、对剖宽度（最少移去的边数）、对剖带宽（每秒通过最小对剖面的信息量）、对称性。</li><li><strong>静态拓扑：</strong> 线、环、2D Mesh、2D Torus、树/胖树、超立方；胖树最通用，2D/3D 网格适合规则矩阵计算但不灵活。</li><li><strong>动态互连：</strong> 总线、交叉开关、多级互连网络。</li><li><strong>层次：</strong> 节点内互连 → 系统域网 SAN → 局域网 LAN → 城域网 MAN → 广域网 WAN。</li></ul>"
        },
        {
          "title": "3.4 并行计算模型（PRAM / APRAM / BSP / LogP）",
          "html": "<ul><li><strong>PRAM：</strong> 共享存储器、有限/无限个相同处理器、忽略通信与存储竞争；变体 EREW（互斥读写）、CREW（并发读互斥写）、CRCW（并发读写）；CRCW 最强，EREW 可用 $\\log p$ 倍模拟 CREW/CRCW。</li><li><strong>APRAM：</strong> 异步 PRAM，每处理器有局部存储和局部时钟，无全局时钟；通过共享存储通信，依赖处需显式同步路障（barrier），由同步路障分成若干相。</li><li><strong>BSP：</strong> 块同步 / 大同步模型；超级步 = 局部计算 + 通信 + 全局同步；参数 $p$ 处理器数、$L$ 同步障时间、$g$ 带宽因子；时间 $T \\approx 计算 + 通信 + L\\times 超级步数$。</li><li><strong>LogP：</strong> 分布式存储、点对点通信；$L$ 网络延迟、$o$ 收发一条消息的额外开销、$g$ 连续收发消息的最小时间间隔（$=1/带宽$）、$P$ 处理器数。</li><li><strong>易混：</strong> BSP 的 $L$ 是同步障时间；LogP 的 $L$ 是网络延迟；BSP 有全局同步，LogP 无全局同步。</li></ul>"
        },
        {
          "title": "3.5 性能评价与可扩放性",
          "html": "<ul><li>加速比 $S=T_1/T_p$；效率 $E=S/p$；并行成本 $c(n)=t(n)\\cdot p(n)$。</li><li><strong>成本最优：</strong> 并行成本 $c(n)$ 与最坏情形下最优串行算法时间 $W(n)$ 同阶，即并行没有带来数量级额外工作量。</li><li><strong>Brent 定理：</strong> $\\max(W/p,D)\\le T_p \\le W/p + D$；$W$ 总工作量，$D$ 关键路径长度（最长依赖链）。</li><li><strong>强扩展 vs 弱扩展：</strong> 强扩展固定问题规模；弱扩展固定单处理器负载、问题规模随 $p$ 增大（Gustafson）。</li><li><strong>等效率函数 $f_E(p)$：</strong> 保持效率 $E$ 不变时，问题规模 $W$ 随处理器数 $p$ 的变化；增长越慢可扩放性越好。</li><li><strong>额外开销来源：</strong> 通信、同步、等待、竞争、冗余计算。</li></ul>"
        },
        {
          "title": "3.6 PCAM 并行算法设计四步",
          "html": "<ul><li><strong>P Partition 划分：</strong> 域分解（切数据）或功能分解（切计算）；目标是开拓并发性，任务数尽量与问题规模成比例、避免冗余。</li><li><strong>C Communication 通信：</strong> 分析任务间数据交换：局部/全局、结构化/非结构化、静态/动态、同步/异步。</li><li><strong>A Agglomeration 组合：</strong> 合并小任务、增加粒度、必要时重复计算以减少通信；注意表面-容积效应（通信 $\\propto$ 表面，计算 $\\propto$ 体积）。</li><li><strong>M Mapping 映射：</strong> 任务分配到处理器；目标是负载均衡与减少通信；NP 完全问题，常用静态/概率/动态/递归对剖等策略。</li><li><strong>特点：</strong> 前两阶段（划分、通信）机器无关；后两阶段（组合、映射）机器相关。</li></ul>"
        },
        {
          "title": "3.7 并行程序设计基础",
          "html": "<ul><li><strong>进程 vs 线程：</strong> 进程是资源分配基本单位，地址空间独立；线程是调度基本单位，共享所属进程的地址空间和资源，私有栈、寄存器；线程创建开销比进程小几个数量级。</li><li><strong>SPMD vs MPMD：</strong> SPMD 单程序多数据（执行同一程序、处理不同数据）；MPMD 多程序多数据（不同进程执行不同代码）。</li><li><strong>并行粒度：</strong> 细粒度并行度高但通信开销大；粗粒度通信少但并行度低；粒度要适中。</li><li><strong>同步：</strong> 互斥（临界区同一时刻只允许一个进入）与条件同步（等待条件被唤醒）；原语有锁、信号量、条件变量、barrier。</li><li><strong>通信：</strong> 共享变量读写（Read/Write）或消息传递（Send/Receive）；点对点通信与集合通信。</li><li><strong>常见性能问题：</strong> 线程过多开销、数据竞争、死锁、Cache 伪共享（同一 Cache 行不同数据被多线程写导致乒乓）、负载不均。</li></ul>"
        },
        {
          "title": "3.8 OpenMP 速记",
          "html": "<ul><li><strong>执行模型：</strong> Fork-Join，全局串行、局部并行；通过编译指令 <code>#pragma omp ...</code> 增量并行化。</li><li><strong>常用指令：</strong> <code>parallel for</code> 数据并行（循环变量默认私有）；<code>parallel</code> + <code>single</code>/<code>task</code> 任务并行（<code>task</code> 要在 <code>single</code> 内创建）；<code>sections</code> 任务并行。</li><li><strong>变量作用域：</strong> shared（共享）、private（每线程私有）、firstprivate（私有并用外部值初始化）、lastprivate（写回最后一次迭代值）、reduction（每线程副本后归约）。</li><li><strong>同步：</strong> <code>barrier</code>、<code>critical</code>（同一时刻一个线程）、<code>atomic</code>（单条语句原子）、<code>single</code>、<code>master</code>；<code>parallel for</code> 末尾有隐式 barrier。</li><li><strong>调度 <code>schedule</code>：</strong> static（静态分配、开销小、可能不均）；dynamic（动态均衡、开销大）；guided（分组递减，折中）。</li></ul>"
        },
        {
          "title": "3.9 CUDA 速记",
          "html": "<ul><li><strong>线程层次：</strong> Grid → Block → Thread；warp = 32 线程，SIMT；同一 warp 线程执行同一指令，分支分歧会串行化。</li><li><strong>全局索引：</strong> <code>idx = blockIdx.x * blockDim.x + threadIdx.x</code>；一个 kernel 中每个线程处理一个点，不需要写整个大循环。</li><li><strong>内存层次：</strong> Register（最快、线程私有）&gt; Shared Memory（片上、block 内共享、<code>__shared__</code>）&gt; Global Memory（片外 HBM、慢、约 400 周期）&gt; Local / Constant / Texture。</li><li><strong>同步：</strong> <code>__syncthreads()</code> 同步同一 block 内所有线程；不能放在只有部分线程进入的 if 分支；共享内存写后/读前要同步。</li><li><strong>优化：</strong> 合并访存（相邻线程读相邻对齐地址）、避免 bank conflict、循环展开、kernel 融合、减少 Host-Device 拷贝、提高 occupancy、避免 warp 分歧。</li><li><strong>易混：</strong> 共享内存需 <code>__syncthreads()</code>；全局内存慢；优化核心是减少 HBM/Global 访存。</li></ul>"
        },
        {
          "title": "3.10 分布式通信与 MPI",
          "html": "<ul><li><strong>进程间通信方式：</strong> Socket（UDP 不可靠/无连接，TCP 可靠/面向连接）、RPC/RMI（远程过程/方法调用）、MPI（消息传递函数库标准，不是语言）。</li><li><strong>MPI 基础：</strong> <code>MPI_Init</code> / <code>MPI_Finalize</code>；<code>MPI_Comm_rank</code> 得本进程 rank；<code>MPI_Comm_size</code> 得进程总数；<code>MPI_COMM_WORLD</code> 全局通信域。</li><li><strong>点对点：</strong> <code>MPI_Send</code> / <code>MPI_Recv</code>（阻塞发送/接收，带 tag 匹配）。</li><li><strong>集合通信：</strong><ul><li>broadcast：一个节点发给所有节点</li><li>scatter：根把数据分段发给各节点</li><li>gather：各节点数据收集到根</li><li>reduce：各节点数据归约（求和/最大/最小）到根</li><li>allreduce：归约后所有节点都得到结果</li><li>allgather：所有节点都得到全部数据</li><li>reduce-scatter：先归约再分段分发</li></ul></li><li>数据并行最常用 <strong>allreduce</strong>；GPU 集合通信用 <strong>NCCL</strong>。</li></ul>"
        },
        {
          "title": "3.11 MapReduce 速记",
          "html": "<ul><li><strong>模型：</strong> <code>map(k1,v1) → list(k2,v2)</code>；<code>reduce(k2, list(v2)) → list(v3)</code>；相同 key 的所有 value 送到同一 reducer。</li><li><strong>流程：</strong> Input → splits → Map → 本地溢写/合并 → Shuffle/Sort → Reduce → 输出；框架负责调度、数据分布、同步、故障检测与重启。</li><li><strong>Combiner：</strong> map 端本地预聚合，与 reduce 同签名；满足结合律/交换律且不改变结果才能用；可能运行 0/1/多次；可减少 shuffle 网络流量；in-mapper combining 在 Mapper 内维护哈希表。</li><li><strong>Partitioner：</strong> 常为 <code>hash(key) mod R</code>，控制 key 到哪个 reducer；分区数 = reducer 数。</li><li><strong>Pairs vs Stripes：</strong> 共现计数中，Pairs 输出 <code>(a,b) → count</code>，键值对多、shuffle 大；Stripes 输出 <code>a → {b:count, ...}</code>，键值对少、Combiner 效率高，但关联数组可能占内存；一条 L 个物品的记录产生 $L(L-1)/2$ 个 pair。</li><li><strong>GFS/HDFS：</strong> 文件按大块（如 64 MB）存储，多副本（如 3 份），单 master/NameNode 管元数据，大文件顺序流式读，<strong>移动计算到数据附近</strong>。</li><li><strong>应用：</strong> WordCount、文档去重、倒排索引、PageRank/图算法。</li></ul>"
        },
        {
          "title": "3.12 分布式同步补充概念",
          "html": "<ul><li><strong>时钟偏移 vs 漂移：</strong> 偏移是两个时钟当前读数的瞬间差异；漂移是单个时钟相对完美参考时钟走得快/慢；漂移率是单位时间偏移量。</li><li><strong>外部同步 vs 内部同步：</strong> 外部同步是与 UTC 等权威时间源对齐；内部同步是系统中各时钟彼此一致；外部同步范围 $D$ 可推出内部同步范围 $2D$。</li><li><strong>同步算法：</strong><ul><li><strong>Cristian：</strong> 客户向时间服务器请求时间，用往返时间中点估计，设时钟为 $t+T_{\\text{round}}/2$；单服务器有单点故障。</li><li><strong>Berkeley：</strong> master 轮询各 slave，取所有时钟平均值，把调整量发回 slave；用于内部同步。</li><li><strong>NTP：</strong> 层次化同步子网，主服务器接 UTC，二级服务器再同步；用 UDP，支持组播/过程调用/对称模式。</li></ul></li><li><strong>向量时钟：</strong> 每个进程维护 $N$ 维向量；发送附整个向量；接收时逐分量取 max；性质 $e\\to e&#39; \\Leftrightarrow V(e)&lt;V(e&#39;)$，互不 $\\le$ 则并发；开销随进程数线性增长。</li><li><strong>分布式互斥三项要求：</strong> ME1 安全性（同一时刻最多一个进临界区）；ME2 活性（无死锁/无饥饿）；ME3 顺序性（按 happened-before 顺序进入）。</li><li><strong>分布式互斥算法：</strong> 集中式（服务器授权，有单点故障/瓶颈）；令牌环（令牌循环，环断不能容错）；组播+Lamport 时间戳（按 $(T,pid)$ 排序避免死锁）；Maekawa（投票集两两相交，消息量约 $O(\\sqrt N)$，需时间戳防死锁）。</li><li><strong>Bully 算法：</strong> 同步系统用超时检测故障，向更大 ID 进程发选举消息；最好 $N-2$ 个消息，最坏 $O(N^2)$ 个消息。</li></ul>"
        },
        {
          "title": "3.13 稠密矩阵并行",
          "html": "<ul><li><strong>划分：</strong> 带状划分（1D，按行/列）；棋盘划分（2D 分块）。</li><li><strong>矩阵乘：</strong><ul><li><strong>简单分块：</strong> 各处理器算部分结果，最后汇总；</li><li><strong>Cannon：</strong> A 按行循环左移、B 按列循环上移，每步与邻居通信，适合 2D Mesh；</li><li><strong>Fox：</strong> A 行广播、B 列循环上移；</li><li><strong>Systolic：</strong> 脉动阵列，数据有节奏流动，高吞吐；</li><li><strong>DNS：</strong> 用 $n^3$ 个处理器，时间 $O(\\log n)$，但不是成本最优。</li></ul></li><li><strong>复杂度：</strong> Cannon/Fox 计算 $O(n^3/p)$，通信 $O(n^2/\\sqrt p)$。</li></ul>"
        },
        {
          "title": "3.14 三大墙",
          "html": "<ul><li><strong>存储墙：</strong> 存储器访问能力落后于处理部件计算能力。</li><li><strong>编程墙：</strong> 系统结构复杂、同构异构并存，并行程序编写困难。</li><li><strong>功耗墙：</strong> 超大规模系统总功耗越来越高。</li><li>另：大模型语境还有 <strong>计算墙、显存墙、通信墙</strong>（最后一大讲内容，了解即可）。</li></ul>"
        }
      ]
    },
    {
      "id": "ch4",
      "num": "第 4 章",
      "title": "去年真题算法题标准答案（2026/01）",
      "intro": "2026/01 回忆版 4 道算法标准答案：并行归并、CUDA 内积、MapReduce 物品对/去重、PSRS。",
      "sections": [
        {
          "title": "算法 1：共享内存的并行归并排序",
          "html": "<p><strong>思路：</strong> 数组对半 <code>[l,m)</code>、<code>[m,r)</code>，并行递归排序左右子区间，再归并；整个数组和 tmp 在同一共享地址空间，子区间不相交可并行；归并前必须等两个子任务完成。</p>\n<p><strong>核心代码：</strong></p>\n<pre><code>void merge_range(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int m, int r) {\n    int i = l, j = m, k = l;\n    while (i &lt; m &amp;&amp; j &lt; r) tmp[k++] = (a[i] &lt;= a[j]) ? a[i++] : a[j++];\n    while (i &lt; m) tmp[k++] = a[i++];\n    while (j &lt; r) tmp[k++] = a[j++];\n    for (int x = l; x &lt; r; ++x) a[x] = tmp[x];\n}\n\nvoid parallel_merge_sort(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int r) {\n    const int THRESHOLD = 1024;\n    if (r - l &lt;= 1) return;\n    if (r - l &lt;= THRESHOLD) { sort(a.begin()+l, a.begin()+r); return; }\n    int m = l + (r - l) / 2;\n    #pragma omp task shared(a, tmp) firstprivate(l, m)\n    parallel_merge_sort(a, tmp, l, m);\n    #pragma omp task shared(a, tmp) firstprivate(m, r)\n    parallel_merge_sort(a, tmp, m, r);\n    #pragma omp taskwait\n    merge_range(a, tmp, l, m, r);\n}\n\n// 启动：\n#pragma omp parallel\n{\n    #pragma omp single\n    parallel_merge_sort(a, tmp, 0, n);\n}</code></pre>\n<p><strong>正确性：</strong> 左右区间不相交不写冲突；<code>taskwait</code> 保证子区间有序后再归并；tmp 按区间使用不冲突；小规模串行不改变结果。</p>\n<p><strong>复杂度：</strong> 总工作量 $O(n\\log n)$，空间 $O(n)$；阈值减少任务开销。</p>\n<p><strong>易错：</strong> 忘记 <code>taskwait</code>；task 在 parallel 外；只用单线程；区间边界错（<code>r-l&lt;=1</code>）。</p>"
        },
        {
          "title": "算法 2：CUDA 实现向量内积",
          "html": "<p><strong>思路：</strong> 每线程算一个乘积 <code>a[idx]*b[idx]</code>，块内用 shared memory 做树形归约；各 block 部分和再用第二个 kernel 或 <code>atomicAdd</code> 汇总。</p>\n<p><strong>核心代码（两阶段）：</strong></p>\n<pre><code>#define BLOCK 256\n\n__global__ void dot_partial(const float* a, const float* b, float* partial, int n) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    int idx = blockIdx.x * blockDim.x + tid;\n    float v = 0.0f;\n    if (idx &lt; n) v = a[idx] * b[idx];\n    cache[tid] = v;\n    __syncthreads();\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) partial[blockIdx.x] = cache[0];\n}\n\n__global__ void dot_final(const float* partial, float* result, int m) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    float v = 0.0f;\n    for (int i = tid; i &lt; m; i += blockDim.x) v += partial[i];\n    cache[tid] = v;\n    __syncthreads();\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) *result = cache[0];\n}</code></pre>\n<p><strong>Host 流程：</strong> <code>cudaMalloc</code> 分配 → <code>cudaMemcpy</code> H2D → 启动 <code>dot_partial&lt;&lt;&lt;blocks,BLOCK&gt;&gt;&gt;</code> → <code>dot_final&lt;&lt;&lt;1,BLOCK&gt;&gt;&gt;</code> → <code>cudaMemcpy</code> D2H → <code>cudaFree</code>。</p>\n<p><strong>要点：</strong> 越界线程乘积置 0；树形归约每轮改 shared 后必须 <code>__syncthreads()</code>；<code>__syncthreads()</code> 不能放在发散的 if 分支；相邻线程读相邻元素是合并访问；atomicAdd 版先清零 result，仅 <code>tid==0</code> 原子加。</p>\n<p><strong>易错：</strong> 忘越界判断；忘同步或放进 if；只用一个 block 处理全部；忘跨步循环；忘 H2D/D2H 拷贝。</p>"
        },
        {
          "title": "算法 3：MapReduce 统计物品对出现次数",
          "html": "<p><strong>定义：</strong> 输入 <code>record_id → 物品列表</code>，统计同一记录中共同出现的无序物品对次数；对每条记录去重、规范成 <code>a&lt;b</code>；$L$ 个不同物品产生 $\\binom{L}{2}=L(L-1)/2$ 个键值对。</p>\n<p><strong>伪代码：</strong></p>\n<pre><code>map(record_id, items):\n    items = sort(unique(items))\n    for i = 0 to len(items)-2:\n        for j = i+1 to len(items)-1:\n            emit((items[i], items[j]), 1)\n\ncombine(pair, values):          // 可选\n    emit(pair, sum(values))\n\nreduce(pair, values):\n    emit(pair, sum(values))</code></pre>\n<p><strong>Combiner：</strong> 可用，求和满足结合律/交换律；先在 map 端合并可大幅减少 shuffle；可用 in-mapper combining 维护哈希表。</p>\n<p><strong>若题意是相邻物品对：</strong> <code>for i=0..L-2: emit((items[i],items[i+1]),1)</code>。答题先说明假设。</p>\n<p><strong>变体：精确去重（幻灯片原题）</strong></p>\n<pre><code>map(text, doc_id):\n    emit(hash(text), doc_id)\n\nreduce(key, values):\n    emit(key, first(values))</code></pre>\n<ul><li><strong>可以用 Combiner</strong>：每组保留一个满足结合律/幂等，本地先去重不改变最终结果。</li></ul>"
        },
        {
          "title": "算法 4：分布式并行 PSRS 排序",
          "html": "<p><strong>基本思想：</strong> $p$ 个处理器各有本地内存；每处理器先排序本地段；正则采样选全局主元并广播；按主元把本地数据切成 $p$ 段；all-to-all 交换，把第 $j$ 段发给 $P_j$；每处理器把收到的 $p$ 个有序段归并，拼接即全局有序。</p>\n<p><strong>八步：</strong></p>\n<ol><li>均匀划分：$n$ 个元素分 $p$ 段，每段 $m=n/p$，$P_i$ 得 $A_i$。</li><li>局部排序：各 $P_i$ 串行排序 $A_i$。</li><li>正则采样：每个 $P_i$ 取 $p$ 个样本 <code>sample[j]=A_i[j*m/p]</code>（$j=0..p-1$，等价每隔 $n/p^2$ 取一个），共 $p^2$ 个样本。</li><li>样本排序与选主元：收集 $p^2$ 个样本排序；取 0-based 下标 <code>(k+1)p-1</code>（$k=0..p-2$），即第 $p,2p,\\dots,(p-1)p$ 个样本，共 $p-1$ 个主元；广播给所有处理器。</li><li>主元划分：各 $P_i$ 把本段切成 $p$ 个桶 $B_i[0..p-1]$（边界用统一 upper_bound 规则）。</li><li>全局交换：all-to-all，$P_i$ 把 $B_i[j]$ 发给 $P_j$；$P_j$ 收到 $p$ 个有序段。</li><li>归并：每个 $P_j$ 对收到的 $p$ 个有序段做 $p$ 路归并，得本地有序块 $C_j$。</li><li>输出：按 $P_0,P_1,\\dots,P_{p-1}$ 拼接 $C_j$。</li></ol>\n<p><strong>MPI 关键词：</strong> <code>MPI_Gather</code> 收集样本、<code>MPI_Bcast</code> 广播主元、<code>MPI_Alltoall</code>/<code>MPI_Alltoallv</code> 交换桶、本地 $p$ 路归并。</p>\n<p><strong>复杂度：</strong> 局部排序 $O\\!\\left(\\frac{n}{p}\\log\\frac{n}{p}\\right)$；样本排序 $O(p^2\\log p)$；每处理器收发约 $n/p$ 数据；空间 $O(n/p+p)$。</p>\n<p><strong>易错：</strong> 样本数 $p^2$、主元数 $p-1$ 记错；忘广播；第 $j$ 段应发 $P_j$；PSRS 是分布式存储算法，不是共享内存归并排序。</p>"
        }
      ]
    }
  ]
};
