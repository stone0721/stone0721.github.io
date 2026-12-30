/* 期末背诵版配套自测题：只覆盖高概率考点与去年真题 */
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
    id: "q173", chapter: "ch2", type: "single",
    question: "关于 Barrier（屏障），下列说法正确的是？",
    options: ["它是互斥锁，保证同一时刻只有一个线程进入临界区", "所有参与线程/进程必须全部到达后才能继续执行；可放在条件分支中只让部分线程执行", "所有参与线程/进程必须全部到达后才能继续执行；所有参与者都必须执行到同一个 barrier，放在部分线程才进入的分支中会导致死锁", "Barrier 只用于进程间消息传递，不能用于线程"],
    answer: 2,
    explain: "Barrier 是阶段同步点而非互斥锁；要求所有参与者都到达，任何线程跳过 barrier 都会让其他线程永久等待（死锁）。"
  },
  {
    id: "q174", chapter: "ch2", type: "single",
    question: "关于 Lamport 逻辑时钟，下列说法正确的是？",
    options: ["L(e)<L(e') 可以推出 e→e'", "e→e' ⇒ L(e)<L(e')，但反过来不成立；用 (时间戳, 进程号) 可以得到全序", "Lamport 时间戳等于事件发生的真实物理时间", "接收消息时只需令本地时钟减 1"],
    answer: 1,
    explain: "Lamport 逻辑时钟保证 e→e' ⇒ L(e)<L(e')，反之不成立；用 (T,i) 排序可得到全局全序；它不代表物理时间。"
  },
  {
    id: "q175", chapter: "ch2", type: "single",
    question: "基于环的选举算法（Chang-Roberts 风格）在最坏情况下需要多少个消息？",
    options: ["N−2 个消息", "O(N²) 个消息", "3N−1 个消息", "O(√N) 个消息"],
    answer: 2,
    explain: "最坏情况是发起者的逆时针邻居具有最大 ID，选举消息绕环并返回、elected 消息再绕环，共约 3N−1 个消息；最好情况回转时间为 2N。"
  },
  {
    id: "q176", chapter: "ch4", type: "single",
    question: "CUDA 向量内积的两阶段 kernel 实现中，下列做法正确的是？",
    options: ["每个 block 用一个线程顺序累加全部 n 个元素", "越界线程的乘积不置 0，直接跳过 shared 写入", "线程将乘积写入 __shared__ 数组，__syncthreads() 后用步长折半的树形归约求和，每轮共享读写之间都调用 __syncthreads()；各 block 部分和再由第二阶段/atomicAdd 汇总", "不需要越界检查，因为 n 一定是 blockDim 的整数倍"],
    answer: 2,
    explain: "树形归约每轮修改 shared 后必须 __syncthreads；越界线程应贡献 0；所有 block 的部分和需要第二阶段 kernel 或 atomicAdd 汇总。"
  },
  {
    id: "q177", chapter: "ch4", type: "single",
    question: "MapReduce 统计同一交易中无序物品对出现次数，Map 端对含 L 个不同物品的记录应输出多少个键值对？",
    options: ["L 个", "L−1 个", "L(L−1)/2 个", "L² 个"],
    answer: 2,
    explain: "每条记录去重后有 L 个物品，无序对数量为 C(L,2)=L(L−1)/2；每个 Map 输出 (pair,1)，Combiner/Reduce 对相同 pair 求和。"
  },
  {
    id: "q178", chapter: "ch4", type: "single",
    question: "PSRS 排序中，p 个处理器时样本总数、主元个数以及主元划分后的桶数分别是？",
    options: ["p 个样本、p 个主元、p 个桶", "p² 个样本、p−1 个主元、p 个桶", "p² 个样本、p 个主元、p−1 个桶", "p 个样本、p−1 个主元、p² 个桶"],
    answer: 1,
    explain: "每个处理器从本地有序段取 p 个样本，共 p² 个；排序后取 p−1 个主元；把每段划分为 p 段，第 j 段发送给处理器 P_j。"
  },
  {
    id: "q188", chapter: "ch4", type: "judge",
    question: "MapReduce 对海量文档做精确去重时可以使用 Combiner，因为“每组只保留一个 doc_id”满足结合律/幂等，本地先去重不改变最终结果。",
    answer: true,
    explain: "Combiner 可做本地预聚合；每组保留一个满足结合律/幂等，能减少 shuffle，不改变结果（精确去重需保证 key 不碰撞）。"
  },
  {
    id: "q189", chapter: "ch3", type: "single",
    question: "PCAM 并行算法设计四步分别表示？",
    options: ["Partition、Communication、Agglomeration、Mapping", "Parallel、Compute、Allocate、Memory", "Process、Channel、Array、Map", "Partition、Compute、Allreduce、Monitor"],
    answer: 0,
    explain: "PCAM = Partition 切分、Communication 通信、Agglomeration 组合/合并、Mapping 映射。"
  },
  {
    id: "q190", chapter: "ch3", type: "single",
    question: "MPI 中 Allreduce 的含义是？",
    options: ["一个节点发给所有节点", "各节点数据收集到根节点", "归约后所有节点都得到最终结果", "归约后分段分发给各节点"],
    answer: 2,
    explain: "Broadcast 是一发多收；Gather 是收集到根；Reduce 是归约到根；Allreduce 是归约后所有节点都有结果；Reduce-scatter 是归约后分段分发。"
  },
  {
    id: "q179", chapter: "ch4", type: "judge",
    question: "CUDA 中 __syncthreads() 必须由同一线程块内所有线程到达，若把它放在只有部分线程会进入的 if 分支中，可能导致挂起/死锁。",
    answer: true,
    explain: "同一 block 的线程在 __syncthreads() 处同步，若部分线程永远不执行该指令，其他线程会一直等待；应把同步放在所有线程都会到达的位置。"
  },
  {
    id: "q180", chapter: "ch4", type: "judge",
    question: "OpenMP task 版并行归并排序中，父区间在调用 merge 之前必须用 taskwait 等待左右两个子任务完成（或通过等价同步保证），否则会发生数据竞争。",
    answer: true,
    explain: "两个子任务并行排序左右子区间，父任务需要等它们都有序后才能归并；taskwait 保证 merge 看到正确的有序数据。"
  },
  {
    id: "q191", chapter: "ch3", type: "single",
    question: "BSP 模型的一个超级步（Superstep）包含哪些阶段？",
    options: ["只有本地计算", "本地计算 + 通信 + 全局同步", "只有通信", "仅点对点消息传递，无同步"],
    answer: 1,
    explain: "BSP 超级步 = 局部计算 + 通过选路器收发消息 + 全局同步障；参数 L 是同步障时间，g 是带宽因子。"
  },
  {
    id: "q192", chapter: "ch3", type: "single",
    question: "LogP 模型中 L、o、g、P 分别表示？",
    options: ["L 同步障时间、o 消息数、g 带宽、P 进程数", "L 网络延迟、o 收发开销、g 消息间隔、P 处理器数", "L 负载、o 排序、g 粒度、P 并行度", "L 延迟、o 资源占用、g 通信量、P 端口数"],
    answer: 1,
    explain: "LogP：L 网络延迟，o 处理器收发消息的额外开销，g 连续收发消息的最小时间间隔（=1/带宽），P 处理器/存储器模块数。"
  },
  {
    id: "q193", chapter: "ch3", type: "single",
    question: "Cache 伪共享（False Sharing）指的是？",
    options: ["同一 Cache 行中逻辑上不同的数据被多个处理器读写，导致该 Cache 行来回移动", "多个线程读同一只读变量", "共享内存容量不足", "Cache 命中率过高"],
    answer: 0,
    explain: "Cache 行是 Cache 与内存之间交换数据的最小单位；逻辑上不同的数据若落在同一 Cache 行，被多线程写时会引发该行在两个 Cache 间来回移动（乒乓），性能下降。"
  },
  {
    id: "q194", chapter: "ch3", type: "single",
    question: "OpenMP 中 schedule(dynamic) 与 schedule(static) 的主要区别是？",
    options: ["static 动态均衡且开销大；dynamic 静态分配且开销小", "dynamic 动态均衡好但调度开销较大；static 静态分配开销小但可能负载不均", "两者完全相同", "static 只能用于任务并行，dynamic 只能用于数据并行"],
    answer: 1,
    explain: "static 按块静态分组给线程，开销小但可能负载不均；dynamic 先到先服务动态分配，均衡好但调度开销大；guided 介于两者之间。"
  },
  {
    id: "q195", chapter: "ch3", type: "single",
    question: "关于 MapReduce 的 Combiner，下列说法正确的是？",
    options: ["Combiner 一定会执行且只执行一次", "Combiner 是 map 端本地预聚合，满足结合律/交换律且不改变结果时才能使用，可能执行 0/1/多次", "Combiner 可以替代 Partitioner", "求平均值时必须直接用平均值做 Combiner"],
    answer: 1,
    explain: "Combiner 签名同 reduce，在 map 端做本地合并减少 shuffle；可能运行 0/1/多次，不能改变正确性；求平均值不能只传平均值，需保留 sum 与 count。"
  },
  {
    id: "q196", chapter: "ch3", type: "single",
    question: "GFS/HDFS 的核心设计思想是？",
    options: ["移动数据到 worker 再计算", "文件按大块存储、多副本、单 master/NameNode 管元数据，移动计算到数据附近", "随机小文件读写优先", "取消所有副本以节省空间"],
    answer: 1,
    explain: "GFS/HDFS 面向大文件流式读取，文件按大块（如 64MB）存储并多副本，master/NameNode 管理元数据，核心是移动计算到数据附近。"
  },
  {
    id: "q197", chapter: "ch3", type: "single",
    question: "分布式互斥算法的三项基本要求是？",
    options: ["ME1 安全性、ME2 活性、ME3 顺序性", "高吞吐、低延迟、低功耗", "一致性、可用性、分区容忍", "静态、动态、引导调度"],
    answer: 0,
    explain: "ME1 安全性：同一时刻最多一个进程在临界区；ME2 活性：请求最终能成功（无死锁、无饥饿）；ME3 顺序性：按 happened-before 顺序进入临界区。"
  }
];
