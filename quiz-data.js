/* 期末背诵版配套自测题：只覆盖背诵版与去年真题内容 */
const QUIZ_DATA = [
  {
    id: "q171", chapter: "ch1", type: "single",
    question: "某任务串行比例 f=0.1，使用 p=10 个处理器，按 Amdahl 定律理想加速比约为？",
    options: ["约 5.26", "10", "约 1.1", "100"],
    answer: 0,
    explain: "S = 1/(f + (1−f)/p) = 1/(0.1 + 0.9/10) = 1/0.19 ≈ 5.26；p→∞ 上限为 1/f=10。"
  },
  {
    id: "q172", chapter: "ch1", type: "single",
    question: "Amdahl 定律的工程意义不包括下列哪一项？",
    options: ["串行部分决定加速比上界 1/f", "提醒不能只靠增加处理器，要减少串行部分和额外开销", "适用于问题规模固定的强扩展分析", "说明只要处理器足够多，加速比可以无限增长"],
    answer: 3,
    explain: "Amdahl 说明加速比受串行比例限制，p→∞ 时上限为 1/f，不可能无限增长；其余三项都是其意义。"
  },
  {
    id: "q181", chapter: "ch1", type: "single",
    question: "4 级流水线并行，每个小批次拆成 12 个微批次，按 GPipe 计算的气泡占比约为？",
    options: ["10%", "20%", "25%", "33%"],
    answer: 1,
    explain: "GPipe 气泡占比 = (p−1)/(m+p−1) = (4−1)/(12+4−1) = 3/15 = 20%。"
  },
  {
    id: "q182", chapter: "ch1", type: "single",
    question: "8 张卡用 Ring AllReduce 同步 2 GB 梯度，链路带宽 100 GB/s，每步启动延迟 10 μs，通信时间约为？",
    options: ["约 3.5 ms", "约 35.1 ms", "约 350 ms", "约 0.14 ms"],
    answer: 1,
    explain: "带宽项 = 2(p−1)/p × M/B = 2×7/8 × 2GB / 100GB/s = 35 ms；延迟项 = 2×7×10 μs = 0.14 ms；合计约 35.1 ms。"
  },
  {
    id: "q183", chapter: "ch1", type: "single",
    question: "13B 模型混合精度 Adam 训练（不计激活），模型状态显存和 8 卡 ZeRO-3 后每卡显存分别为？",
    options: ["208 GB，26 GB/卡", "104 GB，13 GB/卡", "156 GB，19.5 GB/卡", "26 GB，3.25 GB/卡"],
    answer: 0,
    explain: "每参数 16 B = 权重2 + 梯度2 + Adam 优化器12；13×16 = 208 GB；8 卡 ZeRO-3 全部状态切分，208/8 = 26 GB/卡。"
  },
  {
    id: "q184", chapter: "ch2", type: "single",
    question: "关于 GPipe 和 1F1B，下列说法正确的是？",
    options: ["1F1B 气泡一定比 GPipe 小，且激活显存更大", "同 p、m 下气泡大小相同，1F1B 主要节省激活显存", "GPipe 的激活显存比 1F1B 小", "1F1B 不需要保存任何激活"],
    answer: 1,
    explain: "同 p、m 下气泡占比都是 (p−1)/(m+p−1)，理论上相同；1F1B 前后向交替执行，只需保留约 p 个微批的激活，比 GPipe 保存全部 m 个微批显著省显存。"
  },
  {
    id: "q185", chapter: "ch2", type: "single",
    question: "ZeRO-1 / 2 / 3 分别切分了哪些模型状态？",
    options: ["参数、梯度、优化器状态", "优化器状态、优化器状态+梯度、再+参数", "梯度、参数、优化器状态", "只切梯度，其他不切"],
    answer: 1,
    explain: "ZeRO-1 切优化器状态；ZeRO-2 再切梯度；ZeRO-3 再切参数。ZeRO-1/2 通信量同 DP，ZeRO-3 约为 DP 的 1.5 倍。"
  },
  {
    id: "q186", chapter: "ch2", type: "single",
    question: "参数服务器架构与 Ring AllReduce 去中心化架构各自的瓶颈是？",
    options: ["PS 无瓶颈；Ring 有中心瓶颈", "PS 中心节点带宽热点/单点故障；Ring 延迟随节点数线性增长", "两者都只受计算能力限制", "PS 延迟随节点数增长；Ring 中心带宽热点"],
    answer: 1,
    explain: "PS 中心 server 是带宽热点且有单点故障；Ring AllReduce 去中心化，但步数 2(p−1) 使延迟项随节点数线性增长。"
  },
  {
    id: "q187", chapter: "ch2", type: "single",
    question: "算子融合和 FlashAttention 提速主要利用了 CUDA 的哪一级存储？",
    options: ["HBM/Global Memory", "硬盘", "寄存器与共享内存", "网络传输"],
    answer: 2,
    explain: "两者都把中间结果留在片上寄存器/shared memory，减少 HBM 读写与 kernel 启动开销；FlashAttention 不把 N×N 注意力矩阵写回 HBM。"
  },
  {
    id: "q188", chapter: "ch3", type: "judge",
    question: "MapReduce 对 1 亿篇文档做精确去重时可以使用 Combiner，因为“每组只保留一个 doc_id”满足结合律/幂等，本地先去重不改变最终结果。",
    answer: true,
    explain: "Combiner 可做本地预聚合；对去重而言每组保留一个满足结合律/幂等，能减少 shuffle，不改变结果（精确去重需保证 key 不碰撞）。"
  },
  {
    id: "q189", chapter: "ch4", type: "single",
    question: "PCM 设计方法中 P、C、A、M 分别表示？",
    options: ["Partition、Communication、Agglomeration、Mapping", "Parallel、Compute、Allocate、Memory", "Process、Channel、Array、Map", "Partition、Compute、Allreduce、Monitor"],
    answer: 0,
    explain: "PCM = Partition 切分、Communication 通信、Agglomeration 组合/合并、Mapping 映射；任何并行任务先切分，再分析通信、合并、映射。"
  },
  {
    id: "q190", chapter: "ch4", type: "single",
    question: "MPI 中 Allreduce 的含义是？",
    options: ["一个节点发给所有节点", "各节点数据收集到根节点", "归约后所有节点都得到最终结果", "归约后分段分发给各节点"],
    answer: 2,
    explain: "Broadcast 是一发多收；Gather 是收集到根；Reduce 是归约到根；Allreduce 是归约后所有节点都有结果；Reduce-scatter 是归约后分段分发。"
  },
  {
    id: "q173", chapter: "ch6", type: "single",
    question: "关于 Barrier（屏障），下列说法正确的是？",
    options: ["它是互斥锁，保证同一时刻只有一个线程进入临界区", "所有参与线程/进程必须全部到达后才能继续执行；可放在条件分支中只让部分线程执行", "所有参与线程/进程必须全部到达后才能继续执行；所有参与者都必须执行到同一个 barrier，放在部分线程才进入的分支中会导致死锁", "Barrier 只用于进程间消息传递，不能用于线程"],
    answer: 2,
    explain: "Barrier 是阶段同步点而非互斥锁；要求所有参与者都到达，任何线程跳过 barrier 都会让其他线程永久等待（死锁）。OpenMP barrier、CUDA __syncthreads、MPI_Barrier 都是例子。"
  },
  {
    id: "q174", chapter: "ch6", type: "single",
    question: "关于 Lamport 逻辑时钟，下列说法正确的是？",
    options: ["L(e)<L(e') 可以推出 e→e'", "e→e' ⇒ L(e)<L(e')，但反过来不成立；用 (时间戳, 进程号) 可以得到全序", "Lamport 时间戳等于事件发生的真实物理时间", "接收消息时只需令本地时钟减 1"],
    answer: 1,
    explain: "Lamport 逻辑时钟保证 e→e' ⇒ L(e)<L(e')，反之不成立（并发事件也可能一小一大）；用 (T,i) 排序可得到全局全序；它不代表物理时间。"
  },
  {
    id: "q175", chapter: "ch6", type: "single",
    question: "基于环的选举算法（Chang-Roberts 风格）在最坏情况下需要多少个消息？",
    options: ["N−2 个消息", "O(N²) 个消息", "3N−1 个消息", "O(√N) 个消息"],
    answer: 2,
    explain: "最坏情况是发起者的逆时针邻居具有最大 ID，选举消息绕环并返回、elected 消息再绕环，共约 3N−1 个消息，回转时间 3N−1；最好情况回转时间为 2N。"
  },
  {
    id: "q176", chapter: "ch6", type: "single",
    question: "CUDA 向量内积的两阶段 kernel 实现中，下列做法正确的是？",
    options: ["每个 block 用一个线程顺序累加全部 n 个元素", "越界线程的乘积不置 0，直接跳过 shared 写入", "线程将乘积写入 __shared__ 数组，__syncthreads() 后用步长折半的树形归约求和，每轮共享读写之间都调用 __syncthreads()；各 block 部分和再由第二阶段/atomicAdd 汇总", "不需要越界检查，因为 n 一定是 blockDim 的整数倍"],
    answer: 2,
    explain: "树形归约每轮修改 shared 后必须 __syncthreads；越界线程应贡献 0；所有 block 的部分和需要第二阶段 kernel 或 atomicAdd 汇总；线程块只负责一段，不能一个线程顺序加全部。"
  },
  {
    id: "q177", chapter: "ch6", type: "single",
    question: "MapReduce 统计同一交易中无序物品对出现次数，Map 端对含 L 个不同物品的记录应输出多少个键值对？",
    options: ["L 个", "L−1 个", "L(L−1)/2 个", "L² 个"],
    answer: 2,
    explain: "每条记录去重后有 L 个物品，无序对数量为 C(L,2)=L(L−1)/2；每个 Map 输出 (pair,1)，Combiner/Reduce 对相同 pair 求和。"
  },
  {
    id: "q178", chapter: "ch6", type: "single",
    question: "PSRS 排序中，p 个处理器时样本总数、主元个数以及主元划分后的桶数分别是？",
    options: ["p 个样本、p 个主元、p 个桶", "p² 个样本、p−1 个主元、p 个桶", "p² 个样本、p 个主元、p−1 个桶", "p 个样本、p−1 个主元、p² 个桶"],
    answer: 1,
    explain: "每个处理器从本地有序段取 p 个样本，共 p² 个；排序后取 p−1 个主元（如第 p,2p,... 个样本）；把每段划分为 p 段，第 j 段发送给处理器 P_j。"
  },
  {
    id: "q179", chapter: "ch6", type: "judge",
    question: "CUDA 中 __syncthreads() 必须由同一线程块内所有线程到达，若把它放在只有部分线程会进入的 if 分支中，可能导致挂起/死锁。",
    answer: true,
    explain: "同一 block 的线程在 __syncthreads() 处同步，若部分线程永远不执行该指令，其他线程会一直等待；应把同步放在所有线程都会到达的位置。"
  },
  {
    id: "q180", chapter: "ch6", type: "judge",
    question: "OpenMP task 版并行归并排序中，父区间在调用 merge 之前必须用 taskwait 等待左右两个子任务完成（或通过等价同步保证），否则会发生数据竞争。",
    answer: true,
    explain: "两个子任务并行排序左右子区间，父任务需要等它们都有序后才能归并；taskwait 等待当前任务的后继子任务完成，保证 merge 看到正确的有序数据。"
  }
];
