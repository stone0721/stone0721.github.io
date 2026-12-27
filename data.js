const COURSE_DATA = {
  chapters: [
    {
      id: "ch0",
      num: "第 0 章",
      title: "课程概览与知识地图",
      intro: "明确课程主线与考核方式，建立整体知识框架。",
      sections: [
        {
          title: "三条主线",
          html: "<p>课程围绕三个问题展开：</p><ol><li><b>什么是并行计算？</b>——并行计算机体系结构、互连网络、访存模型、性能评测。</li><li><b>如何设计并行算法？</b>——并行计算模型、算法设计策略与常用技术、稠密矩阵计算。</li><li><b>怎么实现并行算法？</b>——共享存储编程（Qt/OpenMP）、CUDA、分布式存储编程（Socket/MPI）、MapReduce。</li></ol>"
        },
        {
          title: "知识地图",
          html: "<table><thead><tr><th>模块</th><th>讲次</th><th>核心考点</th></tr></thead><tbody><tr><td>期末真题专项</td><td>往年试卷</td><td>5 道简答 + 4 道算法（并行归并排序、CUDA 向量内积、MapReduce 物品对、PSRS）</td></tr><tr><td>体系结构</td><td>01–02</td><td>6 类结构模型、5 类访存模型、互连网络指标、Cache 一致性、分布式系统三模型</td></tr><tr><td>算法模型</td><td>03</td><td>PRAM/APRAM/BSP/LogP、复杂性与成本最优、同步与通信</td></tr><tr><td>性能评测</td><td>04.1</td><td>并行时间分解、Ping-Pong、t(m)、Amdahl/Gustafson/Sun-Ni、可扩放性、基准程序</td></tr><tr><td>算法设计</td><td>04.2/05</td><td>三大策略、五种技术、PSRS、KMP、Floyd-Warshall、PCAM</td></tr><tr><td>稠密矩阵</td><td>06.1</td><td>带状/棋盘划分、转置、矩阵向量、Cannon/Fox/Systolic/DNS</td></tr><tr><td>编程基础</td><td>06.2</td><td>进程与线程、同步原语、并行模型、粒度与性能问题</td></tr><tr><td>共享存储编程</td><td>07</td><td>Qt 线程、信号量/Monitor、OpenMP</td></tr><tr><td>CUDA</td><td>08–09</td><td>线程层次、内存层次、Warp、执行流程、优化</td></tr><tr><td>分布式存储编程</td><td>10</td><td>Socket、UDP/TCP、编码、RPC/RMI、MPI</td></tr><tr><td>MapReduce</td><td>11–12</td><td>模型与运行时、GFS/HDFS、Combiner、Pairs/Stripes、倒排索引、语言模型</td></tr><tr><td>MapReduce 图算法与数据库</td><td>13</td><td>邻接矩阵/邻接表、并行 BFS、PageRank、关系操作与 Join、Hive/Pig</td></tr><tr><td>分布式同步算法</td><td>14</td><td>时钟同步（Cristian/Berkeley/NTP）、Lamport/向量时钟、分布式互斥、选举</td></tr><tr><td>总复习：大模型训练</td><td>16</td><td>三堵墙、MFU、DP/TP/PP/CP/EP、ZeRO、Ring AllReduce、综合例题</td></tr></tbody></table>"
        },
        {
          title: "考核与教材",
          html: "<div class='note'><b>教材：</b>陈国良《并行计算：结构·算法·编程（第 3 版）》。</div><p>考核：课堂小测验/出勤、课程设计、期末考试（期末约 70%，课程设计 30%）。课程设计参考：QT/OpenMP 并行快速排序、Socket/MPI PSRS、MapReduce WordCount，选做含 MPI+CUDA 异构矩阵乘法等。</p>"
        }
      ]
    },
    {
      id: "ch1",
      num: "第 1 章",
      title: "并行计算与并行计算机结构模型",
      intro: "掌握六类结构模型、五类访存模型、Cache 一致性与并行计算三大墙。",
      sections: [
        {
          title: "计算科学与指令级并行",
          html: "<p><b>科学三大支柱：</b>理论科学（数学）、实验科学（物理/化学）、计算科学（计算机）。计算科学关注<b>可计算性</b>与<b>计算复杂性</b>；计算机科学关注算法设计、计算方法、软件与硬件。</p><p><b>CPU 五阶段：</b>取指 IF → 译码 ID → 执行 EX → 访存 MEM → 写回 WB。</p><p><b>摩尔定律：</b>集成电路晶体管数目约每 18 个月增加一倍，计算机性能约每 18 个月提高一倍。</p><div class='formula'>CMOS 动态功耗：P = A · C · V² · f</div><p>A 为活动因子，C 为被转相电容，V 为电压，f 为时钟频率。功耗墙导致频率难以继续提升，转向多核与线程级并行（TLP）。</p>"
        },
        {
          title: "六类并行计算机结构模型",
          html: "<table><thead><tr><th>模型</th><th>全称</th><th>关键特征</th></tr></thead><tbody><tr><td><b>SIMD</b></td><td>Single Instruction Multiple Data</td><td>单指令多数据流</td></tr><tr><td><b>PVP</b></td><td>Parallel Vector Processor</td><td>定制向量处理器 VP，定制高带宽交叉开关连共享存储器</td></tr><tr><td><b>SMP</b></td><td>Symmetric Multiprocessor</td><td>商用处理器 + 高速总线/交叉开关 + 共享存储器；对称访问</td></tr><tr><td><b>MPP</b></td><td>Massively Parallel Processor</td><td>商用处理器；物理分布式存储器；定制高带宽低延迟网络；可扩至千/万处理器；异步 MIMD；私有地址空间；消息传递</td></tr><tr><td><b>DSM</b></td><td>Distributed Shared Memory</td><td>物理分布存储、逻辑共享；单一地址编程空间；目录 DIR 支持 Cache 一致性</td></tr><tr><td><b>COW</b></td><td>Cluster of Workstations</td><td>低成本变形 MPP；无头工作站节点；商品网络；本地磁盘；完整 OS；网络接 I/O 总线</td></tr></tbody></table><div class='tip'>MIMD 包含 PVP、SMP、MPP、DSM、COW；SIMD 单独一类。MPP 无本地磁盘、微核、专用网络接存储总线；COW 有本地磁盘、完整 OS、标准 LAN。</div>"
        },
        {
          title: "五类访存模型",
          html: "<table><thead><tr><th>模型</th><th>全称</th><th>要点</th></tr></thead><tbody><tr><td><b>UMA</b></td><td>Uniform Memory Access</td><td>物理存储器被所有处理器均匀共享；访问任意存储字时间相同；每处理器可有私有 Cache。分 SMP（对称）与 USMP（非对称，部分处理器管 OS/I/O）</td></tr><tr><td><b>NUMA</b></td><td>Nonuniform Memory Access</td><td>共享存储器物理分布在所有处理器中；访问本地 LM/群内 CSM 快，访问外地/全局 GSM 慢</td></tr><tr><td><b>COMA</b></td><td>Cache Only Memory Access</td><td>无存储层次，全部 Cache 组成全局地址空间；用分布高速缓存目录 D 访问远程缓存；数据任意初始分配、运行时迁移到使用地</td></tr><tr><td><b>CC-NUMA</b></td><td>Coherent-Cache NUMA</td><td>多基于目录的一致性协议；保留 SMP 易编程并改善可扩放性；属 DSM；硬件/软件自动分配与迁移数据</td></tr><tr><td><b>NORMA</b></td><td>No Remote Memory Access</td><td>所有存储器私有，仅本处理器可访问；多数不支持远程存储器访问</td></tr></tbody></table>"
        },
        {
          title: "存储组织与 Cache 一致性",
          html: "<ul><li><b>写直达 WT：</b>修改 Mi 中的字，Mi+1 立即修改。</li><li><b>写回 WB：</b>Mi+1 的修改延迟到 Mi 中被修改的字被替换/消除时才进行。</li><li><b>监听总线协议 Snoopy：</b>总线业务破坏本地 Cache 一致性时，控制器使本地副本无效或更新；分<b>写无效 Write-Invalidate</b>与<b>写更新 Write-Update</b>。</li><li><b>基于目录的协议 Directory：</b>目录记录共享数据所有 Cache 行的位置与状态。读缺失时目录转发请求到有副本的 Cache；写命中时向目录标记的所有 Cache 发无效命令。</li></ul><div class='tip'>监听协议靠总线广播，适合小规模总线系统；目录协议避免全局广播，可扩放性更好。</div>"
        },
        {
          title: "并行计算概述与三大墙",
          html: "<p><b>并行计算：</b>在并行计算机上所做的计算（≈ HPC ≈ 超级计算）。<b>分布式计算：</b>应用分布式系统进行的计算，组件位于不同计算机，通过消息传递交流协作。</p><p><b>应用类型：</b>计算密集型（大型科学计算、数值模拟）、数据密集型（搜索引擎、数据发掘）、网络密集型（直播、协同计算）。</p><p><b>研究内容：</b>并行计算机、并行算法、并行编程（OpenMP、MPI、MapReduce）、并行应用。</p><p><b>三大墙：</b></p><ul><li><b>存储墙 Memory Wall：</b>存储器访问能力与处理部件计算能力不平衡。</li><li><b>编程墙 Programming Wall：</b>系统结构复杂，同构异构并存，数据共享与消息通信模式交织，程序编写困难。</li><li><b>功耗墙 Power Wall：</b>超大规模系统总功耗越来越高。</li></ul><p>超算实例：天河二号、神威·太湖之光（申威 26010 众核处理器）、Fugaku（ARM）。</p>"
        }
      ]
    },
    {
      id: "ch2",
      num: "第 2 章",
      title: "典型并行计算机系统",
      intro: "互连网络指标、SMP/MPP/DSM/机群结构，以及分布式系统的交互、故障、安全三模型。",
      sections: [
        {
          title: "互连网络与性能指标",
          html: "<p><b>互连网络：</b>并行计算机系统各处理器与内存模块等之间数据传输机制。含静态互连网络、动态互连网络、标准互连网络。</p><p><b>覆盖范围：</b>节点内（处理器/局部/存储器总线）→ <b>SAN 系统域网络</b>（3–25 m）→ <b>LAN 局域网</b>（500–2000 m）→ <b>MAN 城域网</b>（>25 km）→ <b>WAN 广域网</b>（全球）。</p><ul><li><b>节点度 Node Degree：</b>射入或射出一个节点的边数；单向网络为入射+出射边数之和。</li><li><b>网络直径 Network Diameter：</b>任意两节点间最长距离（最大路径数）。</li><li><b>对剖宽度 Bisection Width：</b>将网络对分各半所必须移去的最少边数。</li><li><b>对剖带宽 Bisection Bandwidth：</b>每秒在最小对剖平面上通过所有连线的最大信息位数/字节数。</li><li><b>对称性 Symmetry：</b>从任一节点观看网络都一样。</li></ul><div class='warn'>对剖宽度是“边数”，对剖带宽是“信息位/字节数每秒”，不要混淆。</div>"
        },
        {
          title: "静态互连网络",
          html: "<table><thead><tr><th>网络</th><th>节点度</th><th>直径</th><th>对剖宽度</th><th>备注</th></tr></thead><tbody><tr><td>一维线性阵列</td><td>2（内节点）</td><td>N−1</td><td>1</td><td>N 节点 N−1 条边；首尾相连成环</td></tr><tr><td>环（双向）</td><td>2</td><td>⌊N/2⌋</td><td>2</td><td>单向环直径 N−1</td></tr><tr><td>二维网孔 2-D Mesh</td><td>4</td><td>2(√N−1)</td><td>√N</td><td>上下左右四近邻</td></tr><tr><td>Illiac 网孔</td><td>4</td><td>√N−1（√N 量级）</td><td>√N（量级）</td><td>垂直环绕、水平蛇形</td></tr><tr><td>二维环绕 2-D Torus</td><td>4</td><td>2⌊√N/2⌋</td><td>2√N</td><td>横纵均带环绕</td></tr><tr><td>二叉树</td><td>3</td><td>O(log N)</td><td>1</td><td>根易成瓶颈；胖树自叶向根变宽</td></tr><tr><td>星形</td><td>N−1</td><td>2</td><td>⌊N/2⌋</td><td>增大节点度，直径缩为 2</td></tr><tr><td>超立方 n-cube</td><td>n</td><td>n</td><td>N/2</td><td>N=2ⁿ；3-立方顶点代之以环 → 3-立方环，度为 3</td></tr></tbody></table>"
        },
        {
          title: "动态互连与标准互连网络",
          html: "<p><b>动态互连：</b></p><ul><li><b>总线：</b>PCI、VME、Multibus、Sbus、MicroChannel；问题含总线仲裁、中断处理、协议转换、快速同步、Cache 一致性、分事务、总线桥、层次总线扩展。</li><li><b>交叉开关 Crossbar：</b>单级交换网络，每端口高带宽，可动态设置开关提供所有（源，目的）对连接；用于对称多处理机/机群通信，或 SMP/向量机处理器与存储器存取。</li><li><b>多级互连网络 MIN：</b>单级交叉开关级联。</li></ul><p><b>标准网络：</b></p><ul><li><b>FDDI：</b>双向光纤令牌环，100–200 Mbps，可互连大量设备，传统仅异步。</li><li><b>快速以太网：</b>10 Mbps（1982）→ 100 Mbps（1994）→ 1 Gbps（1997）→ 10 Gbps（2002）→ 40–100 Gbps（2010）。</li><li><b>InfiniBand：</b>放弃总线结构的新 I/O 规范，替代 PCI；2000 年 10 月发布；交换式通信结构，分层结构、基于信息包通信、3 种连接速度。</li></ul>"
        },
        {
          title: "SMP、MPP 与 DSM",
          html: "<p><b>SMP：</b>商用微处理器 + 片上/片外 Cache + 总线 + 集中式共享存储 + UMA。</p><div class='tip'><b>优点：</b>对称；单地址空间、易编程、动态负载平衡、无需显式数据分配；Cache 一致性、数据局部性、硬件维护；低通信延迟（Load/Store 完成）。<br><b>问题：</b>欠可靠（BUS/OS/SM）；通信延迟与竞争；带宽增长慢；不可扩放 → CC-NUMA。</div><p><b>MPP：</b>上百/千处理器，基于 NORMA，定制高带宽低延迟互连。可扩放性高但进程/通信/同步费时；分布式存储比集中存储便宜但缺 OS 支持；强调通用性、可用性、标准编程模型、拓扑透明与单一系统映像 SSI；存储器和 I/O 是瓶颈；与 COW 关键差别是节点间通信（MPP 专用网络，COW 标准 LAN）。</p><p><b>DSM：</b>物理分布、逻辑共享。优点单地址编程；缺点共享冲突成瓶颈。问题包括 NUMA、Cache 一致性与访存原子性被破坏，需限制访存次序。</p><table><thead><tr><th>DSM 类型</th><th>说明</th></tr></thead><tbody><tr><td>CC-NUMA</td><td>高速缓存一致性非均匀存储</td></tr><tr><td>NCC-NUMA</td><td>硬件不做 Cache 一致性，由编译器/程序员维护</td></tr><tr><td>COMA</td><td>全高速缓存存储；共享地址活动，存储单元与物理地址分离；不命中需查找位置，延迟大</td></tr><tr><td>SVM / 软件 DSM</td><td>共享虚拟存储；可用消息传递实现共享存储界面，但性能难以满意</td></tr></tbody></table>"
        },
        {
          title: "机群系统 Cluster",
          html: "<p><b>定义：</b>通过松散集成的软/硬件连接起来高度紧密协作完成计算的系统；分同构/异构。</p><ul><li><b>HPC 集群：</b>任务分配到不同计算节点，科学计算；Linux + 免费软件即 <b>Beowulf 集群</b>；常用 MPI；适合节点间大量通信作业。</li><li><b>负载均衡集群：</b>前端负载均衡器分发负载到后端服务器，又称服务器群；LVS。</li><li><b>高可用性集群 HA：</b>节点失效时任务自动转移；可离线维护再上线不影响整体。</li><li><b>网格计算：</b>连接相关但不信任的计算机，像公共计算设施；支持更多类型计算机；面向大量独立作业（作业间无需共享数据、中间结果互不影响）；资源可共享。</li></ul><p><b>IBM SP2：</b>1991 SP 计划，1993 SP1，1994 SP2。目标：赶市场、通用、高性能、有效性。节点 RS/6000 + 完整 AIX；专用多级高速网络；支持 MPL/MPI/PVM/HPF 与数据库；部分 SSI：单点进入、单文件层、单控制点、单作业管理，<b>未实现单地址空间</b>。</p><p><b>COW 优缺点：</b>优点投资风险小、结构灵活、性价比高、利用分散资源、可扩放；问题通信性能、并行编程环境。</p>"
        },
        {
          title: "分布式系统基础模型：交互模型",
          html: "<p>基础模型目的：显式表示对系统的假设；给定假设推出可能/不可能结论。分布式系统由若干进程组成，进程在网络上发消息通信；共享设计需求：进程及网络性能与可靠性、资源安全。解决三类问题：<b>交互、故障、安全</b>。</p><ul><li>每个进程拥有私有状态；影响交互两因素：<b>通信性能常是限制特性</b>、<b>不可能维护全局时间概念</b>。</li><li><b>延迟 Latency：</b>从发送开始到接收开始的间隔。<b>带宽 Bandwidth：</b>给定时间内网络能传递的信息总量。<b>抖动 Jitter：</b>传递一系列消息所花时间的变化值。</li><li><b>时钟漂移率：</b>计算机时钟偏离绝对参考时钟的比率；需校正（GPS 约 1 μs，时序消息）。</li><li><b>同步分布式系统：</b>进程每步时间有上下限；消息在已知时间范围到达；时钟偏移率有界。</li><li><b>异步分布式系统：</b>对执行速度、消息延迟、时钟漂移率均无限制。对异步有效的方案对同步也有效。</li><li><b>Pepperland 协定（两军问题）：</b>通信不可靠时两师无法达成一致决定。</li><li><b>Lamport 逻辑时间：</b>时间不能精确同步时，为不同计算机进程事件提供顺序，无需时钟即可推断消息顺序（因果序）。</li></ul>"
        },
        {
          title: "分布式系统基础模型：故障模型",
          html: "<table><thead><tr><th>故障类</th><th>影响</th><th>描述</th></tr></thead><tbody><tr><td>Fail-stop 故障停止</td><td>进程</td><td>进程停止并保持停止，其他进程<b>能检测</b></td></tr><tr><td>Crash 崩溃</td><td>进程</td><td>进程停止并保持停止，其他进程<b>可能无法检测</b></td></tr><tr><td>Omission 通道遗漏</td><td>通道</td><td>放入外发缓冲区的消息永不到达对方接收缓冲区</td></tr><tr><td>Send-omission 发送遗漏</td><td>进程</td><td>完成 send 但消息未放入外发缓冲区</td></tr><tr><td>Receive-omission 接收遗漏</td><td>进程</td><td>消息到达接收缓冲区但进程未接收</td></tr><tr><td>Arbitrary / Byzantine 拜占庭</td><td>进程或通道</td><td>任意行为：任意时刻发任意消息、遗漏、停止或执行错误步骤</td></tr></tbody></table><ul><li><b>遗漏故障：</b>进程/通道不能完成应做动作；最常见是进程崩溃；崩溃检测依赖超时；异步系统中超时只能表明未响应（可能崩溃、慢、消息未送达）；同步系统中确定消息送达后超时可用于检测故障停止。</li><li><b>通信遗漏原因：</b>接收端/中间网关缺缓冲区、网络传输错误。</li><li><b>随机故障（拜占庭）：</b>最坏故障；不能通过是否应答调用检测；通道随机故障如消息破坏、传不存在消息、重复传递；通信软件可识别并拒绝错消息。</li><li><b>时序故障：</b>仅适用于同步系统；对进程执行时间、消息传递时间、时钟漂移率有要求；异步系统负载过重的慢响应不算时序故障；实时 OS 设计复杂、需冗余硬件。</li><li><b>故障屏蔽：</b>用有故障组件构造可靠服务；如多副本服务器、校验将随机故障转为遗漏故障。</li><li><b>可靠通信：有效性</b>（外发消息最终到达接收缓冲区）、<b>完整性</b>（内容一致、不重复）。</li></ul>"
        },
        {
          title: "分布式系统基础模型：安全模型",
          html: "<ul><li><b>主体 Principal：</b>授权方，可为用户或进程；服务器验证调用主体身份与权限，客户可验证服务器身份。</li><li><b>威胁：</b>进程收到消息但未必能确定发送方；敌人在网络/网关复制、改变、插入消息，保存副本以后重放。</li><li><b>敌人假设：</b>能给任何进程发任何消息，能读取/复制两进程间任何消息；可来自合法联网机器或非授权接入机器。</li><li><b>密码学与共享秘密：</b>消息包含证明发送方共享秘密的信息即可确认身份。</li><li><b>加密：</b>编码消息隐藏内容；<b>认证：</b>证明发送方身份，基础是共享秘密与加密。</li><li><b>安全通道：</b>连接一对进程的通信通道，作为已有通信服务层之上的服务层；每个进程确知其他执行进程主体身份；确保数据私密性与完整性；每条消息含物理/逻辑时间戳防重放或重排序。</li><li><b>其他威胁：拒绝服务 DoS</b>（超量无意义调用/消息传送，导致资源过载）；<b>移动代码</b>（接收执行外部代码，如特洛伊木马）。</li></ul>"
        }
      ]
    },
    {
      id: "ch3",
      num: "第 3 章",
      title: "并行算法与并行计算模型",
      intro: "PRAM、APRAM、BSP、LogP 与层次存储模型；复杂性度量、同步与通信。",
      sections: [
        {
          title: "并行算法定义、分类与表达",
          html: "<p><b>算法：</b>解题方法的精确描述，一组有穷规则规定解决某类问题的一系列运算。<b>并行算法：</b>一些可同时执行的诸进程的集合，进程互相作用、协调动作以求解问题。</p><ul><li><b>数值计算</b>（代数关系运算：矩阵、多项式、线性方程组）vs <b>非数值计算</b>（比较关系：排序、选择、搜索、匹配）。</li><li><b>同步算法</b>（诸进程执行必须相互等待）vs <b>异步算法</b>。</li><li><b>确定算法</b>（每步明确指出下一步）vs <b>随机算法</b>（某步随机选参数确定下一步）。</li></ul><p><b>表达：</b>类 Algol/类 Pascal；并行语句 <code>par-do</code>（若干步并行）与 <code>for all</code>（几个处理器同时执行相同操作）。通信原语：<code>global read/write</code>、<code>Send/Receive</code>。</p><p><b>同步：</b>时间上强使各执行进程在某点互相等待；<b>通信：</b>空间上对各并发进程施行数据交换。</p>"
        },
        {
          title: "复杂性与 Brent 定理",
          html: "<ul><li><b>运行时间 t(n)：</b>含计算时间与通信时间，分别用计算时间步和选路时间步作单位；n 为输入规模。</li><li><b>处理器数 p(n)</b>。</li><li><b>并行算法成本 c(n) = t(n)·p(n)</b>。</li><li><b>成本最优：</b>若 c(n) 等于最坏情形串行算法所需时间（总工作量 W(n)），则并行算法成本最优。</li><li><b>总运算量 W(n)：</b>求解问题完成的总操作步数。</li></ul><div class='formula'>Brent 定理：T_p(n) ≤ W(n)/p + D(n)，且 T_p(n) ≥ max(W(n)/p, D(n))</div><p>设计并行算法应尽可能将每个时间步的工作量均匀分摊给 p 台处理器，使各处理器处于活跃状态。</p><div class='formula'>并行加法/归约：n 个数求和，n/2 处理器，O(log n) 时间，O(n) 工作量</div>"
        },
        {
          title: "PRAM 模型",
          html: "<p><b>PRAM（Parallel Random Access Machine）</b>：并行随机存储机器，也称共享存储器的 SIMD 模型。假定：容量无限大的共享存储器；有限/无限个功能相同处理器；任意时刻可通过共享存储单元交换数据。</p><table><thead><tr><th>变体</th><th>含义</th></tr></thead><tbody><tr><td>PRAM-EREW</td><td>Exclusive Read Exclusive Write：互斥读、互斥写</td></tr><tr><td>PRAM-CREW</td><td>Concurrent Read Exclusive Write：并发读、互斥写</td></tr><tr><td>PRAM-CRCW</td><td>Concurrent Read Concurrent Write：并发读、并发写</td></tr><tr><td>Common CRCW</td><td>仅允许写入相同数据</td></tr><tr><td>Priority CRCW</td><td>仅允许优先级最高的处理器写入</td></tr><tr><td>Arbitrary CRCW</td><td>允许任意处理器自由写入</td></tr></tbody></table><div class='tip'><b>计算能力：</b>PRAM-CRCW 最强；PRAM-EREW 可 log p 倍模拟 CREW 和 CRCW。</div><p><b>优点：</b>适合并行算法表示与复杂性分析、易于使用；隐藏通信、同步细节。<b>缺点：</b>不适合 MIMD 并行机；忽略共享存储竞争、通信延迟。</p>"
        },
        {
          title: "异步 PRAM（APRAM）",
          html: "<p><b>APRAM</b>：分相（Phase）PRAM 或 MIMD-SM。p 个处理器，各有局部存储器、局部时钟、局部程序；无全局时钟、异步执行；通过共享存储通信；处理器间依赖需显式加入同步路障（Synchronization Barrier）；指令可在非确定（无界）但有限时间内完成。</p><p><b>四类指令：</b>① 全局读（全局存储 → 局部存储）；② 全局写（局部存储 → 全局存储）；③ 局部操作；④ 同步（逻辑点，等待其他处理器到达）。</p><p>计算过程由同步路障分开的全局相组成。评价：更接近实际并行机，保留易编程/易分析优点，但与现实仍有差距，其上并行算法有限，不适合 MIMD-DM。</p>"
        },
        {
          title: "BSP 模型",
          html: "<p><b>BSP（Bulk Synchronous Parallel）</b>：块同步模型、大同步模型；异步 MIMD-DM；支持消息传递、块内异步并行、块间显式同步。</p><div class='formula'>参数：p（处理器数）、L（同步障时间）、g（带宽因子 = time steps/packet = 1/bandwidth）</div><p><b>计算过程：</b>由全局同步分开、周期为 L 的若干<b>超级步 Superstep</b> 组成：每个处理器执行局部计算，并通过选路器发送/接收消息；随后全局检查所有处理器是否完成，是则进入下一超级步，否则下一个 L 周期继续给未完成者。</p><p><b>特点：</b>处理器与选路器分开，强调计算与通信分离；选路器只做点到点消息传递，屏蔽网络协议，简化通信；路障方式、硬件实现粗粒度全局同步；提供编程环境、易分析复杂性；需显式同步、限制至多 h 条消息等。</p><div class='formula'>近似：T ≈ 计算时间 + 通信时间 + L × 超级步数</div>"
        },
        {
          title: "LogP 模型",
          html: "<p><b>背景：</b>MPP 成为主流（数千处理器/存储器节点，带宽受限、延迟可观的互连网络），PRAM/APRAM/BSP 未充分考虑。</p><p><b>定义：</b>分布式存储、点到点通信的多处理机模型；网络由参数刻画，不涉及具体结构：</p><ul><li><b>L（network latency）：</b>消息从源到目的地的延迟</li><li><b>o（communication overhead）：</b>处理器发送/接收一条消息的额外开销</li><li><b>g（gap = 1/bandwidth）：</b>处理器连续发送/接收消息的最小时间间隔</li><li><b>P：</b>处理器/存储器模块数</li></ul><div class='warn'>区分：LogP 的 L 是网络延迟，BSP 的 L 是同步障时间；o 是处理器收发开销，g 是消息注入间隔。</div><p><b>讨论：</b>充分揭示分布式存储并行机性能瓶颈；用 L、o、g 刻画网络通信特征，屏蔽拓扑/选路/协议细节；上千处理器轻载时对网络结构不敏感；每节点一个处理器，收发消息付出开销 o，对长消息提供专门硬件支持，对消息长度无特别处理；最普遍全局操作是路障。</p>"
        },
        {
          title: "层次存储模型",
          html: "<p>并行模型常假定一级主存、访问单位时间，不精确；实际存储分层：寄存器、Cache(L1/L2)、主存、外存。</p><p><b>串行层次模型：</b></p><ul><li><b>HMM / HMM-BT：</b>面向地址，访问开销 f(a)；HMM-BT 增加块传输，长度 b 起始 a 开销 f(a)+b−1；对顺序访问有效。</li><li><b>UMH（Uniform Memory Hierarchy）：</b>访问开销为层级数 k 的函数 f(k)，每层开销固定。</li><li><b>RAM(h)：</b>单层随机访问存储推广到 h 层，各层访问开销非均匀一致。</li></ul><p><b>并行层次模型：</b></p><ul><li><b>Memory-LogP：</b>将网络延迟 l 扩展为通信开销函数 l=f(s,d)（s 数据集合大小，d 数据分布）；总开销含数据收集、复制到网络缓冲、网络开销、中间件开销。</li><li><b>DRAM(h)：</b>分布式 RAM(h)，以 RAM(h) 为本地存储；互连网络连接 p 个本地处理器，节点间点到点消息传递；<b>DRAM(h) = RAM(h) + LogP</b>。</li><li><b>HPM：</b>Hierarchical Parallelism and Memory，描述同构并行系统的层次并行性与层次存储特性。</li></ul>"
        },
        {
          title: "前缀和 Prefix Scan",
          html: "<p>给定 x1…xn，前缀和 Si = x1 * x2 * … * xi（* 可为 +、× 等满足结合律运算）；串行 O(n)。</p><p><b>平衡树算法：</b>正向遍历求区间和（上扫），反向遍历传播前缀和（下扫）；O(log n) 时间，n 个处理器，O(n) 工作量。</p><p><b>SIMD-SM 非递归算法：</b>初始化 B[0,j]=A[j]；h=1..log n 计算 B[h,j]=B[h−1,2j−1]*B[h−1,2j]；反向 h=log n..0：偶数结点 C[h,j]=C[h+1,j/2]，最左结点 C[h,1]=B[h,1]，奇数结点 C[h,j]=C[h+1,(j−1)/2]*B[h,j]。</p><div class='tip'>前缀和是并行算法常考题型：注意上扫（归约）与下扫（分发）两个阶段。</div>"
        }
      ]
    },
    {
      id: "ch4",
      num: "第 4 章",
      title: "并行计算性能评测",
      intro: "性能指标、加速比三定律、可扩放性度量与基准测试程序——计算题高频章节。",
      sections: [
        {
          title: "工作负载与执行时间",
          html: "<ul><li><b>执行时间：</b>应用从开始到结束经过的时间（Elapsed Time），含 CPU、访存、磁盘、I/O、OS 开销。</li><li><b>浮点运算数 Flops 折算：</b>赋值 0；加、减、乘 1；除法、开平方 4；正/余弦、指数等 8。</li><li><b>MIPS：</b>执行指令条目数（百万条指令）。</li></ul><div class='formula'>T_n = T_comput + T_paro + T_comm</div><p><b>T_paro：</b>进程管理（生成、结束、切换）、组操作（进程组生成消亡）、进程查询（标志、等级、组标志、组大小）。<b>T_comm：</b>同步（路障、锁、临界区、事件）、通信（点到点、整体）、聚合操作（规约、前缀）。</p><div class='formula'>存储器带宽例：字长 8B、时钟 100MHz，RISC 加法取 2 数送回寄存器 → B = 3×8×100×10⁶ = 2.4 GB/s</div>"
        },
        {
          title: "通信开销测量与整体通信",
          html: "<ul><li><b>Ping-Pong：</b>节点 0 发 m 字节给节点 1，节点 1 收到立即发回；总时间除以 2 得点到点通信时间。</li><li><b>热土豆法 Hot-Potato / 救火队法 Fire-Brigade：</b>0→1→2→…→n−1→0。</li></ul><div class='formula'>t(m) = t₀ + m / r∞　　t₀ = m₁/₂ / r∞ = 1 / π₀</div><p>t₀ 通信启动时间；r∞ 渐近带宽；m₁/₂ 半峰值长度；π₀ 特定性能（短消息带宽）。四个参数只有两个独立。</p><table><thead><tr><th>整体通信</th><th>含义</th><th>总通信量</th></tr></thead><tbody><tr><td>播送 Broadcast</td><td>处理器 0 发 m 字节给所有 n 个处理器</td><td>约 m·n</td></tr><tr><td>收集 Gather</td><td>处理器 0 接收所有 n 个处理器消息</td><td>m·n</td></tr><tr><td>散射 Scatter</td><td>处理器 0 发 m 字节不同消息给所有 n 个处理器</td><td>m·n</td></tr><tr><td>全交换 Total Exchange</td><td>每个处理器相互发 m 字节不同消息</td><td>m·n²</td></tr><tr><td>循环移位 Circular-shift</td><td>Pi 发 m 字节给 P(i+1)，P(n−1) 发给 P0</td><td>m·n</td></tr></tbody></table><p><b>性能/价格比：</b>单位代价（百万美元）所获性能（MIPS/MFLOPS）；<b>利用率：</b>可达到速度与峰值速度之比。</p>"
        },
        {
          title: "Amdahl 定律（固定问题规模）",
          html: "<p><b>出发点：</b>Base on Fixed Problem Size；适用于实时应用，负载固定时增加处理器降低时间。</p><div class='formula'>T_s = W；T_p = W·(f + (1−f)/p)<br>S = T_s / T_p = 1 / (f + (1−f)/p)</div><p>当 p→∞ 时 S→1/f：加速比受串行分量限制。考虑额外开销 W_o：</p><div class='formula'>S = 1 / [f + (1−f)/p + W_o/W]</div><p>串行分量越大、并行额外开销越大，加速比越小。效率 E = S/p。</p>"
        },
        {
          title: "Gustafson 定律与 Sun-Ni 定律",
          html: "<p><b>Gustafson（固定执行时间）：</b>Base on Fixed Execution Time；大型计算精度要求高，时间固定，提高精度需加大计算量并增加处理器以维持时间。串行部分 f 不再是瓶颈。</p><div class='formula'>T_parallel = 1；T_serial = f + p(1−f)<br>S = f + p(1−f) = p − f(p−1)</div><div class='warn'>Amdahl 的 f 是串行时间占总串行时间比例；Gustafson 的 f 是串行时间占并行时间比例，不可混用。</div><p><b>Sun-Ni（存储受限）：</b>Base on Memory Bounding；充分利用存储资源，增大问题规模以获得更好/更精确解；是前两者推广。</p><div class='formula'>单机容量 M，负载 W = fW + (1−f)W<br>p 节点容量 pM，G(p) 为容量扩大 p 倍时负载增加量<br>W' = fW + (1−f)·G(p)·W<br>S = [f + (1−f)G(p)] / [f + (1−f)G(p)/p]</div><p>G(p)=1 退化为 Amdahl；G(p)=p 退化为 Gustafson。</p>"
        },
        {
          title: "加速比讨论",
          html: "<div class='formula'>经验范围：p / log p ≤ S ≤ p</div><ul><li><b>线性加速：</b>很少通信开销（矩阵相加、内积）。</li><li><b>p/log p 加速：</b>分治类应用。</li><li><b>通信密集型：</b>S = 1/C(p)，C(p) 为通信函数。</li><li><b>超线性加速：</b>极个别条件下出现，如搜索不同分支并行，某处理器发现结果后结束任务；或 Cache 效应。</li><li><b>绝对加速：</b>最佳串行算法与并行算法所用时间之比。</li><li><b>相对加速：</b>同一算法在单机和并行机的运行时间之比。</li></ul>"
        },
        {
          title: "可扩放性：等效率度量",
          html: "<p><b>可扩放性 Scalability：</b>确定应用背景下，系统/算法/程序性能随处理器数增加而按比例提高的能力。调整对象是处理器数 p 与问题规模 W。</p><p>影响加速因素：处理器数与问题规模；串行分量；额外开销（通信、等待、竞争、冗余、同步）；处理器数超过并发程度。增大问题规模好处：更高并发；开销增加可能慢于有效计算；串行比例随规模增大缩小。</p><p><b>等效率 Iso-efficiency（Kumar 1987）：</b></p><div class='formula'>t_ie / t_io：第 i 个处理器有用计算/额外开销时间<br>T_e + T_o = p·T_p；问题规模 W = T_e<br>E = W/(p·T_p) = W/(W+T_o) = 1/(1+T_o/W)</div><p>若 W 不变而 p 增加，T_o 增大、E 下降；为维持 E 不变需增大 W。定义<b>等效率函数 f_E(p)</b>：保持 E 不变时 W 随 p 变化的函数。等效率函数增长越慢可扩放性越好（W 随 p 线性增长即可保持效率 → 可扩放；需指数增长 → 不可扩放）。缺点：共享存储并行机 T_o 难算。</p>"
        },
        {
          title: "可扩放性：等速度与平均延迟",
          html: "<p><b>等速度 Iso-speed：</b>对于共享存储并行机 T_o 难计算；若速度随处理器数线性增加，则扩放性好。</p><div class='formula'>并行速度 V = W / T；平均速度 V̄ = V/p = W/(p·T)</div><p>令 W' 为处理器数从 p 增至 p' 时，为保持平均速度不变所需执行的工作量；度量比值介于 0~1，越接近 1 越好。优点：直观、使用易测量速度指标；缺点：未考虑某些非浮点运算性能变化。</p><div class='tip'><b>与加速比区别：</b>加速比保持问题规模不变，衡量相对串行系统的性能增加；扩放性保持平均速度不变，衡量小系统到大规模系统的性能变化。</div><p><b>平均延迟度量：</b>从并行系统执行时间图谱出发，以平均延迟等指标度量。</p>"
        },
        {
          title: "基准测试程序 Benchmark",
          html: "<p>作用：测试和预测系统性能，揭示不同结构长短处，提供客观公正评价标准；涉及硬件、体系结构、编译优化、编程环境、测试条件、解题算法等因素。分类：综合型、核心型、数学型、应用型、并行型。</p><table><thead><tr><th>程序</th><th>类型</th><th>要点</th></tr></thead><tbody><tr><td>Whetstone</td><td>综合型</td><td>浮点性能；整数/浮点、数组下标、子程序调用、三角函数</td></tr><tr><td>Dhrystone</td><td>综合型</td><td>整数与逻辑运算；对编译器敏感</td></tr><tr><td>LinPACK</td><td>数学型</td><td>1979；64 位求解 100 阶线性方程组速度；使用 BLAS1</td></tr><tr><td>LAPACK</td><td>数学型</td><td>1992；大矩阵分解为小矩阵；BLAS1/2/3（BLAS2 矩阵-向量，BLAS3 矩阵-矩阵）</td></tr><tr><td>ScaLAPACK</td><td>数学型</td><td>面向可扩放分布式存储并行机</td></tr><tr><td>NPB</td><td>并行型</td><td>1991 NAS；EP/MG/CG/FT/IS</td></tr><tr><td>PARKBENCH</td><td>并行型</td><td>1992；可扩放性/分布存储/消息传递；底层、核心、密集应用、HPF 编译四类</td></tr></tbody></table><div class='tip'><b>NPB 五程序：</b>EP 计算 Gauss 伪随机数（几乎无通信）；MG 多重网格求解三维泊松方程；CG 共轭梯度求稀疏对称正定矩阵最小特征值（非规整远程通信）；FT FFT 谱分析三维 PDE（远程通信）；IS 桶排序二维大整数（大量全交换）。</div>"
        }
      ]
    },
    {
      id: "ch5",
      num: "第 5 章",
      title: "并行算法设计策略与常用技术",
      intro: "三大设计策略、五种常用设计技术（划分/分治/平衡树/倍增/流水线）与 PCAM 方法学。",
      sections: [
        {
          title: "策略一：串行算法直接并行化",
          html: "<p>发掘现有串行算法中的并行性，直接改造为并行算法。</p><ul><li>最常用方法之一；</li><li>不是所有串行算法都可直接并行化；</li><li>好的串行算法不一定能并行化为好的并行算法；</li><li>许多数值串行算法可并行化为有效数值并行算法。</li></ul><p><b>排序并行化示例（APRAM-CRCW）：</b>冒泡、插入、Shell、快速排序。并行快速排序：选主元 → 并行划分 → 并行递归排序子区间。</p>"
        },
        {
          title: "策略二：从问题描述出发设计",
          html: "<p>从问题本身描述出发，不考虑相应串行算法，设计全新并行算法；挖掘问题固有特性与并行关系；挑战性与创造性工作。</p><p><b>串匹配：</b>主串 S、模式 T，找 T 在 S 中第一次出现位置。</p><ul><li><b>朴素算法：</b>对 S 每个字符作为子串开头，与 T 匹配。最好 O(1)；每次首字母不匹配 O(n+m)；最坏 O((n−m+1)m) = O(nm)。</li><li><b>KMP：</b>主串指针 i 不回溯，利用模式最长相等前后缀确定 j 的回退位置，next 数组长度 |T|；时间 O(n+m)。</li></ul><div class='formula'>next 示例：T = \"abcdex\" → 0 1 1 1 1 1<br>T = \"abcabx\" → 0 1 1 1 2 3</div><p><b>并行串匹配：</b>n−m+1 个处理器同时从不同起点比较模式，O(m) 时间（工作量 O(nm)）；或并行化 KMP/分治提高效率。</p>"
        },
        {
          title: "策略三：借用已有算法求解新问题",
          html: "<p>找出待求解问题与已解决问题之间的联系，改造或利用已知算法。</p><p><b>利用矩阵乘法求所有点对最短路径：</b>有向图 G=(V,E)，边权矩阵 W=(w_ij)，假设无负权回路。记 d^(k)_ij 为 vi 到 vj 至多 k−1 个中间结点的最短路径长，D_k=(d^(k)_ij)。</p><ul><li>初始：d^(1)_ij = w_ij（i≠j，无边 ∞）；d^(1)_ii = 0。</li><li>d_ij = d^(n−1)_ij。</li><li>最优性原理：d^(k)_ij = min_{1≤l≤n} { d^(k/2)_il + d^(k/2)_lj }。</li><li>把 “+” 换成 “×”， “min” 换成 “∑”：d^(k)_ij = ∑_l d^(k/2)_il × d^(k/2)_lj（(min,+) 半环矩阵乘法）。</li><li>反复平方：D1 → D2 → D4 → … → D^(2^⌈log n⌉) = D^n。</li></ul><div class='formula'>每次 (min,+) 矩阵乘：n³ 处理器 O(log n) 时间；共 O(log n) 次 → t(n) = O(log² n)，p(n) = n³</div><p><b>Floyd-Warshall 递推：</b></p><div class='formula'>D(k,i,j) = min{ D(k−1,i,j), D(k−1,i,k) + D(k−1,k,j) }</div>"
        },
        {
          title: "设计技术 1：划分技术",
          html: "<ul><li><b>均匀划分：</b>n 个元素、p 台处理器，分成 p 段每段 n/p 个，各分配给一台处理器。</li><li><b>方根划分：</b>取每第 √n 个元素为划分元素。</li><li><b>对数划分：</b>取每第 i·log(n) 个元素为划分元素。</li><li><b>功能划分：</b>将 n 个元素划分成等长 p 组，每组元素数 ≥ m（最后一组除外），各组并行处理。</li></ul><p><b>PSRS（Parallel Sorting by Regular Sampling，均匀划分 + MIMD 排序）八步：</b></p><ol><li>均匀划分：A[1..n] 分 p 段，P_i 处理 A[(i−1)n/p+1 .. i·n/p]</li><li>局部排序：P_i 调用串行排序</li><li>选取样本：P_i 从有序段中选 p 个样本</li><li>样本排序：一台处理器对 p² 个样本串行排序</li><li>选择主元：从有序样本中选 p−1 个主元并播送</li><li>主元划分：P_i 按主元将有序段划分成 p 段</li><li>全局交换：各处理器按段号交换到对应处理器</li><li>归并排序：各处理器对接收元素归并排序</li></ol><p><b>(m,n) 选择问题（功能划分）：</b>① A 分 g=n/m 组每组 m 个；② 用 Batcher 排序网络并行排序各组；③ 各组两两比较形成 MIN 序列；④ 对 MIN 序列重复 ②③ 直至选出 m 个最小者。</p>"
        },
        {
          title: "设计技术 2：分治技术",
          html: "<p><b>思想：</b>将大而复杂问题分解成若干特性相同的子问题分而治之。步骤：划分成规模相等的子问题 → 同时递归求解 → 并行归并。</p><p><b>双调归并网络：</b>双调序列先增后减（或循环移位如此），如 (1,3,5,7,8,6,4,2,0)。Batcher 双调归并：</p><ol><li>对 i=0..n/2−1 并行：s_i = min{x_i, x_{i+n/2}}，l_i = max{x_i, x_{i+n/2}}</li><li>递归归并 MIN 序列与 MAX 序列</li><li>输出 MIN 后接 MAX</li></ol><p>双调排序网络深度 O(log² n)。</p><p><b>凸壳问题：</b>上凸壳 UH(S)、下凸壳 LH(S)，CH(S)=UH∪LH；分治：按 x 排序分两半，递归求凸壳，合并求公切线。</p>"
        },
        {
          title: "设计技术 3：平衡树与 4：倍增",
          html: "<p><b>平衡树设计技术：</b>输入元素作为叶节点构建平衡二叉树，中间结点为处理结点，由叶向根或由根向叶逐层并行处理。</p><ul><li>求最大值：自底向上每层取 max，O(log n) 时间，O(n) 工作。</li><li>计算前缀和：正向遍历求区间和，反向遍历传播前缀和，O(log n) 时间，n 个处理器。</li></ul><p><b>倍增设计技术（指针跳跃 Pointer Jumping）：</b>特别适合链表、有向树；递归调用时数据间距离逐步加倍，k 步后完成距离 2^k 的计算。</p><p><b>表序问题：</b>n 元素列表 L，求每个元素位序 rank(k)（至表尾距离）。</p><ol><li>初始化 p[k]（后继）与 distance[k]（表尾 0，其余 1）</li><li>执行 ⌈log n⌉ 次：对 k 并行，若 k 的后继 ≠ 其后继的后继，则 distance[k] += distance[p[k]]；p[k] = p[p[k]]</li><li>rank[k] = distance[k]</li></ol><div class='formula'>t(n) = O(log n)，p(n) = n</div>"
        },
        {
          title: "设计技术 5：流水线与 PCAM 概述",
          html: "<p><b>流水线并行：</b>各计算进程组织成流水线，每个进程执行一个特定任务（流水线一个阶段）；前一个子任务完成后继子任务立即开始；通信模式简单，仅发生在相邻阶段间，可完全异步；性能受最慢阶段限制。</p><p><b>PCAM 四阶段：划分 Partitioning → 通信 Communication → 组合 Agglomeration → 映射 Mapping。</b></p><ul><li>前两阶段考虑并发性、可扩放性，机器无关；</li><li>后两阶段考虑局部性与性能，机器相关。</li></ul><table><thead><tr><th>阶段</th><th>核心问题</th></tr></thead><tbody><tr><td>划分</td><td>域分解（数据）/功能分解（计算），开拓并发性，任务数成比例，避免冗余</td></tr><tr><td>通信</td><td>任务间数据交换：局部/全局、结构化/非结构化、静态/动态、同步/异步</td></tr><tr><td>组合</td><td>合并小任务、增加粒度、重复计算减少通信；表面-容积效应；保持灵活性</td></tr><tr><td>映射</td><td>任务→处理器，负载平衡与调度；NP 完全；静态/概率/动态；递归对剖/局部/概率/循环；经理-雇员/非集中</td></tr></tbody></table><p><b>表面-容积效应：</b>通信量 ∝ 任务子集表面，计算量 ∝ 体积。例：8×8 网络 64 任务：64×4=256 次通信；合并 4 任务：4×4=16 次通信、16×4=64 个数据值。</p><p><b>重复计算：</b>二叉树全和需 2logN 步通信；蝶式结构重复计算仅 logN 步。</p>"
        }
      ]
    },
    {
      id: "ch6",
      num: "第 6 章",
      title: "稠密矩阵计算",
      intro: "矩阵划分、转置、矩阵-向量乘法与 Cannon/Fox/Systolic/DNS 矩阵乘法。",
      sections: [
        {
          title: "矩阵划分与转置",
          html: "<ul><li><b>带状划分 Striped：</b>一维，按行或按列；分块（block）或循环（cyclic）。</li><li><b>棋盘划分 Checkerboard：</b>二维；分块或循环。</li></ul><p><b>矩阵转置：</b></p><ul><li><b>棋盘 + 网孔：</b>p=n² 时 P_ij 持有 A_ij，转置需将 A_ij 与 A_ji 交换；p<n² 时：① 按 mesh 进行块转置（不同处理器间交换块）；② 进行块内转置。</li><li><b>棋盘 + 超立方：</b>递归转置：按最高维对半交换块 → 对 A_ij 递归应用 → 直至元素处于同一处理器 → 处理器内部转置。</li><li><b>带状：</b>A(n×n) 分 p 个 (n/p)×n 带；① P_i 有 p−1 个 (n/p)×(n/p) 子块发到另外 p−1 个处理器；② 本地交换元素。</li></ul>"
        },
        {
          title: "矩阵-向量乘法 Y = A·X",
          html: "<p>串行时间 O(n²)。</p><p><b>行带状划分：</b>P_i 存放 x_i 与矩阵第 i 行，输出 y_i。</p><ul><li>p=n：① 每个 P_i 向其他处理器播送 x_i（多到多播送）；② 各 P_i 计算 y_i = Σ_j a_ij x_j。</li><li>p<n：P_i 播送 X 中相应 n/p 个分量。</li></ul><p><b>块棋盘划分：</b>P_ij 存放 a_ij，x_i 置入 P_ii。</p><ul><li>p=n²：① P_ii 向 P_j,i 播送 x_i（一到多播送）；② 按行方向乘-加与积累；③ 最后一列 P_i,n−1 收集 y_i。</li><li>p<n²：p 个处理器排成 √p×√p 网格；P_ii 向 P_j,i 播送 X 中相应 n/√p 个分量。</li></ul>"
        },
        {
          title: "简单并行分块乘法",
          html: "<p>分块：A、B、C 分为 √p×√p 方块阵 A_ij、B_ij、C_ij，每块大小 (n/√p)×(n/√p)；P_ij 存放对应块。</p><ol><li><b>通信：</b>每行处理器对 A 矩阵块多到多播送（得到所有 A_i,k）；每列处理器对 B 矩阵块多到多播送（得到所有 B_k,j）。</li><li><b>乘-加：</b>C_ij = Σ_k A_i,k · B_k,j。</li></ol><div class='warn'>缺点：处理器存储要求过大。每处理器需约 √p 个块、每块 n²/p，p 个处理器总存储约 √p 倍串行算法。</div>"
        },
        {
          title: "Cannon 乘法",
          html: "<p>分块同简单分块乘法，P_ij 放 A_ij、B_ij、C_ij。</p><ol><li><b>初始对准：</b>A 的每块向左循环移动 i 步（按行移位）；B 的每块向上循环移动 j 步（按列移位）。</li><li>所有 P_ij 做 A_ij 与 B_ij 的乘-加。</li><li>A 每块向左循环移动一步；B 每块向上循环移动一步。</li><li>重复 ②③ 共 √p 次（或 ② 后移位，循环 √p−1 次）。</li></ol><pre><code>(1) for k=0 to q-2 do\n      for all P_ij par-do\n        if i&gt;k then A_ij &lt;- A_i,(j+1) mod q\n        if j&gt;k then B_ij &lt;- B_(i+1) mod q,j\n(2) for all P_ij par-do C_ij = 0\n(3) for k=0 to q-1 do\n      for all P_ij par-do\n        C_ij = C_ij + A_ij * B_ij\n        A_ij &lt;- A_i,(j+1) mod q\n        B_ij &lt;- B_(i+1) mod q,j</code></pre><div class='formula'>计算 O(n³/p)；通信 O(n²/√p)；总约 O(n³/p + n²/√p)</div><p>特点：每步只与左右/上下邻居通信，适合 2D mesh。</p>"
        },
        {
          title: "Fox 乘法",
          html: "<p>分块同 Cannon；1987 年提出。</p><ol><li>A_i,i 向所在行其他处理器进行一到多播送；</li><li>各处理器将收到的 A 块与原有 B 块乘-加；</li><li>B 块向上循环移动一步；</li><li>选择下一块 A 向所在行播送；</li><li>重复 ②–④ 共 √p 次。</li></ol><p>特点：只广播 A、移动 B，适合行广播更便宜的网络；计算/通信量与 Cannon 类似。</p>"
        },
        {
          title: "Systolic 乘法",
          html: "<p><b>脉动阵列（H.T. Kung）：</b>二维处理单元 P_i,j；a 从左向右传递，b 从上向下传递；每个单元收到 a、b 后累加 c_ij += a*b，再转发。</p><pre><code>for i=1..m par-do\n  for j=1..k par-do\n    c_ij = 0\n    while P_ij 收到 a 和 b do\n      c_ij = c_ij + a*b\n      if i&lt;m then 发送 b 给 P_(i+1),j\n      if j&lt;k then 发送 a 给 P_i,j+1</code></pre><p>特点：处理单元规则、数据有节奏流动；高吞吐、适合 VLSI；m×k 个单元，时间约 O(m+n+k−2)。</p>"
        },
        {
          title: "DNS 乘法",
          html: "<p><b>DNS（Dekel-Nassimi-Sahni，1981）：</b>SIMD-CC 上矩阵乘法；处理器数 n³，运行时间 O(log n)，速度很快。</p><ul><li>基本思想：通过一到一和一到多播送，使处理器 (k,i,j) 拥有 a_i,k 与 b_k,j，本地相乘，再沿 k 方向单点积累求和，结果存于 (0,i,j)。</li><li>处理器编号：p=n³；P_r 位于 (k,i,j)，r=k·n²+i·n+j；寄存器 A_r、B_r、C_r 表示 A[k,i,j]、B[k,i,j]、C[k,i,j]，初始为 0。</li><li>算法：① 数据复制：A、B 在 k 维复制（一到一播送）；A 在 j 维复制（一到多播送）；B 在 i 维复制（一到多播送）。② 相乘：所有处理器 A、B 寄存器两两相乘。③ 求和：沿 k 方向单点积累求和。</li></ul><div class='formula'>p = n³，t(n) = O(log n)，总工作量 O(n³ log n)</div><div class='tip'>DNS 用 n³ 处理器换 O(log n) 时间，但不是成本最优；Cannon/Fox 适合 p 处理器分块，计算量均摊为 O(n³/p)。</div>"
        }
      ]
    },
    {
      id: "ch7",
      num: "第 7 章",
      title: "并行程序设计基础",
      intro: "进程与线程、同步通信原语、SPMD/MPMD、并行模型对比与多线程性能问题。",
      sections: [
        {
          title: "并行程序设计概述与粒度",
          html: "<p><b>并行设计难的原因：</b>技术先行缺理论；语法/语义复杂（划分/分配、数据交换、同步互斥）；并行语言缺乏代码可扩展与异构可扩展；环境工具缺乏生长期。</p><p><b>三类标准模型：</b>数据并行（HPF、CUDA）、消息传递（MPI、PVM）、共享变量（OpenMP）。对应机器：SIMD/MPP/COW/SMP/DSM/PVP。</p><p><b>开发方法：</b>(a) 库例程（MPI/PVM/Pthreads）；(b) 扩展串行语言（Fortran 90 数组运算）；(c) 编译注释（#pragma，SGI Power C / OpenMP）。</p><table><thead><tr><th>并行层次</th><th>粒度</th><th>实施/支持</th></tr></thead><tbody><tr><td>甚细 指令级</td><td>几十条（多发射、内存交叉）</td><td>硬件处理器</td></tr><tr><td>细 数据级</td><td>几百条（循环块）</td><td>编译器；共享变量</td></tr><tr><td>中 控制级</td><td>几千条（过程/函数）</td><td>程序员/编译器；共享变量/消息传递</td></tr><tr><td>粗 任务级</td><td>数万条（独立作业）</td><td>操作系统；消息传递</td></tr></tbody></table>"
        },
        {
          title: "并行编程范式",
          html: "<table><thead><tr><th>范式</th><th>思想</th><th>优缺点</th></tr></thead><tbody><tr><td>相并行 Phase</td><td>超级步（相）；步内计算、步间通信同步（BSP）</td><td>方便查错/分析；计算通信不能重叠</td></tr><tr><td>主从 Master-Slave</td><td>主进程分解派发、收集结果；子进程计算</td><td>结合划分技术；主进程易成瓶颈</td></tr><tr><td>分治 Divide and Conquer</td><td>父进程分割负载递归，重点归并</td><td>适合递归；难负载平衡</td></tr><tr><td>流水线 Pipeline</td><td>进程组成流水线，各负责一阶段，相邻异步</td><td>通信局部；最慢阶段限制吞吐</td></tr><tr><td>工作池 Work Pool</td><td>任务池；取任务执行、可产生新任务直至池空</td><td>易负载平衡；临界区问题</td></tr></tbody></table>"
        },
        {
          title: "进程与线程",
          html: "<table><thead><tr><th>项</th><th>进程（重量级）</th><th>线程（轻量级）</th></tr></thead><tbody><tr><td>定义</td><td>程序关于数据集合的一次运行活动</td><td>进程中的一条执行路径/可调度实体</td></tr><tr><td>OS 角色</td><td>资源分配基本单位</td><td>独立运行和独立调度基本单位</td></tr><tr><td>地址空间</td><td>独立封闭资源</td><td>共享所属进程地址空间与系统资源</td></tr><tr><td>私有</td><td>全部资源</td><td>单独堆栈、局部变量/寄存器上下文</td></tr><tr><td>存在性</td><td>可独立存在</td><td>不能独立于进程之外，必属某进程</td></tr></tbody></table><p><b>进程特性：</b>动态性（创建/执行/消亡）、并发性、独立性、异步性。<b>线程：</b>动态变化状态；进程仅一个线程时常以该线程状态表示进程；线程创建开销比进程小几个数量级。</p><p><b>执行方式：</b>多线程/多进程；<b>SPMD</b>（单程序多数据，执行单元同构，数据并行）与 <b>MPMD</b>（多程序多数据，不同数据执行不同代码，任务/控制并行）。</p>"
        },
        {
          title: "同步机制",
          html: "<p><b>同步：</b>强制线程执行顺序的机制；解决异步性冲突。两类：<b>互斥</b>（不能同时进入临界区）与<b>条件同步</b>（阻塞等待条件被唤醒）。</p><ul><li><b>临界区 Critical Section：</b>一段互斥执行的代码；任何时刻仅一个执行单元访问。</li><li><b>路障 Barrier：</b>逻辑执行点，所有执行单元到达后才能继续。</li><li><b>原语 Primitive：</b>若干机器指令构成的小段程序，具有原子性（执行连续、不可中断）；常见信号量、锁、条件变量。</li></ul><table><thead><tr><th>原语</th><th>要点</th></tr></thead><tbody><tr><td>信号量 Semaphore</td><td>整数 sem：≥0 可用资源数；<0 等待线程数。P（减/监测）、V（加/增量）为原子操作</td></tr><tr><td>锁 Lock</td><td>最多一线程获取；Acquire 等待并加锁，Release 解锁</td></tr><tr><td>条件变量</td><td>Wait（释放锁并等待）、Signal（唤醒一个）、Broadcast（唤醒所有）；用锁保护共享数据</td></tr></tbody></table>"
        },
        {
          title: "通信机制",
          html: "<ul><li><b>读写共享变量：</b>线程共享地址空间；基本原语 Read、Write；A Write 某变量，B Read 即完成通信。</li><li><b>消息传递：</b>消息打包为预定格式，通过通信渠道传送；基本原语 Send（发送到目标）、Receive（按格式接收）。</li><li><b>同步消息传递：</b>发送与接收进程必须一致；Receive 等待发送；Send 后也等待响应后才能继续。</li><li><b>异步消息传递：</b>发送进程不必等待响应即可继续。</li><li><b>通信方式：</b>点对点（一个发到另一个）；集合通信（两个以上同时：一发送多接收、多发送一接收、多发送多接收）；Scatter 散播（一对多特殊形式，复制数据到其他机器）；Gather 收集（从各进程获取数据形成完整数据）。</li></ul>"
        },
        {
          title: "单核/多核多线程",
          html: "<div class='tip'><b>并发 Concurrent：</b>多个线程在同一硬件资源/单核上交替执行，某时刻只有一个真正执行。<br><b>并行 Parallel：</b>多个线程在不同硬件资源/多核上同时执行，任时刻多个线程真正同时执行。<br>单核并发执行，多核并行执行。</div><ul><li><b>SMT 同时多线程：</b>一个物理单核映射为多个逻辑处理器/核；Intel Hyper-Threading 超线程；多个执行单元同一时间执行多个指令。</li><li><b>TMT 时限多线程：</b>单核上交替切换线程。</li><li><b>CMT 粗粒度多线程：</b>最简单的多线程技术；<b>FMT 细粒度多线程：</b>随时每时钟周期切换多个线程。</li><li>超标量处理器处理单元多，每周期工作不饱满（尤其 Cache 不命中）。</li><li><b>SMP 多线程并行：</b>不同处理器执行不同线程，利用线程级并行 TLP。</li><li><b>CMP（Chip Multi-Processor）：</b>一个处理器有多个执行核；不同核运行不同线程 → 芯片多线程 CMT。</li></ul>"
        },
        {
          title: "影响多线程性能的常见问题",
          html: "<ol><li><b>线程过多：</b>创建/终止开销；线程调度开销（OS 时间片轮转）；寄存器切换、Cache 切换、内存切换开销。</li><li><b>数据竞争 Data Race：</b>多个线程对共享数据非同步访问；消除竞争会减弱并行性。</li><li><b>死锁 Deadlock。</b></li><li><b>Cache 伪共享 False Sharing：</b>逻辑上不同数据共享同一 Cache 行；两个处理器读写同一行不同部分导致该行在两 Cache 间来回移动（<b>Cache 乒乓</b>）；Cache 行是 Cache 与内存/其他 Cache 交换数据的最小单位。</li></ol>"
        },
        {
          title: "并行程序设计模型对比",
          html: "<table><thead><tr><th>特性</th><th>数据并行</th><th>消息传递</th><th>共享变量</th></tr></thead><tbody><tr><td>控制流</td><td>单线程</td><td>多线程</td><td>多线程</td></tr><tr><td>进程间操作</td><td>松散同步</td><td>异步</td><td>异步</td></tr><tr><td>地址空间</td><td>单一地址</td><td>多地址空间</td><td>单地址空间</td></tr><tr><td>相互作用</td><td>隐式</td><td>显式</td><td>显式</td></tr><tr><td>数据分配</td><td>隐式/半隐式</td><td>显式</td><td>隐式/半隐式</td></tr><tr><td>代表</td><td>HPF、CUDA</td><td>MPI、PVM</td><td>OpenMP</td></tr><tr><td>适用</td><td>SIMD/SPMD/MIMD</td><td>MPP、COW</td><td>PVP、SMP、DSM</td></tr></tbody></table><p><b>隐式并行：</b>程序员用串行语言，编译器/运行时自动并行；语义简单、可移植、单线程易调试；效率很低。</p><p><b>数据并行：</b>SIMD 自然模型；局部计算+数据选路；规则网络/模板/图像细粒度；同步在编译时完成；单线程、聚合数据结构、松散同步、全局命名空间、隐式相互作用、隐式/半隐式数据分布。</p><p><b>消息传递：</b>MPP/COW 自然模型；大粒度；多线程、异步、分开地址空间、显式相互作用、显式数据映射与负载分配、常 SPMD。</p><p><b>共享变量：</b>PVP/SMP/DSM 自然模型；多线程 SPMD/MPMD、异步、单一共享地址空间、显式同步、隐式/半隐式数据分布、隐式通信。</p>"
        }
      ]
    },
    {
      id: "ch8",
      num: "第 8 章",
      title: "共享存储系统并行编程（Qt / OpenMP）",
      intro: "线程、信号量、Monitor、Qt 并发，以及 OpenMP 指令、子句、调度和任务并行。",
      sections: [
        {
          title: "共享存储并行编程的基本问题",
          html: "<ol><li><b>任务划分：</b>把程序划分为可分配给不同处理器并行执行的一组任务（域划分、数据并行、控制并行）。</li><li><b>任务调度：</b>将任务集合分配给一组处理器（静态/动态调度）。</li><li><b>任务同步：</b>确定任务执行次序或确保共享变量正确读写次序（锁、路障、事件、信号灯）。</li><li><b>任务通信：</b>借助读写共享变量完成。</li></ol><p>回顾：SMP（UMA、硬件 Cache 一致性）；APRAM（局部存储、无全局时钟、显式路障）；BSP（超级步、块同步）。</p>"
        },
        {
          title: "线程与 Qt 线程管理",
          html: "<p><b>进程：</b>运行中的程序，包含代码、数据、资源和执行状态。fork 生成子进程需精确复制当前进程内存（代码+数据）；子进程继续执行 fork 之后部分；复制程序映像开销大、低效。</p><p><b>线程：</b>一个执行路径（指令序列），可被 OS 作为整体单元管理调度；轻量级进程；一个进程可含多个线程；线程仅保留基本数据（运行栈）。</p><p><b>C++ 线程库：</b>pthreads（C）、WinThreads（Windows C++）、Qt Threads（跨平台 C++）、C++11 标准线程库。</p><p><b>Qt 线程管理：</b></p><ul><li>继承 QThread，重写 run() 作为线程入口；调用 start() 先创建 OS 线程，再由该线程调用 run()；wait() 让主线程等待子线程。</li><li>QtConcurrent::run 隐式创建线程并返回 QFuture；若线程池无可用线程，执行会被推迟。</li><li>QFuture 状态：isStarted() 已开始、isRunning() 正在运行、isFinished() 已完成；waitForFinished()、result()/results()。</li><li>QThreadPool 线程池：复用空闲线程，避免每个请求新建线程，适合 Web/数据库服务。</li></ul>"
        },
        {
          title: "信号量、生产者-消费者与 Monitor",
          html: "<p><b>二元信号量/互斥量：</b>P（加锁）：未锁定则锁定并立即返回；已锁定则线程等待并进入等待队列 Q。V（解锁）：等待队列空则置未锁；否则弹出线程 T 继续执行。</p><p><b>计数信号量：</b>计数器 C 表示资源可用数。P：C 减 1，若结果为负则阻塞并进入等待队列。V：C 加 1，若结果为 0 或负数则从等待队列弹出一个线程继续执行。Qt 用 lock/unlock 或 acquire/release 实现加锁/解锁。</p><p><b>生产者-消费者：</b>in 参数（写入位置）需要加锁；out 参数变化需要加锁；缓冲区空则消费者等待生产者；缓冲区满则生产者等待消费者。注意 rescount 计数变量在正确使用条件变量后无需忙等。</p><p><b>Monitor 机制：</b>多个线程安全访问，某时刻只允许一个线程执行 Monitor 的任意一个公有方法。</p><ul><li>条件变量仅在 Monitor 内部访问；wait 阻塞线程并放入条件变量队列；signal 释放一个队列线程，队列空则信号被忽略。</li><li>入口：检查条件；中间：操作 Monitor 状态并执行互斥操作；出口：通知其他线程进入或继续。</li><li>所有通信在 Monitor 类内部隐式实现，生产者/消费者不直接了解缓冲区内部机制，也不通过信号量相互通知。</li><li>QMutexLocker 用 RAII 自动加锁/离开作用域解锁；只检查是否能获取锁，不检查线程是否满足运行条件。</li><li>动态线程管理：线程创建开销比进程小几个数量级，但动态生成仍耗时 → 线程池。</li></ul>"
        },
        {
          title: "Qt 高层并发结构",
          html: "<table><thead><tr><th>函数</th><th>作用</th></tr></thead><tbody><tr><td>QtConcurrent::map()</td><td>函数应用到序列所有成员，输出覆盖原输入数据（vector/QVector/QList）</td></tr><tr><td>QtConcurrent::mapped()</td><td>应用函数并创建新容器存储结果</td></tr><tr><td>blockingMap()/blockingMapped()</td><td>阻塞版本，直接返回结果 QList</td></tr><tr><td>mappedReduced()</td><td>先 mapping，再对转换后的数据 reduction 汇总；Qt 同一时刻只有一个 reduction 可执行（powX2 是 map，sumFunc 是 reduction）</td></tr><tr><td>filter()</td><td>并行判断并删除不满足条件元素，直接修改原集合（如保留偶数：{2,4,6}）</td></tr><tr><td>filtered()</td><td>不修改原集合，将满足条件元素放入新序列</td></tr><tr><td>filteredReduced()</td><td>先过滤，再归约合并为一个结果（如偶数求和得 12）</td></tr></tbody></table><p>可用 QtConcurrent 实现并发归并排序（递归并行排序 + 归并）。</p>"
        },
        {
          title: "OpenMP 基础与变量作用域",
          html: "<p><b>OpenMP：</b>通过编译器指令生成线程，将串行程序增量转化为并行；编译器负责线程派生/初始化/终止细节；为简单牺牲程序员可控性；执行模型为<b>全局串行、局部并行</b>（Fork-Join）。</p><pre><code>#pragma omp parallel\n{\n    // code to be executed by each thread\n}</code></pre><p><b>编译选项：</b>Intel -openmp；PGI -mp；GNU -fopenmp（GCC 4.2+）。</p><p><b>线程数控制：</b>默认与内核数相同；环境变量 OMP_NUM_THREADS（export OMP_NUM_THREADS=4）；函数 omp_set_num_threads / omp_get_num_threads；子句 num_threads(n)。</p><table><thead><tr><th>作用域</th><th>说明</th></tr></thead><tbody><tr><td>shared</td><td>并行区域外声明变量默认共享（循环索引除外）；各线程读写同一区域；访问数组不同位置无问题，同一元素/标量冲突</td></tr><tr><td>private</td><td>并行区域内声明或 private(list)：每线程独立存储，区域结束销毁，<b>不初始化</b></td></tr><tr><td>firstprivate</td><td>同 private，但副本用外部变量值初始化</td></tr><tr><td>lastprivate</td><td>同 private，但将顺序块最后一次迭代值写回外部变量</td></tr><tr><td>reduction(op:list)</td><td>每线程副本，区域结束按 op 合并，结果存共享变量</td></tr></tbody></table><div class='tip'>示例：x=44；private(x) 循环后外部 x 仍 44；firstprivate(x) 仍 44；lastprivate(x) 外部变为最后一次迭代值 10。循环索引变量默认私有。</div>"
        },
        {
          title: "parallel for 与同步控制",
          html: "<p><b>parallel for 规范形式：</b>循环控制变量必须整型；循环体内不能修改；终止条件变量循环不变；递增/递减幅度循环不变；运算符符合要求；不能有 break/return 等退出循环操作。</p><p><b>累加竞争解决：</b>人工划分（每线程局部 sum 后归约）、锁、reduction(+:sum)。</p><table><thead><tr><th>指令</th><th>作用</th></tr></thead><tbody><tr><td>barrier</td><td>同步各线程，所有线程到达后再继续</td></tr><tr><td>master</td><td>仅 master（0 号）线程执行该部分，其他线程跳过；无隐式路障</td></tr><tr><td>single</td><td>仅一个线程执行该部分；代码块后有隐式同步</td></tr><tr><td>critical</td><td>所有线程可执行，同一时刻仅一个线程；无顺序要求</td></tr><tr><td>atomic</td><td>硬件原子指令加速单条语句临界区：x++、x--、x binop= expr、x=x binop expr、x=expr binop x</td></tr><tr><td>ordered</td><td>用于 parallel for，强制标记代码块按顺序执行</td></tr></tbody></table>"
        },
        {
          title: "调度与任务并行",
          html: "<p><b>schedule 调度：</b></p><ul><li><b>static：</b>按 chunk_size 静态分组给线程；开销小，可能负载不均。</li><li><b>dynamic：</b>类似动态负载均衡，chunk_size 先到先服务分配；均衡好但开销大。</li><li><b>guided：</b>分组大小可变，随执行时间逐渐变短，兼顾均衡与开销。</li><li>设置：环境变量 OMP_SCHEDULE、函数 omp_set_schedule、子句 schedule(type, chunk)。</li></ul><p><b>任务并行：</b></p><ul><li>parallel for 实现数据并行；parallel + sections 或 task 实现任务并行。</li><li><b>sections/section：</b>使不同代码块并行；可带 shared/private/num_threads 子句；每个 sections 末尾隐含同步，所有 section 完成后程序才继续。</li><li><b>task：</b>动态创建任务；<b>task 必须在 parallel 指令内部</b>，否则会被主线程串行执行。</li></ul><pre><code>#pragma omp parallel\n{\n    #pragma omp single\n    {\n        p = listhead;\n        while (p) {\n            #pragma omp task\n            process(p);\n            p = next(p);\n        }\n    }\n}</code></pre>"
        }
      ]
    },
    {
      id: "ch9",
      num: "第 9 章",
      title: "CUDA 编程",
      intro: "GPU 架构、CUDA 线程/内存层次、Warp、执行流程与优化（共享内存、合并访问、分支、循环展开）。",
      sections: [
        {
          title: "GPU 简介与 CUDA 特点",
          html: "<ul><li><b>GPU：</b>为高度并行应用（图形）设计的硬件；晶体管更多用于数据处理，控制单元更少。</li><li><b>CPU vs GPU：</b>CPU 优化单线程低延迟；GPU 用大量简单核换取高吞吐（throughput）。<b>延迟</b>是完成一个任务的时间，<b>吞吐</b>是固定时间内完成任务数。</li><li><b>结构：</b>GPU 含多个 SM（Stream Multiprocessor）；SM 含多个 SP（Stream Processor / CUDA Core）；SM 基本上是 SIMD 处理器。</li><li><b>CUDA：</b>NVIDIA 的并行计算架构（Compute Unified Device Architecture）；通用编程模型、GPGPU、计算 API、显式 GPU 内存管理；C/C++ 扩展；<b>异构编程模型 Host(CPU) + Device(GPU)</b>。</li></ul><p><b>并行友好设计：</b>数据并行、负载平衡、规则计算、数据访问、避免冲突、保持 GPU 忙碌、隐藏延迟。</p>"
        },
        {
          title: "线程层次与内核启动",
          html: "<p><b>线程层次：</b>Thread（线程）→ Thread Block（线程块）→ Grid（网格）。</p><ul><li>线程块是编程抽象；<b>同一线程块的所有线程运行在同一个 SM 上</b>，可通信（共享内存、__syncthreads）。</li><li>线程块组成 Grid；<b>线程块必须独立</b>：运行到完成、执行顺序无保证。</li><li>CUDA 虚拟化硬件：线程 = 虚拟标量处理器；线程块 = 虚拟多处理器。</li><li>自动可扩放：线程层次、共享内存、路障同步。</li><li><b>SIMT（Single Instruction Multiple Threads）</b>单指令多线程；线程 1D/2D/3D，线程块 1D/2D（gridDim.z 未使用）。</li><li>SM 硬件把线程块调度到可用 SM；顺序无保证；资源更多则调度更多块。</li></ul><p><b>内置变量（dim3，默认 (1,1,1)）：</b></p><ul><li>gridDim：Grid 中块维度；blockDim：Block 中线程维度；blockIdx：块在 Grid 中的索引；threadIdx：线程在 Block 中的索引。</li><li>一维全局索引：<code>threadIdx.x + blockDim.x * blockIdx.x</code>；二维：<code>col = blockIdx.x*blockDim.x + threadIdx.x</code>，<code>row = blockIdx.y*blockDim.y + threadIdx.y</code>。</li></ul><p><b>Kernel 启动：</b><code>kernel&lt;&lt;&lt;grid, block&gt;&gt;&gt;(args)</code>；网格维度 x,y；线程块维度 x,y,z。</p><pre><code>__global__ void vec_add(float *A, float *B, float *C, int N) {\n    int i = threadIdx.x + blockDim.x * blockIdx.x;\n    if (i &gt;= N) return;\n    C[i] = A[i] + B[i];\n}</code></pre>"
        },
        {
          title: "函数/变量限定符与内核限制",
          html: "<table><thead><tr><th>限定符</th><th>用于</th><th>含义</th></tr></thead><tbody><tr><td>__global__</td><td>函数</td><td>Host 调用、Device（GPU）执行；不能从 Device 调用；必须返回 void</td></tr><tr><td>__device__</td><td>函数/变量</td><td>GPU 调用/执行；变量存全局内存（不缓存、高延迟），所有线程可访问，应用生命周期</td></tr><tr><td>__host__</td><td>函数</td><td>Host 调用、CPU 执行</td></tr><tr><td>__host__ __device__</td><td>函数</td><td>同时生成 CPU 与 GPU 代码（如运算符重载）</td></tr><tr><td>__constant__</td><td>变量</td><td>全局内存但缓存；线程只读、Host 可写；应用生命周期</td></tr><tr><td>__shared__</td><td>变量</td><td>共享内存（类似寄存器）；同块所有线程可访问；块生命周期</td></tr><tr><td>无限定局部变量</td><td>变量</td><td>存局部内存；标量/内置向量类型多在寄存器；数组存设备内存</td></tr></tbody></table><p><b>Kernel 限制：</b>只能访问 GPU 内存；必须 void 返回；无 varargs；不可递归；无静态变量、无函数指针；函数参数自动从 CPU 复制到 GPU。</p><p><b>CUDA 新语法/库：</b><code>&lt;&lt;&lt;...&gt;&gt;&gt;</code>、__syncthreads()、cudaMalloc、内置数学函数、原子操作、dim2/dim3/纹理等。</p>"
        },
        {
          title: "Warp 与调度",
          html: "<ul><li>SM 内线程按 <b>32 个一组</b>成为 <b>Warp</b>；warp 共享控制部分（warp scheduler）。</li><li>同一 warp 的线程执行<b>同一条指令</b>（SIMT）；一个 warp 内线程必须执行相同指令流；分支分歧会串行化。</li><li>线程按连续方式分配到 warp；warp 内所有线程对应同一线程块。</li><li>Fermi：双 warp scheduler（每 SM 两个 scheduler、两个指令单元）；最大活跃线程 1024×8×32 = 262144（全 GPU，取决于 SM 数）。</li><li><b>Zero-overhead warp scheduling：</b>下一条指令操作数就绪的 warp 才有资格执行，按优先级策略选择。</li><li>compute capability 1.x 为 half-warp（16）。</li></ul>"
        },
        {
          title: "内存层次结构",
          html: "<table><thead><tr><th>存储</th><th>位置/速度</th><th>可见范围/大小</th><th>修饰符/用途</th></tr></thead><tbody><tr><td>Global Memory</td><td>片外、慢（约 400 周期）</td><td>所有线程；与 Host 通信；GB 级</td><td>__device__ 变量；主 GPU 内存</td></tr><tr><td>Shared Memory</td><td>片上、快（约 4 周期）</td><td>同一线程块线程；KB 级</td><td>__shared__；块内通信与数据复用</td></tr><tr><td>Registers</td><td>片上、最快</td><td>每线程私有</td><td>局部标量变量</td></tr><tr><td>Local Memory</td><td>片外、慢</td><td>每线程私有</td><td>寄存器溢出/数组；float variable[10]</td></tr><tr><td>Constant Memory</td><td>片外但缓存、快</td><td>所有线程只读；Host 写；64KB+8KB Cache</td><td>__constant__</td></tr><tr><td>Texture Memory</td><td>片外但缓存；2D 局部性优化</td><td>所有线程只读；绑定全局内存</td><td>texture、cudaBindTexture2D、tex2D</td></tr></tbody></table><p><b>Fermi L1 Cache：</b>Shared + Cache = 64KB，可配置 48KB Shared + 16KB Cache 或 16KB Shared + 48KB Cache。</p><div class='tip'><b>内存使用策略：</b>只读用 __constant__；块内读写通信用 __shared__；线程内读写用寄存器；数据局部性/2D 访问用 texture。</div>"
        },
        {
          title: "资源限制与执行流程",
          html: "<p><b>资源限制：</b>每 SM 同时驻留块数受共享内存用量、寄存器、线程数限制；Fermi 每 SM 最多 8 块、每块最多 1024 线程。</p><ul><li>8×8=64 线程/块：1024/64=16 块但最多 8 块 → 512 线程活跃（未满）。</li><li>16×16=256 线程/块：1024/256=4 块 → 1024 线程活跃（满容量）。</li><li>64×64=4096 线程/块：超过每块上限，无法装入 SM。</li><li>寄存器例（G80：每 SM 8192 寄存器、最多 768 线程）：10 寄存器×256 线程=2560 → 3 块=768 线程；11 寄存器×256=2816 → 2 块=512 线程，活跃线程减少，更难隐藏延迟。</li></ul><p><b>执行流程（Vector Add）：</b>① Host 分配/初始化 → ② cudaMalloc 分配 GPU 内存 → ③ cudaMemcpy HostToDevice → ④ 启动 kernel <code>vec_add&lt;&lt;&lt;blocks, 256&gt;&gt;&gt;</code>（blocks = (N+255)/256）→ ⑤ cudaMemcpy DeviceToHost → ⑥ cudaFree 释放。</p><div class='formula'>Fermi 约 1 TFLOP 峰值、144 GB/s 片外带宽（约 36 Gfloats/s）；峰值吞吐需约 28 ops/取回值 → 必须隐藏延迟</div>"
        },
        {
          title: "CUDA 优化：共享内存与分支",
          html: "<p><b>高效使用共享内存（1D FDM 示例）：</b>直接读全局内存时相邻线程重复读取 u_prev[i] 和 u_prev[i−1]，产生 O(N) 冗余访存。改为每个线程只加载一次到 __shared__，__syncthreads() 后在共享内存计算。</p><pre><code>__shared__ float u_shared[BLOCKSIZE];\nint i = threadIdx.x;\nint I = threadIdx.x + BLOCKSIZE * blockIdx.x;\nif (I &gt;= N) return;\nu_shared[i] = u[I];\n__syncthreads();\nif (I &gt; 0)\n    u[I] = u_shared[i] - c*dt/dx*(u_shared[i] - u_shared[i-1]);</code></pre><p><b>边界 halo：</b>块首线程需要上一块最后元素，需额外加载边界元素（如 BLOCKSIZE+1 或 stencil 的 +2*RADIUS），并做越界判断；加载后必须 __syncthreads()。</p><p><b>共享内存 bank conflict：</b>共享内存分 bank（如 32 个）；同一 warp 线程访问同一 bank 不同地址会冲突/串行化；可用 padding 或调整访问模式避免；同地址广播不冲突。</p><p><b>判断分支 / warp divergence：</b>一个 warp 的 32 个线程执行同一指令；条件分支使线程走不同路径时硬件串行执行各路径，性能下降。优化：减少/消除 warp 内分歧，使分支条件在 warp 内一致；用谓词/选择表达式替代短分支；重排数据或线程映射使同 warp 处理相同分支；分支粒度越粗代价越小。</p>"
        },
        {
          title: "CUDA 优化：内存合并、循环展开与 occupancy",
          html: "<ul><li><b>内存合并 Memory Coalescing：</b>warp 的 32 个线程访问<b>连续且对齐</b>地址时合并为最少内存事务；跨步/随机/未对齐会拆成多次事务浪费带宽。优化：线程 i 处理数据 i；用 SoA 替代 AoS；保证对齐；用共享内存把非合并访问转成合并访问。</li><li><b>循环展开 Loop Unrolling：</b>复制循环体减少分支/循环开销，增加 ILP/MLP 与内存请求并发，帮助隐藏延迟；用 #pragma unroll 或手动展开；注意寄存器压力与代码膨胀。</li><li><b>Occupancy 占用率：</b>足够多活跃 warp 隐藏内存延迟；受寄存器、共享内存、块大小共同限制。</li><li>其他：使用寄存器/共享/常量内存减少全局访存；减少 Host-Device 传输；数学 intrinsic/避免整数除法取模；用位运算；处理 bank conflict 与 warp divergence；使用 __restrict__ 帮助编译器；合理选择 block/grid 大小并负载均衡。</li></ul><div class='tip'>典型优化顺序：先保证正确与充足并行度，再分析瓶颈（profiling），一般优先减少全局访存、合并访问、利用共享内存，其次减少分歧与开销。</div>"
        }
      ]
    },
    {
      id: "ch10",
      num: "第 10 章",
      title: "分布式存储系统并行编程（Socket / RPC / MPI）",
      intro: "UDP/TCP、外部数据表示、RPC/RMI 调用语义与 MPI 编程基础。",
      sections: [
        {
          title: "进程间通信特征",
          html: "<p>由 Send / Receive 两个消息通信操作支持一对进程间消息传递，均用目的地和消息定义；发送进程把消息发到目的地，目的地的另一进程接收；涉及两进程同步。</p><div class='formula'>目的地 = 〈互联网地址，本地端口〉</div><p>本地端口是计算机内部使用的消息目的地，用整数指定；一个端口只能有一个接收者（组播除外），可有多个发送者；进程可用多个端口接收消息；任何知道端口号的进程都能发送。</p><p>客户使用固定互联网地址访问服务，则服务必须总在该地址计算机上；可通过名字服务提供位置透明性，但<b>不能实现迁移</b>（运行时移动服务位置）。</p><ul><li><b>同步通信：</b>发送与接收进程在每个消息上同步；Send 和 Receive 都是阻塞操作。</li><li><b>异步通信：</b>Send 非阻塞，消息复制到本地缓冲区后发送进程即可继续；Receive 有阻塞/非阻塞两种形式。</li><li><b>可靠性：有效性</b>（丢失合理数量包后仍保证发送；丢一个包就不保证则不可靠）、<b>完整性</b>（到达消息无损坏、无重复）、<b>排序</b>（按发送方顺序；不一致视为失败）。</li></ul>"
        },
        {
          title: "Socket 与 UDP",
          html: "<p><b>Socket：</b>进程间通信的一个端点；UDP/TCP 都使用 Socket 抽象；通信在两个进程各自 Socket 之间传送消息。</p><p><b>UDP 数据报：</b>无确认/重发，故障可能无法到达；进程需先创建绑定本地主机地址和本地端口的套接字；服务器绑定众所周知端口，客户端绑定任意空闲端口；Receive 还能获得发送方地址和端口以便应答。</p><ul><li>问题：<b>消息大小</b>（接收方固定字节数组，过大会截断）；<b>阻塞</b>（通常非阻塞 send + 阻塞 receive，未设超时则一直阻塞）；<b>超时</b>；<b>任意接收</b>（receive from any，不指定来源）。</li><li>故障：<b>遗漏故障</b>（偶尔丢失）、<b>排序</b>（可能不按发送顺序）；应用需自己提供检查手段保证可靠质量。</li><li>使用：DNS、VoIP 等可容忍偶尔遗漏；优势是无传递保证的开销（开销含源/目的状态、额外消息、发送方延迟）。</li><li>C API：<code>socket(AF_INET, SOCK_DGRAM, 0)</code>、<code>bind</code>、<code>recvfrom</code>、<code>sendto</code>、<code>close</code>。</li></ul>"
        },
        {
          title: "TCP 流通信",
          html: "<p><b>TCP：</b>API 源于 BSD 4.x UNIX，提供可读写的<b>字节流</b>；隐藏消息大小、消息丢失、流控制、消息重复和排序、消息目的地。</p><ul><li><b>连接建立：</b>客户与服务器 Socket 对由一对流连接，每方向一个流；每个 Socket 有输入流与输出流；一方写输出流，另一方读输入流；close 表示不再写，输出缓冲数据送到对端并指明流断开。</li><li><b>相关问题：</b>数据项匹配（双方对传送内容达成一致）；阻塞（读输入流时从队列取或阻塞直到有数据）；线程（服务器 accept 后通常创建新线程与新客户通信）。</li><li><b>故障与保障：</b>完整性用校验和检查并丢弃损坏包、序列号检测丢弃重复包；有效性用超时和重传处理丢失包；丢包超限/网络严重阻塞时 TCP 声明连接中断。中断后进程不能区分网络故障还是对端进程故障，也不能区分最近消息是否已被接收。</li><li><b>常用保留端口：</b>HTTP 80、FTP 21、TELNET 23、SMTP 25。</li><li><b>API 流程：</b>服务器 socket→bind→listen→accept→read/write；客户端 socket→connect→write/read；最后 close。</li></ul>"
        },
        {
          title: "外部数据表示和编码",
          html: "<p>程序内信息是数据结构，消息中是字节序列；传输前需转换，到达后重构。异构问题：大端/小端、浮点表示、字符集（ASCII/Unicode）。两种方式：① 转成一致外部数据表示再转本地；② 按发送端格式发送并附格式标志，接收方转换。字节本身不改变；任何参数/返回值都必须转为字节序列。</p><div class='formula'>Marshalling 编码 = 将多个数据项组成合适消息格式<br>Unmarshalling 解码 = 消息到达后分解并生成相等数据项</div><table><thead><tr><th>方法</th><th>要点</th></tr></thead><tbody><tr><td>CORBA CDR</td><td>CORBA 2.0 外部数据表示；15 种简单类型 + 复合类型；大序/小序；接收端按需翻译；IDL 描述，编译器生成编解码</td></tr><tr><td>Java 对象序列化</td><td>对象/简单值可作 RMI 参数/结果；实现 Serializable；递归序列化；含类名+版本号以便加载正确类与检查版本；ObjectOutputStream、writeUTF</td></tr><tr><td>XML</td><td>与 HTML 同源 SGML；可扩展、文本、平台独立；元素/属性/命名空间/xmlns；良构（匹配标记、正确嵌套、唯一根、CDATA、序言）；XML Schema、DTD；解析器/生成器</td></tr><tr><td>Protocol Buffers / JSON</td><td>常用外部数据表示与编码方法</td></tr></tbody></table>"
        },
        {
          title: "RPC 与 RMI",
          html: "<p><b>RPC：</b>将传统过程调用扩展到分布式系统，允许客户透明调用服务程序中的过程；像本地地址空间调用一样；隐藏编解码、消息传递与调用语义；Birrell & Nelson 1984 首次提出。</p><p><b>RMI：</b>基于对象的编程模型扩展，不同进程对象通过方法调用通信；是本地方法调用的扩展；使用面向对象全部功能，所有对象有唯一对象引用。</p><p><b>接口编程：</b>服务接口定义过程说明与参数格式；客户只需关心抽象；接口不变实现可改；分布式约束：不能直接访问另一进程变量、<b>不支持引用传递</b>、in/out 参数在请求和应答中都要传送、内存地址对远程过程无效。IDL 使得不同语言实现可互调。</p><table><thead><tr><th>调用语义</th><th>含义</th></tr></thead><tbody><tr><td>Maybe 或许</td><td>可能执行一次或根本不执行；遗漏故障/系统崩溃；可接受偶然失败的系统</td></tr><tr><td>At-least-once 至少一次</td><td>收到结果或异常；收到结果知至少执行一次；屏蔽调用/结果遗漏故障；可能重复执行</td></tr><tr><td>At-most-once 至多一次</td><td>收到结果知恰好一次；异常表示未收到执行结果；需重传+过滤重复+重传结果</td></tr><tr><td>本地方法调用</td><td>恰好一次 Exactly once</td></tr></tbody></table><p><b>实现选择：</b>重发请求消息、过滤重复消息、重传结果（服务器保存结果历史）。组合这些选择得到不同可靠性语义。</p><p><b>RPC/RMI 共性：</b>支持接口编程；基于请求—应答协议；提供至少一次/至多一次语义；相似透明性。<b>RMI 特点：</b>面向对象、对象引用、分布式对象（对象数据仅由自身方法访问，封装性好；可复制、迁移；客户/服务器体系结构；对象可作为其他对象的客户）。</p><p>实例：Python XML-RPC（SimpleXMLRPCServer、register_function、serve_forever；ServerProxy；methodCall/methodResponse）；C++ RCF（RCF_BEGIN/RCF_METHOD_R1/RCF_END、RcfServer、bind、start；RcfClient）。</p>"
        },
        {
          title: "MPI 编程基础",
          html: "<p><b>MPI：</b>消息传递函数库的标准规范（由 MPI 论坛开发，支持 Fortran/C）；是库描述而非语言；是标准/规范不代表具体实现（OpenMPI、MPICH2 等实现）；是消息传递编程模型的代表与事实标准。</p><p><b>核心概念：</b>进程识别（唯一非负 rank，MPI_COMM_WORLD 标识）；消息路由（套接字或共享缓冲）；消息缓冲（发出到到达前被缓存）；数据整理（转换表示适应目的地址）。</p><table><thead><tr><th>函数</th><th>作用</th></tr></thead><tbody><tr><td>MPI_Init(&amp;argc, &amp;argv)</td><td>第一个 MPI 调用（除 MPI_Initialized），启动 MPI 环境；main 必须带参数</td></tr><tr><td>MPI_Finalize()</td><td>最后一个调用，结束 MPI；之后串行代码仍可在 rank=0 运行</td></tr><tr><td>MPI_Comm_size(comm, &amp;size)</td><td>获得通信域进程数 p</td></tr><tr><td>MPI_Comm_rank(comm, &amp;rank)</td><td>获得本进程 rank（0..p−1）</td></tr><tr><td>MPI_Send(buf,count,type,dest,tag,comm)</td><td>阻塞发送</td></tr><tr><td>MPI_Recv(buf,count,type,source,tag,comm,&amp;status)</td><td>阻塞接收，status 含实际消息信息</td></tr><tr><td>MPI_Bcast(&amp;buf,count,type,root,comm)</td><td>阻塞广播（常树形算法）</td></tr><tr><td>MPI_Reduce(&amp;send,&amp;recv,count,type,op,root,comm)</td><td>归约到根进程（如 MPI_SUM）</td></tr></tbody></table><div class='tip'><b>通信域</b> = 进程组 + 上下文（超级标签）；MPI_COMM_WORLD 是 MPI_Init 后所有进程的缺省通信域，限定参与通信的进程范围。</div>"
        },
        {
          title: "MPI 程序示例与注意事项",
          html: "<p><b>编译运行：</b><code>mpicc -o hello hello.c</code>；<code>mpirun -np 4 hello</code>。直接运行 ./hello 会报错（需 mpirun 启动）。</p><p><b>SPMD：</b>启动多个相同程序副本，各自执行相同代码但 rank/数据不同。</p><p><b>Greetings 点对点：</b>非 0 进程 <code>MPI_Send(message, strlen(message)+1, MPI_CHAR, 0, 99, MPI_COMM_WORLD)</code>；0 进程循环 source=1..numprocs−1 调用 MPI_Recv(..., source, 99, ...)；输出顺序不确定，进程 1 和 2 谁先发送/完成不确定。</p><p><b>π 并行计算：</b>每进程循环 <code>for (i=myid+1; i&lt;=n; i+=numprocs)</code> 累加局部和，乘以 h；再用 <code>MPI_Reduce(&amp;mypi, &amp;pi, 1, MPI_DOUBLE, MPI_SUM, 0, MPI_COMM_WORLD)</code> 求和到根；主进程输出误差，MPI_Wtime 计时，MPI_Get_processor_name 获取处理器名。</p><div class='warn'>常见错误：忘记 MPI_Init/MPI_Finalize；未用 rank 区分进程；Send/Recv 类型或 count 不匹配；tag/comm 不匹配；双方都先阻塞 Send 再 Recv 导致死锁；缓冲越界。可用非阻塞 MPI_Isend/MPI_Irecv + MPI_Wait 避免死锁。</div>"
        }
      ]
    },
    {
      id: "ch11",
      num: "第 11 章",
      title: "MapReduce 编程介绍",
      intro: "编程模型、执行框架、GFS/HDFS、Combiner、Pairs 与 Stripes、本地聚合。",
      sections: [
        {
          title: "MapReduce 起源与核心思想",
          html: "<p><b>MapReduce：</b>表达大规模分布式计算的<b>编程模型</b> + 组织执行的<b>执行框架</b>；开源实现 <b>Hadoop</b>（Java，Apache，Yahoo 主导）；Google 内部 C++ 实现（有 Java/Python 绑定）；论文 Dean & Ghemawat, OSDI 2004；借鉴函数式编程 Map/Fold。</p><p><b>分治：</b>Work → Partition → Worker 处理 → Combine → Result。</p><p><b>并行化挑战：</b>工作分配、工作多于 worker、共享部分结果、聚合结果、判断完成、worker 死亡。<b>共同主题：</b>worker 通信 + 共享资源访问 → 需要同步机制。难点：未知 worker 运行顺序、打断时机、共享数据访问顺序；易死锁/活锁/竞争（哲学家、理发师、吸烟者）。</p><p><b>核心思想：</b>合适的抽象层次；隐藏系统细节；分离 what 与 how（开发者指定计算，运行时负责执行）；“数据中心就是计算机”。</p><p><b>Big Ideas：</b></p><ol><li><b>Scale out, not up：</b>横向扩展普通机器，突破 SMP/共享存储机的限制。</li><li><b>Move processing to data：</b>把计算移到数据所在节点，因为集群带宽有限。</li><li><b>Process data sequentially, avoid random access：</b>磁盘 seek 昂贵、吞吐尚可，顺序处理。</li><li><b>Seamless scalability：</b>无缝可扩放。</li></ol>"
        },
        {
          title: "MapReduce 编程模型",
          html: "<div class='formula'>map (k, v) → &lt;k', v'&gt;*<br>reduce (k', v') → &lt;k', v'&gt;*<br>相同 key 的所有 value 送到同一 reducer</div><p><b>可选：</b></p><ul><li><b>partition(k', R) → partition：</b>常为 hash(k') mod R；划分 key 空间以并行 reduce。</li><li><b>combine(k', v') → &lt;k', v'&gt;*：</b>map 后在内存运行的 mini-reducer；优化减少网络流量；可能运行 0/1/多次；不能改变算法正确性。</li></ul><p><b>运行时框架负责：</b>调度（分配 worker 给 map/reduce）；数据分布（移动进程到数据）；同步（收集、排序、shuffle 中间数据）；错误与故障（检测 worker 失败并重启）；一切基于分布式文件系统。</p><p><b>两个细节：</b>map 与 reduce 间有<b>路障</b>，但中间数据可提前复制；每个 reducer 内 key 按排序顺序到达；不同 reducer 之间无强制顺序。</p><p><b>Word Count：</b>Map 对每个词 Emit(w, 1)；Reduce 对同一词 values 求和 Emit(w, sum)。</p><p>MapReduce 可指：编程模型、执行框架（runtime）、具体实现。</p>"
        },
        {
          title: "执行流程与 GFS / HDFS",
          html: "<p><b>执行流程：</b>Input files → splits → Map phase（worker 本地中间文件）→ Reduce phase（remote read）→ output files。</p><ol><li>用户程序提交作业给 Master；</li><li>Master 调度 map 任务到数据所在 worker；map 输出写本地磁盘并分为 R 个分区；</li><li>Master 调度 reduce 任务；reduce worker 远程读取中间数据；</li><li>按 key 排序/合并后 reduce，输出写入分布式文件系统（每 reduce 一个输出文件）。</li></ol><p><b>关键思想：</b>不要移动数据到 worker，<b>移动 worker 到数据</b>；原因：内存不够装所有数据；磁盘访问慢但吞吐合理。</p><p><b>GFS（Google File System）</b>假设：商品硬件、scale out；组件故障率高；适量超大文件（多 GB）；文件 write-once 主要为追加；大流式读取而非随机访问；高持续吞吐优于低延迟。</p><p><b>GFS 设计决策：</b></p><ul><li>文件按 <b>chunk</b> 存储，固定大小 <b>64 MB</b>；</li><li>可靠性通过复制：每 chunk 复制到 3+ chunkserver；</li><li>单个 master 协调访问、保存元数据；</li><li>无数据缓存（大数据集、流式读取收益小）；</li><li>简化 API，将数据布局等问题推给客户端。</li></ul><p><b>HDFS：</b>GFS clone；GFS master = Hadoop <b>NameNode</b>；GFS chunkserver = Hadoop <b>DataNode</b>；HDFS 无文件追加（规划中）、性能可能更慢。</p><p><b>NameNode 职责：</b>管理命名空间（目录结构、元数据、文件→块映射、访问权限）；协调文件操作（指引客户端到 DataNode 读写，<b>数据不经 NameNode</b>）；维护健康（周期性通信、块重新复制与再平衡、垃圾回收）。</p><p><b>集群守护进程：</b>主节点 NameNode + JobTracker；从节点 DataNode + TaskTracker。</p>"
        },
        {
          title: "算法设计：Combiner 与本地聚合",
          html: "<ul><li>Mapper/Reducer 对象生命周期：configure（初始化）→ map/reduce（每次调用）→ close（清理）；每个 task 一个对象，可保存状态。</li><li><b>理想扩展性：</b>数据翻倍时间翻倍；资源翻倍时间减半；难以达到是因为<b>同步需要通信，通信杀死性能</b> → 尽可能避免通信。</li><li><b>Shuffle 与 Sort：</b>Mapper 输出进入内存循环缓冲区 → 满后溢写磁盘 spills → 合并 merged spills → 中间文件供 Reducer 远程读取；Combiner 可在 spill/merge 时运行。</li><li><b>Combiner：</b>与 Reducer 同签名，有时 Reducer 可直接作 Combiner，但通常不；可选优化，可能运行 0/1/多次；不应影响正确性。例：求平均值不能直接 combiner（要保留 sum,count）。</li><li><b>In-mapper combining：</b>把 Combiner 折叠进 Mapper，跨多次 map 调用保存状态（如 hashmap 局部计数，close 时输出）。<b>优点：</b>速度快（减少 spill/merge/网络）；<b>缺点：</b>需要显式内存管理；可能产生顺序相关 bug。</li></ul><p><b>Word Count 演进：</b>Baseline（map (w,1)，reduce sum）→ Version 1 加 combiner → Version 2 in-mapper combining（mapper 对象保留状态，close 输出）；关键是跨输入键值对保持状态。</p>"
        },
        {
          title: "大型计数问题：Pairs vs Stripes",
          html: "<p><b>示例：</b>词项共现矩阵 M = N×N（N 词表大小）；M_ij 为词 i、j 在上下文（如句子）共同出现次数；用于分布式语义距离/语义相似度。</p><p>基本方法：Mapper 产生部分计数；Reducer 聚合部分计数。</p><table><thead><tr><th>维度</th><th>Pairs</th><th>Stripes</th></tr></thead><tbody><tr><td>输出</td><td>(a,b) → count</td><td>a → {b:count, c:count, ...}</td></tr><tr><td>Shuffle 数量</td><td>多</td><td>少得多</td></tr><tr><td>Combiner</td><td>机会少</td><td>更好利用</td></tr><tr><td>实现</td><td>简单易理解</td><td>较难，对象更重（内存）</td></tr><tr><td>相对频率 f(B|A)</td><td>需额外 (a,*)、partitioner、排序 order inversion、reducer 保存状态</td><td>容易，关联数组可直接得到总计/两趟计算</td></tr><tr><td>局限</td><td>大量 pairs 排序 shuffle（上界 O(L²)）</td><td>事件空间大小受内存限制</td></tr></tbody></table><p><b>相对频率：</b>估计 f(B|A) = count(A,B)/count(A)。Stripes：`a → {b1:3, b2:12,...}`，易得；Pairs：每个 b_n 额外 emit (a,*)，确保所有 a 到同一 reducer（partitioner），确保 (a,*) 排在 (a,b_n) 前（定义 sort order），Reducer 跨 key-value 对保存状态先记总数再算比例。</p><p><b>权衡：</b>key-value 对数量（对象创建、排序 shuffle 时间）vs 每对大小（序列化开销）；本地聚合机会因算法而异；Combiner vs in-mapper combining（RAM vs 磁盘 vs 网络）。</p>"
        },
        {
          title: "规模下的调试",
          html: "<ul><li>小数据集能跑不代表能扩展：内存管理问题（缓冲与对象创建）、中间数据过多、输入记录损坏/混乱。</li><li>现实数据很脏，没有“一致的数据”；注意边界情况 corner cases。</li><li>隔离异常行为，缩小到本地复现。</li></ul>"
        }
      ]
    },
    {
      id: "ch12",
      num: "第 12 章",
      title: "MapReduce 信息检索与语言模型",
      intro: "倒排索引、布尔检索、VSM/TF-IDF、Heaps/Zipf、倒排索引 MapReduce、N-gram、平滑、IKN 与 Stupid Backoff。",
      sections: [
        {
          title: "信息检索基础与词袋模型",
          html: "<p><b>IR：</b>信息检索关注文本信息（文本/文档检索），也可是图像/视频/音乐；搜索对象是 collections（语料库 corpora），结果统称 documents（网页、PDF、PPT、段落等）。</p><p><b>IR 循环：</b>Source → Selection → Search → Query → Evaluation；查询形成、资源选择等。</p><p><b>搜索核心问题：</b>搜索者概念 vs 作者概念，经 Query Terms 与 Document Terms 表达——它们是否代表同一概念（“tragic love story” vs “fateful star-crossed romance”）→ 语言问题是根本困难。</p><p><b>抽象 IR 架构：</b>离线：文档获取（爬虫）→ 文档表示函数 → Index；在线：Query → 查询表示函数 → 与索引 Comparison → Hits。</p><p><b>Bag of Words 词袋模型：</b>把文档所有词作为索引项，按重要性赋权（最简单为出现/不出现）；忽略词序、结构、含义；简单但有效。假设：词项出现独立；文档相关性独立；“词”定义良好。多语言分词困难。</p><p><b>文本处理：</b>case folding 大小写折叠、tokenization 分词、stopword removal 停用词移除、stemming 词干提取；更深层语法语义词汇知识。</p>"
        },
        {
          title: "布尔检索与倒排索引",
          html: "<p><b>布尔检索：</b>查询为 AND/OR/NOT 布尔表达式，可任意嵌套；基于集合；查询把文档集分为 retrieved / not-retrieved；<b>纯布尔系统不定义结果排序</b>。</p><p><b>倒排索引 Inverted Index：</b>每个词项记录包含它的文档（postings list）；可含 docno、tf（词频）、df（文档频）、位置。</p><p><b>查询处理：</b>① 构建查询语法树；② 对每个子句查 postings；③ 遍历 postings 应用布尔操作。效率：postings 遍历线性（假设已排序）；<b>从最短 posting list 开始</b>。例：<code>(blue AND fish) OR ham</code>。</p><table><thead><tr><th>优点</th><th>缺点</th></tr></thead><tbody><tr><td>精确（知道合适策略时）</td><td>用户必须学布尔逻辑</td></tr><tr><td>对明确查找目标精确</td><td>布尔逻辑不足以刻画语言丰富性</td></tr><tr><td>实现快速高效</td><td>无法控制结果集大小（太多或没有）</td></tr><tr><td>—</td><td>所有结果“同样好”，不知道何时停止阅读</td></tr><tr><td>—</td><td>无法处理部分匹配（“不完全匹配”也可能有用）</td></tr></tbody></table>"
        },
        {
          title: "排序检索、VSM 与 TF-IDF",
          html: "<p><b>Ranked Retrieval：</b>按与信息需求相关的可能性对文档排序；估计 relevance(q,d_i)，按相关性排序展示；用户模型：每次展示一屏、最佳在前、可随时停止。</p><p><b>相关性 → 相似度：</b>假设查询词出现多的文档更相关；用 sim(q,d_i) 替代 relevance；计算向量表示相似度。</p><p><b>向量空间模型 VSM：</b>假设向量空间中“靠近”的文档谈论相同事物；以词项为维度，文档/查询表示为向量；按与查询的接近程度检索。</p><div class='formula'>cos(q,d) = (q·d)/(|q|·|d|) = Σ_i q_i d_i / (sqrt(Σ_i q_i²)·sqrt(Σ_i d_i²))</div><p><b>TF-IDF 词项加权：</b>局部权重 TF（词 i 在文档 j 中出现次数）+ 全局权重 IDF（词 i 在整个集合中的重要程度）。</p><div class='formula'>tf_ij = 词 i 在文档 j 中出现次数<br>idf_i = log(N / df_i)　（N 文档总数，df_i 含词 i 的文档数）<br>w_ij = tf_ij × log(N / df_i)</div><p>直觉：文档中出现多 → 权重高；很多文档中出现 → 权重低。</p><p><b>位置索引 Positional Index：</b>postings 中存词项位置；支持邻近/短语等更丰富查询；索引更大。</p>"
        },
        {
          title: "检索过程、规模规律与 MapReduce 适用性",
          html: "<p><b>检索流程：</b>查查询词 postings → 遍历各词 postings → 累加器保存部分查询-文档分数 → 选 top k 返回。</p><ul><li><b>Document-at-a-Time（DAAT）：</b>逐文档评估（对文档评所有查询词）。权衡：内存小（好）；须读所有 postings（坏，可 skipping）；更多磁盘 seek（坏，可 blocking）。用累加器（优先队列）维护 top k。</li><li><b>Query-at-a-Time（TAAT）：</b>逐查询词评估，通常从最稀有词开始（常按 tf 排序 postings）。权衡：可提前终止（好）；内存大（hash 累加器，坏，可过滤启发式）。</li></ul><table><thead><tr><th>问题</th><th>特点</th><th>MapReduce 适用性</th></tr></thead><tbody><tr><td>索引 Indexing</td><td>可扩放性关键；较快但不必实时；本质批处理；增量更新看需求；网页爬取本身是挑战</td><td><b>非常适合 MapReduce</b>（批处理）</td></tr><tr><td>检索 Retrieval</td><td>必须亚秒级响应；网页只需较少结果</td><td><b>不适合</b>：MR 批处理、优化吞吐非延迟、启动 mapper/reducer 开销大 → 单独基础设施</td></tr></tbody></table><p><b>规模规律：</b></p><div class='formula'>Heaps 定律：M = k·T^b　（M 词表大小，T 集合大小/文档数；k∈[30,100]，b∈[0.4,0.6]）<br>log-log 空间近似线性；词表增长无界（亚线性）<br>例：Reuters-RCV1 806,791 文档，k=44, b=0.49；前 1,000,020 词项预测 38,323，实际 38,365</div><div class='formula'>Zipf 定律：cf_i ∝ 1 / i（或 c·i^(−s)，s≈1）<br>第 i 个常见词项的集合频率与 i 成反比；Power Law 特例；log-log 线性<br>少数元素极频繁，多数元素极少出现</div><p><b>重要思想：</b>Partitioning（可扩放性）、Replication（冗余）、Caching（速度）、Routing（负载均衡）。</p><p><b>分区：</b>Term Partitioning（按词项划分，查询访问含查询词的分片）vs Document Partitioning（按文档划分，查询广播到各分片再合并）；实例 Katta（Distributed Lucene）。</p>"
        },
        {
          title: "MapReduce 构建倒排索引",
          html: "<p><b>基本流程：</b></p><ol><li>Map over all documents：输出 <code>term → (docno, tf)</code>（或 term → docno + 位置）。</li><li>Sort/Shuffle：按 term 分组 postings。</li><li>Reduce：收集并排序 postings（按 docno 或 tf），写 postings 到磁盘。</li></ol><p>MapReduce 完成分发、排序、聚合等繁重工作。</p><p><b>可扩放性瓶颈：</b>初始实现 term 为 key、postings 为 value；Reducer 必须缓存同一 key 的所有 postings 才能排序；postings 超过内存就失败。</p><p><b>改进：让框架排序：</b>使用复合 key（如 (term, docno)），利用框架按 key 排序；term frequency 隐式存储（同一 term 的 docno 重复次数）；Reducer 可直接写 postings 到磁盘，无需缓冲全部；需定制 partitioner（同一 term 到同一 reducer）与 sort order（term, docno, position）。</p><p><b>Postings 编码：</b>概念上存 docno 列表；实际存 <b>d-gap（文档号差值）</b>而非绝对 docno；可配合可变长编码压缩空间。</p>"
        },
        {
          title: "N-gram 语言模型",
          html: "<p><b>语言模型 LM：</b>给 token 序列分配概率；基于前面的词历史；<b>n-gram</b> = 连续 n 个 token 的序列。应用：语音识别、手写识别、预测文本输入、统计机器翻译（翻译模型+语言模型+解码器）。</p><ul><li>N=1 unigram：This, is, a, sentence（长度 s 的句子有 s 个）</li><li>N=2 bigram：This is, is a, a sentence（s−1 个）</li><li>N=3 trigram：This is a, is a sentence（s−2 个）</li></ul><div class='formula'>链式法则：P(w1,...,ws) = P(w1)·P(w2|w1)·…·P(ws|w1...w_{s-1})</div><p>直接计算不实用（无法跟踪所有可能历史）→ <b>马尔可夫假设</b>：限制历史为固定数量词（N−1）：</p><ul><li>Unigram：P(w_i)</li><li>Bigram：P(w_i | w_{i-1})</li><li>Trigram：P(w_i | w_{i-2}, w_{i-1})</li></ul><p><b>符号：</b>N 训练数据总词数（tokens）；V 词表大小（types）；C(w1,...,wk) 频率；P(...) 概率估计。</p><div class='formula'>MLE：P(w_i) = C(w_i)/N；P(w_i | w_{i-1}) = C(w_{i-1} w_i)/C(w_{i-1})</div><p>使用相对频率作估计，最大化数据似然 P(D|M)。</p><p><b>例（Bigram，带 &lt;s&gt; &lt;/s&gt;，不跨句边界）：</b>语料含 &lt;s&gt; I am Sam &lt;/s&gt;、&lt;s&gt; Sam I am &lt;/s&gt;、&lt;s&gt; I do not like green eggs and ham &lt;/s&gt;；P(I|&lt;s&gt;)=2/3，P(Sam|&lt;s&gt;)=1/3；P(am|I)=2/3，P(do|I)=1/3；P(&lt;/s&gt;|Sam)=1/2，P(Sam|am)=1/2；…</p><p><b>更多上下文：</b>更大 N → 更多上下文（词汇共现、局部句法关系）但模型更复杂、参数更多（10 万词表：unigram 10^5，bigram 10^10，trigram 10^15）；更严重的问题：数据稀疏。</p>"
        },
        {
          title: "数据稀疏与平滑",
          html: "<p><b>数据稀疏：</b>未见过 n-gram 概率为 0 → 整个句子概率 0（如 P(I like ham)=0）；N 越大越严重。</p><p><b>解决：</b>① 更大语料（受 Zipf 长尾限制）；② 给未见 n-gram 非零概率 → <b>平滑 Smoothing</b>。</p><p><b>平滑思想：</b>零对统计估计器有害；MLE 给很多零；无零分布更平滑；<b>Robin Hood 哲学</b>：从富（已见 n-gram）拿给穷（未见 n-gram）→ 也称 discounting；必须保证仍是有效概率分布（非负且和为 1）。</p><div class='formula'>Laplace 加一平滑：<br>Unigram：P(w_i) = (C(w_i)+1) / (N+V)<br>Bigram：P(w_i|w_{i-1}) = (C(w_{i-1}w_i)+1) / (C(w_{i-1})+V)</div><p>注意不要混淆两种 N（总 token 数 vs 历史出现次数/分母）。</p><p><b>其他方法：</b></p><ul><li><b>Interpolation 插值：</b>同时咨询所有阶模型计算插值概率估计。</li><li><b>Backoff 回退：</b>先查最高阶模型，无 counts 才回退低阶模型。</li><li><b>Interpolated Kneser-Ney（IKN）：</b>state-of-the-art；绝对折扣 saving probability mass 给低阶；低阶用 novel 形式（统计 unique single word contexts 而非出现次数）；插值组合成真正概率模型。</li></ul>"
        },
        {
          title: "MapReduce 训练 IKN 与 Stupid Backoff",
          html: "<p><b>IKN 训练（5 个 MapReduce 作业，昂贵）：</b></p><ol><li>Step 0：统计词频 [MR]</li><li>Step 0.5：分配词 ID（词表生成，更频繁 → 更小 ID）</li><li>Step 1：计算 n-gram counts [MR]</li><li>Step 2：计算低阶 context counts [MR]</li><li>Step 3：计算未平滑概率与插值权重 [MR]</li><li>Step 4：计算插值概率 [MR]</li></ol><p>IKN 模型很大（插值权重依赖上下文），训练昂贵。</p><p><b>Stupid Backoff（SB）简化：</b>不追求真正概率分布；不对高阶折扣；单一回退权重（与上下文无关）α。</p><div class='formula'>S(w_n | w_1...w_{n-1}) = C(w_1...w_n)/C(w_1...w_{n-1})　若 count &gt; 0<br>否则 = α · S(w_n | w_2...w_{n-1})　（α ≈ 0.4）</div><p>递归回退：trigram 缺失 → α×bigram + α²×unigram。</p><p><b>SB 训练步骤：</b>Step 0 统计词频 [MR]；Step 0.5 分配词 ID（高频→小 ID）；Step 1 计算 n-gram counts [MR]；Step 2 生成 LM scores [MR]。Step 2 按前两个词分区（计算 S('a b c') 时可用 C('a b') 作分母；运行时按最后两个词查找/回退），所有 unigram counts 复制到所有分区；训练好的 LM 由写到磁盘的分区组成。值得注意：巧妙的 partitioning 是高效训练与运行时使用的关键。</p><p><b>对比：</b></p><ul><li><b>Perplexity 不能用于 SB</b>，因为 SB 不是真正概率分布（分数总和不为 1）；IKN 可计算 perplexity。</li><li>机器翻译用 <b>BLEU</b> 评价；大规模下 SB 超过 IKN。</li><li>TB 规模下效率很重要；更可扩展（速度和内存）的技术即使更“笨”也能胜过 state-of-the-art。</li></ul><p><b>Take away：</b>MapReduce 让算法容易扩展到 web 规模；TB 规模效率极重要；“The dumb shall inherit the cluster.”</p>"
        }
      ]
    },
    {
      id: "cheat",
      num: "附录",
      title: "高频易混点与公式速查",
      intro: "考前冲刺：对比表、公式、易错点一页速览。",
      sections: [
        {
          title: "结构模型 vs 访存模型",
          html: "<table><thead><tr><th>项</th><th>侧重点</th><th>典型</th></tr></thead><tbody><tr><td>结构模型</td><td>处理器/存储器/网络如何组成系统</td><td>SIMD、PVP、SMP、MPP、DSM、COW</td></tr><tr><td>访存模型</td><td>处理器访问存储器的时间/地址空间特征</td><td>UMA、NUMA、COMA、CC-NUMA、NORMA</td></tr></tbody></table><ul><li>SMP ↔ UMA；DSM ↔ NUMA/COMA/CC-NUMA；MPP/COW ↔ NORMA。</li><li>COMA 无传统主存层次、全部 Cache 构成全局地址空间、数据动态迁移；CC-NUMA 保留主存分布、基于目录维护 Cache 一致性、对程序员透明。</li></ul>"
        },
        {
          title: "四模型与三定律",
          html: "<table><thead><tr><th>模型</th><th>同步</th><th>通信</th><th>关键参数</th><th>特点</th></tr></thead><tbody><tr><td>PRAM</td><td>每步隐式</td><td>共享存储（无限、单位访问）</td><td>p</td><td>SIMD；EREW/CREW/CRCW；CRCW 最强，EREW 模拟 log p 倍</td></tr><tr><td>APRAM</td><td>显式路障，分相</td><td>全局读写共享存储</td><td>p</td><td>无全局时钟、异步；MIMD-SM</td></tr><tr><td>BSP</td><td>超级步末全局同步</td><td>选路器点到点</td><td>p, L, g</td><td>计算/通信分离；粗粒度同步；L=同步障时间</td></tr><tr><td>LogP</td><td>无全局同步</td><td>点到点消息</td><td>L, o, g, P</td><td>L=网络延迟、o=收发开销、g=间隔=1/带宽</td></tr></tbody></table><table><thead><tr><th>定律</th><th>固定</th><th>公式</th></tr></thead><tbody><tr><td>Amdahl</td><td>问题规模 W</td><td>S = 1/(f + (1−f)/p)，上界 1/f；含开销 S = 1/(f+(1−f)/p+W_o/W)</td></tr><tr><td>Gustafson</td><td>执行时间</td><td>S = f + p(1−f) = p − f(p−1)</td></tr><tr><td>Sun-Ni</td><td>存储容量受限</td><td>S = [f+(1−f)G(p)] / [f+(1−f)G(p)/p]；G=1→Amdahl，G=p→Gustafson</td></tr></tbody></table>"
        },
        {
          title: "OpenMP / CUDA / MPI 速查",
          html: "<div class='formula'>OpenMP 常用：parallel for、reduction(+:sum)、schedule(static/dynamic/guided,chunk)、barrier、master、single、critical、atomic、ordered、sections/section、task</div><ul><li>OpenMP 子句：shared、private（不初始化）、firstprivate（外部值初始化）、lastprivate（最后迭代值写回）、reduction、num_threads。</li><li>task 必须在 parallel 内；sections 末尾隐式同步；single 有隐式同步；master 无隐式同步。</li></ul><div class='formula'>CUDA 启动：kernel&lt;&lt;&lt;grid, block&gt;&gt;&gt;(args)<br>全局索引：threadIdx.x + blockDim.x * blockIdx.x<br>流程：malloc/cudaMalloc → cudaMemcpy H2D → kernel → cudaMemcpy D2H → cudaFree</div><ul><li>__global__（Host 调、Device 跑、返回 void）；__device__（GPU 调）；__shared__（同块共享、块生命周期）；__constant__（线程只读、Host 写、缓存）；无限定局部变量标量多在寄存器。</li><li>Warp 32 线程同指令；分支分歧串行化；共享内存 bank conflict；global memory 合并访问；循环展开增加 ILP；occupancy 隐藏延迟。</li></ul><div class='formula'>MPI：MPI_Init → MPI_Comm_rank/size → MPI_Send/Recv / MPI_Bcast / MPI_Reduce → MPI_Finalize<br>mpicc -o hello hello.c ； mpirun -np 4 hello</div><ul><li>MPI_Send(buf,count,datatype,dest,tag,comm)；MPI_Recv(buf,count,datatype,source,tag,comm,&status)；rank 0..p−1；MPI_COMM_WORLD = 进程组 + 上下文。</li></ul>"
        },
        {
          title: "MapReduce / IR / LM 速查",
          html: "<div class='formula'>map(k,v) → &lt;k',v'&gt;*；reduce(k',v') → &lt;k',v'&gt;*<br>partition：hash(k') mod R；combine：可选，运行 0/1/多次，不能改变正确性<br>词频：tf_ij；idf_i = log(N/df_i)；TF-IDF = tf_ij × log(N/df_i)<br>cos(q,d) = (q·d)/(|q||d|)</div><ul><li>GFS/HDFS：chunk 64MB、3+ 副本、单 master/NameNode、无数据缓存、移动计算到数据；NameNode 管命名空间/元数据，数据不经 NameNode；DataNode 存块。</li><li>MapReduce 适合索引（批处理），不适合在线检索（需亚秒响应）。</li><li>Heaps：M=kT^b（词表增长）；Zipf：cf_i∝1/i（词频分布）；多数元素极罕见，少数极频繁。</li><li>SB：命中用 C(w1..wn)/C(w1..w_{n-1})，否则 α×低阶分数，α≈0.4；非真正概率分布，不能算 perplexity；用 BLEU 评价；IKN 5 个 MR 作业，使用绝对折扣 + unique context + 插值。</li></ul>"
        },
        {
          title: "30 条易错点",
          html: "<ol><li>SIMD 不属于 MIMD；PVP/SMP/MPP/DSM/COW 属 MIMD。</li><li>COW 有本地磁盘、完整 OS；MPP 无本地磁盘、微核、专用网络接存储总线。</li><li>COMA ≠ CC-NUMA；COMA 全部 Cache 组成全局空间、数据动态迁移。</li><li>对剖宽度是最少移去边数；对剖带宽是信息位/字节每秒。</li><li>PRAM-CRCW 最强；EREW 模拟 CREW/CRCW 有 log p 倍代价。</li><li>BSP 的 L 是同步障时间；LogP 的 L 是网络延迟。</li><li>Amdahl 固定问题规模，Gustafson 固定执行时间，Sun-Ni 存储受限；f 定义不同。</li><li>成本最优：c(n)=t(n)p(n)=W(n)，不是简单比较 p。</li><li>存在超线性加速；经验范围 p/log p ≤ S ≤ p。</li><li>等效率函数增长越慢可扩放性越好。</li><li>PSRS：p 段 × 每段 p 样本 = p² 样本，选 p−1 主元。</li><li>KMP 主串指针 i 不回溯，回溯模式指针 j；next[1]=0。</li><li>Floyd-Warshall 借用 (min,+) 矩阵乘法，反复平方，O(log² n)、n³ 处理器。</li><li>PCAM 前两阶段机器无关，后两阶段机器相关；映射 NP 完全。</li><li>简单分块矩阵乘法存储开销约 √p 倍串行；Cannon 初始对准；Fox 广播 A、移动 B；Systolic 用 m×k 单元；DNS n³ 处理器 O(log n)。</li><li>进程是资源分配单位，线程是调度单位；线程共享地址空间但有独立栈。</li><li>private 不初始化；firstprivate 用外部值初始化；lastprivate 写回最后迭代值。</li><li>OpenMP task 必须在 parallel 内；sections/single 末尾有隐式同步，master 无。</li><li>CUDA __global__ 必须返回 void；__shared__ 同块可见；__constant__ 线程只读 Host 可写；__device__ 全局内存不缓存。</li><li>Warp 大小 32（CC 1.x half-warp 16）；同 warp 同指令，分支分歧串行化。</li><li>CUDA 合并访问要求相邻线程访问相邻对齐地址；共享内存关注 bank conflict。</li><li>UDP 不可靠，TCP 可靠但连接中断无法区分网络/进程故障；TCP 无消息边界。</li><li>RPC 不支持引用传递；in/out 参数都在请求/应答传送；本地调用恰好一次。</li><li>MPI 是标准/规范不是语言；MPI_Init 第一条（除 Initialized）、MPI_Finalize 最后一条；rank 从 0 开始。</li><li>MapReduce 相同 key 到同一 reducer；combiner 可选 0/1/多次不能改变正确性；map/reduce 间有路障。</li><li>MapReduce 适合索引（批处理），不适合在线检索（需亚秒延迟）。</li><li>TF-IDF = tf × log(N/df)；Heaps 描述词表增长，Zipf 描述词频分布。</li><li>Stupid Backoff 不是真正概率分布，不能算 perplexity；用 BLEU 等下游指标。</li><li>IKN 用绝对折扣 + unique context + 插值；SB 无折扣、单 α、更可扩展。</li><li>互连指标：节点度、直径、对剖宽度/带宽、对称性；不要混淆对剖宽度与带宽。</li></ol>"
        }
      ]
    }
  ]
};
