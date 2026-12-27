/* 往年期末真题专项：5 道简答 + 4 道算法编程 + 答题模板（来自用户提供的 2026/01 回忆版） */
const EXAM_CHAPTER = {
  id: "exam",
  num: "期末专项",
  title: "往年期末真题：简答 + 算法编程（70 分）",
  intro: "按回忆版试卷逐题讲解：Amdahl、Shared Memory、Barrier、Lamport 时间、环选举算法，以及并行归并排序、CUDA 向量内积、MapReduce 物品对计数、分布式 PSRS。重点给可落笔的答案与可运行代码。",
  sections: [
    {
      title: "考情分析与复习优先级",
      html: "<div class='note'><b>回忆版试卷结构（2026/01）：</b>简答题 5 道：Amdahl 定律及意义、Shared Memory 是什么、屏障 Barrier 是什么及使用场景、Lamport 时间意义、基于环的选举算法。算法/编程题 4 道：共享内存的并行归并排序、CUDA 实现向量内积、MapReduce 统计物品对出现次数、分布并行 PSRS。用户提示：算法编程题约占 70 分。</div><table><thead><tr><th>题型</th><th>对应课程章节</th><th>复习重点</th><th>可延伸的变式</th></tr></thead><tbody><tr><td>Amdahl 定律</td><td>第 4 章、第 16 章</td><td>公式、f 含义、上限 1/f、含开销形式、意义与局限</td><td>Gustafson、Sun-Ni、强/弱扩展、MFU</td></tr><tr><td>Shared Memory</td><td>第 1、7、8、9 章</td><td>共享存储系统/编程模型 + CUDA __shared__ 两种语境</td><td>UMA/SMP、OpenMP、false sharing、bank conflict</td></tr><tr><td>Barrier</td><td>第 8、9、14、16 章</td><td>语义、使用场景、OpenMP/CUDA/MPI 对应、死锁</td><td>BSP 超级步、__syncthreads、MPI_Barrier</td></tr><tr><td>Lamport 时间</td><td>第 14 章</td><td>happened-before、LC1/LC2、全序、意义与局限</td><td>向量时钟、互斥算法时间戳排序</td></tr><tr><td>环选举算法</td><td>第 14 章</td><td>消息流程、最大 ID、消息数 3N−1/2N、无容错</td><td>Bully 算法、协调者故障恢复</td></tr><tr><td>并行归并排序</td><td>第 7、8 章</td><td>OpenMP task/taskwait 或 parallel for 分层归并、合并函数、同步</td><td>快速排序、奇偶排序、粒度阈值</td></tr><tr><td>CUDA 向量内积</td><td>第 9 章</td><td>shared memory 归约、__syncthreads、两阶段/atomicAdd、host 流程</td><td>求和、最大值、矩阵向量乘、归一化</td></tr><tr><td>MapReduce 物品对</td><td>第 11–13 章</td><td>Pairs/Stripes、规范化、Combiner、L(L−1)/2 复杂度</td><td>共现矩阵、相对频率、去重、倒排索引</td></tr><tr><td>PSRS</td><td>第 5、10 章</td><td>八步流程、p² 样本、p−1 主元、全局交换、归并</td><td>MPI 实现、负载均衡分析、正则采样</td></tr></tbody></table><div class='tip'><b>答题策略：</b>简答题按“定义 → 公式/规则 → 意义/场景 → 局限或对比”四步写；算法题按“问题与假设 → 数据划分/并行思路 → 代码或伪代码 → 正确性说明 → 复杂度与优化”五步写。代码题即使写不完完整程序，也要把核心 kernel/循环/归约/交换写出来并标注同步点，这是主要得分点。</div>"
    },
    {
      title: "简答 1：Amdahl 定律及意义",
      html: "<div class='note'><b>题目：</b>简述 Amdahl 定律及其意义。</div><p><b>1. 内容与公式。</b>Amdahl 定律讨论<b>问题规模固定</b>时，增加处理器数对执行时间的限制。设问题总计算量为 W，其中串行部分为 Ws，串行比例为 f=Ws/W；可并行部分为 Wp=(1−f)W。串行执行时间 Ts=W；使用 p 个处理器时，串行部分仍需 fW，并行部分理想情况下耗时 (1−f)W/p，因此：</p><div class='formula'>T_p = W·(f + (1−f)/p)<br>S = T_s / T_p = 1 / [f + (1−f)/p]<br>p→∞ 时 S → 1/f；效率 E = S/p</div><p>若考虑并行额外开销 W_o（通信、同步、调度、空闲等待等），则：</p><div class='formula'>S = 1 / [f + (1−f)/p + W_o/W]</div><p><b>2. 意义。</b></p><ul><li><b>揭示串行瓶颈：</b>加速比存在上界 1/f，即使处理器无限多也不能突破；串行部分决定了并行化的极限。</li><li><b>指导优化方向：</b>不能只靠堆处理器，必须减小串行部分、减少不可并行的依赖，并降低通信、同步等额外开销。</li><li><b>适用范围：</b>针对固定问题规模的强扩展（strong scaling）和实时应用；与 Gustafson 定律互补——Gustafson 固定执行时间、问题规模随 p 增大，弱扩展下加速比 S=p−f(p−1) 可近似线性增长。</li><li><b>训练/系统解释：</b>在大模型训练中，f 对应不能与计算重叠的通信、同步等待、流水线气泡、数据加载等。例如 f=0.05、p=1024 时 S≤1/(0.05+0.95/1024)≈19.6，说明即使只有 5% 不可重叠开销也会成为主要瓶颈。</li></ul><p><b>3. 局限。</b>Amdahl 假设问题规模不变、未考虑负载变化和可扩放性；实际大系统常用弱扩展（Gustafson）或存储扩展模型（Sun-Ni）描述，但固定负载下它仍是分析串行比例影响的基本工具。</p>"
    },
    {
      title: "简答 2：Shared Memory 是什么",
      html: "<div class='note'><b>题目：</b>Shared Memory 是什么？</div><p><b>1. 体系结构与编程模型语境（共享存储/共享内存）</b></p><ul><li>多个处理器或线程共享同一个全局地址空间，任意处理器可以通过普通的 Load/Store 指令访问共享内存中的变量，通信通过读写共享变量隐式完成，不需要显式消息传递。线程各自有私有寄存器、程序计数器和栈，但共享代码、堆和全局数据。</li><li>典型系统：<b>UMA/SMP</b>（所有处理器访问共享内存时间相同，如多核 CPU 共享内存，硬件维护 Cache 一致性）；<b>DSM</b>（物理内存分布但逻辑共享地址空间）。</li><li>编程模型：OpenMP、Pthreads、Qt 线程等；典型问题是数据竞争和 Cache 一致性/伪共享。多个线程同时写同一共享变量必须用锁、原子操作、临界区或规约保护；需要同步（barrier、锁、条件变量）保证顺序。</li><li>与分布式存储（消息传递）对比：共享内存编程简单、通信延迟低，但共享区域和 Cache 一致性可能成为可扩放性瓶颈；消息传递（MPI）各进程地址空间独立，需要显式 Send/Recv。</li></ul><p><b>2. CUDA 语境（__shared__ 共享内存）</b>（若题目出现在 CUDA 部分，需要补充这一点）</p><ul><li>GPU 每个 SM 片上有一块可由程序员管理的共享内存（<code>__shared__</code> 修饰的变量），同一线程块（block）内所有线程可见并可读写，生命周期为线程块，访问速度远快于片外 Global Memory（约 4 周期 vs 约 400 周期），容量较小（KB 级）。</li><li>用于块内线程通信和数据复用（例如矩阵乘 tiling、1D stencil 缓存邻居数据）；读写共享内存前后常用 <code>__syncthreads()</code> 保证块内同步；需要注意 bank conflict 和每 SM 共享内存容量对占用率的限制。</li></ul><div class='tip'><b>考场作答建议：</b>先写通用定义（多处理器/线程共享同一地址空间、通过 Load/Store 通信、需要同步），再补一句 OpenMP/线程例子和 UMA/SMP；若试卷 CUDA 题较多，再补 CUDA __shared__ 的含义、可见范围和 __syncthreads。</div>"
    },
    {
      title: "简答 3：屏障 Barrier 是什么及使用场景",
      html: "<div class='note'><b>题目：</b>屏障 Barrier 是什么以及使用场景？</div><p><b>定义：</b>Barrier 是一种同步机制/同步点：所有参与并行执行的线程或进程必须全部到达该点后，任何一个才能越过它继续执行。它保证 barrier 之前的所有操作（尤其是对共享内存的写）在所有参与者看来都已完成，从而进入下一阶段。</p><ul><li>作用对象是“一组线程/进程的整体进度”，不是互斥锁；它让各执行单元在时间上对齐，常用于阶段之间。</li><li>API 例子：OpenMP <code>#pragma omp barrier</code>；CUDA 同一线程块内 <code>__syncthreads()</code>；MPI 所有进程 <code>MPI_Barrier(MPI_COMM_WORLD)</code>；BSP 模型中的全局同步点。</li></ul><p><b>典型使用场景：</b></p><ol><li><b>阶段间依赖：</b>第一阶段所有线程并行计算/写数组，第二阶段要用到其他线程写入的结果（如并行的数组更新后，再计算相邻差分或做归约），必须在两阶段之间加 barrier。</li><li><b>共享内存数据加载后：</b>CUDA 中把一块数据从全局内存搬到共享内存后，必须 <code>__syncthreads()</code> 再读取，防止线程读到尚未写完的共享内存；用完后在覆盖共享内存前也要同步。</li><li><b>并行算法分阶段：</b>并行归并/前缀和/桶排序等“读—写—交换”阶段之间；迭代算法（每一步依赖上一步全体结果）每轮末尾统一同步。</li><li><b>归约/聚合前：</b>各线程写好局部结果到共享数组后，同步再由部分线程合并；注意归约的循环中每轮共享读写之间也需要同步（CUDA 树形归约）。</li><li><b>BSP 超级步：</b>计算—通信之后进行全局同步，再进入下一个超级步；数据并行训练中的梯度 AllReduce 本身也起到隐式 barrier 作用。</li></ol><p><b>注意事项：</b></p><ul><li>Barrier 要求所有参与者都执行到同一个 barrier；如果放在只有部分线程会进入的条件分支中，会导致其他线程永远等待（死锁）。CUDA 中 <code>__syncthreads()</code> 必须由同一 block 内所有线程到达；OpenMP 中不能有线程通过 break/return 跳过 barrier。</li><li>Barrier 有同步开销，且会降低并行度，不能滥用；能用点对点同步、双缓冲或任务依赖替代时优先替代。</li><li>Barrier 只保证到达/内存可见性顺序，不提供互斥；临界区互斥要用锁/临界区/原子操作。</li></ul>"
    },
    {
      title: "简答 4：Lamport 时间的意义",
      html: "<div class='note'><b>题目：</b>Lamport 时间的意义是什么？</div><p><b>背景：</b>分布式系统中没有全局物理时钟，各节点时钟存在偏移和漂移，无法直接用物理时间判断不同节点上两个事件的先后。Lamport 于 1978 年提出逻辑时钟（Lamport timestamp），用一个与物理时间无关的单调递增计数器给事件打时间戳，用来刻画事件之间的<b>发生在先关系（happened-before，→）</b>。</p><p><b>happened-before 定义：</b>① HB1：同一进程内，e 在 e' 之前发生，则 e→e'；② HB2：同一消息的发送事件 → 接收事件；③ HB3：传递性。若两个事件之间不存在 → 关系（也不反向），则它们是并发的。</p><p><b>Lamport 逻辑时钟规则：</b>每个进程 p_i 维护计数器 L_i：</p><ul><li>LC1：进程在执行每个事件之前先执行 <code>L_i = L_i + 1</code>，用新值作为该事件时间戳；</li><li>LC2：发送消息时在消息中附带当前 L_i；接收消息 (m,t) 时先执行 <code>L_j = max(L_j, t)</code>，再执行 LC1（即加 1）给接收事件打时间戳。</li></ul><p><b>性质：</b><code>e → e' ⇒ L(e) &lt; L(e')</code>；但反过来不成立（L(e)&lt;L(e') 不能推出 e→e'，因为可能只是两个并发事件的时间戳恰好一大一小）。为了给所有事件一个全序，可以用二元组 <code>(时间戳, 进程号)</code>：先比时间戳，相同再比进程号，得到全局一致的排序。</p><p><b>意义/用途：</b></p><ul><li>在无全局物理时钟的条件下为分布式事件提供<b>因果顺序</b>，是分布式系统排序、一致性和因果分析的基础。</li><li>用于需要确定事件顺序的算法：分布式互斥（如组播+Lamport 时间戳，按 (T,pid) 排序避免死锁）、分布式日志/调试、冲突检测、快照与一致性分析等。</li><li>为更精确的向量时钟奠定基础：向量时钟把“L(e)&lt;L(e') 不能反推因果”的缺陷修正为 <code>e→e' ⇔ V(e)&lt;V(e')</code>，但 Lamport 时钟只需一个整数，开销更小。</li></ul><p><b>注意：</b>Lamport 时间是逻辑时间，不代表真实物理时刻；它只保证因果事件的时间戳递增，不保证并发事件的顺序有物理意义。</p>"
    },
    {
      title: "简答 5：基于环的选举算法",
      html: "<div class='note'><b>题目：</b>简述基于环的选举算法。</div><p><b>目标：</b>在异步系统中，把 N 个进程按逻辑环排列，选举出具有最大标识符的进程作为协调者。每个进程只需与环上的后继（或前驱）通信。</p><p><b>算法步骤：</b></p><ol><li><b>初始状态：</b>所有进程标记为非参与者（non-participant）。任何进程都可以发起选举。</li><li><b>发起：</b>发起进程把自己标记为参与者，令 <code>idmsg = 自己的标识符</code>，向环上的下一个进程发送 <code>{elect, idmsg}</code>。</li><li><b>转发与取最大：</b>收到 elect 消息的进程把自己标记为参与者，把消息中的 idmsg 与自己的标识符取最大值后继续传给下一个进程，即发送 <code>{elect, MAX(idlocal, idmsg)}</code>。</li><li><b>产生协调者：</b>当某个进程收到消息后满足 <code>idmsg == idlocal</code>，说明自己的标识符已经绕环一周且没有被更大的标识符取代，它就是最大 ID；该进程成为协调者，把自己标记为非参与者，令 <code>idcoordinator = idlocal</code>，向邻居发送 <code>{elected, idcoordinator}</code>。</li><li><b>宣布结果：</b>参与者收到 elected 消息后，记录 idcoordinator，把自己标记为非参与者，并继续转发该消息，直到环上所有进程都记录协调者、选举结束。</li></ol><p><b>示例：</b>选举从进程 17 开始，发送 elect(17)；沿途进程不断取 max，遇到 24 后 idmsg 变为 24；消息继续绕环，途中所有进程看到的 idmsg 都为 24；当消息回到 24 时，24 收到 idmsg==24，宣布自己为协调者并发送 elected(24)，其他进程记录协调者 24。</p><p><b>正确性与性质：</b>只要环不中断，最大 ID 的消息会在绕环一周后回到它自己；只有最大 ID 进程会看到 idmsg==idlocal，所以协调者唯一；elected 消息绕环一周使所有进程获知结果，满足安全性 E1 和活性 E2（假设无故障）。</p><p><b>性能：</b>最坏情况是发起者的逆时针邻居恰好是最大 ID，election 消息多次绕环、elected 消息再绕环，共约 <code>3N−1</code> 个消息，回转时间 <code>3N−1</code>；最好情况下回转时间为 <code>2N</code>（每个进程至少参与一次消息传递）。</p><p><b>缺点：</b>不具备容错功能：环上任何进程崩溃都会使环断裂，选举消息无法继续传递，算法可能无法终止；实际系统需要故障检测与重构环。与 Bully 算法比较：Bully 在同步系统中用超时检测故障，最好 N−2 个消息、最坏 O(N²) 个消息。</p>"
    },
    {
      title: "算法 1：共享内存的并行归并排序",
      html: "<div class='note'><b>题目：</b>用共享内存编程实现并行归并排序（OpenMP / 线程均可）。</div><p><b>1. 思路与数据划分。</b>归并排序是典型分治算法：将数组对半分成 [l,m) 和 [m,r)，并行递归排序两个子区间，再将两个有序子区间归并。利用共享内存：整个数组和辅助数组位于同一地址空间，所有线程可见；子区间互不相交，因此左右两个递归任务可以并行；归并前必须等待两个子任务完成。</p><p><b>2. 递归合并函数（串行）。</b>合并两个有序区间到临时数组再拷回：</p><pre><code>void merge_range(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int m, int r) {\n    int i = l, j = m, k = l;\n    while (i &lt; m &amp;&amp; j &lt; r)\n        tmp[k++] = (a[i] &lt;= a[j]) ? a[i++] : a[j++];\n    while (i &lt; m) tmp[k++] = a[i++];\n    while (j &lt; r) tmp[k++] = a[j++];\n    for (int x = l; x &lt; r; ++x) a[x] = tmp[x];\n}</code></pre><p><b>3. OpenMP task 并行归并排序（推荐写法）：</b></p><pre><code>#include &lt;omp.h&gt;\n#include &lt;algorithm&gt;\n#include &lt;vector&gt;\nusing namespace std;\n\nvoid parallel_merge_sort(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int r) {\n    const int THRESHOLD = 1024;          // 小规模串行，减少任务开销\n    if (r - l &lt;= 1) return;\n    if (r - l &lt;= THRESHOLD) {\n        sort(a.begin() + l, a.begin() + r);\n        return;\n    }\n    int m = l + (r - l) / 2;\n    #pragma omp task shared(a, tmp) firstprivate(l, m)\n    parallel_merge_sort(a, tmp, l, m);\n    #pragma omp task shared(a, tmp) firstprivate(m, r)\n    parallel_merge_sort(a, tmp, m, r);\n    #pragma omp taskwait                 // 等待左右子任务都排好序\n    merge_range(a, tmp, l, m, r);\n}\n\nint main() {\n    int n = 1000000;\n    vector&lt;int&gt; a(n), tmp(n);\n    // ... 初始化 a ...\n    #pragma omp parallel\n    {\n        #pragma omp single                 // 只有一个线程创建根任务\n        parallel_merge_sort(a, tmp, 0, n);\n    }\n    return 0;\n}</code></pre><p><b>4. 另一种写法：自底向上分层并行归并（parallel for）：</b>每轮把相邻两个长度为 width 的有序段归并成长度 2·width，同一轮各归并段互不相交，可并行；一轮结束后有隐式 barrier，再交换输入/输出缓冲区。</p><pre><code>void merge_into(const vector&lt;int&gt;&amp; src, vector&lt;int&gt;&amp; dst, int l, int m, int r) {\n    int i = l, j = m, k = l;\n    while (i &lt; m &amp;&amp; j &lt; r) dst[k++] = (src[i] &lt;= src[j]) ? src[i++] : src[j++];\n    while (i &lt; m) dst[k++] = src[i++];\n    while (j &lt; r) dst[k++] = src[j++];\n}\n\nvoid parallel_merge_sort_iter(vector&lt;int&gt;&amp; a) {\n    int n = (int)a.size();\n    vector&lt;int&gt; tmp(n);\n    for (int width = 1; width &lt; n; width *= 2) {\n        #pragma omp parallel for schedule(static)\n        for (int l = 0; l &lt; n; l += 2 * width) {\n            int m = min(l + width, n);\n            int r = min(l + 2 * width, n);\n            merge_into(a, tmp, l, m, r);\n        }\n        a.swap(tmp);   // parallel for 末尾有隐式 barrier，所有归并完成后才交换\n    }\n}</code></pre><p><b>5. 正确性说明：</b>① task 版本中左右子任务处理不相交区间 [l,m) 和 [m,r)，不会写冲突；<code>taskwait</code> 保证两个子区间排好序后才调用父区间 merge；辅助数组 tmp 的使用范围也按区间不相交。② 迭代版本中每一轮各处理器写入 tmp 的不同区间，轮末隐式 barrier 保证全部写完后再 swap，下一轮使用有序段继续归并；width 每轮翻倍，共 ⌈log₂ n⌉ 轮后整体有序。③ 小规模用 std::sort 作为串行阈值不改变结果。</p><p><b>6. 复杂度与优化：</b>总工作量 O(n log n)，每层归并总工作量 O(n)，归并阶段本身串行、并行度受限于归并；空间 O(n) 共享辅助数组。优化：阈值调大减少 task/并行区开销；并行归并（parallel merge）或使用样本划分改善；按缓存局部性分配任务；注意不要对同一区间并发写、不要在任务内提前释放共享缓冲。</p><div class='warn'><b>易错点：</b>忘记 taskwait 直接 merge；只用一个线程执行整个递归（没用 parallel/single 或误用 barrier）；task 放在 parallel 外部；用 private 导致数组被复制；两个子区间边界写错（r−l&lt;=1）。</div>"
    },
    {
      title: "算法 2：CUDA 实现向量内积",
      html: "<div class='note'><b>题目：</b>用 CUDA 实现向量内积（点积）<code>result = Σ_{i=0}^{n−1} a[i]·b[i]</code>。</div><p><b>1. 思路。</b>每个线程计算一个元素乘积 <code>a[idx]*b[idx]</code>；为了把 n 个乘积求和，需要用线程块内的共享内存做树形归约（parallel reduction），再由第二级归约（第二个 kernel 或 atomicAdd）把各 block 的部分和相加。</p><ul><li>两阶段方案：Kernel 1 每个 block 归约得到 <code>partial[blockIdx.x]</code>；Kernel 2 用一个 block 把 partial 数组再归约得到最终结果。优点：不依赖浮点原子操作，结果顺序较固定、通用。</li><li>单 kernel atomicAdd 方案：每个 block 归约后由 thread 0 执行 <code>atomicAdd(result, cache[0])</code>，需要先把 result 清零（cudaMemset）；写法更短，但原子操作有竞争开销，double 原子加对计算能力有要求。</li></ul><p><b>2. 完整代码（两阶段，block 大小 256）：</b></p><pre><code>#include &lt;cuda_runtime.h&gt;\n#include &lt;stdio.h&gt;\n#include &lt;stdlib.h&gt;\n\n#define BLOCK 256\n\n// 第一阶段：每个 block 负责一段，归约后在 partial[blockIdx.x] 写入部分和\n__global__ void dot_partial(const float* a, const float* b,\n                            float* partial, int n) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    int idx = blockIdx.x * blockDim.x + tid;\n\n    float v = 0.0f;\n    if (idx &lt; n) v = a[idx] * b[idx];   // 越界线程贡献 0\n    cache[tid] = v;\n    __syncthreads();                    // 等所有线程写完共享内存\n\n    // 块内树形归约：步长从 BLOCK/2 逐次减半\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();                // 每轮写完后同步\n    }\n    if (tid == 0) partial[blockIdx.x] = cache[0];\n}\n\n// 第二阶段：一个 block 把 partial[0..m-1] 再归约，写入 result\n__global__ void dot_final(const float* partial, float* result, int m) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n\n    float v = 0.0f;\n    for (int i = tid; i &lt; m; i += blockDim.x) v += partial[i];\n    cache[tid] = v;\n    __syncthreads();\n\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) *result = cache[0];\n}\n\nint main() {\n    int n = 1 &lt;&lt; 20;\n    size_t bytes = n * sizeof(float);\n    float *h_a = (float*)malloc(bytes);\n    float *h_b = (float*)malloc(bytes);\n    for (int i = 0; i &lt; n; ++i) { h_a[i] = 1.0f; h_b[i] = 2.0f; }\n\n    float *d_a, *d_b, *d_partial, *d_res;\n    int blocks = (n + BLOCK - 1) / BLOCK;\n    cudaMalloc((void**)&amp;d_a, bytes);\n    cudaMalloc((void**)&amp;d_b, bytes);\n    cudaMalloc((void**)&amp;d_partial, blocks * sizeof(float));\n    cudaMalloc((void**)&amp;d_res, sizeof(float));\n    cudaMemcpy(d_a, h_a, bytes, cudaMemcpyHostToDevice);\n    cudaMemcpy(d_b, h_b, bytes, cudaMemcpyHostToDevice);\n\n    dot_partial&lt;&lt;&lt;blocks, BLOCK&gt;&gt;&gt;(d_a, d_b, d_partial, n);\n    dot_final&lt;&lt;&lt;1, BLOCK&gt;&gt;&gt;(d_partial, d_res, blocks);\n\n    float h_res = 0.0f;\n    cudaMemcpy(&amp;h_res, d_res, sizeof(float), cudaMemcpyDeviceToHost);\n    printf(\"dot = %f, expected = %f\\n\", h_res, 2.0f * n);\n\n    cudaFree(d_a); cudaFree(d_b); cudaFree(d_partial); cudaFree(d_res);\n    free(h_a); free(h_b);\n    return 0;\n}</code></pre><p><b>3. 关键点解释：</b></p><ul><li>一维线程索引 <code>idx = blockIdx.x*blockDim.x + threadIdx.x</code>；由于每个 block 固定 256 线程、总线程数可能超过 n，必须用 <code>if (idx &lt; n)</code> 做越界保护，越界线程乘积置 0 不影响求和。</li><li><b>树形归约：</b>每轮由前一半线程把后半部分加到前半部分，步长 2 的幂逐次减半，⌈log₂ blockDim⌉ 轮后 cache[0] 就是块内总和；每轮修改共享内存后必须调用 <code>__syncthreads()</code>，否则其他线程可能读到未更新的值（存在读写竞争）。</li><li>第二阶段用 1 个 block、256 线程循环累加 m=blocks 个部分和，同样树形归约。若 blocks 很大，每线程循环多次读 partial，仍能覆盖所有部分和。</li><li><b>为什么不能在 kernel 内直接一个线程顺序累加？</b>串行归约 O(n) 退化为单线程性能；并行树形归约把 n 次加法并行化，且满足 GPU 线程块模型。</li><li><b>优化方向：</b>a、b 的读取是合并访问（相邻线程读相邻元素）；block 大小取 32 的倍数；可使用 float4 向量化加载和循环展开提升带宽利用率；若用 atomicAdd 版本，在 kernel 结束后把 <code>result</code> 初始化为 0 并仅在 tid==0 时原子加一次。</li></ul><div class='warn'><b>易错点：</b>越界线程没有置 0 或没判断；忘记 <code>__syncthreads()</code> 或将它放进 if 分支导致死锁；只启动一个 block 处理全部 n 个元素（block 线程数有限，必须循环或分块）；第二阶段只处理 blocks 个元素但忘记跨步循环；忘记 cudaMemcpy H2D/D2H 或 cudaMalloc 的 (void**) 类型转换。</div>"
    },
    {
      title: "算法 3：MapReduce 统计物品对出现次数",
      html: "<div class='note'><b>题目：</b>用 MapReduce 统计物品对（pair）出现次数。输入可理解为若干交易/购物篮/记录，每条记录包含若干物品，统计同一记录中共同出现的无序物品对的次数。</div><p><b>1. 问题定义与假设。</b>输入 key 为记录编号/交易 ID，value 为该记录包含的物品列表（如 <code>{apple, banana, cherry}</code>）。输出 <code>(item_a, item_b) → count</code>，其中对物品对做规范化（如要求 a&lt;b，或 min/max）表示无序对；若要求有序对则分别输出 (a,b) 和 (b,a) 或按题意处理。</p><p><b>2. 思路（Pairs 方式）：</b>每条记录内部，任意两个不同物品共同出现一次，就为这个物品对贡献 1。假设记录有 L 个物品（去重后），会产生 C(L,2)=L(L−1)/2 个键值对。Map 阶段输出 <code>(pair, 1)</code>；Shuffle 按 pair 分组；Reduce 对同一 pair 的所有 1 求和。</p><p><b>3. 伪代码（MapReduce 风格，适用于 Hadoop/Spark）：</b></p><pre><code>// key: record_id, value: items（物品列表）\nmap(record_id, items):\n    items = sort(unique(items))          // 去重并按规范顺序排序\n    for i = 0 to len(items)-2:\n        for j = i+1 to len(items)-1:\n            pair = (items[i], items[j])  // 规范化无序对\n            emit(pair, 1)\n\n// Combiner（可选，签名同 reduce）：\ncombine(pair, values):\n    s = sum(values)\n    emit(pair, s)\n\nreduce(pair, values):\n    total = 0\n    for v in values: total += v\n    emit(pair, total)</code></pre><p><b>4. 示例：</b>记录 T1={apple, banana, cherry} → 输出 (apple,banana):1、(apple,cherry):1、(banana,cherry):1；记录 T2={apple, banana} → 输出 (apple,banana):1。Reduce 后 (apple,banana)=2，其余为 1。如果同一记录里物品重复出现，先 <code>unique</code> 可避免把同一物品对重复计数；若题意要求保留重复则不要 unique 并说明规则。</p><p><b>5. Combiner 与优化：</b></p><ul><li><b>Combiner 可用：</b>计数求和满足结合律和交换律，Combiner 先在 map 端把同一 pair 的多个 1 累加（如 (pair,10)）再发送，可大幅减少 shuffle 网络流量；Combiner 可能运行 0/1/多次，不影响正确性。也可用 in-mapper combining（在 Mapper 对象中维护 pair→count 的哈希表，close 时输出）。</li><li><b>复杂度：</b>每条记录 L 个物品产生 O(L²) 个对（总输出 O(Σ L²)）；若记录很长，pairs 数量爆炸、shuffle 成为瓶颈，可改用 <b>Stripes</b>：对每个物品 a 输出关联数组 <code>a → {b:1, c:1, ...}</code>，Reducer 对同一 a 的关联数组逐元素求和；Stripes 键值对更少、Combiner 效率高，但关联数组可能占内存；也可先按需过滤只统计指定物品对。</li><li><b>负载均衡：</b>用 pair 的哈希做 partitioner，保证同一 pair 到同一 reducer；热点 pair 可通过加盐（先分桶再二次聚合）或 Combiner 缓解。</li></ul><div class='tip'><b>如果题意是“相邻物品对”</b>（如序列中相邻出现）：Map 只需对每条记录扫描 <code>for i=0..L−2: emit((items[i], items[i+1]), 1)</code>，后续 Combiner/Reduce 完全相同。答题时先说明你采用的“物品对”定义，再写对应 Map 逻辑即可。</div>"
    },
    {
      title: "算法 4：分布式并行 PSRS 排序",
      html: "<div class='note'><b>题目：</b>描述/实现分布并行 PSRS（Parallel Sorting by Regular Sampling）排序算法。</div><p><b>1. 基本思想。</b>PSRS 是面向分布式存储 MIMD 系统的并行排序算法：p 个处理器各有本地内存，每个处理器先对自己的有序段排序；通过<b>正则采样（regular sampling）</b>选取全局主元并广播；各处理器按主元把本地数据划分成 p 段，再通过<b>全局交换（all-to-all）</b>把第 j 段发给处理器 P_j；每个处理器把收到的 p 个有序段归并，得到最终有序块。拼起来即为全局有序序列。</p><p><b>2. 算法步骤（以 n 个元素、p 个处理器为例）：</b></p><ol><li><b>均匀划分：</b>将 n 个元素均匀分成 p 段，每段 n/p 个元素（假设可整除；否则按规则处理余数），处理器 P_i 获得本地数组 <code>A_i[0..m−1]</code>，m=n/p。</li><li><b>局部排序：</b>每个 P_i 用串行排序算法（如快速排序/归并排序）对 A_i 排序。</li><li><b>正则采样：</b>每个 P_i 从自己的有序段中按固定间隔选取 p 个样本。常见取法（0-based）：<code>sample[i][j] = A_i[j * m / p]</code>，j=0..p−1（等价于每隔 n/p² 取一个），共 p² 个样本。</li><li><b>样本排序与选主元：</b>把所有 p² 个样本收集到一台处理器（或并行排序）进行排序；从有序样本中选取 p−1 个主元，通常取 1-indexed 第 p、2p、…、(p−1)p 个样本（0-based 下标 (k+1)p−1，k=0..p−2）；把 p−1 个主元广播给所有处理器。</li><li><b>主元划分：</b>每个 P_i 用二分查找或顺序扫描，把本地有序段按主元划分为 p 段（桶）<code>B_i[0..p−1]</code>：第 0 段元素 ≤ 主元 0，第 j 段位于主元 j−1 与主元 j 之间，最后一段大于主元 p−2（重复元素按统一规则归入某一侧，如 upper_bound 规则）。</li><li><b>全局交换：</b>所有处理器进行 all-to-all 交换：P_i 把自己的第 j 段 B_i[j] 发送给 P_j；于是 P_j 收到来自 P_0..P_{p−1} 的共 p 个有序段，这些段各自来自原有序段，因此每个段内部有序。</li><li><b>归并：</b>每个 P_j 对收到的 p 个有序段进行 p 路归并（或依次两两归并），得到本地最终有序块 <code>C_j</code>。所有 C_0, C_1, …, C_{p−1} 依次拼接即为全局有序序列（主元划分保证了第 j 块的所有元素不小于第 j−1 块主元，从而跨块有序）。</li></ol><p><b>3. MPI 风格伪代码：</b></p><pre><code>// 每个进程 Pi 有本地数组 local[0..m-1], m=n/p\nsort(local, local + m);\nfor (j = 0; j &lt; p; ++j)\n    mySample[j] = local[j * m / p];\n\n// 收集样本到 rank 0\nMPI_Gather(mySample, p, MPI_INT, allSamples, p, MPI_INT, 0, MPI_COMM_WORLD);\nif (rank == 0) {\n    sort(allSamples, allSamples + p * p);\n    for (k = 0; k &lt; p - 1; ++k)\n        pivots[k] = allSamples[(k + 1) * p - 1];   // 第 p,2p,... 个样本\n}\nMPI_Bcast(pivots, p - 1, MPI_INT, 0, MPI_COMM_WORLD);\n\n// 按主元在本地划分成 p 个桶\nint bucketCount = upper_bound(pivots, pivots + p - 1, x);  // x 落入哪个桶\n\n// 统计各桶元素个数并通知各目标进程（Alltoall）\nMPI_Alltoall(sendCounts, 1, MPI_INT, recvCounts, 1, MPI_INT, MPI_COMM_WORLD);\n// 准备 sendBuf/sendDispls，执行个性化全交换\nMPI_Alltoallv(sendBuf, sendCounts, sendDispls, MPI_INT,\n              recvBuf, recvCounts, recvDispls, MPI_INT, MPI_COMM_WORLD);\n\n// 每个进程收到来自所有进程的 p 个有序段，做 p 路归并\nmerge_received_segments(recvBuf, recvCounts, sortedLocal);</code></pre><p><b>4. 正确性与示例（N=27，p=3）：</b>每段 m=9 个元素；p²=9 个样本，每个处理器按间隔 m/p=3 取第 0、3、6 个（1-indexed 第 1、4、7 个）；9 个样本排序后取第 3、6 个（1-indexed）作为 2 个主元；各处理器按主元把自己的 9 个元素分成 3 段；交换后每个处理器收到 3 段有序数据并归并。由于每个桶的元素范围由主元确定，且同一主元区间内只包含一个目标处理器对应的桶，归并后各处理器块之间不会交错，拼接得到全局有序。</p><p><b>5. 复杂度与性能分析：</b></p><ul><li>局部排序：<code>O((n/p) log(n/p))</code>；样本排序：<code>O(p² log p)</code>（若在一台处理器上串行做）；本地二分划分：每元素 O(log p) 或扫描 O(m+p)。</li><li>通信：采样收集/主元广播 O(p²)/O(p) 消息；all-to-all 每个处理器发送约 m=n/p 个元素（被分到 p 个桶，发送总量仍约为 m），接收约 n/p 个元素；消息数量级 O(p) 每处理器（具体取决于网络模型）。</li><li>空间：每处理器 O(n/p) 本地数据 + 样本 O(p)。</li><li>负载均衡：正则采样使各桶大小通常接近 n/p，但在数据偏斜、重复值多或样本分布不均时可能不均衡；p 过大时样本排序和通信开销增加，需要合理选择 p。正确性依赖主元划分与全局交换；重复元素要统一边界规则。</li></ul><div class='warn'><b>易错点：</b>样本数与主元数记错（p 个处理器各取 p 个样本，共 p²；选 p−1 个主元）；忘记正则采样（等间隔）而随意取；忘记广播主元；全局交换时桶号与目标处理器对应反了（自己的第 j 段应发给 P_j）；归并不完整或没有保留各段有序性；把 PSRS 与共享内存归并排序混淆。</div>"
    },
    {
      title: "考场答题模板与检查清单",
      html: "<p><b>简答题四步模板：</b></p><ol><li><b>定义/公式：</b>先把核心定义或公式写出来（如 Amdahl 公式、Barrier 定义、happened-before 三条规则、Barrier 语义）。</li><li><b>解释符号与机制：</b>说明公式中每个符号含义、算法每一步在做什么（如 PSRS 八步、CUDA 归约每轮 __syncthreads）。</li><li><b>意义/使用场景：</b>回答“为什么需要它、解决什么问题、在哪些场景使用”，至少写 2~3 条。</li><li><b>局限/对比：</b>补一句与相近概念的区别或注意事项（Amdahl vs Gustafson、barrier vs lock、Lamport vs 向量时钟、环选举 vs Bully、共享内存 vs 消息传递）。</li></ol><p><b>算法/编程题五步模板：</b></p><ol><li><b>问题与假设：</b>明确输入输出、数据布局、是否有共享内存/分布式存储、p 个处理器如何编号；说明关键假设（如无序物品对、边界规则）。</li><li><b>并行划分与思路：</b>写清楚哪些数据/任务分给谁、哪些阶段可以并行、哪些地方需要同步/通信/归并。</li><li><b>代码或伪代码：</b>函数签名、核心循环/kernel/MapReduce 函数、边界判断、同步调用（taskwait/__syncthreads/barrier/MPI 集合通信）必须写全；即使时间不够，也要把关键 5~10 行写出。</li><li><b>正确性说明：</b>说明为什么不会数据竞争、为什么同步点位置正确、为什么结果与串行等价（如左右区间不相交、树形归约每轮减半、PSRS 主元保证跨块有序）。</li><li><b>复杂度与优化：</b>时间/空间/通信量、并行度、阈值/分块/Combiner/共享内存优化、可能的瓶颈。</li></ol><p><b>针对本次 9 道题的检查清单：</b></p><ul><li>Amdahl：写了 <code>S=1/(f+(1−f)/p)</code>、上界 1/f、加上 W_o 的开销形式；提了 Gustafson 对比更好。</li><li>Shared Memory：区分“共享存储系统/线程共享地址空间/OpenMP”和“CUDA __shared__”；提到同步与数据竞争。</li><li>Barrier：定义写“全部到达才能继续”，场景至少写阶段间同步、共享内存加载后、归约前、BSP/训练同步；提醒放在分支中会死锁。</li><li>Lamport：写出 HB1/HB2/HB3、LC1/LC2、性质 e→e'⇒L(e)&lt;L(e') 且反之不成立、全序 (T,i)、用途；能补向量时钟更好。</li><li>环选举：写出 elect 消息取 max、idmsg==id 当选、elected 消息宣布；消息数最坏 3N−1、最好 2N、无容错。</li><li>并行归并排序：merge 函数写对、区间 [l,m)/[m,r)、taskwait 或每轮隐式 barrier、共享临时数组不相交、阈值。</li><li>CUDA 内积：越界置 0、shared 归约、循环中 __syncthreads、partial 二次归约、host 侧 malloc/memcpy/kernel/memcpy/free。</li><li>MapReduce 物品对：Map 双层循环输出规范化 pair→1、Combiner 求和、Reduce 汇总、说明 O(L²) 与唯一化；可提 Stripes 变体。</li><li>PSRS：八步 + p² 样本 + p−1 主元 + all-to-all + 本地 p 路归并 + 复杂度；别把样本数和主元数写错。</li></ul><div class='tip'><b>时间分配建议：</b>简答题先写公式和关键词，不要空题；算法题先写思路与数据结构，再写核心代码，最后补正确性和复杂度。代码题拿分关键是：并行划分、核心循环/kernel、同步点、边界条件四样都出现。</div>"
    }
  ]
};

const EXAM_SECTION_NOTES = {
  "exam::考情分析与复习优先级": "<p>先根据回忆版锁定题型：5 道简答偏概念与算法规则（Amdahl、Shared Memory、Barrier、Lamport、环选举），4 道算法几乎都是课程中的核心模板（OpenMP 归并排序、CUDA 归约、MapReduce Pairs、PSRS）。复习时不要只背概念，必须能默写代码骨架和算法步骤。可把每道题按“定义/公式 → 核心步骤/代码 → 同步方式 → 复杂度 → 易错点”整理成一页纸。</p>",
  "exam::简答 1：Amdahl 定律及意义": "<p>得分点：写出公式及各符号含义；指出固定问题规模与上界 1/f；解释意义（串行瓶颈、优化方向）；能补充含开销项或与 Gustafson 对比。注意题目问“意义”，不能只写公式。</p>",
  "exam::简答 2：Shared Memory 是什么": "<p>先答通用共享存储概念：多处理器/线程共享同一地址空间、通过 Load/Store 访问、隐式通信、需要同步、UMA/SMP 与 OpenMP 例子；若题目在 CUDA 上下文，再补充 __shared__ 是同一 block 可见的片上高速存储、需 __syncthreads、用于数据复用。</p>",
  "exam::简答 3：屏障 Barrier 是什么及使用场景": "<p>先给准确定义（所有参与者到达后才能继续），再列 3 类以上场景，并指出与互斥锁的区别、错误放置会导致死锁。CUDA 的 __syncthreads、OpenMP barrier、MPI_Barrier 都是得分关键词。</p>",
  "exam::简答 4：Lamport 时间的意义": "<p>先说明没有全局物理时钟；写清 HB1-3、LC1-2 规则、e→e' ⇒ L(e)<L(e') 且反之不成立、全序 (T,i)、因果序与并发；再列用途（互斥排序、日志、因果分析）和局限（引出向量时钟）。</p>",
  "exam::简答 5：基于环的选举算法": "<p>按“初始非参与者 → 发起 elect 带自身 ID → 转发取 MAX → ID 绕回自己则当选并发 elected → 其他进程记录”顺序写；补最坏 3N−1 消息、最好 2N、不能容忍环上节点崩溃。不要与环令牌互斥算法混淆。</p>",
  "exam::算法 1：共享内存的并行归并排序": "<p>核心得分点：merge 函数、左右子区间划分、OpenMP task + taskwait（或 parallel for 每层隐式 barrier）、共享临时数组不冲突、复杂度 O(n log n)。代码里务必写清 taskwait 或每层同步，否则会数据竞争。</p>",
  "exam::算法 2：CUDA 实现向量内积": "<p>核心得分点：一维全局索引、越界判断、shared memory 树形归约、每轮 __syncthreads、块间二次归约或 atomicAdd、Host 端 cudaMalloc/cudaMemcpy/kernel/free。注意 __syncthreads 不能放在发散分支里。</p>",
  "exam::算法 3：MapReduce 统计物品对出现次数": "<p>核心得分点：Map 双层循环生成 pair→1、pair 规范化、Combiner 求和、Reduce 聚合、复杂度 O(L²)、可选 Stripes。若题目物品对是相邻出现则 Map 改为相邻对即可，先说明假设。</p>",
  "exam::算法 4：分布式并行 PSRS 排序": "<p>核心得分点：均匀划分 → 局部排序 → 每段取 p 个样本共 p² → 样本排序取 p−1 主元并广播 → 主元划分 p 段 → all-to-all 交换（第 j 段发 P_j）→ 各处理器 p 路归并。注意样本、主元数量不要写错。</p>",
  "exam::考场答题模板与检查清单": "<p>这一节用于考前自查：每道题至少覆盖定义/公式、步骤与同步、复杂度、易错点。代码题即使写不完全，也要把并行划分、核心循环/kernel、同步和边界写出来。</p>"
};

const EXAM_QUIZ = [
  {
    id: "q171", chapter: "exam", type: "single",
    question: "某任务串行比例 f=0.1，使用 p=10 个处理器，按 Amdahl 定律理想加速比约为？",
    options: ["约 5.26", "10", "约 1.1", "100"],
    answer: 0,
    explain: "S = 1/(f + (1−f)/p) = 1/(0.1 + 0.9/10) = 1/0.19 ≈ 5.26；p→∞ 上限为 1/f=10。"
  },
  {
    id: "q172", chapter: "exam", type: "single",
    question: "Amdahl 定律的工程意义不包括下列哪一项？",
    options: ["串行部分决定加速比上界 1/f", "提醒不能只靠增加处理器，要减少串行部分和额外开销", "适用于问题规模固定的强扩展分析", "说明只要处理器足够多，加速比可以无限增长"],
    answer: 3,
    explain: "Amdahl 说明加速比受串行比例限制，p→∞ 时上限为 1/f，不可能无限增长；其余三项都是其意义。"
  },
  {
    id: "q173", chapter: "exam", type: "single",
    question: "关于 Barrier（屏障），下列说法正确的是？",
    options: ["它是互斥锁，保证同一时刻只有一个线程进入临界区", "所有参与线程/进程必须全部到达后才能继续执行；可放在条件分支中只让部分线程执行", "所有参与线程/进程必须全部到达后才能继续执行；所有参与者都必须执行到同一个 barrier，放在部分线程才进入的分支中会导致死锁", "Barrier 只用于进程间消息传递，不能用于线程"],
    answer: 2,
    explain: "Barrier 是阶段同步点而非互斥锁；要求所有参与者都到达，任何线程跳过 barrier 都会让其他线程永久等待（死锁）。OpenMP barrier、CUDA __syncthreads、MPI_Barrier 都是例子。"
  },
  {
    id: "q174", chapter: "exam", type: "single",
    question: "关于 Lamport 逻辑时钟，下列说法正确的是？",
    options: ["L(e)<L(e') 可以推出 e→e'", "e→e' ⇒ L(e)<L(e')，但反过来不成立；用 (时间戳, 进程号) 可以得到全序", "Lamport 时间戳等于事件发生的真实物理时间", "接收消息时只需令本地时钟减 1"],
    answer: 1,
    explain: "Lamport 逻辑时钟保证 e→e' ⇒ L(e)<L(e')，反之不成立（并发事件也可能一小一大）；用 (T,i) 排序可得到全局全序；它不代表物理时间。"
  },
  {
    id: "q175", chapter: "exam", type: "single",
    question: "基于环的选举算法（Chang-Roberts 风格）在最坏情况下需要多少个消息？",
    options: ["N−2 个消息", "O(N²) 个消息", "3N−1 个消息", "O(√N) 个消息"],
    answer: 2,
    explain: "最坏情况是发起者的逆时针邻居具有最大 ID，选举消息绕环并返回、elected 消息再绕环，共约 3N−1 个消息，回转时间 3N−1；最好情况回转时间为 2N。"
  },
  {
    id: "q176", chapter: "exam", type: "single",
    question: "CUDA 向量内积的两阶段 kernel 实现中，下列做法正确的是？",
    options: ["每个 block 用一个线程顺序累加全部 n 个元素", "越界线程的乘积不置 0，直接跳过 shared 写入", "线程将乘积写入 __shared__ 数组，__syncthreads() 后用步长折半的树形归约求和，每轮共享读写之间都调用 __syncthreads()；各 block 部分和再由第二阶段/atomicAdd 汇总", "不需要越界检查，因为 n 一定是 blockDim 的整数倍"],
    answer: 2,
    explain: "树形归约每轮修改 shared 后必须 __syncthreads；越界线程应贡献 0；所有 block 的部分和需要第二阶段 kernel 或 atomicAdd 汇总；线程块只负责一段，不能一个线程顺序加全部。"
  },
  {
    id: "q177", chapter: "exam", type: "single",
    question: "MapReduce 统计同一交易中无序物品对出现次数，Map 端对含 L 个不同物品的记录应输出多少个键值对？",
    options: ["L 个", "L−1 个", "L(L−1)/2 个", "L² 个"],
    answer: 2,
    explain: "每条记录去重后有 L 个物品，无序对数量为 C(L,2)=L(L−1)/2；每个 Map 输出 (pair,1)，Combiner/Reduce 对相同 pair 求和。"
  },
  {
    id: "q178", chapter: "exam", type: "single",
    question: "PSRS 排序中，p 个处理器时样本总数、主元个数以及主元划分后的桶数分别是？",
    options: ["p 个样本、p 个主元、p 个桶", "p² 个样本、p−1 个主元、p 个桶", "p² 个样本、p 个主元、p−1 个桶", "p 个样本、p−1 个主元、p² 个桶"],
    answer: 1,
    explain: "每个处理器从本地有序段取 p 个样本，共 p² 个；排序后取 p−1 个主元（如第 p,2p,... 个样本）；把每段划分为 p 段，第 j 段发送给处理器 P_j。"
  },
  {
    id: "q179", chapter: "exam", type: "judge",
    question: "CUDA 中 __syncthreads() 必须由同一线程块内所有线程到达，若把它放在只有部分线程会进入的 if 分支中，可能导致挂起/死锁。",
    answer: true,
    explain: "同一 block 的线程在 __syncthreads() 处同步，若部分线程永远不执行该指令，其他线程会一直等待；应把同步放在所有线程都会到达的位置。"
  },
  {
    id: "q180", chapter: "exam", type: "judge",
    question: "OpenMP task 版并行归并排序中，父区间在调用 merge 之前必须用 taskwait 等待左右两个子任务完成（或通过等价同步保证），否则会发生数据竞争。",
    answer: true,
    explain: "两个子任务并行排序左右子区间，父任务需要等它们都有序后才能归并；taskwait 等待当前任务的后继子任务完成，保证 merge 看到正确的有序数据。"
  }
];
