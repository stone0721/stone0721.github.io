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
          "title": "3.1 结构模型与访存模型",
          "html": "<ul><li><strong>六类结构：</strong> SIMD（单指令多数据）；PVP（向量处理机 + 交叉开关 + 共享存储）；SMP（对称多处理，共享存储）；MPP（物理分布存储、消息传递、定制高带宽网络）；DSM（物理分布、逻辑共享、单一地址空间）；COW（工作站机群，商品网络 + 完整 OS + 本地磁盘）。MIMD 含 PVP/SMP/MPP/DSM/COW，SIMD 单独一类。</li><li><strong>五类访存：</strong> UMA（访问时间相同）；NUMA（本地快、远程慢）；COMA（全 Cache 存储，数据可迁移）；CC-NUMA（带 Cache 一致性的 NUMA，目录协议）；NORMA（无远程访存，全私有）。</li><li><strong>Cache 一致性：</strong> 监听协议 Snoopy（总线广播，小规模）；目录协议 Directory（记录副本位置，可扩放）。</li></ul>"
        },
        {
          "title": "3.2 并行计算模型（简答高频）",
          "html": "<ul><li><strong>PRAM：</strong> 共享内存、无限处理器、忽略通信；变体 EREW / CREW / CRCW，CRCW 最强。</li><li><strong>APRAM：</strong> 异步 PRAM，每处理器局部存储和局部时钟，显式 barrier 分相。</li><li><strong>BSP：</strong> 超级步 = 计算 + 通信 + 全局同步；参数 $p$、$L$ 同步障时间、$g$ 带宽因子；$T\\approx 计算+通信+L\\times 超级步数$。</li><li><strong>LogP：</strong> $L$ 网络延迟、$O$ 收发开销、$G$ 消息间隔、$P$ 处理器数；易混：BSP 的 $L$ 是同步时间，LogP 的 $L$ 是网络延迟。</li></ul>"
        },
        {
          "title": "3.3 性能基础与 PCAM",
          "html": "<ul><li>加速比 $S=T_1/T_p$；效率 $E=S/p$；成本 $c=t\\cdot p$。</li><li><strong>成本最优：</strong> 并行成本与最优串行算法时间同阶。</li><li><strong>Brent 定理：</strong> $\\max(W/p,D)\\le T_p\\le W/p+D$（$W$ 总工作量，$D$ 关键路径）。</li><li><strong>等效率函数 $f_E(p)$：</strong> 保持效率不变时问题规模随 $p$ 的变化；增长越慢可扩放性越好。</li><li><strong>PCAM：</strong> P 划分（数据/功能分解）→ C 通信 → A 组合（合并小任务、增加粒度、重复计算减通信）→ M 映射（负载均衡）；前两阶段机器无关，后两阶段机器相关。</li></ul>"
        },
        {
          "title": "3.4 并行编程基础与 OpenMP",
          "html": "<ul><li><strong>进程 vs 线程：</strong> 进程是资源分配基本单位、地址空间独立；线程是调度基本单位、共享进程地址空间、私有栈/寄存器，创建开销小。</li><li><strong>同步：</strong> 互斥（临界区同一时刻只一个）与条件同步；原语：锁、信号量、条件变量、barrier。</li><li><strong>伪共享 False Sharing：</strong> 同一 Cache 行中逻辑不同数据被多个线程写，导致缓存行来回移动。</li><li><strong>SPMD</strong>（单程序多数据）vs <strong>MPMD</strong>（多程序多数据）；粒度适中：细粒度通信多，粗粒度并行度低。</li><li><strong>OpenMP：</strong> Fork-Join；<code>parallel for</code> 数据并行，<code>task</code>/<code>sections</code> 任务并行；作用域 shared/private/firstprivate/lastprivate/reduction；同步 barrier/critical/atomic；调度 static/dynamic/guided。</li></ul>"
        },
        {
          "title": "3.5 CUDA 速记",
          "html": "<ul><li><strong>线程层次：</strong> Grid → Block → Thread；warp = 32 线程，SIMT，分支分歧会串行化。</li><li><strong>全局索引：</strong> <code>idx = blockIdx.x*blockDim.x + threadIdx.x</code>；kernel 每个线程处理一个点。</li><li><strong>内存层次：</strong> Register &gt; Shared Memory（block 内共享，<code>__shared__</code>）&gt; Global Memory（片外 HBM、约 400 周期）&gt; Local / Constant / Texture。</li><li><strong>同步：</strong> <code>__syncthreads()</code> 同步 block 内线程，不能放在发散的 if 分支。</li><li><strong>优化：</strong> 合并访存、避免 bank conflict、循环展开、kernel 融合、减少 Host-Device 拷贝、提高 occupancy、避免 warp 分歧。</li></ul>"
        },
        {
          "title": "3.6 MPI 与 MapReduce",
          "html": "<ul><li><strong>MPI：</strong> 消息传递函数库标准；<code>rank/size/MPI_COMM_WORLD</code>；<code>MPI_Send/Recv</code> 点对点。</li><li><strong>集合通信：</strong> broadcast 一→全；scatter 根分段发；gather 各段收根；reduce 归约到根；allreduce 归约后所有节点有结果；allgather 所有节点得全部；reduce-scatter 归约后分段分发。</li><li><strong>MapReduce：</strong> <code>map(k1,v1)→list(k2,v2)</code>；<code>reduce(k2,list(v2))→list(v3)</code>；相同 key 到同一 reducer。</li><li><strong>Combiner：</strong> map 端本地预聚合，满足结合律/交换律且不改结果才可用，可执行 0/1/多次；<strong>Partitioner：</strong> <code>hash(key) mod R</code>。</li><li><strong>Pairs vs Stripes：</strong> Pairs 输出 <code>(a,b)→count</code>；Stripes 输出 <code>a→{b:count,...}</code>；$L$ 个物品共现产生 $L(L-1)/2$ 对。</li><li><strong>GFS/HDFS：</strong> 大块（64MB）、多副本、单 master/NameNode 管元数据、移动计算到数据附近。</li></ul>"
        },
        {
          "title": "3.7 分布式同步",
          "html": "<ul><li><strong>时钟偏移：</strong> 两时钟当前读数差；<strong>漂移：</strong> 单时钟相对参考走得快/慢。</li><li><strong>Cristian：</strong> 向时间服务器请求，用往返时间中点估计 $t+T_{round}/2$；<strong>Berkeley：</strong> master 轮询取平均；<strong>NTP：</strong> 层次化同步子网，UDP。</li><li><strong>向量时钟：</strong> 每进程维护 $N$ 维向量，接收逐分量取 max；$e\\to e&#39;\\Leftrightarrow V(e)&lt;V(e&#39;)$；互不 $\\le$ 则并发。</li><li><strong>分布式互斥：</strong> ME1 安全（同时最多一个）、ME2 活性、ME3 顺序性；集中式 / 令牌环 / 组播+时间戳 / Maekawa。</li><li><strong>选举：</strong> 环选举最坏 $3N-1$ 消息（最好 $2N$），无容错；Bully 同步超时，最好 $N-2$，最坏 $O(N^2)$。</li></ul>"
        },
        {
          "title": "3.8 稠密矩阵与三大墙",
          "html": "<ul><li><strong>矩阵划分：</strong> 带状（按行/列）、棋盘（2D 分块）。</li><li><strong>矩阵乘：</strong> Cannon（A 行左移、B 列上移，2D Mesh）；Fox（行广播 + B 列上移）；Systolic（脉动阵列）；DNS（$n^3$ 处理器，$O(\\log n)$，非成本最优）。</li><li><strong>三大墙：</strong> 存储墙（访存落后计算）、编程墙（并行编程难）、功耗墙（总功耗高）。</li></ul>"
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
          "html": "<p><strong>思路：</strong> 数组对半 <code>[l,m)</code>、<code>[m,r)</code>，并行递归排序左右子区间，再归并；整个数组和 tmp 在同一共享地址空间，子区间不相交可并行；归并前必须等两个子任务完成。</p>\n<p><strong>伪代码（先背这个）：</strong></p>\n<pre><code>parallel_merge_sort(l, r):\n    if r - l &lt;= 1: return\n    if r - l &lt;= THRESHOLD:\n        serial_sort(l, r); return\n    m = (l + r) / 2\n    parallel:  parallel_merge_sort(l, m)\n               parallel_merge_sort(m, r)\n    wait both                 // OpenMP: #pragma omp taskwait\n    merge(a[l..m), a[m..r)) → tmp → copy back to a</code></pre>\n<p><strong>核心代码：</strong></p>\n<pre><code>void merge_range(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int m, int r) {\n    int i = l, j = m, k = l;\n    while (i &lt; m &amp;&amp; j &lt; r) tmp[k++] = (a[i] &lt;= a[j]) ? a[i++] : a[j++];\n    while (i &lt; m) tmp[k++] = a[i++];\n    while (j &lt; r) tmp[k++] = a[j++];\n    for (int x = l; x &lt; r; ++x) a[x] = tmp[x];\n}\n\nvoid parallel_merge_sort(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int r) {\n    const int THRESHOLD = 1024;\n    if (r - l &lt;= 1) return;\n    if (r - l &lt;= THRESHOLD) { sort(a.begin()+l, a.begin()+r); return; }\n    int m = l + (r - l) / 2;\n    #pragma omp task shared(a, tmp) firstprivate(l, m)\n    parallel_merge_sort(a, tmp, l, m);\n    #pragma omp task shared(a, tmp) firstprivate(m, r)\n    parallel_merge_sort(a, tmp, m, r);\n    #pragma omp taskwait\n    merge_range(a, tmp, l, m, r);\n}\n\n// 启动：\n#pragma omp parallel\n{\n    #pragma omp single\n    parallel_merge_sort(a, tmp, 0, n);\n}</code></pre>\n<p><strong>正确性：</strong> 左右区间不相交不写冲突；<code>taskwait</code> 保证子区间有序后再归并；tmp 按区间使用不冲突；小规模串行不改变结果。</p>\n<p><strong>复杂度：</strong> 总工作量 $O(n\\log n)$，空间 $O(n)$；阈值减少任务开销。</p>\n<p><strong>易错：</strong> 忘记 <code>taskwait</code>；task 在 parallel 外；只用单线程；区间边界错（<code>r-l&lt;=1</code>）。</p>"
        },
        {
          "title": "算法 2：CUDA 实现向量内积",
          "html": "<p><strong>思路：</strong> 每线程算一个乘积 <code>a[idx]*b[idx]</code>，块内用 shared memory 做树形归约；各 block 部分和再用第二个 kernel 或 <code>atomicAdd</code> 汇总。</p>\n<p><strong>伪代码（先背这个）：</strong></p>\n<pre><code>dot_partial(a, b, partial, n):\n    tid = threadIdx.x\n    idx = blockIdx.x * blockDim.x + tid\n    v = (idx &lt; n) ? a[idx] * b[idx] : 0\n    shared[tid] = v\n    __syncthreads()\n    for s = blockDim.x/2; s &gt; 0; s /= 2:\n        if tid &lt; s: shared[tid] += shared[tid+s]\n        __syncthreads()\n    if tid == 0: partial[blockIdx.x] = shared[0]\n\ndot_final(partial, result, m):\n    每线程跨步累加 partial → shared[tid]\n    __syncthreads()\n    同样做一次树形归约\n    if tid == 0: result = shared[0]</code></pre>\n<p><strong>核心代码（两阶段）：</strong></p>\n<pre><code>#define BLOCK 256\n\n__global__ void dot_partial(const float* a, const float* b, float* partial, int n) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    int idx = blockIdx.x * blockDim.x + tid;\n    float v = 0.0f;\n    if (idx &lt; n) v = a[idx] * b[idx];\n    cache[tid] = v;\n    __syncthreads();\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) partial[blockIdx.x] = cache[0];\n}\n\n__global__ void dot_final(const float* partial, float* result, int m) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    float v = 0.0f;\n    for (int i = tid; i &lt; m; i += blockDim.x) v += partial[i];\n    cache[tid] = v;\n    __syncthreads();\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) *result = cache[0];\n}</code></pre>\n<p><strong>Host 流程：</strong> <code>cudaMalloc</code> 分配 → <code>cudaMemcpy</code> H2D → 启动 <code>dot_partial&lt;&lt;&lt;blocks,BLOCK&gt;&gt;&gt;</code> → <code>dot_final&lt;&lt;&lt;1,BLOCK&gt;&gt;&gt;</code> → <code>cudaMemcpy</code> D2H → <code>cudaFree</code>。</p>\n<p><strong>要点：</strong> 越界线程乘积置 0；树形归约每轮改 shared 后必须 <code>__syncthreads()</code>；<code>__syncthreads()</code> 不能放在发散的 if 分支；相邻线程读相邻元素是合并访问；atomicAdd 版先清零 result，仅 <code>tid==0</code> 原子加。</p>\n<p><strong>易错：</strong> 忘越界判断；忘同步或放进 if；只用一个 block 处理全部；忘跨步循环；忘 H2D/D2H 拷贝。</p>"
        },
        {
          "title": "算法 3：MapReduce 统计物品对出现次数",
          "html": "<p><strong>定义：</strong> 输入 <code>record_id → 物品列表</code>，统计同一记录中共同出现的无序物品对次数；对每条记录去重、规范成 <code>a&lt;b</code>；$L$ 个不同物品产生 $\\binom{L}{2}=L(L-1)/2$ 个键值对。</p>\n<p><strong>伪代码（背这个，不需要写完整程序）：</strong></p>\n<pre><code>map(record_id, items):\n    items = sort(unique(items))\n    for i = 0 to len(items)-2:\n        for j = i+1 to len(items)-1:\n            emit((items[i], items[j]), 1)\n\ncombine(pair, values):          // 可选\n    emit(pair, sum(values))\n\nreduce(pair, values):\n    emit(pair, sum(values))</code></pre>\n<p><strong>Combiner：</strong> 可用，求和满足结合律/交换律；先在 map 端合并可大幅减少 shuffle；可用 in-mapper combining 维护哈希表。</p>\n<p><strong>若题意是相邻物品对：</strong> <code>for i=0..L-2: emit((items[i],items[i+1]),1)</code>。答题先说明假设。</p>\n<p><strong>变体：精确去重（幻灯片原题）</strong></p>\n<pre><code>map(text, doc_id):\n    emit(hash(text), doc_id)\n\nreduce(key, values):\n    emit(key, first(values))</code></pre>\n<ul><li><strong>可以用 Combiner</strong>：每组保留一个满足结合律/幂等，本地先去重不改变最终结果。</li></ul>"
        },
        {
          "title": "算法 4：分布式并行 PSRS 排序",
          "html": "<p><strong>基本思想：</strong> $p$ 个处理器各有本地内存；每处理器先排序本地段；正则采样选全局主元并广播；按主元把本地数据切成 $p$ 段；all-to-all 交换，把第 $j$ 段发给 $P_j$；每处理器把收到的 $p$ 个有序段归并，拼接即全局有序。</p>\n<p><strong>八步：</strong></p>\n<ol><li>均匀划分：$n$ 个元素分 $p$ 段，每段 $m=n/p$，$P_i$ 得 $A_i$。</li><li>局部排序：各 $P_i$ 串行排序 $A_i$。</li><li>正则采样：每个 $P_i$ 取 $p$ 个样本 <code>sample[j]=A_i[j*m/p]</code>（$j=0..p-1$，等价每隔 $n/p^2$ 取一个），共 $p^2$ 个样本。</li><li>样本排序与选主元：收集 $p^2$ 个样本排序；取 0-based 下标 <code>(k+1)p-1</code>（$k=0..p-2$），即第 $p,2p,\\dots,(p-1)p$ 个样本，共 $p-1$ 个主元；广播给所有处理器。</li><li>主元划分：各 $P_i$ 把本段切成 $p$ 个桶 $B_i[0..p-1]$（边界用统一 upper_bound 规则）。</li><li>全局交换：all-to-all，$P_i$ 把 $B_i[j]$ 发给 $P_j$；$P_j$ 收到 $p$ 个有序段。</li><li>归并：每个 $P_j$ 对收到的 $p$ 个有序段做 $p$ 路归并，得本地有序块 $C_j$。</li><li>输出：按 $P_0,P_1,\\dots,P_{p-1}$ 拼接 $C_j$。</li></ol>\n<p><strong>伪代码：</strong></p>\n<pre><code>每个处理器 Pi（本地数组 A[i]，长度 m = n/p）：\n    sort(A[i])\n    取 p 个样本 sample[j] = A[i][j*m/p]\n    收集全部 p² 个样本到 rank 0\n    rank 0 排序样本，取 p-1 个主元（下标 (k+1)*p-1）\n    广播主元\n    按主元把 A[i] 分成 p 个桶 B[i][0..p-1]\n    all-to-all：把 B[i][j] 发给 P_j\n    对收到的 p 个有序段做 p 路归并 → C[i]</code></pre>\n<p><strong>MPI 关键词：</strong> <code>MPI_Gather</code> 收集样本、<code>MPI_Bcast</code> 广播主元、<code>MPI_Alltoall</code>/<code>MPI_Alltoallv</code> 交换桶、本地 $p$ 路归并。</p>\n<p><strong>复杂度：</strong> 局部排序 $O\\!\\left(\\frac{n}{p}\\log\\frac{n}{p}\\right)$；样本排序 $O(p^2\\log p)$；每处理器收发约 $n/p$ 数据；空间 $O(n/p+p)$。</p>\n<p><strong>易错：</strong> 样本数 $p^2$、主元数 $p-1$ 记错；忘广播；第 $j$ 段应发 $P_j$；PSRS 是分布式存储算法，不是共享内存归并排序。</p>"
        }
      ]
    }
  ]
};
