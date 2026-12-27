const EXTRA_QUIZ = [
  {
    id: "q129", chapter: "ch13", type: "single",
    question: "关于图的邻接矩阵与邻接表表示，下列说法正确的是？",
    options: ["邻接表占用空间一定比邻接矩阵大", "邻接矩阵便于数学运算、按行/列迭代对应出边/入边计算，但稀疏图有大量 0 浪费空间", "邻接表最容易计算入边，邻接矩阵最容易计算出边", "邻接矩阵只适合稀疏图，邻接表只适合稠密图"],
    answer: 1,
    explain: "邻接矩阵 n×n，优点是便于数学运算和按行列访问出/入边，缺点是稀疏图大量 0 浪费空间；邻接表紧凑、便于计算出边，但计算入边相对困难。"
  },
  {
    id: "q130", chapter: "ch13", type: "single",
    question: "MapReduce 并行 BFS 中，mapper 对节点 n（当前距离 d、邻接表 adj）需要输出什么？",
    options: ["只输出 (n, d) 即可", "对每个出邻居 m 输出 (m, d+1)，同时输出 (n, adj) 以保留图结构", "只输出 (n, adj)，距离由 reducer 自行猜测", "输出 (m, d) 给每个入邻居"],
    answer: 1,
    explain: "Mapper 对邻接表中每个出邻居 m 发出候选距离 (m, d+1)，同时发出 (n, adj) 把图结构传到下一轮；Reducer 对每个目标节点取所有候选距离的最小值并保留其邻接表。"
  },
  {
    id: "q131", chapter: "ch13", type: "judge",
    question: "在无权图的并行 BFS 中，一个节点第一次被发现时，其距离就是最短距离。",
    answer: true,
    explain: "无权图 BFS 按跳数逐层扩展，第一次发现某节点时对应层数就是最少边数，因此首次发现的距离即最短距离。带权图则不一定。"
  },
  {
    id: "q132", chapter: "ch13", type: "single",
    question: "在带正权边的并行 BFS 中，为什么不能像无权图一样在节点首次被发现时停止更新？",
    options: ["因为 reducer 只能取最大值", "因为先发现的路径可能边数少但权值大，之后可能通过边数更多但总权更小的路径得到更小距离", "因为带权图不允许使用 MapReduce", "因为边权只能是 1"],
    answer: 1,
    explain: "例如 s→a 权 10，s→b 权 1，b→a 权 1：第一轮 a 得到 10，第二轮通过 b 得到 2。带权图需要持续迭代直到所有节点距离不再下降。"
  },
  {
    id: "q133", chapter: "ch13", type: "single",
    question: "关于 MapReduce 并行 BFS 与 Dijkstra 算法的比较，下列说法正确的是？",
    options: ["Dijkstra 每步只扩展当前最小代价前沿，效率更高；MapReduce BFS 并行探索所有路径，存在大量重复/浪费工作", "MapReduce BFS 一定比 Dijkstra 快且不做无用功", "Dijkstra 只能处理带权图，BFS 只能处理带权图", "两者都只能单机运行"],
    answer: 0,
    explain: "Dijkstra 只沿当前最小代价路径的边扩展，单机效率高；MapReduce BFS 每轮所有已知节点都会传播，探索所有路径、并行度高但有用工作只发生在前沿。"
  },
  {
    id: "q134", chapter: "ch13", type: "single",
    question: "简化 PageRank（无随机跳转、无悬挂节点）中，页面 x 的 PR 值计算公式是？",
    options: ["PR(x) = Σ_{t∈inlinks(x)} PR(t) / C(t)", "PR(x) = C(x) / N", "PR(x) = Σ_{t∈outlinks(x)} PR(t)", "PR(x) = 1 / C(x)"],
    answer: 0,
    explain: "C(t) 是页面 t 的出度；t 把自己的 PR(t) 平均分给每条出链（每条 PR(t)/C(t)），x 把所有入链贡献相加。"
  },
  {
    id: "q135", chapter: "ch13", type: "judge",
    question: "悬挂节点（dangling node）是指没有出边的节点；它会导致 PageRank 概率质量丢失，需要用第二轮计算重新分配缺失质量并计入随机跳转。",
    answer: true,
    explain: "悬挂节点没有出链，无法把自身 PR 份额分出去，直接求和会使总 PR 小于 1；完整 PageRank 需第二遍处理缺失质量和随机跳转项。"
  },
  {
    id: "q136", chapter: "ch13", type: "single",
    question: "PageRank 的 MapReduce 实现中，mapper 的典型输出是？",
    options: ["只输出 (n, PR(n))", "输出 (n, adjacency list) 保留图结构，并对每个出邻居 m 输出 (m, PR(n)/C(n))", "对每个入邻居 m 输出 (m, PR(n))", "只输出每个页面的出度 C(n)"],
    answer: 1,
    explain: "Mapper 保留图结构并将页面 PR 按出度平均分配给每个出邻居；reducer 按目标节点汇总所有入链贡献得到新 PR，并保留邻接表供下一轮使用。"
  },
  {
    id: "q137", chapter: "ch13", type: "judge",
    question: "MapReduce 在所有数据处理场景下都优于关系数据库，因此 OLTP 事务处理也应完全用 MapReduce 替代关系数据库。",
    answer: false,
    explain: "关系数据库适合 OLTP 的低延迟高并发事务、SQL 优化与 ACID；MapReduce 适合大规模批处理、半结构化数据和横向扩展。应按任务选择合适工具。"
  },
  {
    id: "q138", chapter: "ch13", type: "single",
    question: "MapReduce 二次排序中，value-to-key conversion 方案的关键做法是？",
    options: ["在 reducer 中把所有 value 放入内存排序", "构造复合键 (k, v)，让框架按复合键排序；partitioner 仍按原始 k 分区，reducer 跨多个键值对保存状态", "只使用一个 reducer 保证全局有序", "把所有数据放到一个 mapper 中处理"],
    answer: 1,
    explain: "复合键 (k,v) 利用框架按 key 排序；partitioner 必须只按原始 k 分区，保证同一 k 的所有复合键到同一 reducer；reducer 保存状态处理同一逻辑分组的多条 key 记录。"
  },
  {
    id: "q139", chapter: "ch13", type: "single",
    question: "关于 MapReduce 的 in-memory join（哈希连接），下列说法正确的是？",
    options: ["要求两个数据集都已按 join key 排好序且分区一致", "适用于 R≪S 且 R 能放入内存的情况；每个 mapper 把 R 建成哈希表，流式扫描 S，无需 reducer", "必须先对所有数据做全局排序", "只能用于多对多连接"],
    answer: 1,
    explain: "in-memory join 把较小数据集 R 分发到各节点并建哈希表，stream 扫描大表 S 查表；适合 R≪S 且 R 放得进内存。要求已排序分区的是 map-side join。"
  },
  {
    id: "q140", chapter: "ch13", type: "judge",
    question: "Hive 使用类 SQL 的 HQL，查询最终会编译为一个或多个 Hadoop MapReduce 作业；Pig 使用数据流语言 Pig Latin，也会被转换成 MapReduce 作业。",
    answer: true,
    explain: "Hive 是 Hadoop 上的数据仓库，HQL 解析为 AST 后生成一个或多个 MapReduce 作业；Pig Latin 脚本经查询计划转换为一系列 MapReduce 作业。"
  },
  {
    id: "q141", chapter: "ch14", type: "single",
    question: "关于时钟偏移（clock skew）与时钟漂移（clock drift），下列说法正确的是？",
    options: ["偏移是单个时钟相对参考时钟的累积误差，漂移是两个时钟读数的瞬间差", "偏移是两个时钟读数的瞬间不同；漂移是单个时钟读数与理想参考时钟之间的偏差，漂移率是单位时间内的偏差量", "两者是同一个概念", "漂移率越大说明时钟越准确"],
    answer: 1,
    explain: "clock skew 是同一瞬间两个时钟读数的差；clock drift 是单个时钟相对理想参考时钟的累积偏差，drift rate 是单位参考时间内累积的偏差量。"
  },
  {
    id: "q142", chapter: "ch14", type: "single",
    question: "外部同步与内部同步的定义分别是？",
    options: ["外部同步要求 |C_i(t)−C_j(t)|<D；内部同步要求 |S(t)−C_i(t)|<D", "外部同步要求 |S(t)−C_i(t)|<D（与 UTC 等参考源对齐）；内部同步要求 |C_i(t)−C_j(t)|<D（系统内时钟彼此一致）", "两者都要求所有时钟等于 UTC", "内部同步一定意味着外部同步"],
    answer: 1,
    explain: "外部同步是时钟与外部 UTC 参考源 S 的偏差 <D；内部同步是任意两时钟之间偏差 <D。若系统外部同步 D，则内部同步 2D；反之不成立。"
  },
  {
    id: "q143", chapter: "ch14", type: "judge",
    question: "内部同步的时钟必然也是外部同步的（与 UTC 对齐）。",
    answer: false,
    explain: "内部同步只要求彼此一致，所有时钟可以一致地偏离 UTC 若干小时；外部同步 D 才能推出内部同步 2D。"
  },
  {
    id: "q144", chapter: "ch14", type: "single",
    question: "Cristian 时钟同步算法中，客户测得到时间服务器应答的往返时间为 T_round，收到服务器时间值 t，客户应如何设置本地时钟？估计精度为多少（设 min 为最小传输时间）？",
    options: ["设为 t + T_round；精度 ±T_round", "设为 t + T_round/2；精度约 ±(T_round/2 − min)", "设为 t；精度 ±min", "设为 t + min；精度 ±T_round"],
    answer: 1,
    explain: "Cristian 假设往返延迟近似对称，时间值位于往返中点，所以估计为 t+T_round/2；若已知 min，则误差上界为 ±(T_round/2 − min)，可取多次请求中 T_round 最小者提高精度。"
  },
  {
    id: "q145", chapter: "ch14", type: "single",
    question: "NTP 服务器之间相互同步的三种模式是？",
    options: ["组播模式、过程调用模式、对称模式", "同步模式、异步模式、混合模式", "单播、广播、令牌环", "请求模式、应答模式、选举模式"],
    answer: 0,
    explain: "NTP 三种模式：组播（高速 LAN 定期广播，要求延迟很小）、过程调用（类似 Cristian，客户请求服务器应答）、对称（较高层服务器成对交换时间信息）。所有模式都使用 UDP。"
  },
  {
    id: "q146", chapter: "ch14", type: "single",
    question: "Lamport 逻辑时钟规则中，进程 p_i 收到消息 (m, t) 后应如何处理？",
    options: ["直接忽略 t，令 L_i=L_i+1", "令 L_i=max(L_i, t)，然后再执行 L_i=L_i+1 给 receive 事件打时间戳", "令 L_i=t−1", "令 L_i=L_i−1"],
    answer: 1,
    explain: "接收消息时需要把自己的逻辑时钟推进到不小于消息时间戳，再按发出事件的规则加 1，即 L_i=max(L_i,t)+1 作为接收事件时间戳。"
  },
  {
    id: "q147", chapter: "ch14", type: "judge",
    question: "Lamport 逻辑时钟满足：若 L(e) < L(e')，则必然有 e 发生在 e' 之前（e → e'）。",
    answer: false,
    explain: "Lamport 时钟只保证 e→e' ⇒ L(e)<L(e')，反之不成立；两个并发事件的时间戳也可能一大一小。向量时钟才能做到 e→e' ⇔ V(e)<V(e')。"
  },
  {
    id: "q148", chapter: "ch14", type: "single",
    question: "向量时钟的核心性质是？",
    options: ["V(e) ≤ V(e') 当且仅当 L(e) ≤ L(e')", "e → e' 当且仅当 V(e) < V(e')（按分量比较）", "向量时钟只需要一个整数", "两个向量不可比较说明一个事件一定发生在另一个之前"],
    answer: 1,
    explain: "向量时钟逐分量比较；e→e' 当且仅当 V(e)<V(e')（V(e)≤V(e') 且不相等）；若两个向量不可比较则两事件并发。"
  },
  {
    id: "q149", chapter: "ch14", type: "judge",
    question: "若两个事件的向量时钟 V(e) 与 V(e') 互不可比较（各自有更大的分量），则这两个事件是并发的。",
    answer: true,
    explain: "向量时钟精确刻画 happened-before 偏序：可比较则存在因果顺序，不可比较则并发。"
  },
  {
    id: "q150", chapter: "ch14", type: "single",
    question: "分布式互斥算法的三个基本要求 ME1、ME2、ME3 分别是？",
    options: ["安全性（临界区最多一个进程）、活性（请求最终成功、无死锁饥饿）、顺序性（按 happened-before 顺序进入）", "安全性、公平性、可扩放性", "带宽、延迟、吞吐量", "互斥、同步、选举"],
    answer: 0,
    explain: "ME1 安全性：任意时刻至多一个进程在临界区；ME2 活性：进入/离开请求最终完成；ME3 顺序性：若一请求 happened-before 另一请求，则先进入。"
  },
  {
    id: "q151", chapter: "ch14", type: "single",
    question: "关于基于环的互斥算法（令牌在环上传递），下列说法正确的是？",
    options: ["满足顺序性要求，且能容忍任意单进程崩溃", "满足安全性、活性但不满足顺序性；令牌持续传递消耗带宽，不能容忍环上任一进程崩溃", "enter 需要 2 个消息，exit 需要 1 个消息", "客户延迟最大为 1 个消息"],
    answer: 1,
    explain: "环令牌满足 ME1/ME2，不满足 ME3；令牌持续循环消耗带宽；客户延迟 min 0、max N；同步延迟 min 1、max N；任一进程崩溃会使环断裂，无容错。"
  },
  {
    id: "q152", chapter: "ch14", type: "single",
    question: "使用组播和 Lamport 时间戳的分布式互斥算法中，进程进入临界区前需要？",
    options: ["向一个中央服务器申请许可", "向所有进程组播带时间戳的请求，并等待收到 N−1 个应答；收到请求时按时间戳与自身状态决定立即应答或排队", "等待令牌绕环一周", "向投票集 V_i 请求 K 个应答"],
    answer: 1,
    explain: "该算法（Ricart-Agrawala 风格）需要所有其他进程同意，共 2(N−1) 个消息；用 (时间戳,进程号) 排序避免死锁，满足安全性、活性和顺序性。D 项是 Maekawa 投票算法。"
  },
  {
    id: "q153", chapter: "ch14", type: "single",
    question: "Maekawa 投票算法可能产生死锁，其典型原因和改进方法是？",
    options: ["因为投票集不相交；应让所有集合相同", "因为多个进程各自投自己一票并延缓下一个请求，形成循环等待；按 happened-before 顺序（时间戳）排列请求可消除死锁", "因为消息太少；应改为向所有进程请求", "因为不使用时间戳；应删除队列"],
    answer: 1,
    explain: "例 V1={p1,p2}, V2={p2,p3}, V3={p3,p1}，三者同时请求会各自投自己并延缓下一个，都等第二票而死锁；按请求的 happened-before 顺序排队应答可解决。"
  },
  {
    id: "q154", chapter: "ch14", type: "judge",
    question: "Bully（霸道）选举算法在最好情况下需要 N−2 个消息，最坏情况为 O(N²) 个消息。",
    answer: true,
    explain: "最好情况是标识符次大的进程发起选举，发送 N−2 个协调者消息，回转时间 1 个消息；最坏情况是标识符最小的进程发起，消息量 O(N²)。"
  },
  {
    id: "q155", chapter: "ch16", type: "single",
    question: "大模型分布式训练面临的“三堵墙”通常指？",
    options: ["计算墙、显存墙、通信墙", "存储墙、编程墙、功耗墙", "安全性、一致性、可用性", "延迟墙、带宽墙、抖动墙"],
    answer: 0,
    explain: "L16 总结的三堵墙是计算墙（单卡算力与总计算量差距）、显存墙（单卡装不下模型状态）、通信墙（设备间频繁同步参数/梯度）。存储墙/编程墙/功耗墙是 L01 的三大墙，注意区分。"
  },
  {
    id: "q156", chapter: "ch16", type: "single",
    question: "使用混合精度 + Adam 训练时，设模型参数量为 Φ，模型状态（参数、梯度、优化器状态）约占用多少字节？",
    options: ["4Φ", "6Φ", "16Φ", "32Φ"],
    answer: 2,
    explain: "FP16 参数 2Φ + FP16 梯度 2Φ + FP32 参数备份 4Φ + FP32 一阶动量 4Φ + FP32 二阶动量 4Φ = 16Φ 字节。"
  },
  {
    id: "q157", chapter: "ch16", type: "single",
    question: "75 亿（7.5B）参数模型 FP16 权重仅约 15GB，但训练阶段模型状态约需 120GB，主要原因是？",
    options: ["FP16 权重翻倍成 30GB", "除模型参数外还要保存 FP16 梯度以及 FP32 参数备份、一阶/二阶动量等 Adam 优化器状态", "需要把数据加载到显存", "需要保存所有历史检查点"],
    answer: 1,
    explain: "混合精度 Adam 模型状态为 16Φ：7.5B×16≈120GB。仅权重 FP16 为 2Φ≈15GB，剩余来自梯度与 FP32 优化器状态。"
  },
  {
    id: "q158", chapter: "ch16", type: "single",
    question: "ZeRO-1、ZeRO-2、ZeRO-3 分别对哪些模型状态进行分片？",
    options: ["ZeRO-1 参数、ZeRO-2 梯度、ZeRO-3 优化器状态", "ZeRO-1 优化器状态、ZeRO-2 优化器状态+梯度、ZeRO-3 优化器状态+梯度+模型参数", "ZeRO-1 梯度、ZeRO-2 参数、ZeRO-3 激活", "三者都只切分模型参数"],
    answer: 1,
    explain: "ZeRO-1 切优化器状态；ZeRO-2 在 ZeRO-1 基础上加梯度分片；ZeRO-3 再把模型参数分片；ZeRO-Infinity 可扩展到 CPU/NVMe。"
  },
  {
    id: "q159", chapter: "ch16", type: "single",
    question: "关于 ZeRO 对通信量的影响，下列正确的是？",
    options: ["ZeRO-1 和 ZeRO-2 的通信量与数据并行大致相同；ZeRO-3 约为数据并行的 1.5 倍", "ZeRO-1 是数据并行的 3 倍", "ZeRO-3 的通信量比数据并行更少", "所有 ZeRO 级别通信量都相同"],
    answer: 0,
    explain: "ZeRO-1/2 用 ReduceScatter+AllGather 替代 AllReduce，总量与 DP 相近；ZeRO-3 因前向/反向都需 AllGather 参数再加梯度 ReduceScatter，总量约为 DP 的 1.5 倍（3Φ vs 2Φ）。"
  },
  {
    id: "q160", chapter: "ch16", type: "single",
    question: "Megatron-LM 对 Transformer MLP（Z = GeLU(X·A)·B）的张量并行策略是？",
    options: ["A 按行切、B 按列切，中间需要两次 AllGather", "第一层 A 按列切，第二层 B 按行切；GeLU 逐元素本地完成，前向只需一次 AllReduce", "整个 MLP 只在最后做一次 AllReduce，不需要切分", "把激活值全部复制到每张卡，不做任何切分"],
    answer: 1,
    explain: "A 按列切得到中间结果列分片，GeLU 逐元素可本地算；B 按行切好匹配列分片输入，各卡计算部分和，最后对输出做一次 AllReduce。反向再相应通信。"
  },
  {
    id: "q161", chapter: "ch16", type: "single",
    question: "张量并行通常限制在单台服务器内部（节点内 NVLink），原因是？",
    options: ["因为跨节点不支持 TCP/IP", "因为 TP 每层前向约两次、反向约两次 AllReduce，通信非常频繁且量大，需要节点内高带宽低延迟互连", "因为节点内 GPU 数量必须等于模型层数", "因为跨节点无法运行 CUDA"],
    answer: 1,
    explain: "TP 的激活 AllReduce 每层多次发生，通信密度最高；节点内 NVLink 约 900GB/s 远高于节点间 InfiniBand，所以 TP 放节点内，PP/DP 放跨节点。"
  },
  {
    id: "q162", chapter: "ch16", type: "single",
    question: "4 级流水线并行（p=4），每个小批次拆成 12 个微批次（m=12），GPipe 的气泡占比约为？",
    options: ["3/15 = 20%", "4/12 ≈ 33%", "1/4 = 25%", "3/12 = 25%"],
    answer: 0,
    explain: "GPipe 气泡占比约为 (p−1)/(m+p−1) = 3/(12+4−1)=3/15=20%；交错式 1F1B（v=2）可降到约 3/(2×12+4−1)=3/27≈11.1%。"
  },
  {
    id: "q163", chapter: "ch16", type: "single",
    question: "关于 GPipe 与 1F1B 流水线调度的比较，下列说法正确的是？",
    options: ["非交错式 1F1B 比 GPipe 气泡更小且显存更多", "非交错式 1F1B 与 GPipe 气泡相同，但 1F1B 通过前向/后向交替调度节省激活显存；交错式可进一步降低气泡", "1F1B 不需要微批次", "GPipe 完全没有气泡"],
    answer: 1,
    explain: "1F1B 非交错式在稳态每完成一个前向就安排一个反向，在途激活数量受流水线深度限制，省显存；一轮总时间/气泡与 GPipe 相同。交错式 1F1B 用虚拟阶段块进一步降低气泡。"
  },
  {
    id: "q164", chapter: "ch16", type: "single",
    question: "p 个节点的 Ring AllReduce 对 n 字节数据，每个节点总共发送多少字节？",
    options: ["n 字节", "2(p−1)/p · n 字节（p 很大时趋于 2n）", "(p−1)·n 字节", "p·n 字节"],
    answer: 1,
    explain: "ReduceScatter 和 AllGather 各 p−1 步，每步发送 n/p 字节，所以每节点发送 2(p−1)/p·n 字节；带宽项几乎与 p 无关，避免了参数服务器的中心热点。"
  },
  {
    id: "q165", chapter: "ch16", type: "single",
    question: "PyTorch DDP 为每块 GPU 启动一个进程而不是使用单进程多线程（如旧 DataParallel），主要原因是？",
    options: ["多进程更容易写 CUDA kernel", "为了绕开 Python GIL，避免单进程多线程无法利用多核算力，并避免 DataParallel 主卡汇总梯度的瓶颈", "因为 GPU 不能和线程一起使用", "因为多进程不需要通信"],
    answer: 1,
    explain: "Python 有 GIL，单进程多线程同一时刻只能执行一个 Python 字节码线程；DataParallel 还要把梯度汇总到主卡。DDP 每卡一个进程绕开 GIL，各进程用 AllReduce 同步梯度。"
  },
  {
    id: "q166", chapter: "ch16", type: "single",
    question: "按 Roofline 模型，H100 的 BF16 稠密峰值约 989 TFLOPS、HBM 带宽约 3.35 TB/s，其算术强度拐点约为多少？哪类算子通常是访存受限？",
    options: ["约 295 FLOPs/Byte；LayerNorm、GeLU、Softmax 等逐元素/归约算子通常访存受限", "约 3.35 FLOPs/Byte；矩阵乘访存受限", "约 989 FLOPs/Byte；所有算子都计算受限", "约 0.003 FLOPs/Byte；所有算子都访存受限"],
    answer: 0,
    explain: "拐点 = 989e12 / 3.35e12 ≈ 295 FLOPs/Byte。算术强度低于该值的算子受 HBM 带宽限制（逐元素/归约），矩阵乘算术强度高通常计算受限；融合与 FlashAttention 通过减少 HBM 访存提速。"
  },
  {
    id: "q167", chapter: "ch16", type: "single",
    question: "用 MapReduce 对大规模文档做精确去重，下列实现正确的是？",
    options: ["Map 输出 (doc_id, text)，Reduce 把所有文本连起来", "Map 输出 (hash(normalize(text)), doc_id)，Reduce 对每个哈希只输出一个 doc_id；可以使用 Combiner 在本地先去重", "只能使用一个 reducer 才能去重", "必须用 AllReduce 而不是 MapReduce"],
    answer: 1,
    explain: "精确去重是 WordCount 变形：按规范化文本的哈希分组，每组只保留一篇。Combiner 可用，因为每组保留一个满足幂等/可结合性，本地先去重不改变结果。"
  },
  {
    id: "q168", chapter: "ch16", type: "judge",
    question: "同步 SGD 每步等待所有工作者的梯度到齐再更新，与单机大 batch 训练等价且结果可复现，但速度受最慢节点（掉队者）影响。",
    answer: true,
    explain: "同步 SGD 等价于 BSP 超级步；一致性和可复现性好，但存在掉队者问题。大模型训练通常采用同步 + 集合通信，并通过通信计算重叠、健康检查缓解。"
  },
  {
    id: "q169", chapter: "ch16", type: "judge",
    question: "FlashAttention 通过把完整的 N×N 注意力矩阵写回 HBM 来减少计算量，因此额外显存仍是 O(N²)。",
    answer: false,
    explain: "FlashAttention 恰恰相反：按块把 Q、K、V 读入共享内存，用在线 Softmax 逐块累加，不物化 N×N 注意力矩阵，额外显存从 O(N²) 降到 O(N)。"
  },
  {
    id: "q170", chapter: "ch16", type: "judge",
    question: "Llama 3 405B 的 4D 并行维度由内到外依次为 [TP, CP, PP, DP]，其中 TP 放在节点内，DP 在最外层使用 FSDP 切分优化器状态与梯度。",
    answer: true,
    explain: "Llama 3 405B 采用 TP、CP、PP、DP 四维并行，由内到外 [TP, CP, PP, DP]；TP=8 在节点内，DP 最外层用 FSDP，长上下文阶段开启 CP。"
  }
];
