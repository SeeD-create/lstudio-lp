// 河井先生 IMG_3980 の式・図・発問を再構成。原写真は貼らない。
const S=(title,kicker,lead,visual,reveals,notes)=>({title,kicker,lead,visual,reveals,notes});
const scene='<div class="physics-scene"><svg viewBox="0 0 570 420" role="img" aria-label="鉛直軸と角度θをなす棒が回転し、小球が棒に沿う距離rの位置にある"><line class="axis" x1="190" y1="365" x2="190" y2="38"/><line class="rod" x1="190" y1="355" x2="405" y2="50"/><circle class="bead" cx="318" cy="173" r="19"/><path class="arc" d="M187 253 C100 245 72 315 175 335 C300 359 392 330 383 275"/><line class="radius" x1="190" y1="173" x2="318" y2="173"/><path class="angle" d="M190 275 Q225 267 245 276"/><text x="158" y="37" class="small">回転軸</text><text x="335" y="156" class="red">小球</text><text x="215" y="160" class="blue">ρ = r sinθ</text><text x="250" y="256" class="small">r</text><text x="204" y="304" class="red">θ</text><text x="55" y="380" class="small">θ は鉛直から測る</text></svg></div>';
const force='<div class="force-scene"><svg viewBox="0 0 570 420" role="img" aria-label="重力、垂直抗力、遠心力、摩擦力の向きを示す力の図"><defs><marker id="arrow-force" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10" fill="context-stroke"/></marker></defs><line class="axis" x1="130" y1="365" x2="130" y2="48"/><line class="rod" x1="130" y1="355" x2="380" y2="60"/><circle class="bead" cx="275" cy="184" r="18"/><line class="arrow gravity" x1="275" y1="184" x2="275" y2="305"/><line class="arrow outward" x1="275" y1="184" x2="440" y2="184"/><line class="arrow normal" x1="275" y1="184" x2="190" y2="112"/><line class="arrow friction" x1="275" y1="184" x2="347" y2="100"/><text x="286" y="311" class="red">mg</text><text x="408" y="166">mω²ρ</text><text x="133" y="100" class="blue">N</text><text x="346" y="91">摩擦</text><text x="42" y="389" class="small">回転する座標系で見る</text></svg></div>';
const range='<div class="range-scene"><svg viewBox="0 0 570 420" role="img" aria-label="摩擦がない釣り合い位置r0を中心に、外側では摩擦が下向き、内側では上向き"><defs><marker id="arrow-range" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10" fill="#315d79"/></marker></defs><line class="line" x1="65" y1="225" x2="510" y2="225"/><rect class="band" x="158" y="203" width="252" height="45" rx="20"/><line class="mark" x1="284" y1="173" x2="284" y2="273"/><circle class="dot" cx="284" cy="225" r="12"/><text x="263" y="159" class="red">r₀</text><text x="70" y="289">r が小さい</text><text x="362" y="289">r が大きい</text><line class="arrow" x1="188" y1="335" x2="245" y2="335"/><line class="arrow" x1="386" y1="335" x2="325" y2="335"/><text x="98" y="379" class="small">摩擦は上向き</text><text x="339" y="379" class="small">摩擦は下向き</text></svg></div>';
const F=(f,sub='')=>'<div class="formula-visual"><strong>'+f+'</strong>'+(sub?'<span>'+sub+'</span>':'')+'</div>';
const C=(f,sub='')=>'<div class="formula-visual compact"><strong>'+f+'</strong>'+(sub?'<span>'+sub+'</span>':'')+'</div>';
const D=(a,b)=>'<div class="formula-visual duo"><strong>'+a+'</strong><strong>'+b+'</strong></div>';
window.lessonSlides=[
 {kind:'cover',title:'回転する斜面で静止する条件',kicker:'高校物理｜河井先生の板書から',lead:'摩擦が小球を支えられる位置を探す。',visual:scene,notes:'原板書IMG_3980。棒は鉛直軸からθ傾き、角速度ωで回転する。小球は棒上の距離rにいる。図・式は編集可能。'},
 S('位置を二つの長さで見る','設定','r は棒に沿って測る距離。',scene,[['角度','θ は鉛直方向からの角度。'],['水平半径','ρ = r sinθ。']],'板書左上の図。rと水平な回転半径ρを混同させない。'),
 S('小球の速さ','円運動','水平半径ρを角速度ωで回る。',F('v = ωρ = rω sinθ'),[['公式','v=ωρ。'],['代入','ρ=r sinθ。']],'板書の①。回転軸からの距離はrではなくr sinθ。'),
 S('運動エネルギー','速さを代入','位置rが変わると速さも変わる。',F('K = ½mr²ω²sin²θ'),[['出発点','K=½mv²。'],['注意','rが2倍ならKは4倍。']],'板書の①に続くKの式。'),
 S('働く力を整理','力の図','重力・垂直抗力・摩擦を区別する。',force,[['重力','鉛直下向き mg。'],['垂直抗力','棒に垂直なN。']],'黄色の遠心力は回転座標系で導入した見かけの力。緑の摩擦は実際にはrに応じて向きが変わる。'),
 S('回転座標系で見る','遠心力','水平方向外向きに mω²ρ。',F('F<sub>遠心</sub> = mrω²sinθ'),[['方向','回転軸から外へ。'],['棒方向成分','mrω²sin²θ。']],'板書の②。遠心力は回転座標系での説明用。慣性系では向心加速度で同じ結論。'),
 S('棒に沿った二つの成分','つり合い','重力は下へ、遠心力は上へ。',D('下向き：mg cosθ','上向き：mrω²sin²θ'),[['重力','棒に沿う成分 mg cosθ。'],['遠心力','棒に沿う成分 mrω²sin²θ。']],'ここで摩擦が不要になる位置を考える。'),
 S('摩擦が不要な位置','基準 r₀','二つの棒方向成分が等しい。',F('r₀ = g cosθ/(ω²sin²θ)'),[['等式','mg cosθ = mr₀ω²sin²θ。'],['意味','r=r₀なら静止摩擦は0。']],'板書中央の基準位置。ω>0、0<θ<π/2とする。'),
 S('基準位置はどう変わる？','発問','回転を速めると r₀ はどちらへ？',F('r₀ ∝ 1/ω²'),[['ωを2倍','r₀は1/4。'],['理由','外向きの効果が強まる。']],'板書の式から発問を抽出。'),
 S('r と r₀ を比べる','三つの場合','摩擦の向きは場所で変わる。',range,[['r=r₀','摩擦なしでつり合う。'],['それ以外','滑ろうとする向きに逆らう。']],'棒は有限長なら実際の範囲も制約となる。'),
 S('r が r₀ より大きい','外側','遠心力の棒方向成分が勝つ。',range,[['傾向','棒に沿って上へ滑りそう。'],['摩擦','静止摩擦は斜面を下向き。']],'板書中央(2)。回転する棒に対する静止であり、地面から見ると円運動する。'),
 S('r が r₀ より小さい','内側','重力の棒方向成分が勝つ。',range,[['傾向','棒に沿って下へ滑りそう。'],['摩擦','静止摩擦は斜面を上向き。']],'板書右(3)。直前の外側と摩擦の向きが逆転。'),
 S('垂直抗力 N','共通の式','棒に垂直な成分を合わせる。',F('N = m sinθ(g + rω²cosθ)'),[['重力','棒に垂直な成分 mg sinθ。'],['遠心力','棒に垂直な成分 mrω²sinθcosθ。']],'板書右上。摩擦の向きにかかわらずNは同じ式。'),
 S('静止摩擦の条件','限界','必要な摩擦は最大摩擦を超えられない。',F('|f| ≤ μN'),[['f','滑らないために必要な摩擦。'],['μN','最大静止摩擦力。']],'μは静止摩擦係数。ここから内側・外側を分けて解く。'),
 S('外側で必要な摩擦','r > r₀','外へ滑る分を下向き摩擦で止める。',C('f = m(rω²sin²θ − g cosθ)'),[['正の値','r>r₀だから括弧は正。'],['条件','f ≤ μN。']],'摩擦の向きは棒に沿って下向き。'),
 S('外側の上限','μ < tanθ の場合','摩擦が足りる位置まで静止できる。',C('r ≤ r₀ · tanθ(1+μtanθ)/(tanθ−μ)'),[['導出','rω²sin²θ−g cosθ ≤ μsinθ(g+rω²cosθ)。'],['範囲','分母 tanθ−μ が正のとき。']],'板書右下の計算を力の式から整理し直した。μ≥tanθならこの不等式は上限を作らない。'),
 S('外側に上限がない場合','μ ≥ tanθ','位置が大きくても摩擦の割合が足りる。',F('μ ≥ tanθ → 上限なし','ただし棒の実際の長さは別の制約'),[['式の見方','遠心力が増えてもNも増える。'],['注意','無限長の棒を仮定した数学上の結論。']],'r>r0での不等式のr係数が非正になる場合。'),
 S('内側で必要な摩擦','r < r₀','下へ滑る分を上向き摩擦で止める。',C('f = m(g cosθ − rω²sin²θ)'),[['正の値','r<r₀だから括弧は正。'],['条件','f ≤ μN。']],'板書右の摩擦向きに対応。'),
 S('内側の下限','μ < cotθ の場合','小さすぎる r では滑り落ちる。',C('r ≥ r₀ · tanθ(1−μtanθ)/(tanθ+μ)'),[['導出','g cosθ−rω²sin²θ ≤ μsinθ(g+rω²cosθ)。'],['例外','μ≥cotθなら下限は0。']],'θ=45°ならμ<1の範囲で下限が現れる。物理的にr≥0。'),
 S('今日のまとめ','覚えること','r₀との大小で摩擦の向きが決まる。',range,[['中心','r₀=g cosθ/(ω²sin²θ)。'],['静止条件','|必要な摩擦|≤μN。']],'IMG_3980の速さ・運動エネルギー・遠心力・基準位置・摩擦方向・静止条件を抽出。原板書の式を検算し、内外両側の条件を整理した。')
];

