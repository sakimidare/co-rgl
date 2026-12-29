# A.1 数字逻辑基础

布尔代数是数字系统分析与设计的理论基础，数字电路是数字系统实现的物质基础。布尔代数中的基本运算是逻辑运算，实现逻辑运算最基本的数字电路是逻辑门。

本节将介绍数字信号的表示、逻辑门电路的组成、布尔代数，以及逻辑关系的表示及化简，为后续的数字逻辑电路设计奠定基础。

## A.1.1 数字信号的表示

自然界中的大多数物理量都是模拟量，模拟量是在一定范围内任意取值、随时间连续变化的数值，如温度、气压等。在模拟量运算时，容易受到电源电压、电路负载、自然环境等因素的影响，运算精度有限。而数字量则可以有效地避免这些问题。

数字量是幅度只有有限取值、随时间离散变化的数值，如人的心跳次数。通过对模拟量进行采样、量化、编码等处理，即可获得相应的数字量。数字量的计算过程类似算盘，采用按位及跳动式计算方式，运算精度很高。

因此，现代计算机都是由数字系统构成的。

### 1. 数字信号的表示

数字系统是一种二值系统，逻辑数只有真、假两种取值，用数字 0 和 1 来表示，故数字信号又称为逻辑信号。其原因是物理电路很容易表示 1/0，如开关的通/断。

#### 1）数字信号的表示

表示数字信号时，先将模拟量信号值集的 2 个子集映射（又称量化）为高态、低态两种状态；再将这两种状态表示（又称编码）为数字值 0 和 1。

高态及低态分别用一定范围内的电压来表示，如 3.15～5V 为高态，0～1.35V 为低态，这个电压范围称为阈值范围。高态与低态之间的电压范围称为未定义状态。

<!-- page 282 of 335 -->

用数字值表示高态及低态的方式有正逻辑、负逻辑两种，正逻辑用 0 表示低态、1 表示高态；负逻辑用 0 表示高态、1 表示低态。在实际应用中，电路自行决定采用哪种方式表示，标明表示方式即可。

#### 2）阈值范围的确定

在电路中，元器件的输出端电压传输到其他元器件的输入端时，输出端电压受元器件本身负载的影响，高态电压会比电源电压 $V_{\mathrm{CC}}$ 略低，低态电压会比地线 GND 略高；输入端的电压受传输线路负载、环境噪声的影响，高态电压会有所下降，低态电压会上升或下降。

阈值范围的确定应该保证输入端能够识别出信号是逻辑 0 还是逻辑 1。在 CMOS 逻辑电路中，高态、低态的阈值范围如图 A.1 所示。其中，电源电压 $V_{\mathrm{CC}} = (5 \pm 10\%) \mathrm{~V}$，高态输出的最小电压 $V_{\mathrm{OHmin}} = V_{\mathrm{CC}} - 0.1\mathrm{~V}$，低态输出的最大电压 $V_{\mathrm{OLmax}} = \mathrm{GND} + 0.1\mathrm{~V}$，高态输入的最小电压 $V_{\mathrm{IHmin}} = V_{\mathrm{CC}}\times 0.7$，低态输入的最大电压 $V_{\mathrm{ILmax}} = V_{\mathrm{CC}} \times 0.3$。

在实际应用中，当输入端无法识别出输出端的逻辑值时，需要在传输路径中增加部件（如缓冲器）来增强信号。

![图A.1 高态及低态的阈值范围](../images/ch07/p282_b08.png)

<p class="fig-caption">图A.1 高态及低态的阈值范围</p>

### 2. 数字量的表示

数学上的数通常由多个数位组成，每个数位的取值范围决定了不同数位之间进位的规则，又称数制或进位计数制。例如，数位取值仅为 0、1 时称为二进制，数位的低位≥2 时向高位进位；数位取值为 0～9 时称为十进制，数位的低位≥10 时向高位进位。

数字量用二进制数表示，以便于用硬件描述。其他进制的数可以转换为二进制数，如十进制数 5 的二进制数为 101，十进制数 12 的二进制数为 1100。

数字量有多种二进制编码方法，以便于运算的硬件实现，如无符号编码、原码、补码、移码等。二进制数的编码方法可以参考 2.1.2 节。

## A.1.2 逻辑门的电路

数字电路是处理二进制信息的硬件，由于每位信息只有 0 和 1，因此，最基本的运算为二值运算，称为逻辑运算，实现基本逻辑运算的电路称为逻辑门。

### 1. 基本逻辑门

逻辑运算是实现特定功能的函数，输入、输出均可能有多个，输入、输出的取值范围只有 0 或 1。其中，表示输入值、输出值的符号（字母/字符串）称为逻辑变量，如 $X$、$Y_1$；表示固定输入值的 0 或 1 称为逻辑常量。

逻辑运算的功能通常用真值表或逻辑函数来表示。真值表是一张一维表，列包含所有的输入、输出信号（左侧为输入、右侧为输出），行包含输入信号的所有取值组合，以及相应的输出信号值。逻辑函数是一个函数表达式，由逻辑变量及逻辑运算符组成，如 $F = X + Y$，其中 $X$、$Y$ 为输入变量，$F$ 为输出变量，“+”为逻辑运算符，逻辑函数又称为逻辑表达式。

<!-- page 283 of 335 -->

基本逻辑运算有与、或、非 3 种类型，对应的电路称为与门、或门、非门，统称为逻辑门。为了便于描述，逻辑门通常用图形符号表示。

（1）与门。其功能是当且仅当所有输入为 1 时，输出才为 1。与门的真值表及图形符号如图 A.2(a)所示，逻辑函数为 $F = X\cdot Y$，其中“$\cdot$”为与运算符；在图形符号中，上面的是美国标准，下面的是中国标准。可见，逻辑与实现了逻辑乘法功能。

（2）或门。其功能是只要有一个输入为 1 时，输出就为 1。或门的真值表及图形符号如图 A.2(b)所示，逻辑函数为 $F = X + Y$，其中“+”为或运算符。可见，逻辑或实现了逻辑加法功能。

（3）非门。其功能是输出为输入的相反值。非门只有一个输入，真值表及图形符号如图 A.2(c)所示，逻辑函数为 $F = \overline{X}$，其中上横线“￣”为非运算符。可见，逻辑非实现了取反功能。由于输入信号 $X$ 的值仅为 0 或 1，故有 $\overline{\overline{X}} = X$。

![图 A.2 基本逻辑门的真值表及图形符号](../images/ch07/p283_m07.png)

<p class="fig-caption">图 A.2 基本逻辑门的真值表及图形符号</p>

与门、或门的输入信号可以超过 2 个，真值表、逻辑函数、图形符号相应地增加输入信号即可。有时为了方便，在不引起歧义的情况下会省略与运算符“$\cdot$”。

在基本逻辑运算的基础上，通过运算组合，可以定义与非、或非、异或、同或 4 种复合逻辑运算。

（4）与非门。其功能是只要有一个输入为 1，输出就为 0。与非门的真值表及图形符号如图 A.3(a)所示，逻辑函数为 $F = \overline{X\cdot Y}$。

（5）或非门。其功能是当且仅当所有输入为 0 时，输出才为 1。或非门的真值表及图形符号如图 A.3(b)所示，逻辑函数为 $F = \overline{X + Y}$。

（6）异或门。其功能是仅当两个输入不同时，输出才为 1。异或门的真值表及图形符号如图 A.3(c)所示，逻辑函数为 $F = X \oplus Y$，其中“$\oplus$”为异或运算符。

（7）同或门。其功能是仅当两个输入相同时，输出才为 1。同或门的真值表及图形符号如图 A.3(d)所示，逻辑函数为 $F = X \odot Y$，其中“$\odot$”为同或运算符。

![图 A.3 复合逻辑门的真值表及图形符号](../images/ch07/p283_m20.png)

<p class="fig-caption">图 A.3 复合逻辑门的真值表及图形符号</p>

在现代集成电路技术中，实现与非门及或非门的 CMOS 结构比实现与门及或门更简单、延迟更小，因而被纳入基本逻辑运算中。

<!-- page 284 of 335 -->

### 2. MOS 晶体管

数字逻辑电路的实现方法有很多种。早期为基于电子管的逻辑电路，后来为基于晶体管的逻辑电路，再后来发展为集成电路。在集成电路中，作为基本元件的半导体晶体管有双极型、MOS 型（Metal-Oxide-Semiconductor field effect transistor）两种。

MOS 晶体管通过载流子导电，具有电阻高、噪声小、功耗低、易集成、温度稳定性好等特点，是目前主流的半导体元件。

根据可控电阻端的半导体材料（P-Si 或 N-Si）不同，MOS 晶体管又分为 N 沟道晶体管（NMOS 管）、P 沟道晶体管（PMOS 管）两种类型。

NMOS 与 PMOS 的结构及图形符号如图 A.4 所示。MOS 晶体管有 4 个电极：源极 S、漏极 D、栅极 G 和衬底 B，栅极与衬底之间为金属氧化层，源极与衬底通常连在一起。

![图 A.4 MOS 晶体管的结构及图形符号](../images/ch07/p284_m07.png)

<p class="fig-caption">图 A.4 MOS 晶体管的结构及图形符号</p>

NMOS 管的漏极 D 与源极 S 之间通常加正电压，故电流从源极 S 流出（图形符号中的箭头已标明）。当栅极电压 $V_{\mathrm{GS}} >$ 阈值电压 $V_{\mathrm{T}}$ 时，漏区 $\mathrm{N}^{+}$ 与源区 $\mathrm{N}^{+}$ 之间形成导电沟道，漏极电压 $V_{\mathrm{DS}}$ 控制源区的电子沿着导电沟道进入漏区，形成 D→S 的电流 $I_{\mathrm{D}}$（电阻值记为 $R_{\mathrm{DS}}$）。改变 $V_{\mathrm{GS}}$ 的值，可以控制导电沟道的导电能力，使电流 $I_{\mathrm{D}}$ 发生改变。

NMOS 管的输出特性如图 A.5 所示：①当 $V_{\mathrm{GS}} < V_{\mathrm{T}}$ 时，$R_{\mathrm{DS}}$ 很大，导致 $I_{\mathrm{D}} = 0$；②当 $V_{\mathrm{GS}} \geqslant V_{\mathrm{T}}$ 时，$R_{\mathrm{DS}}$ 逐步减小，$I_{\mathrm{D}} > 0$ 且逐步增大；③当 $V_{\mathrm{GS}} \geqslant V_{\mathrm{T}}$ 且不变，增大 $V_{\mathrm{DS}}$ 时，$I_{\mathrm{D}}$ 不变。

通常，$V_{\mathrm{T}}$ 为 $I_{\mathrm{D}} = 10\mathrm{~\mu A}$ 时的电压，MOS 管在 $I_{\mathrm{D}} < 10\mathrm{~\mu A}$ 时，称为截止状态；在 $I_{\mathrm{D}} \geqslant 10\mathrm{~\mu A}$ 时，称为导通状态；当 $I_{\mathrm{D}}$ 不随 $V_{\mathrm{DS}}$ 改变时，称为饱和状态。

PMOS 的漏极 D 与源极 S 之间通常加负电压，故电流从源极 S 流入（图形符号中的箭头已标明）。PMOS 的工作原理类似 NMOS。PMOS 的特性是：当 $V_{\mathrm{GS}} < -V_{\mathrm{T}}$ 时，PMOS 管处于导通状态，当 $V_{\mathrm{GS}} \geqslant -V_{\mathrm{T}}$ 时，PMOS 管处于截止状态。

可见，MOS 管既可以当开关使用，又可以当电阻使用。

### 3. 逻辑门电路

逻辑门通常由 CMOS 管组成。CMOS 晶体管是以互补形式连接的一对 NMOS 管和 PMOS 管，栅极、漏极分别互连，分别用作输入端、输出端，PMOS 源极接电源 $V_{\mathrm{DD}}$，NMOS 源极接地，如图 A.6 所示。

![图 A.6 CMOS 管](../images/ch07/p284_b19.png)

<p class="fig-caption">图 A.6 CMOS 管</p>

![图 A.5 NMOS 管的输出特性](../images/ch07/p284_b22.png)

<p class="fig-caption">图 A.5 NMOS 管的输出特性</p>

<!-- page 285 of 335 -->

由图 A.6 可知，当 $V_{\mathrm{IN}}$ 为低电平时，Q1 截止、Q2 导通，$V_{\mathrm{OUT}}$ 为高电平；当 $V_{\mathrm{IN}}$ 为高电平时，Q1 导通、Q2 截止，$V_{\mathrm{OUT}}$ 为低电平。因此，CMOS 管又称为反相器。

#### （1）非门的实现

非门使用一对 CMOS 管即可实现，如图 A.6 所示，非门是最简单的 CMOS 电路。

CMOS 电路中的 NMOS、PMOS 串联连接，它们又共用栅极，导致两个 MOS 管处于互斥状态，自然就实现了逻辑非的功能。

#### （2）与非门的实现

与非门的逻辑函数为 $F = \overline{X\cdot Y}$，使用两对 CMOS 管即可实现，PMOS 并联连接、NMOS 串联连接，如图 A.7(a)所示。

![图 A.7 与非门的实现](../images/ch07/p285_m08.png)

<p class="fig-caption">图 A.7 与非门的实现</p>

由图 A.7 可知，当 X 为低电平时，Q1 截止，F 因 Q2 导通而为高电平；当 X 为高电平时，Q1 导通、Q2 截止，F 的电平取决于 Q3 及 Q4，若 Y 为低电平，则 F 因 Q4 导通、Q3 截止而为高电平，否则 F 为低电平。即当 X 和 Y 均为高电平时，F 为低电平，否则 F 为高电平，如图 A.7(b)所示。

在实现 3 输入的与非门时，增加一对 CMOS 管，按照同样的方法连接即可。负载会影响输出电压，受最小输出电压的限制，输入端的个数通常≤8。

#### （3）或非门的实现

或非门的逻辑函数为 $F = \overline{X + Y}$，也需要使用两对 CMOS 管实现，PMOS 串联连接、NMOS 并联连接，如图 A.8 所示。

![图 A.8 或非门的实现](../images/ch07/p285_b17.png)

<p class="fig-caption">图 A.8 或非门的实现</p>

由图 A.8 可知，当 X 和 Y 中有高电平时，Q2 和 Q4 至少会有一个截止，F 的电平取决于 Q1 和 Q3，若 X 和 Y 均为高电平，则 F 为低电平，否则 F 为高电平；当 X 和 Y 均为低电平时，Q1 和 Q3 均截止，F 因 Q2 或 Q4 导通而为高电平。即当 X 和 Y 均为高电平时 F 为低电平，否则 F 为高电平。

#### （4）与门的实现

与门的逻辑函数为 $F = X \cdot Y$，需要使用 3 对 CMOS 管实现，即在图 A.7(a)与非门的基础上，再增加一个非门来实现，原理为 $F' = \overline{X\cdot Y}$，$F = \overline{F'} = X\cdot Y$。

或门、异或门、同或门都可以采用类似的方法实现。下面将讨论常用的缓冲器、三态门的实现。

<!-- page 286 of 335 -->

#### （5）缓冲器的实现

数字信号两种状态的电压都有约定的阈值范围，当输入端无法识别出其他部件输出端的逻辑值时，需要在中途增加部件来增强信号。

缓冲器的功能是增强数字信号，输出端 F 的逻辑值与输入端 X 相同。

![图 A.9 缓冲器的实现](../images/ch07/p286_b05.png)

<p class="fig-caption">图 A.9 缓冲器的实现</p>

在缓冲器实现时，可以利用 $\overline{\overline{X}} = X$ 的特性，使用 2 个非门串联即可，如图 A.9 所示。Q1 及 Q2 总有一个导通，使得 Q3 及 Q4 总有一个导通，进而 F 的电压要么接近于 $V_{\mathrm{DD}}$，要么接近于 GND，X 的信号得到了增强。

#### （6）三态门的实现

三态门的功能是允许/禁止数字信号的传输，即输出端具有高电平、低电平、高阻抗 3 种状态。高阻抗状态就是 MOS 管处于截止状态。三态门常用作数字开关。

三态门需要使用两对 CMOS 管实现，PMOS 串联连接、NMOS 串联连接，如图 A.10(a)所示。

![图 A.10 三态门的实现](../images/ch07/p286_m12.png)

<p class="fig-caption">图 A.10 三态门的实现</p>

由图 A.10(a)可知，当 G 为低电平时，Q1 及 Q4 均导通，若 X 为低电平则 Q2 导通、Q3 截止，F 为高电平（与 X 相同），否则 F 为低电平（与 X 相同）；当 G 为高电平时，Q1 及 Q4 均截止，F 为高阻状态（与 X 的电平无关）。即当 G 为低电平时，$F = X$（称为三态门导通），否则 F 为高阻态，如图 A.10(b)所示，图形符号如图 A.10(c)所示。

三态门也可以在 G 为高电平时导通，其实现方法是，Q1 的栅极连接 G，Q4 的栅极连接 $\overline{G}$，相应地，A.10(c)的 G 端没有非门符号。三态门也可以在导通时 $F = \overline{X}$，其实现方法是删除图 A.10(a)中 X 所连的非门，相应地，A.10(c)的 F 端有非门符号。

## A.1.3 布尔代数

布尔代数是数字系统分析与设计的基础理论工具，是英国数学家乔治·布尔在 1854 年发明的一种二值代数系统，故称为二值代数或布尔代数。他给出了用符号语言进行推理的基本规则，指出这些符号只需要有两个值：真、假。

美国科学家香农在 1938 年提出了利用布尔代数分析并描述继电器电路的特性，用 0 和 1 来表示继电器的接触状态（打开或闭合），此举奠定了数字电路的理论基础。

在布尔代数中，通常用字母或字符串来表示值可变的逻辑信号，称为逻辑变量，逻辑变量的值只有 0 和 1；值固定的逻辑信号（0 或 1）称为逻辑常量。逻辑值的表示均采用正逻辑方法，即逻辑 0 表示假、逻辑 1 表示真。

<!-- page 287 of 335 -->

在布尔代数中，定义了与、或、非 3 种基本逻辑运算，不同运算的优先级次序为非＞与＞或。在逻辑表达式中，括号的优先级高于逻辑运算。

### 1. 公理系统

数学系统的公理是假定其值为真的基本定义最小集，由此可以推导出系统的其他信息。

布尔代数的公理表明了逻辑变量的取值范围、非运算的结果、常量运算的结果，有如下 5 个公理：

公理 1：若 $X \neq 1$，则 $X = 0$；若 $X \neq 0$，则 $X = 1$。

公理 2：若 $X = 0$，则 $\overline{X} = 1$；若 $X = 1$，则 $\overline{X} = 0$。

公理 3：$0 + 0 = 0$；$0 \cdot 0 = 0$。

公理 4：$1 + 1 = 1$；$1 \cdot 1 = 1$。

公理 5：$0 + 1 = 1 + 0 = 1$；$0 \cdot 1 = 1 \cdot 0 = 0$。

### 2. 基本定理

基本定理是根据公理系统推导出来的正确命题，常用于简化分析与设计。基本定理可以用真值表或其他定理来证明。除了非运算外，公理和定理都是成对出现的。

#### 1）单变量定理

单变量定理有如下 5 个，通过公理即可证明。

- 还原律：（T1）$\overline{\overline{X}} = X$
- 控制律：（T2）$X + 1 = 1$，（T2D）$X \cdot 0 = 0$
- 自等律：（T3）$X + 0 = X$，（T3D）$X \cdot 1 = X$
- 同一律：（T4）$X + X = X$，（T4D）$X \cdot X = X$
- 互补律：（T5）$X + \overline{X} = 1$，（T5D）$X \cdot \overline{X} = 0$

#### 2）两变量及三变量定理

两变量及三变量定理有如下 6 个，通过真值表或其他定理可以证明。

- 交换律：（T6）$X + Y = Y + X$，（T6D）$X \cdot Y = Y \cdot X$
- 结合律：（T7）$(X + Y) + Z = X + (Y + Z)$，（T7D）$(X \cdot Y) \cdot Z = X \cdot (Y \cdot Z)$
- 分配律：（T8）$X \cdot (Y + Z) = X \cdot Y + X \cdot Z$，（T8D）$X + Y \cdot Z = (X + Y) \cdot (X + Z)$
- 吸收律：（T9）$X + X \cdot Y = X$，（T9D）$X \cdot (X + Y) = X$
- 组合律：（T10）$X \cdot Y + X \cdot \overline{Y} = X$，（T10D）$(X + Y) \cdot (X + \overline{Y}) = X$
- 反演律：（T11）$\overline{X + Y} = \overline{X} \cdot \overline{Y}$，（T11D）$\overline{X \cdot Y} = \overline{X} + \overline{Y}$

定理 T6 及 T7 与算术运算中的交换律及结合律相同，即与运算、或运算的结果和参与运算的变量次序无关。通过或门、与门的真值表即可证明。

定理 T8 能够实现“或-与”与“与-或”的运算转换。可以通过真值表法或归纳法来证明。例如，在归纳法中，当 $X = 0$ 时，$0 \cdot (Y + Z) = 0 \cdot Y + 0 \cdot Z$，$0 + Y \cdot Z = (0 + Y) \cdot (0 + Z)$；当 $X = 1$ 时，$1 \cdot (Y + Z) = 1 \cdot Y + 1 \cdot Z$，$1 + Y \cdot Z = (1 + Y) \cdot (1 + Z)$。

定理 T9 及 T10 能够消除冗余的变量及运算项。可以利用其他定理来证明。例如，利用分配律等，有 $X + X \cdot Y = X \cdot 1 + X \cdot Y = X \cdot (1 + Y) = X$，$X \cdot Y + X \cdot \overline{Y} = X \cdot (Y + \overline{Y}) = X$。

<!-- page 288 of 335 -->

定理 T11 能够实现“或-非”与“非-与”、“与-非”与“非-或”的运算转换。可以通过真值表法来证明。

### 3. 基本规则

逻辑代数的基本规则有代换规则（又称代入规则）、对偶规则、反演规则 3 种。

#### 1）代换规则

代换规则是指在任何包含变量 $X$ 的逻辑等式中，用逻辑表达式替换所有的变量 $X$ 时，逻辑等式依然成立。其原因是表达式的值与变量相同（0/1）。

**例 A.1** 证明反演律的推论等式 $\overline{X + Y + Z} = \overline{X}\cdot \overline{Y}\cdot \overline{Z}$ 成立。

**证：** 反演律为 $\overline{X + P} = \overline{X}\cdot \overline{P}$，用表达式 $Y + Z$ 替换等式变量 $P$，根据反演律，左边有 $\overline{X + (Y + Z)} = \overline{X} \cdot \overline{Y + Z} = \overline{X} \cdot (\overline{Y} \cdot \overline{Z}) = \overline{X} \cdot \overline{Y} \cdot \overline{Z}$，右边有 $\overline{X} \cdot \overline{Y + Z} = \overline{X} \cdot \overline{Y} \cdot \overline{Z}$，证毕。

推而广之，可得到摩根定律：$\overline{X_{1}+\cdots+X_{n}}=\overline{X_{1}}\cdot\cdots\cdot\overline{X_{n}}$，及 $\overline{X_{1}\cdot\cdots\cdot X_{n}}=\overline{X_{1}}+\cdots+\overline{X_{n}}$。

使用代换规则时需注意：等式两边的同一个变量必须全部替换；变量之间的运算次序必须保证不变，必要时要加括号。

代换规则可以将复杂问题模块化，常用于简化数字系统的分析与设计。

#### 2）对偶规则

对偶规则是指对任何逻辑函数 $F$，若将其中的常量 0 和 1 互换、运算符 $+$ 与 $\cdot$ 互换，并保持原函数中变量之间的运算顺序不变，则可得到原函数的对偶函数 $F^{*}$；若两个函数相等，则它们的对偶函数也相等。

回顾上述公理和定理可以发现，它们都是成对出现的，即当逻辑函数相等时，其对应的对偶函数也相等。

**例 A.2** 证明反演律的推论等式 $\overline{X\cdot Y\cdot Z} = \overline{X} +\overline{Y} +\overline{Z}$ 成立。

**证：** 根据例 A.1 中反演律的推论有 $\overline{X + Y + Z} = \overline{X}\cdot\overline{Y}\cdot\overline{Z}$，函数 $F = \overline{X\cdot Y\cdot Z}$ 的对偶函数 $F^{*} = \overline{X + Y + Z} = \overline{X}\cdot\overline{Y}\cdot\overline{Z}$；函数 $G = \overline{X} +\overline{Y} +\overline{Z}$ 的对偶函数 $G^{*} = \overline{X}\cdot \overline{Y}\cdot \overline{Z}$，$F^{*} = G^{*}$，根据对偶规则，可得到 $\overline{X\cdot Y\cdot Z} = \overline{X} +\overline{Y} +\overline{Z}$，证毕。

使用对偶规则时需注意：必须对所有的逻辑常量、运算符进行变换；必须保证原函数中变量之间的运算顺序不变，必要时要加括号。

对偶规则可以转换问题的内在关系，常用于逻辑函数的化简、等价性的验证。

#### 3）反演规则

反演规则是指对任何逻辑函数 $F$，将其中的常量 0 和 1 互换、运算符 $+$ 与 $\cdot$ 互换、逻辑变量（如 $X_i$）与反变量（如 $\overline{X_i}$）互换，并保持原函数中变量之间的运算顺序不变，得到的新函数是原函数的反函数 $\overline{F}$。

**例 A.3** 求逻辑函数 $F = (A\cdot \overline{B} +C)\cdot D$ 的反函数。

**解：**  根据反演规则，$\overline{F}=(\overline{A}+B)\cdot\overline{C}+\overline{D}$。

使用反演律，$\overline{F} = \overline{(A\cdot\overline{B} + C)\cdot D} = \overline{(A\cdot\overline{B} + C)} + \overline{D} = \overline{A\cdot\overline{B}}\cdot \overline{C} +\overline{D} = (\overline{A} +B)\cdot \overline{C} +\overline{D}$，证毕。

<!-- page 289 of 335 -->

**例 A.4** 证明 $(\overline{A}+\overline{B})(A+B)=A\oplus B$。

**证：** 根据反演规则：$\overline{(\overline{A} + \overline{B})(A + B)} = \overline{\overline{A} + \overline{B}} +\overline{A + B} = A\cdot B + \overline{A}\cdot \overline{B} = A\odot B$，有 $(\overline{A} + \overline{B})(A + B) = \overline{A \odot B} = A \oplus B$，证毕。

使用反演规则时需注意：必须对所有的逻辑常量、运算符、逻辑变量进行变换；必须保证原函数中变量之间的运算顺序不变；变量需要变换，而表达式的非运算不需要变换，如 $\overline{X + Y}$ 变换为 $\overline{X}\cdot\overline{Y}$。

反演规则与对偶规则的差别是，反演规则需要进行变量与反变量的互换，对偶规则的变量不变换；反演规则变换后的函数是原函数的反函数，对偶规则变换后的函数与原函数没有关系，只是在形式上对偶。

利用反演规则可以求得逻辑函数的反函数，再取反即可得到原函数。反演规则常用于逻辑函数的化简，如“或-非”与“非-与”、“与-非”与“非-或”的运算转换。

## A.1.4 逻辑关系的描述

在数字电路中，逻辑关系指输出与输入的依赖关系。逻辑关系的描述通常有真值表或卡诺图、逻辑函数或逻辑电路图两类方法。

### 1. 真值表与卡诺图

前面讲过，真值表是一维表，每行的左侧是所有输入信号的一种取值组合，右侧是相应的输出信号值。例如，3 人表决器的逻辑关系为：≥2人同意时表决通过，电路的真值表如图 A.11(a)所示，其中 A、B、C 为 3 个人，F 为表决结果。

卡诺图是二维表，所有输入信号的一种取值组合只占一个单元格，单元格中内容为相应的输出信号值。卡诺图有多种画法，3 人表决器电路的卡诺图如图 A.11(b)所示。

为了便于逻辑化简，卡诺图要求：在每行的相邻单元格、每列的相邻单元格中，输入信号的取值组合中只有一个不同（如 01→11→10），首行与尾行、首列与尾列均认为是相邻单元格。

<div class="subfig-row">
<div class="subfig-item">

| A B C | F |
| --- | --- |
| 0 0 0 | 0 |
| 0 0 1 | 0 |
| 0 1 0 | 0 |
| 0 1 1 | 1 |
| 1 0 0 | 0 |
| 1 0 1 | 1 |
| 1 1 0 | 1 |
| 1 1 1 | 1 |

<p class="sub-caption">（a）真值表</p>

</div>
<div class="subfig-item">

| AB C | 0 | 1 |
| --- | --- | --- |
| 00 | 0 | 0 |
| 01 | 0 | 1 |
| 11 | 1 | 1 |
| 10 | 0 | 1 |

| A\\BC | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 1 |

<p class="sub-caption">（b）卡诺图</p>

</div>
</div>

<p class="fig-caption">图 A.11 3 人表决器的真值表及卡诺图</p>

可见，真值表能够唯一地表示逻辑关系；不考虑卡诺图的不同画法，卡诺图也能够唯一地表示逻辑关系。真值表及卡诺图的逻辑关系描述都不直观。

<!-- page 290 of 335 -->

### 2. 逻辑函数与逻辑电路图

前面讲过，逻辑函数（逻辑表达式）由逻辑变量及逻辑运算符组成。例如，上述 3 人表决器的逻辑函数为 $F = AB + AC + BC + ABC$，式中省略了与运算中的 $\cdot$ 运算符，可以化简为 $F = AB + AC + BC$，或 $F = \overline{\overline{F}} = (\overline{A} +\overline{B})(\overline{A} +\overline{C})(\overline{B} +\overline{C})$，故有多种表示方法。

逻辑电路图由逻辑元件及连线组成。逻辑电路图是逻辑函数的实现，不同逻辑函数对应的逻辑电路图不同。例如，上述 3 个逻辑函数的逻辑电路图如图 A.12 表示。

![图 A.12 3 人表决器的 3 种逻辑电路图](../images/ch07/p290_m06.png)

<p class="fig-caption">图 A.12 3 人表决器的 3 种逻辑电路图</p>

为简化逻辑电路图的连线，当上一级各个门的运算相同时，上一级各个门与下一级门可以直接连接在一起，其运算类型可以只标注在第一个门中，如图 A.12(c)所示。

可见，逻辑函数及逻辑电路图可以直观地描述逻辑关系，但描述方法不唯一。

### 3. 逻辑函数的标准表示

真值表和卡诺图可以唯一地描述逻辑关系，但不直观，逻辑函数的描述直观，但又不唯一。逻辑函数的标准表示就是希望唯一地描述逻辑关系。

通常，将包含 ≥1 个逻辑变量的与项称为乘积项，如 $\overline{B}$、$A\cdot C$；将包含 ≥1 个逻辑变量的或项称为求和项，如 $\overline{B}$、$A + B + C$；将包含 ＞1 个乘积项的或项称为与-或表达式，如 $\overline{B} + A \cdot C$；将包含 ＞1 个求和项的与项称为或-与表达式，如 $\overline{B}\cdot (A + C)$。

由反演律可知，逻辑函数可以表示为与-或表达式、或-与表达式。

真值表的每一行代表一个乘积项，即只有这一种输入组合才能使输出值为 1。通常，将每个逻辑变量仅出现一次、输出值为 1 的乘积项称为最小项。在 3 人表决器的真值表中，每一行对应的最小项如表 A.1 所示。

可见，逻辑函数的标准与-或表达式为 $F = \sum f_{i}\cdot m_{i}$，可以忽略 $f_i = 0$ 的最小项。如表 A.1 中，标准的与-或表达式为 $F = \overline{A}BC + A\overline{B}C + AB\overline{C} + ABC = \sum m(3, 5, 6, 7)$。

<p class="table-caption">表 A.1 3 人表决器的真值表对应的最小项和最大项</p>

<table><tbody><tr><td>序号</td><td>逻辑变量 A、B、C</td><td>函数值 F</td><td>最小项</td><td>最大项</td></tr><tr><td rowspan="2">0</td><td rowspan="2">0 0 0</td><td rowspan="2">0（记为<i>f</i><sub>0</sub>）</td><td rowspan="2"><span class="overline">A</span>•<span class="overline">B</span>•<span class="overline">C</span>（记为<i>m</i><sub>0</sub>）</td><td rowspan="2">A+B+C（记为<i>M</i><sub>0</sub>）</td></tr><tr></tr><tr><td rowspan="2">1</td><td rowspan="2">0 0 1</td><td rowspan="2">0（记为<i>f</i><sub>1</sub>）</td><td rowspan="2"><span class="overline">A</span>•<span class="overline">B</span>•C（记为<i>m</i><sub>1</sub>）</td><td rowspan="2">A+B+<span class="overline">C</span>（记为<i>M</i><sub>1</sub>）</td></tr><tr></tr><tr><td rowspan="2">2</td><td rowspan="2">0 1 0</td><td rowspan="2">0（记为<i>f</i><sub>2</sub>）</td><td rowspan="2"><span class="overline">A</span>•B•<span class="overline">C</span>（记为<i>m</i><sub>2</sub>）</td><td rowspan="2">A+<span class="overline">B</span>+C（记为<i>M</i><sub>2</sub>）</td></tr><tr></tr><tr><td rowspan="2">3</td><td rowspan="2">0 1 1</td><td rowspan="2">1（记为<i>f</i><sub>3</sub>）</td><td rowspan="2"><span class="overline">A</span>•B•C（记为<i>m</i><sub>3</sub>）</td><td rowspan="2">A+<span class="overline">B</span>+<span class="overline">C</span>（记为<i>M</i><sub>3</sub>）</td></tr><tr></tr><tr><td rowspan="2">4</td><td rowspan="2">1 0 0</td><td rowspan="2">0（记为<i>f</i><sub>4</sub>）</td><td rowspan="2">A•<span class="overline">B</span>•<span class="overline">C</span>（记为<i>m</i><sub>4</sub>）</td><td rowspan="2"><span class="overline">A</span>+B+C（记为<i>M</i><sub>4</sub>）</td></tr><tr></tr><tr><td rowspan="2">5</td><td rowspan="2">1 0 1</td><td rowspan="2">1（记为<i>f</i><sub>5</sub>）</td><td rowspan="2">A•<span class="overline">B</span>•C（记为<i>m</i><sub>5</sub>）</td><td rowspan="2"><span class="overline">A</span>+B+<span class="overline">C</span>（记为<i>M</i><sub>5</sub>）</td></tr><tr></tr><tr><td rowspan="2">6</td><td rowspan="2">1 1 0</td><td rowspan="2">1（记为<i>f</i><sub>6</sub>）</td><td rowspan="2">A•B•<span class="overline">C</span>（记为<i>m</i><sub>6</sub>）</td><td rowspan="2"><span class="overline">A</span>+<span class="overline">B</span>+C（记为<i>M</i><sub>6</sub>）</td></tr><tr></tr><tr><td rowspan="2">7</td><td rowspan="2">1 1 1</td><td rowspan="2">1（记为<i>f</i><sub>7</sub>）</td><td rowspan="2">A•B•C（记为<i>m</i><sub>7</sub>）</td><td rowspan="2"><span class="overline">A</span>+<span class="overline">B</span>+<span class="overline">C</span>（记为<i>M</i><sub>7</sub>）</td></tr><tr></tr></tbody></table>

<!-- page 291 of 335 -->

当逻辑函数用或-与表达式表示时，$F = \overline{\overline{F}} = \overline{\sum \overline{f_i} \cdot m_i} = \prod (\overline{\overline{f_i}} + \overline{m_i}) = \prod (f_i + M_i)$。其中，$M_{i}$ 称为最大项。最大项是指每个逻辑变量仅出现一次、输出值为 0 的求和项。在 3 人表决器的真值表中，每行对应的最大项如表 A.1 所示。

可见，逻辑函数的标准或-与表达式为 $F = \prod (f_i + M_i)$，可以忽略 $f_i = 1$ 的最大项。如表 A.1 中，标准的或-与表达式为 $F = (A + B + C)(A + B + \overline{C})(A + \overline{B} + C)(\overline{A} + B + C) = \prod M(0, 1, 2, 4)$。

## A.1.5 逻辑函数的化简

逻辑函数的标准表示可以唯一地描述逻辑关系，为降低数字电路的成本、减少数字电路的延迟，需要减少门的数量及输入端个数，这一过程称为逻辑函数化简。

常用的逻辑函数化简方法有代数法和卡诺图法两种。

### 1. 代数法化简

代数法化简的思路是：根据布尔代数的公理、定理和规则，来消除逻辑表达式中的冗余因子（逻辑变量），以及冗余的与项和或项。常用方法有如下几种：

（1）利用互补律 $X + \overline{X} = 1$，$X\cdot \overline{X} = 0$，来消除冗余因子；

（2）利用吸收律 $X + X\cdot Y = X$、$X\cdot(X + Y) = X$，来消除冗余因子、冗余的与项/或项；

（3）利用组合律 $X\cdot Y + X\cdot \overline{Y} = X$，$(X + Y)\cdot (X + \overline{Y}) = X$，来消除冗余因子、冗余的与项/或项。

（4）利用分配律 $X\cdot(Y + Z) = X\cdot Y + X\cdot Z$、$X + Y\cdot Z = (X + Y)\cdot(X + Z)$，可以得到消除冗余因子的公式 $X(\overline{X} + Y) = X\cdot Y$，$X + \overline{X}\cdot Y = X + Y$。

公式的证明很简单，用 $\overline{X}$ 替换 $Z$ 即可，如 $X(Y + \overline{X}) = X(\overline{X} + Y) = X\cdot Y + X\cdot \overline{X} = X\cdot Y$。

（5）利用分配律、结合律，可以得到消除冗余项的公式 $XY + \overline{X}Z + YZ = XY + \overline{X}Z$，$(X + Y)(\overline{X} + Z)(Y + Z) = (X + Y)(\overline{X} + Z)$。

公式的证明如下：

$$
\begin{aligned}
XY + \overline{X}Z + YZ &= XY + \overline{X}Z + (X + \overline{X})YZ = XY + \overline{X}Z + XYZ + \overline{X}YZ \\
&= XY(1 + Z) + \overline{X}Z(1 + Y) = XY + \overline{X}Z
\end{aligned}
$$

**例 A.5** 将逻辑函数 $F = ABC + A\overline{B}\overline{C} + AB\overline{C} + A\overline{B}C$ 化简为最简的与-或表达式。

**解：**  $F = ABC + A\overline{B}\overline{C} + AB\overline{C} + A\overline{B} C = AB(C + \overline{C}) + A\overline{B} (\overline{C} + C) = AB + A\overline{B} = A$。其中，利用分配律可得到 $ABC + AB\overline{C} = AB(C + \overline{C})$，利用互补律可得到 $AB(C + \overline{C}) = AB$。

**例 A.6** 将逻辑函数 $F = \overline{(AB + \overline{C})\overline{AC}}$ 化简为最简的与-或表达式。

**解：**  $F = \overline{(AB + \overline{C})\overline{AC}} = \overline{AB + \overline{C}} + \overline{\overline{AC}} = \overline{AB}C + AC = (\overline{A} + \overline{B})C + AC = (\overline{A} + \overline{B} + A)C = C$。其中，前 3 个等号利用了反演律，第 4 个等号利用了分配律，第 5 个等号利用了控制律。

**例 A.7** 将逻辑函数 $F = \overline{A}\overline{C}\overline{D} + \overline{B}\overline{C}\overline{D} + A\overline{B}D + \overline{B}CD$ 化简为最简的与-或表达式。

**解：**  $F = \overline{A}\overline{C}\overline{D} + \overline{B}\overline{C}\overline{D} + A\overline{B}D + \overline{B}CD$

$$
\begin{aligned}
 &= \overline{A}\overline{B}\overline{C}\overline{D} + \overline{A}B\overline{C}\overline{D} + \overline{A}\overline{B}\overline{C}\overline{D} + A\overline{B}\overline{C}\overline{D} + A\overline{B}\overline{C}D \\
&\quad + A\overline{B}CD + \overline{A}\overline{B}CD + A\overline{B}CD \text{（互补律）}
\end{aligned}
$$

$$
= \overline{A}\overline{B}\overline{C}\overline{D} + \overline{A}B\overline{C}\overline{D} + A\overline{B}\overline{C}\overline{D} + A\overline{B}\overline{C}D + A\overline{B}CD + \overline{A}\overline{B}CD
$$

$$
= \overline{A}\overline{C}\overline{D} + A\overline{B}\overline{C} + \overline{B}CD
$$

<!-- page 292 of 335 -->

代数法的优点是化简比较直观，缺点是化简没有规律性，技巧性很强，很难判断化简结果是否为最简。

### 2. 卡诺图法化简

卡诺图是二维表，所有输入变量的一种取值组合只占一个单元格，单元格中为相应的输出值；在每行的相邻单元格、每列的相邻单元格中，输入变量的取值组合中只有一个不同，首行与尾行、首列与尾列均为相邻单元格，这种编码方式又称为循环码。

逻辑函数可以化简为与-或表达式、或-与表达式，下面仅讨论与-或表达式的化简。

#### 1）与-或表达式的化简

在卡诺图中，输出值为 1 的单元格称为“1 单元”，每个单元格代表一个最小项，如图 A.13(a)、图 A.13(b)所示。

<div class="subfig-row">
<div class="subfig-item">

| A\\BC | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |

<p class="sub-caption">（a）卡诺图示例</p>

</div>
<div class="subfig-item">

| A\\BC | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | $\overline{A} \overline{B} \overline{C}$ | $\overline{A} \overline{B} C$ | $\overline{A} BC$ | $\overline{A} B\overline{C}$ |
| 1 | $A\overline{B}\overline{C}$ | $A\overline{B} C$ | $ABC$ | $AB\overline{C}$ |

<p class="sub-caption">（b）对应的最小项</p>

</div>
<div class="subfig-item">

| A\\BC | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 0 | $\overline{A} \overline{B} \overline{C}$ | $\overline{A} \overline{B} C$ | $\overline{A} BC$ | $\overline{A} B\overline{C}$ |
| 1 | $A\overline{B} \overline{C}$ | $A\overline{B} C$ | $ABC$ | $AB\overline{C}$ |

<p class="sub-caption">（c）相邻“1 单元”的合并</p>

</div>
</div>

<p class="fig-caption">图 A.13 卡诺图的单元格合并</p>

卡诺图的特点是，在相邻单元格所表示的最小项中，只有一个变量的取值互补，其余变量的取值相同。如果 2 个“1 单元”相邻，则它们表示的最小项可以合并，从而消除 1 个互补的变量。例如，在图 A.13(c)中，$ABC = 101$、$111$ 的单元格为相邻“1 单元”，2 个单元格合并后的逻辑表达式为 $AC$；$ABC = 000$、$010$ 的单元格也是相邻“1 单元”，2 个单元格合并后的逻辑表达式为 $\overline{A}\overline{C}$。

同样地，$ABC = 011$、$111$ 的单元格合并后的逻辑表达式为 $BC$，$ABC = 010$、$110$ 的单元格合并后的逻辑表达式为 $B\overline{C}$。可以发现，这两个合并后的结果还可以再合并，即 $ABC = 010$、$011$、$110$、$111$ 的单元格合并后的逻辑表达式为 $B$，消除了 2 个变量。推而广之，如果有 $2^i$ 个“1 单元”相邻，则可以消除 $i$ 个变量。

在卡诺图中，表示相邻“1 单元”可以合并的方框称为卡诺圈。卡诺圈的大小必须为 $2^i$ 个单元格，如 $1 \times 2$、$4 \times 1$、$2 \times 2$ 等，否则就无法消除变量了。由于与-或表达式中的与项可以重复使用，因此，不同的卡诺圈可以重叠。

用卡诺图化简时，可以按如下步骤进行：

（1）画出逻辑函数的卡诺图。需要预先将逻辑函数转化为最小项之和的形式。

（2）画出所有的卡诺圈。卡诺圈大小为 $2^i$ 个相邻“1 单元”，每个卡诺圈至少有一个未被其他卡诺圈包含的“1 单元”，卡诺圈越大越好，卡诺圈个数越少。

（3）形成与-或逻辑表达式。将每个卡诺圈所表示的与项相加即可。

**例 A.8** 化简逻辑函数 $F = f(A, B, C, D) = \sum m(0, 3, 4, 6, 7, 9, 12, 14, 15)$。

**解：**  （1）该逻辑函数的卡诺图如图 A.14 所示。

![图A.14 例A.8卡诺图](../images/ch07/p292_b24.png)

<p class="fig-caption">图A.14 例A.8卡诺图</p>

<!-- page 293 of 335 -->

（2）在画卡诺圈时，按从大到小的次序进行，不构成卡诺圈的单元格也要画出（常用圆圈表示），结果如图 A.14 所示。

（3）$2 \times 2$ 卡诺圈 $(m_6, m_7, m_{14}, m_{15})$ 及 $(m_4, m_6, m_{12}, m_{14})$ 的与项分别为 $BC$、$B\overline{D}$；$1 \times 2$ 卡诺圈 $(m_0, m_4)$ 及 $(m_3, m_7)$ 的与项分别为 $\overline{A}\overline{C}\overline{D}$、$\overline{A}CD$；孤立“1 单元”的与项为 $A\overline{B}\overline{C}D$。因此，逻辑函数 $F = BC + B\overline{D} + \overline{A}\overline{C}\overline{D} + \overline{A}CD + A\overline{B}\overline{C}D$。

#### 2）非完全定义逻辑函数的化简

在逻辑函数的真值表中，若输入变量的每种取值组合都有相应的输出值，则称为完全定义逻辑函数。在实际应用中，经常会有些输入变量的组合不能或不会出现，相应的输出值就不需要定义，这种逻辑函数称为非完全定义逻辑函数。

例如，一个十进制数位用 4 位二进制数表示，对十进制运算结果（小数）最低有效位之后的那一位（值记为 ABCD）进行四舍五入时，进位信号（表示舍/入）的值在 ABCD = 0000～0100 时为 0，在 ABCD = 0100～1001 时为 1，在 ABCD = 1010～1111 时未定义。

通常将逻辑函数中那些未定义输出的最小项或最大项称为无关项。无关项在卡诺图中的值通常标记为“d”或“×”，上例进位信号的卡诺图如图 A.15(a)所示。

用卡诺图法化简时，每个无关项的值可以为 0 或 1，以逻辑函数能够最简为目标。由图 A.15(a)可知，使各个 d 都为 1 更利于化简。卡诺圈如图 A.15(b)所示，相应的逻辑函数为 $F = BC + BD + A$，逻辑电路图如图 A.15(c)所示。

| AB\\CD | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 00 |  |  |  |  |
| 01 |  | 1 | 1 | 1 |
| 11 | d | d | d | d |
| 10 | 1 | 1 | d | d |

<p class="sub-caption">（a）卡诺图</p>

![图 A.15 四舍五入进位函数的化简](../images/ch07/p293_m11.png)

<p class="fig-caption">图 A.15 四舍五入进位函数的化简</p>

可见，卡诺图法的优点是化简直观、方便、易掌握，但当变量≥6 个时，卡诺图的绘制及相邻关系识别会很复杂。
