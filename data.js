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
          "title": "3.1 必背概念",
          "html": "<ul><li><strong>PCAM 并行算法设计四步：</strong> P Partition 切分；C Communication 通信；A Agglomeration 组合/合并；M Mapping 映射。按样本切→数据并行，按层切→流水线并行，按矩阵切→张量并行。</li><li><strong>PRAM：</strong> 共享内存、无限处理器、忽略通信代价。</li><li><strong>BSP：</strong> 超步 = 计算 + 通信 + 全局同步（barrier）。</li><li><strong>LogP：</strong> L 延迟、O 开销、G 间隔、P 处理器；刻画点对点网络通信。</li><li><strong>CUDA 核心：</strong> 层次 Grid → Block → Thread，warp = 32 线程；全局索引 <code>idx = blockIdx.x*blockDim.x + threadIdx.x</code>；kernel 每线程处理一个点；用 shared memory 做 tiling/归约；<code>__syncthreads()</code> 不能放在发散的 if 分支；优化：合并访问、循环展开、kernel 融合。</li><li><strong>MapReduce 核心：</strong> <code>map(k1,v1) → list(k2,v2)</code>；<code>reduce(k2, list(v2)) → list(v3)</code>；Combiner 做 map 端本地预聚合（满足结合律/幂等才安全）；Partitioner 控制 key 分发；shuffle、排序、分组、容错由框架完成；应用：WordCount、文档去重、倒排索引。</li><li><strong>MPI 集合通信：</strong> broadcast（一→所有）；scatter（根分段发给各节点）；gather（各节点数据收回到根）；reduce（归约到根）；allreduce（归约后所有节点都有结果）；allgather（所有节点拿到全部数据）；reduce-scatter（归约后分段分发）。数据并行最常用 allreduce；GPU 集合通信用 NCCL。</li><li><strong>稠密矩阵并行：</strong> 按行/列带状划分；2D 棋盘分块 + Cannon 循环移位相乘；切得越细并行度高，但通信和加法开销变大。</li></ul>"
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
