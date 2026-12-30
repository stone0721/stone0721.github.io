/* 由《并行分布式计算_期末背诵版.md》生成：只保留期末背诵版内容 */
const COURSE_DATA = {
  "chapters": [
    {
      "id": "ch1",
      "num": "第 1 章",
      "title": "必背公式",
      "intro": "Amdahl/Gustafson、流水线气泡、Ring AllReduce、显存与精度公式。",
      "sections": [
        {
          "title": "1.1 加速比",
          "html": "<ul><li>加速比：$S = T_1 / T_p$</li><li>效率：$E = S / p$</li></ul>"
        },
        {
          "title": "1.2 Amdahl 定律（固定问题规模）",
          "html": "<p>设串行比例为 $f$，处理器（卡）数为 $p$：</p>\n<div class=\"formula\">$$S = \\frac{1}{f + \\frac{1-f}{p}}$$</div>\n<ul><li>加速比上限：$S \\le 1/f$。</li><li>含义：<strong>通信、同步、流水线气泡等不能并行部分都是 $f$，不会随卡数增加而缩小。</strong></li></ul>"
        },
        {
          "title": "1.3 Gustafson 定律（弱扩展、规模随卡数扩大）",
          "html": "<div class=\"formula\">$$S = p - f(p-1) = f + (1-f)p$$</div>\n<ul><li>比 Amdahl 乐观；弱扩展时问题规模也变大。</li></ul>"
        },
        {
          "title": "1.4 流水线气泡",
          "html": "<p>$p$ = 流水线级数，$m$ = 微批次数：</p>\n<div class=\"formula\">$$\\text{GPipe 气泡占比} = \\frac{p-1}{m+p-1}$$</div>\n<p>交错式 1F1B（虚拟段数 $v$）：</p>\n<div class=\"formula\">$$\\text{气泡占比} \\approx \\frac{(p-1)/v}{m + (p-1)/v} = \\frac{p-1}{v m + p - 1}$$</div>\n<ul><li>$v$ 越大，气泡越小；但引入更多通信/调度开销。</li></ul>"
        },
        {
          "title": "1.5 通信时间",
          "html": "<p>通式：</p>\n<div class=\"formula\">$$T \\approx \\frac{\\text{数据量}}{\\text{带宽}} + \\text{步数}\\times\\text{单步延迟}$$</div>\n<p>Ring AllReduce（$p$ 张卡，总数据量 $M$，链路带宽 $B$，单步启动延迟 $\\alpha$）：</p>\n<div class=\"formula\">$$T \\approx \\frac{2(p-1)}{p}\\cdot\\frac{M}{B} + 2(p-1)\\alpha$$</div>\n<ul><li>Ring AllReduce 共 $2(p-1)$ 步，每步传 $M/p$。</li><li><strong>注意单位：$1\\text{ B}=8\\text{ b}$；100 GB/s 是字节，100 Gb/s 是比特。</strong></li></ul>"
        },
        {
          "title": "1.6 显存估算（混合精度 Adam，不计激活）",
          "html": "<p>每参数占用：</p>\n<ul><li>权重（fp16/bf16）：2 B</li><li>梯度（fp16/bf16）：2 B</li><li>Adam 优化器状态（fp32 主权重 + m + v）：$4+4+4=12$ B</li></ul>\n<div class=\"formula\">$$\\text{合计} = 16\\text{ B/参数}$$</div>\n<ul><li>$N$ 个参数（十亿级）：$16N\\text{ GB}$</li><li>13B 模型：$13\\times16=208\\text{ GB}$</li><li>ZeRO-3 切 8 卡：$208/8=26\\text{ GB/卡}$</li></ul>"
        },
        {
          "title": "1.7 精度格式",
          "html": "<table><thead><tr><th>格式</th><th>符号位+指数位+尾数位</th><th>字节</th></tr></thead><tbody><tr><td>FP64</td><td>1+11+52</td><td>8</td></tr><tr><td>FP32</td><td>1+8+23</td><td>4</td></tr><tr><td>FP16</td><td>1+5+10</td><td>2</td></tr><tr><td>BF16</td><td>1+8+7</td><td>2</td></tr><tr><td>FP8</td><td>1+e+m</td><td>1</td></tr></tbody></table>\n<ul><li><strong>BF16：指数 8 位，动态范围大，训练稳；FP16：尾数 10 位，精度高但范围小。</strong></li><li>混合精度：前向/反向用 FP16/BF16，主权重和优化器状态用 FP32。</li><li>半精度省一半显存，FP8 省到 1/4。</li></ul>"
        }
      ]
    },
    {
      "id": "ch2",
      "num": "第 2 章",
      "title": "概念辨析 8 题（直接背答案）",
      "intro": "数据并行/模型并行、ZeRO、GPipe/1F1B、参数服务器与 Ring、同步异步、算子融合。",
      "sections": [
        {
          "title": "1. 数据并行和模型并行分别切分了什么？各自主要解决计算墙还是显存墙？",
          "html": "<ul><li><strong>数据并行（DP）</strong>：切<strong>数据/样本</strong>，每个设备保存完整模型、算不同数据、再同步梯度；主要解决<strong>计算墙</strong>（提高吞吐/算力利用率）。</li><li><strong>模型并行（MP）</strong>：切<strong>模型本身</strong>（按层或按张量）；每个设备只放一部分模型；主要解决<strong>显存墙</strong>。</li><li>代价：DP 有梯度同步通信；MP 通信频繁、可能负载不均。</li></ul>"
        },
        {
          "title": "2. 用 Amdahl 定律解释：GPU 增加 8 倍，训练速度为什么往往达不到 8 倍？",
          "html": "<ul><li>$S = \\frac{1}{f + (1-f)/p}$，GPU 增加 8 倍即 $p=8$。</li><li><strong>通信、同步、流水线气泡、IO 等属于不可并行部分 $f$</strong>，它们不随 GPU 数增加而缩短。</li><li>所以实际加速比小于 8。例：$f=8\\%$ 时 $S=\\frac{1}{0.08+0.92/8}\\approx 5.13$。</li></ul>"
        },
        {
          "title": "3. GPipe 和 1F1B 的气泡大小是否相同？二者的主要区别是什么？",
          "html": "<ul><li><strong>理论上气泡大小相同</strong>：相同 $p$、$m$ 下气泡占比都是 $\\frac{p-1}{m+p-1}$。</li><li>主要区别：<ul><li><strong>GPipe</strong>：先全部前向，再全部反向，需要保存全部 m 个微批的激活，<strong>激活显存大</strong>。</li><li><strong>1F1B</strong>：预热后稳态按“一前一后”交替执行，只需保留约 p 个微批的激活，<strong>大幅节省激活显存</strong>，吞吐接近。</li><li>交错式（$v&gt;1$）1F1B 气泡还能再减小。</li></ul></li></ul>"
        },
        {
          "title": "4. 为什么张量并行一般限制在单台服务器内部？",
          "html": "<ul><li>TP <strong>每一层都要做 AllReduce/AllGather</strong>，通信量大且频繁。</li><li>需要 <strong>NVLink 等高带宽、低延迟互连</strong>。</li><li>跨服务器只有较慢网络，会变成通信瓶颈，所以 TP 一般限制在单机内（如单机 8 卡）。</li></ul>"
        },
        {
          "title": "5. ZeRO-1 / 2 / 3 分别切分了哪些模型状态？通信量各有什么变化？",
          "html": "<p>模型状态 = <strong>优化器状态 + 梯度 + 参数</strong>。</p>\n<ul><li>ZeRO-1：切<strong>优化器状态</strong>。</li><li>ZeRO-2：再切<strong>梯度</strong>。</li><li>ZeRO-3：再切<strong>参数</strong>。</li><li>通信量：<ul><li>ZeRO-1、ZeRO-2：与 DP 大致相同。</li><li>ZeRO-3：约为 DP 的 <strong>1.5 倍</strong>。</li></ul></li><li>代价：切得越多，显存越省，但通信/实现开销越大。</li></ul>"
        },
        {
          "title": "6. 参数服务器架构与 Ring AllReduce 去中心化架构各自的瓶颈在哪里？",
          "html": "<ul><li><strong>参数服务器 PS</strong>：中心 server 存参数、做聚合，<strong>中心节点带宽成为热点，且有单点故障</strong>；扩到万卡时 server 是瓶颈。</li><li><strong>Ring AllReduce</strong>：去中心化，无中心瓶颈，带宽利用率高；但<strong>延迟项随节点数线性增长</strong>（步数 $2(p-1)$），节点越多启动延迟累计越大，且依赖稳定高速网络/NCCL。</li></ul>"
        },
        {
          "title": "7. 同步 SGD 与异步 SGD 有什么区别？大模型训练为什么普遍采用同步方式？",
          "html": "<ul><li><strong>同步 SGD</strong>：每步等所有 worker 梯度到齐，求平均后统一更新；<strong>稳定、可复现、与单机训练等价</strong>；缺点是慢，受慢节点和通信限制。</li><li><strong>异步 SGD</strong>：worker 算完就更新，不等其他节点；速度快；但<strong>参数版本不一致、梯度陈旧</strong>，可能影响收敛和稳定性，需要改算法。</li><li>大模型训练普遍用同步：<strong>收敛稳定、可复现、精度可控</strong>；异步的收敛风险大、调参代价高。</li></ul>"
        },
        {
          "title": "8. 算子融合和 FlashAttention 为什么能提速？它们利用了 CUDA 的哪一级存储？",
          "html": "<ul><li><strong>算子融合</strong>：把多个 kernel 合并，中间结果留在片上，<strong>减少 HBM/global memory 读写和 kernel 启动开销</strong>。</li><li><strong>FlashAttention</strong>：对 Q/K/V 分块（tiling），在片上计算并采用在线 softmax，<strong>不把 N×N 注意力矩阵写回 HBM</strong>，大幅减少访存。</li><li>利用的是 CUDA 最快的一级：<strong>寄存器（register）和共享内存（shared memory）</strong>。</li></ul>"
        }
      ]
    },
    {
      "id": "ch3",
      "num": "第 3 章",
      "title": "计算与设计 5 题（背诵步骤 + 答案）",
      "intro": "Amdahl/Gustafson、流水线、Ring AllReduce、显存、MapReduce 去重 5 道计算设计题。",
      "sections": [
        {
          "title": "1. Amdahl 与 Gustafson",
          "html": "<p>题目：每步 8% 时间无法并行，求 256 卡 Amdahl 上限；弱扩展按 Gustafson 求加速比。</p>\n<div class=\"formula\">$$\\begin{aligned}\nf &amp;= 0.08,\\quad p = 256 \\\\\nS_{\\text{Amdahl}} &amp;= \\frac{1}{0.08 + 0.92/256} \\approx 11.96 \\\\\nS_{\\text{Gustafson}} &amp;= 256 - 0.08\\times255 = 235.6\n\\end{aligned}$$</div>\n<p>★答案：<strong>Amdahl≈11.96；Gustafson=235.6</strong>。</p>"
        },
        {
          "title": "2. 流水线气泡",
          "html": "<p>题目：4 级流水线，12 个微批次，求 GPipe 气泡占比；交错 v=2 的 1F1B 后约为多少。</p>\n<div class=\"formula\">$$\\begin{aligned}\np &amp;= 4,\\quad m = 12 \\\\\n\\text{GPipe} &amp;= \\frac{4-1}{12+4-1} = \\frac{3}{15} = 20\\% \\\\\n\\text{交错 } v=2 &amp;= \\frac{p-1}{v m + p - 1} = \\frac{3}{2\\times12+4-1} = \\frac{3}{27}\\approx 11.1\\% \\\\\n\\text{或：} &amp;\\frac{1.5}{13.5}\\approx 11.1\\%\n\\end{aligned}$$</div>\n<p>★答案：<strong>GPipe 气泡 20%；交错式 1F1B 约 11.1%</strong>。</p>"
        },
        {
          "title": "3. Ring AllReduce 通信时间",
          "html": "<p>题目：8 卡同步 2 GB 梯度，链路带宽 100 GB/s，每步启动延迟 10 μs。</p>\n<div class=\"formula\">$$\\begin{aligned}\n\\text{带宽项} &amp;= \\frac{2(p-1)}{p}\\cdot\\frac{M}{B}\n= \\frac{2\\times7}{8}\\cdot\\frac{2\\text{ GB}}{100\\text{ GB/s}}\n= 0.035\\text{ s} = 35\\text{ ms} \\\\\n\\text{延迟项} &amp;= 2(p-1)\\alpha = 2\\times7\\times10\\,\\mu\\text{s} = 140\\,\\mu\\text{s} = 0.14\\text{ ms} \\\\\n\\text{合计} &amp;\\approx 35.14\\text{ ms}\\approx 35.1\\text{ ms}\n\\end{aligned}$$</div>\n<p>★答案：<strong>带宽项 35 ms，延迟项 0.14 ms，合计约 35.1 ms</strong>。</p>"
        },
        {
          "title": "4. 显存估算",
          "html": "<p>题目：13B 模型混合精度 Adam，不计激活，需要多少显存？8 卡 ZeRO-3 后每卡多少？</p>\n<div class=\"formula\">$$\\begin{aligned}\n\\text{每参数} &amp;= 2 + 2 + (4+4+4) = 16\\text{ B} \\\\\n\\text{总显存} &amp;= 13\\times16 = 208\\text{ GB} \\\\\n\\text{ZeRO-3 8 卡} &amp;= 208/8 = 26\\text{ GB/卡}\n\\end{aligned}$$</div>\n<p>★答案：<strong>总显存 208 GB；ZeRO-3 8 卡每卡 26 GB</strong>。</p>"
        },
        {
          "title": "5. MapReduce 精确去重",
          "html": "<p>题目：对 1 亿篇文档精确去重，写出 Map 和 Reduce，并说明能否用 Combiner。</p>\n<pre><code>map(text, doc_id):\n    emit(hash(text), doc_id)      // 精确可用全文或强哈希作key\n\nreduce(key, values):\n    emit(key, first(values))      // 每组只保留一个doc_id</code></pre>\n<ul><li><strong>可以用 Combiner</strong>。因为“同组只保留一个”满足结合律/幂等，本地先去重不改变最终结果；Combiner 还能减少 shuffle 通信。</li><li>注意：精确去重要保证 key 不碰撞（可用文档全文或强哈希）。</li></ul>\n<p>★答案：<strong>map 输出 <code>(hash(text), doc_id)</code>；reduce 每组输出第一个 <code>doc_id</code>；可用 Combiner，因为保留一个满足结合律，本地先去重不改变结果。</strong></p>"
        }
      ]
    },
    {
      "id": "ch4",
      "num": "第 4 章",
      "title": "前半学期必背知识点",
      "intro": "PCM、并行模型、互连存储、CUDA、MapReduce、MPI、PS 同步异步、三大墙、稠密矩阵。",
      "sections": [
        {
          "title": "4.1 PCM 设计方法",
          "html": "<ul><li><strong>P Partition 切分</strong>：<ul><li>按样本切 → <strong>数据并行 DP</strong></li><li>按层切 → <strong>流水线并行 PP</strong></li><li>按权重/矩阵切 → <strong>张量并行 TP</strong></li><li>按序列/上下文切 → CP</li><li>按专家切 → EP</li></ul></li><li><strong>C Communication 通信</strong>：<ul><li>DP → 梯度 <strong>AllReduce</strong></li><li>PP → 层间点对点 P2P</li><li>TP → 层内 <strong>AllReduce/AllGather</strong></li></ul></li><li><strong>A Agglomeration 组合</strong>：相邻小任务合并，减少通信/调度；如 kernel 融合、连续层放同一设备。</li><li><strong>M Mapping 映射</strong>：最密集通信用最快链路，机内优先，跨节点放外层。</li><li><strong>一句话</strong>：任何并行任务都先切分，再分析通信，再合并，最后映射。</li></ul>"
        },
        {
          "title": "4.2 并行计算模型",
          "html": "<ul><li><strong>PRAM</strong>：共享内存、无限处理器、忽略通信代价。</li><li><strong>BSP</strong>：超步 = 计算 + 通信 + 全局同步 barrier。</li><li><strong>LogP</strong>：L 延迟、O 开销、G 间隔、P 处理器；刻画点对点网络通信。</li></ul>"
        },
        {
          "title": "4.3 互连与存储层次",
          "html": "<ul><li>拓扑：线、环、2D 网格、3D 网格、树、<strong>胖树</strong>。<ul><li>胖树最通用、灵活；</li><li>2D/3D 网格适合规则矩阵计算但不灵活。</li></ul></li><li>集群主流形态：<strong>COW（标准节点 + 高速互联网络）</strong>。</li><li>存储层次：<strong>寄存器/shared memory → 显存/HBM → 主机内存/外存 → 网络</strong>。<ul><li>越近越快、越小；越远越慢、越大。</li><li>性能优化核心：<strong>减少数据搬运和通信</strong>。</li></ul></li></ul>"
        },
        {
          "title": "4.4 CUDA 必背",
          "html": "<ul><li>层次：<strong>Grid → Block → Thread</strong>；warp = <strong>32 线程</strong>；block 调度到 SM。</li><li>Kernel：每个线程处理一个点/元素；全局下标：</li></ul>\n<pre><code>  idx = blockIdx.x * blockDim.x + threadIdx.x</code></pre>\n<p>不需要写整个数组的 for 循环。</p>\n<ul><li>存储层级：寄存器 &gt; shared memory &gt; 全局内存（HBM/显存）。</li><li>优化手段：<ul><li><strong>shared memory 做 tile/cache</strong>；</li><li>合并访存，避免 bank conflict；</li><li><strong>循环展开</strong>；</li><li><strong>kernel 融合</strong>，减少 global memory 读写和 kernel 启动开销；</li><li>减少 host-device 拷贝。</li></ul></li><li>典型算法：向量加、矩阵乘分块、归约、前缀和。</li><li>答题只写逻辑/伪代码/框图即可。</li></ul>"
        },
        {
          "title": "4.5 MapReduce 必背",
          "html": "<ul><li><code>map(k1, v1) → list(k2, v2)</code></li><li><code>reduce(k2, list(v2)) → list(v3)</code></li><li><strong>Combiner</strong>：本地预聚合，要求满足结合律/幂等才安全。</li><li><strong>Partitioner</strong>：控制 key 分发到哪个 reducer。</li><li>shuffle/排序/分组/容错由框架完成。</li><li>应用：<strong>WordCount、词频统计、文档去重、倒排索引、大规模日志处理</strong>。</li><li>WordCount：map 输出 <code>(word, 1)</code>；reduce 对相同 word 求和。</li></ul>"
        },
        {
          "title": "4.6 MPI 集合通信必背",
          "html": "<ul><li>概念：<code>rank</code>（全局编号）、<code>local rank</code>（节点内编号）、<code>size</code>（进程数）、communicator。</li><li>集合操作：<ul><li><strong>broadcast</strong>：一个节点发给所有节点</li><li><strong>scatter</strong>：根分发各段给各节点</li><li><strong>gather</strong>：各节点数据收集到根</li><li><strong>reduce</strong>：归约（求和/最大/最小）到根</li><li><strong>allreduce</strong>：归约后所有节点都得到结果</li><li><strong>allgather</strong>：所有节点都得到全部数据</li><li><strong>reduce-scatter</strong>：归约后分段分发</li><li><strong>all-to-all</strong>：全交换，通信压力最大</li></ul></li><li><strong>AllReduce = Reduce + Broadcast</strong>，也常实现为 <strong>Reduce-Scatter + AllGather</strong>。</li><li>数据并行 DP 最常用 <strong>AllReduce</strong>。</li><li>GPU 集合通信用 <strong>NCCL</strong>；MPI 更常见于 CPU/多机通用场景。</li><li><strong>All-to-all 最麻烦/压力最大；Ring 方式可避免单点汇聚。</strong></li></ul>"
        },
        {
          "title": "4.7 参数服务器与同步异步",
          "html": "<ul><li><strong>PS 架构</strong>：server 保存全局参数/分区，worker 拉取参数、计算梯度、回传更新。</li><li>优点：控制简单；缺点：<strong>中心瓶颈、单点故障</strong>。</li><li>缓解：备份 server、多 server、参数分区。</li><li><strong>同步 SGD</strong>：等所有梯度再更新；稳定、可复现、与单机一致；慢。</li><li><strong>异步 SGD</strong>：不等；快；<strong>参数版本不一致、梯度陈旧</strong>，收敛性受影响。</li><li>大模型训练采用同步：稳定性与可复现性优先。</li></ul>"
        },
        {
          "title": "4.8 三大墙与并行原因",
          "html": "<ul><li><strong>计算墙</strong>：单卡算力有限，模型计算量增长更快。</li><li><strong>显存墙</strong>：模型参数/梯度/优化器状态装不下（175B FP32 ≈ 700 GB）。</li><li><strong>通讯墙</strong>：梯度同步量巨大（例：1024 卡约 90 TB），网络带宽限制加速比。</li><li>结论：必须并行；性能由三因素决定：<strong>单设备速度、设备总量（钱）、多设备加速比</strong>；其中多设备加速比最受通信限制。</li></ul>"
        },
        {
          "title": "4.9 稠密矩阵并行（可能考）",
          "html": "<ul><li>1D 带状划分：按行/列切。</li><li>2D 分块：棋盘式切块；<strong>Cannon 算法</strong>：行列分块 + 循环移位相乘。</li><li>2.5D/3D：用更多卡/复制数据换取通信减少。</li><li>矩阵乘 <code>X × A</code>：<ul><li>A 按列切、X 不变：各卡算部分列，最后拼接/交换；</li><li>X 按列切、A 按行切：各卡算部分和，最后做矩阵加法；</li><li>切得越细，并行度高，但通信/加法开销变大。</li></ul></li></ul>"
        }
      ]
    },
    {
      "id": "ch5",
      "num": "第 5 章",
      "title": "算法题万能模板",
      "intro": "CUDA、MapReduce、MPI 集合通信算法题模板。",
      "sections": [
        {
          "title": "CUDA 向量加",
          "html": "<pre><code>__global__ void add(float *a, float *b, float *c, int n) {\n    int i = blockIdx.x * blockDim.x + threadIdx.x;\n    if (i &lt; n) c[i] = a[i] + b[i];\n}\n// 启动：add&lt;&lt;&lt;(n+255)/256, 256&gt;&gt;&gt;(a,b,c,n);</code></pre>"
        },
        {
          "title": "CUDA 归约（背逻辑）",
          "html": "<pre><code>1. 每线程读一个元素；\n2. 先用 shared memory 做 block 内树形归约；\n3. 每个 block 得到一个部分和；\n4. 再用一个 kernel 或原子操作把各 block 结果合并。</code></pre>\n<p>关键：<strong>shared memory 做树形归约，避免 bank conflict，循环展开</strong>。</p>"
        },
        {
          "title": "MapReduce WordCount",
          "html": "<pre><code>map(doc_id, line):\n    for word in split(line):\n        emit(word, 1)\n\nreduce(word, values):\n    emit(word, sum(values))</code></pre>\n<p>Combiner 可用：本地先对相同 word 求和，满足结合律。</p>"
        },
        {
          "title": "精确去重",
          "html": "<pre><code>map(text, doc_id):\n    emit(hash(text), doc_id)\n\nreduce(key, values):\n    emit(key, first(values))</code></pre>\n<p>Combiner 可用，因为“每组保留一个”满足结合律/幂等。</p>"
        },
        {
          "title": "MPI 集合通信答题句式",
          "html": "<ul><li>“用 <code>MPI_Bcast</code> 把根节点参数广播到所有节点。”</li><li>“用 <code>MPI_Reduce</code> 将各节点梯度归约到根；若所有节点都要结果，用 <code>MPI_Allreduce</code>。”</li><li>“Ring AllReduce 分为 reduce-scatter 和 all-gather 两阶段，共 2(p-1) 步。”</li><li>写明“数据量、步数、带宽、延迟”，再套公式。</li></ul>"
        }
      ]
    },
    {
      "id": "ch6",
      "num": "第 6 章",
      "title": "去年真题标准答案（2026/01 回忆版）",
      "intro": "2026/01 回忆版：5 道简答 + 4 道算法标准答案。",
      "sections": [
        {
          "title": "题型与答题模板",
          "html": "<div class=\"note\"><p>题型：<strong>5 道简答 + 4 道算法编程（约 70 分）</strong>。</p><p>简答模板：定义/公式 → 规则/步骤 → 意义/场景 → 局限/对比。</p><p>算法模板：思路与划分 → 核心代码/伪代码 → 同步点 → 正确性 → 复杂度。</p></div>"
        },
        {
          "title": "简答 1：Amdahl 定律及意义",
          "html": "<p><strong>定义与公式：</strong> 固定问题规模 $W$，串行比例 $f = W_s/W$，可并行比例 $1-f$，使用 $p$ 个处理器：</p>\n<div class=\"formula\">$$T_p = W\\left(f + \\frac{1-f}{p}\\right),\\qquad\nS = \\frac{T_1}{T_p} = \\frac{1}{f + \\frac{1-f}{p}},\\qquad\n\\lim_{p\\to\\infty} S = \\frac{1}{f}$$</div>\n<p>考虑通信、同步、调度等额外开销 $W_o$：</p>\n<div class=\"formula\">$$S = \\frac{1}{f + \\frac{1-f}{p} + \\frac{W_o}{W}}$$</div>\n<p><strong>意义：</strong></p>\n<ol><li>揭示串行瓶颈：加速比上限 $1/f$，处理器再多也不能突破。</li><li>指导优化：不能只堆处理器，要减少串行部分以及通信、同步、空闲等待开销。</li><li>适用范围：固定问题规模的强扩展；与 Gustafson 互补（弱扩展 $S=p-f(p-1)$）。</li><li>大模型训练中，$f$ 对应不可重叠的通信、同步等待、流水线气泡等。</li></ol>\n<p><strong>局限：</strong> 假设问题规模不变，未考虑可扩放性；大系统常用 Gustafson / Sun-Ni。</p>"
        },
        {
          "title": "简答 2：Shared Memory 是什么",
          "html": "<p><strong>通用定义：</strong> 多个处理器或线程共享同一全局地址空间，任意处理器通过 Load/Store 直接访问共享内存，通信由读写共享变量隐式完成，不需要显式消息传递；线程有私有寄存器/栈，共享代码、堆和全局数据。</p>\n<p><strong>特点与例子：</strong></p>\n<ul><li>典型系统：UMA/SMP（访问时间相同、硬件维护 Cache 一致性）、DSM（物理分布、逻辑共享）。</li><li>编程模型：OpenMP、Pthreads、Qt 线程等。</li><li>需要同步（锁、原子操作、临界区、barrier）避免数据竞争；注意伪共享/Cache 一致性。</li><li>对比消息传递 MPI：共享内存编程简单、延迟低，但共享区和 Cache 一致性可能成为可扩放性瓶颈；MPI 地址空间独立，显式 Send/Recv。</li></ul>\n<p><strong>CUDA 语境：</strong> <code>__shared__</code> 是同一 block 内线程可见的片上共享内存，生命周期为 block，速度远快于 Global Memory，容量小；用于 tiling/数据复用/块内通信；读写前后常用 <code>__syncthreads()</code>，注意 bank conflict。</p>"
        },
        {
          "title": "简答 3：屏障 Barrier 是什么及使用场景",
          "html": "<p><strong>定义：</strong> Barrier 是一种同步点：所有参与线程/进程必须全部到达该点后，任何一个才能越过继续执行；它保证 barrier 之前的操作（尤其共享内存写）对所有人可见。它同步“整体进度”，不是互斥锁。</p>\n<p><strong>API 例子：</strong> OpenMP <code>#pragma omp barrier</code>；CUDA <code>__syncthreads()</code>；MPI <code>MPI_Barrier(MPI_COMM_WORLD)</code>；BSP 超级步。</p>\n<p><strong>使用场景：</strong></p>\n<ol><li>阶段间依赖：前一阶段写共享数组，后一阶段读其他线程结果。</li><li>CUDA 共享内存加载后：先 <code>__syncthreads()</code> 再读；覆盖前也要同步。</li><li>并行算法分阶段：并行归并、前缀和、迭代算法每轮末尾。</li><li>归约前：各线程写局部结果到共享数组后同步，再由部分线程合并（树形归约每轮读写之间都要同步）。</li><li>BSP 超级步；数据并行梯度 AllReduce 也起隐式 barrier 作用。</li></ol>\n<p><strong>注意事项：</strong> 所有参与者必须到达同一个 barrier；放在只有部分线程进入的分支中会死锁；有同步开销，不能滥用；只保证顺序/可见性，不提供互斥。</p>"
        },
        {
          "title": "简答 4：Lamport 时间的意义",
          "html": "<p><strong>背景：</strong> 分布式系统无全局物理时钟，各节点时钟有偏移和漂移；Lamport 提出逻辑时钟，用单调递增计数器给事件打时间戳，刻画 happened-before（→）因果序。</p>\n<p><strong>happened-before：</strong> HB1 同进程内按先后；HB2 消息发送→接收；HB3 传递性。无 → 关系则并发。</p>\n<p><strong>规则：</strong></p>\n<ul><li>LC1：进程每执行一个事件前 $L_i \\leftarrow L_i + 1$，用新值作时间戳。</li><li>LC2：发送消息附带当前 $L_i$；接收消息 $(m,t)$ 时先 $L_j \\leftarrow \\max(L_j, t)$，再执行 LC1（加 1）。</li></ul>\n<p><strong>性质：</strong> $e\\to e&#39; \\Rightarrow L(e)&lt;L(e&#39;)$；反之不成立（并发事件可能一大一小）。用 $(时间戳, 进程号)$ 排序可得全局全序。</p>\n<p><strong>意义/用途：</strong></p>\n<ol><li>无全局物理时钟下提供因果顺序，是排序、一致性、因果分析的基础。</li><li>用于分布式互斥（按 <code>(T, pid)</code> 排序避免死锁）、日志/调试、冲突检测、快照等。</li><li>引出向量时钟：$e\\to e&#39; \\Leftrightarrow V(e)&lt;V(e&#39;)$，更精确但开销更大。</li></ol>\n<p><strong>注意：</strong> 逻辑时间不代表真实物理时刻；并发事件顺序无物理意义。</p>"
        },
        {
          "title": "简答 5：基于环的选举算法",
          "html": "<p><strong>目标：</strong> N 个进程按逻辑环排列，选举最大标识符进程为协调者；每个进程只与后继通信。</p>\n<p><strong>步骤：</strong></p>\n<ol><li>初始所有进程为非参与者；任意进程可发起。</li><li>发起者标记参与者，令 <code>idmsg = 自己的 ID</code>，向后继发 <code>{elect, idmsg}</code>。</li><li>收到 elect 的进程标记参与者，取 <code>idmsg = max(idmsg, 自己的 ID)</code> 继续转发。</li><li>当某进程收到 <code>idmsg == 自己的 ID</code>，说明自己的 ID 已绕环一周且没被更大 ID 取代，它就是最大 ID：成为协调者，标记非参与者，向邻居发 <code>{elected, id}</code>。</li><li>其他进程收到 elected 后记录协调者、标记非参与者并转发，直到所有进程都知道结果。</li></ol>\n<p><strong>示例：</strong> 17 发起，沿途取 max；遇到 24 后 idmsg=24；消息回到 24 时 24 收到 24，当选并宣布 elected(24)。</p>\n<p><strong>正确性：</strong> 无故障时最大 ID 消息必绕回自己，只有最大 ID 会看到 <code>idmsg==id</code>，协调者唯一；elected 绕环一周使所有进程获知。</p>\n<p><strong>性能：</strong> 最坏约 $3N-1$ 个消息、回转时间 $3N-1$；最好回转时间 $2N$。</p>\n<p><strong>缺点：</strong> 无容错，环上任一进程崩溃则环断裂、算法可能无法终止；需故障检测和重构环。与 Bully 对比：Bully 在同步系统用超时，最坏 $O(N^2)$ 消息。</p>"
        },
        {
          "title": "算法 1：共享内存的并行归并排序",
          "html": "<p><strong>思路：</strong> 数组对半 <code>[l,m)</code>、<code>[m,r)</code>，并行递归排序左右子区间，再归并；整个数组和 tmp 在同一共享地址空间，子区间不相交可并行；归并前必须等两个子任务完成。</p>\n<p><strong>核心代码：</strong></p>\n<pre><code>void merge_range(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int m, int r) {\n    int i = l, j = m, k = l;\n    while (i &lt; m &amp;&amp; j &lt; r) tmp[k++] = (a[i] &lt;= a[j]) ? a[i++] : a[j++];\n    while (i &lt; m) tmp[k++] = a[i++];\n    while (j &lt; r) tmp[k++] = a[j++];\n    for (int x = l; x &lt; r; ++x) a[x] = tmp[x];\n}\n\nvoid parallel_merge_sort(vector&lt;int&gt;&amp; a, vector&lt;int&gt;&amp; tmp, int l, int r) {\n    const int THRESHOLD = 1024;\n    if (r - l &lt;= 1) return;\n    if (r - l &lt;= THRESHOLD) { sort(a.begin()+l, a.begin()+r); return; }\n    int m = l + (r - l) / 2;\n    #pragma omp task shared(a, tmp) firstprivate(l, m)\n    parallel_merge_sort(a, tmp, l, m);\n    #pragma omp task shared(a, tmp) firstprivate(m, r)\n    parallel_merge_sort(a, tmp, m, r);\n    #pragma omp taskwait\n    merge_range(a, tmp, l, m, r);\n}\n\n// 启动：\n#pragma omp parallel\n{\n    #pragma omp single\n    parallel_merge_sort(a, tmp, 0, n);\n}</code></pre>\n<p><strong>迭代版要点：</strong> <code>width=1,2,4,…</code>，每轮 <code>#pragma omp parallel for</code> 对相邻两段 <code>[l,l+width)</code> 与 <code>[l+width,l+2width)</code> 归并到 tmp，parallel for 末尾隐式 barrier 后 <code>a.swap(tmp)</code>。</p>\n<p><strong>正确性：</strong> 左右区间不相交不写冲突；<code>taskwait</code> 保证子区间有序后再归并；tmp 按区间使用不冲突；小规模串行不改变结果。</p>\n<p><strong>复杂度与优化：</strong> 总工作量 O(n log n)，空间 O(n)；阈值减少任务开销；可并行归并/缓存局部性优化。</p>\n<p><strong>易错：</strong> 忘记 <code>taskwait</code>；task 在 parallel 外；只用单线程；区间边界错（<code>r-l&lt;=1</code>）。</p>"
        },
        {
          "title": "算法 2：CUDA 实现向量内积",
          "html": "<p><strong>思路：</strong> 每线程算一个乘积 <code>a[idx]*b[idx]</code>，块内用 shared memory 做树形归约；各 block 部分和再用第二个 kernel 或 <code>atomicAdd</code> 汇总。</p>\n<p><strong>核心代码（两阶段）：</strong></p>\n<pre><code>#define BLOCK 256\n\n__global__ void dot_partial(const float* a, const float* b, float* partial, int n) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    int idx = blockIdx.x * blockDim.x + tid;\n    float v = 0.0f;\n    if (idx &lt; n) v = a[idx] * b[idx];\n    cache[tid] = v;\n    __syncthreads();\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) partial[blockIdx.x] = cache[0];\n}\n\n__global__ void dot_final(const float* partial, float* result, int m) {\n    __shared__ float cache[BLOCK];\n    int tid = threadIdx.x;\n    float v = 0.0f;\n    for (int i = tid; i &lt; m; i += blockDim.x) v += partial[i];\n    cache[tid] = v;\n    __syncthreads();\n    for (int s = blockDim.x / 2; s &gt; 0; s &gt;&gt;= 1) {\n        if (tid &lt; s) cache[tid] += cache[tid + s];\n        __syncthreads();\n    }\n    if (tid == 0) *result = cache[0];\n}</code></pre>\n<p><strong>Host 流程：</strong> <code>cudaMalloc</code> 分配 <code>d_a,d_b,d_partial,d_res</code> → <code>cudaMemcpy</code> H2D → <code>blocks=(n+BLOCK-1)/BLOCK</code> → 启动 <code>dot_partial&lt;&lt;&lt;blocks,BLOCK&gt;&gt;&gt;</code> → <code>dot_final&lt;&lt;&lt;1,BLOCK&gt;&gt;&gt;</code> → <code>cudaMemcpy</code> D2H → <code>cudaFree</code>。</p>\n<p><strong>要点：</strong> 越界线程乘积置 0；树形归约每轮改 shared 后必须 <code>__syncthreads()</code>；<code>__syncthreads()</code> 不能放在发散的 if 分支；相邻线程读相邻元素是合并访问；atomicAdd 版先清零 result，仅 <code>tid==0</code> 原子加。</p>\n<p><strong>易错：</strong> 忘越界判断；忘同步或放进 if；只用一个 block 处理全部；忘跨步循环；忘 H2D/D2H 拷贝。</p>"
        },
        {
          "title": "算法 3：MapReduce 统计物品对出现次数",
          "html": "<p><strong>定义：</strong> 输入 <code>record_id → 物品列表</code>，统计同一记录中共同出现的无序物品对次数；对每条记录去重、规范成 <code>a&lt;b</code>；$L$ 个不同物品产生 $\\binom{L}{2}=L(L-1)/2$ 个键值对。</p>\n<p><strong>伪代码：</strong></p>\n<pre><code>map(record_id, items):\n    items = sort(unique(items))\n    for i = 0 to len(items)-2:\n        for j = i+1 to len(items)-1:\n            emit((items[i], items[j]), 1)\n\ncombine(pair, values):          // 可选\n    emit(pair, sum(values))\n\nreduce(pair, values):\n    emit(pair, sum(values))</code></pre>\n<p><strong>示例：</strong> T1={apple,banana,cherry} 输出 (apple,banana)1、(apple,cherry)1、(banana,cherry)1；T2={apple,banana} 再贡献 (apple,banana)1；reduce 后 (apple,banana)=2。</p>\n<p><strong>Combiner：</strong> 可用，求和满足结合律/交换律；先在 map 端合并可大幅减少 shuffle；可用 in-mapper combining 维护哈希表。</p>\n<p><strong>复杂度：</strong> 每条记录 O(L²)，总输出 O(ΣL²)；记录很长时可改 Stripes：<code>a → {b:1, c:1, ...}</code>，reduce 对关联数组逐元素求和；比 Pairs 键值对少但可能占内存。</p>\n<p><strong>若题意是相邻物品对：</strong> <code>for i=0..L-2: emit((items[i],items[i+1]),1)</code>。答题先说明假设。</p>"
        },
        {
          "title": "算法 4：分布式并行 PSRS 排序",
          "html": "<p><strong>基本思想：</strong> p 个处理器各有本地内存；每处理器先排序本地段；正则采样选全局主元并广播；按主元把本地数据切成 p 段；all-to-all 交换，把第 j 段发给 P_j；每处理器把收到的 p 个有序段归并，拼接即全局有序。</p>\n<p><strong>八步：</strong></p>\n<ol><li>均匀划分：n 个元素分 p 段，每段 m=n/p，P_i 得 A_i。</li><li>局部排序：各 P_i 串行排序 A_i。</li><li>正则采样：每个 P_i 取 p 个样本 <code>sample[j]=A_i[j*m/p]</code>（j=0..p-1，等价每隔 n/p² 取一个），共 p² 个。</li><li>样本排序与选主元：收集 p² 样本排序；取 0-based 下标 <code>(k+1)p-1</code>（k=0..p-2），即第 p,2p,...,(p-1)p 个样本，共 p-1 个主元；广播给所有处理器。</li><li>主元划分：各 P_i 把本段切成 p 个桶 B_i[0..p-1]（边界用统一 upper_bound 规则）。</li><li>全局交换：all-to-all，P_i 把 B_i[j] 发给 P_j；P_j 收到 p 个有序段。</li><li>归并：每个 P_j 对收到的 p 个有序段做 p 路归并，得本地有序块 C_j。</li><li>输出：按 P_0..P_{p-1} 拼接 C_j。</li></ol>\n<p><strong>MPI 伪代码要点：</strong></p>\n<pre><code>sort(local, local+m);\nfor j=0..p-1: mySample[j]=local[j*m/p];\nMPI_Gather 收集样本到 rank 0;\nrank 0 排序 p² 样本, 取 pivots[k]=allSamples[(k+1)*p-1];\nMPI_Bcast 广播主元;\n按主元用 upper_bound 分桶, 统计 sendCounts;\nMPI_Alltoall 交换桶大小;\nMPI_Alltoallv 交换各桶数据;\n各进程本地 p 路归并。</code></pre>\n<p><strong>示例：</strong> N=27，p=3，每段 9 个；每段取 3 个样本（0,3,6），共 9 个；排序后取第 3、6 个为 2 个主元；各段分 3 桶；all-to-all；每处理器 3 路归并。</p>\n<p><strong>复杂度：</strong> 局部排序 $O\\!\\left(\\frac{n}{p}\\log\\frac{n}{p}\\right)$；样本排序 $O(p^2\\log p)$；每处理器收发约 $n/p$ 数据；空间 $O(n/p+p)$。</p>\n<p><strong>易错：</strong> 样本数 p²、主元数 p-1 记错；忘广播；第 j 段应发 P_j；忘记全局交换后每处理器收到 p 段；重复值边界要统一；PSRS 是分布式存储算法，不是共享内存归并排序。</p>"
        }
      ]
    }
  ]
};
