// 河井先生 IMG_1377 の式・図・発問を授業用に再構成。原板書写真は教材へ貼らない。
const S=(title,kicker,lead,visual,reveals,notes)=>({title,kicker,lead,visual,reveals,notes});
const vessel=`<div class="apparatus"><img src="assets/sealed-vessel.webp" alt="水と気体が共存する密閉容器"><span class="vapor-tag">気体の水</span><span class="liquid-tag">液体の水</span></div>`;
const piston=`<div class="apparatus"><img src="assets/piston.webp" alt="水を含むピストン付き密閉容器"></div>`;
const arrows=`<div class="phase-visual"><div class="phase gas">気体 H₂O</div><div class="phase-exchange"><span class="up">↑ 蒸発</span><span class="down">↓ 凝縮</span></div><div class="phase liquid">液体 H₂O</div></div>`;
const amount=`<div class="equation-visual"><div class="eq-line">n<sub>全体</sub> = n<sub>気体</sub> + n<sub>液体</sub></div><div class="eq-divider"></div><div class="eq-note">密閉中は全体が一定</div></div>`;
const pv=`<div class="equation-visual"><div class="eq-line">pV = nRT</div><div class="eq-divider"></div><div class="eq-note">気体部分の n を使う</div></div>`;
const sat=`<div class="equation-visual"><div class="eq-line red">p = P<sub>sat</sub>(T)</div><div class="eq-divider"></div><div class="eq-note">液体が残り、気液平衡のとき</div></div>`;
const compare=`<div class="compare"><div><b>未飽和</b><strong>p &lt; P<sub>sat</sub></strong><small>まだ蒸発できる</small></div><div><b>飽和</b><strong>p = P<sub>sat</sub></strong><small>蒸発と凝縮がつり合う</small></div></div>`;
const tempGraph=`<div class="chart"><div class="chart-title">温度と飽和蒸気圧</div><div class="plot temp"><i class="curve"></i><i class="ideal"></i></div><div class="axis-y">圧力 p</div><div class="axis-x">温度 T</div><div class="chart-legend"><span class="swatch curve-key"></span>飽和蒸気圧 <span class="swatch ideal-key"></span>一定量の気体</div></div>`;
const volumeGraph=`<div class="chart"><div class="chart-title">一定温度で圧縮</div><div class="plot volume"><i class="rising"></i><i class="plateau"></i></div><div class="axis-y">圧力 p</div><div class="axis-x">体積 V を小さくする →</div><div class="chart-legend"><span class="swatch volume-key"></span>水蒸気の分圧</div></div>`;
window.lessonSlides=[
 {kind:'cover',title:'気液平衡と飽和蒸気圧',kicker:'高校化学｜河井先生の板書から',lead:'水は閉じた容器の中でも動いている。',visual:vessel,notes:'出典はIMG_1377。気体は本来見えない。生成画像は密閉容器の模式的な外観で、気体領域に白い煙は描いていない。'},
 S('閉じた容器の水','観察の出発点','液体の上には、水蒸気がある。',vessel,[['密閉','水は容器の外へ出ない。'],['問い','水蒸気の量はどう決まる？']],'空気を含まない純水の容器を基本モデルにする。見えている空間が空でも水蒸気分子は存在する。'),
 S('液体から気体へ','分子の動き','表面から分子が飛び出す。',arrows,[['蒸発','液体の分子が気体へ移る。'],['密閉後','気体の分子が増えていく。']],'沸騰と蒸発を混同しない。蒸発は液面で起こる。'),
 S('気体から液体へ','逆向きの動き','気体の分子も液面へ戻る。',arrows,[['凝縮','気体の分子が液体へ移る。'],['分子が増えると','液面に戻る機会も増える。']],'凝縮を逆向きの移動として示す。分子が液体になっても水の総量は変わらない。'),
 S('両方が同時に','気液平衡','蒸発も凝縮も止まらない。',arrows,[['つり合い','同じ時間に移る量が等しい。'],['見かけ','気体と液体の量が平均として一定。']],'動的平衡。各分子は動き続ける。短い時間での統計的ゆらぎはある。'),
 S('飽和とは','状態を名づける','気液平衡にある水蒸気。',compare,[['未飽和','蒸気圧はその温度の上限より低い。'],['飽和','液体が残り、平衡に達している。']],'飽和は水蒸気の分圧についての言葉。空気がある場合は全圧と混同しない。'),
 S('飽和蒸気圧','覚えること','平衡にある水蒸気の圧力。',sat,[['記号','Pₛₐₜ(T) と表す。'],['決まるもの','物質の種類と温度。']],'液体と気体が共存して平衡にある場合。量や容器体積に無条件で依存しないという意味ではない。液体がなくなれば成り立たない。'),
 S('温度を上げる','板書の曲線','飽和蒸気圧は大きくなる。',tempGraph,[['理由','気体へ移れる分子が増える。'],['グラフ','温度に対して上向きの曲線。']],'曲線は定性的。数値・縮尺を与えない。臨界点より低い範囲の純物質として扱う。'),
 S('理想気体の直線','曲線と区別','n と V が一定なら p ∝ T。',tempGraph,[['式','p = (nR/V) T'],['違い','平衡では n₍気体₎ が変わり得る。']],'Tは絶対温度K。直線は固定された気体量を仮定する比較線で、飽和蒸気圧曲線そのものではない。'),
 S('冷やすとどうなる','板書の問い','平衡へ戻るまで凝縮する。',arrows,[['変化','気体の水の一部が液体へ。'],['結果','n₍気体₎ が減る。']],'密閉・体積一定・液体がある条件で考える。冷却中の瞬間的な非平衡と最終平衡を区別。'),
 S('全体量は一定','保存の式','移る場所が変わるだけ。',amount,[['密閉','n₍全体₎ は一定。'],['冷却後','n₍気体₎↓、n₍液体₎↑。']],'nは物質量。気体のnと全体のnを取り違えないよう板書の保存関係を整理する。'),
 S('pV = nRT の n','式を読む','n は気体の物質量。',pv,[['誤り','液体を含む全物質量を代入しない。'],['冷却','気体の n が減れば圧力も下がる。']],'理想気体近似を気相だけに適用する。水蒸気の実在気体補正は高校化学の範囲外。'),
 S('温度一定で圧縮','ピストンの発問','体積を小さくすると？',piston,[['初め','未飽和なら圧力が上がる。'],['次に','飽和蒸気圧に達する。']],'ピストンをゆっくり動かし、温度を一定に保つ思考実験。生成画像のピストンは動きの概念図。'),
 S('飽和の後の圧縮','気体が液体へ','余分な水蒸気が凝縮する。',piston,[['気体の量','n₍気体₎ が減る。'],['平衡圧力','液体が残る間は Pₛₐₜ(T)。']],'圧縮過程の瞬間的な過圧ではなく、再び平衡に達した後の圧力。'),
 S('圧力と体積','板書の p₁ → p₂ → p₃','上昇して、一定に近づく。',volumeGraph,[['p₁ → p₂','未飽和の圧縮で上昇。'],['p₃ 以降','液体と共存し、Pₛₐₜで平衡。']],'横軸は体積減少の進行方向として示す。定量的なp-V曲線ではない。気相体積がゼロになるまで一定とは言わない。'),
 S('なぜ圧力が一定？','粒子で説明','気体を押すと、一部が液体へ。',amount,[['圧縮','V₍気体₎ は小さくなる。'],['調整','n₍気体₎ も減り、平衡圧へ戻る。']],'pV=nRTと矛盾しない。固定TでpがP_satなら気相nはVに比例して減る。'),
 S('成り立つ条件','適用範囲','温度一定・平衡・液体が残る。',sat,[['外れる例','液体がすべて蒸発した場合。'],['空気がある場合','全圧でなく水蒸気の分圧を見る。']],'純水と水蒸気の例を前提とした説明。全圧と水蒸気分圧の違いを強調。'),
 S('考えてみよう','確認','容器を冷やした。何が一定？',amount,[['一定','水の総物質量 n₍全体₎。'],['変わる','気体・液体への分配と飽和蒸気圧。']],'生徒に先に言わせる。「気体の物質量は一定」の誤答を拾う。'),
 S('覚えること','まとめ','蒸発と凝縮がつり合う。',compare,[['圧力','平衡の蒸気圧は温度で決まる。'],['圧縮・冷却','気体の量が変わって平衡を保つ。']],'板書IMG_1377の気液平衡、飽和蒸気圧、温度曲線、圧縮、物質量保存の要点を統合。')
];
