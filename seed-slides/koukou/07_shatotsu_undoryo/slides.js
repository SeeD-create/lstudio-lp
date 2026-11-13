// 河井先生 IMG_3973 の斜め衝突を再構成。板書写真は授業画面へ貼らない。
const S=(title,kicker,lead,visual,reveals,notes)=>({title,kicker,lead,visual,reveals,notes});
const photo=`<img class="lesson-photo" src="assets/steel-balls.webp" alt="同じ大きさの金属球2個の概念画像">`;
const scene=(mode='both')=>`<div class="collision-scene ${mode}"><div class="axis x-axis"></div><div class="axis y-axis"></div><div class="launch arrow"></div><div class="a-ray arrow"></div><div class="b-ray arrow"></div><div class="ball initial">A</div><div class="ball center">B</div><div class="ball a-final">A</div><div class="ball b-final">B</div><span class="angle alpha">α</span><span class="angle beta">β</span><div class="scene-caption">衝突前：Aは右へ V、Bは静止　／　衝突後：Aは上、Bは下へ</div></div>`;
const F=(line,sub='')=>`<div class="formula-visual"><strong>${line}</strong>${sub?`<span>${sub}</span>`:''}</div>`;
const comp=`<div class="component-visual"><div class="component-head"><span>方向</span><span>衝突前</span><span>衝突後</span></div><div><b>x</b><span>mV</span><span>mV<sub>A</sub>cosα + mV<sub>B</sub>cosβ</span></div><div><b>y</b><span>0</span><span>mV<sub>A</sub>sinα − mV<sub>B</sub>sinβ</span></div></div>`;
const velocities=`<div class="formula-visual two"><strong>V<sub>A</sub> = V sinβ / sin(α+β)</strong><strong>V<sub>B</sub> = V sinα / sin(α+β)</strong></div>`;
const energy=`<div class="formula-visual two"><strong>K<sub>前</sub> = ½mV²</strong><strong>K<sub>後</sub> = ½mV<sub>A</sub>² + ½mV<sub>B</sub>²</strong></div>`;
window.lessonSlides=[
 {kind:'cover',title:'斜め衝突と運動量保存',kicker:'高校物理｜河井先生の板書から',lead:'2つに分かれた速度を、xとyで読む。',visual:photo,notes:'IMG_3973から構成。球の写真風イラストは生成画像で実験記録ではない。式と方向図は編集可能なHTML/CSS。'},
 S('同じ質量の2物体','状況','Aが速さ V でBに衝突する。',scene('before'),[['A','質量m、衝突前の速度は右向き。'],['B','質量m、衝突前は静止。']],'水平面内、衝突時間中の外力の力積を無視する。衝突の種類はまだ指定しない。'),
 S('衝突後の向き','図を読む','Aは上側、Bは下側へ進む。',scene('after'),[['A','速さ Vₐ、角度 α。'],['B','速さ Vᵦ、角度 β。']],'α、βは初期進行方向の+x軸から測る正の鋭角。Bのy成分は負。'),
 S('なぜ成分に分ける？','保存則','運動量はベクトル。',scene(),[['x方向','右向きを正にとる。'],['y方向','上向きを正にとる。']],'運動量保存は各方向で別々の式。速さだけを足さない。'),
 S('x方向の運動量','まず横','mV = mVₐcosα + mVᵦcosβ',comp,[['衝突前','Aの運動量だけ。'],['衝突後','AとBの右向き成分を足す。']],'球の質量がともにmであることを明示。通常の衝突でx方向の外力の力積を無視。'),
 S('y方向の運動量','次に縦','0 = mVₐsinα − mVᵦsinβ',comp,[['衝突前','y成分は0。'],['衝突後','Aは正、Bは負。']],'符号が板書の重要点。Bの速度ベクトルは下側。'),
 S('mを消す','等質量の利点','V = Vₐcosα + Vᵦcosβ',F('V = V<sub>A</sub>cosα + V<sub>B</sub>cosβ','x方向'),[['y方向','Vₐsinα = Vᵦsinβ'],['問い','2本の式から速さを求める。']],'質量が異なるとmは全項から消せない。'),
 S('縦の式を先に使う','連立の手順','Vᵦ = Vₐsinα / sinβ',F('V<sub>B</sub> = V<sub>A</sub> sinα / sinβ','0 = Vₐsinα − Vᵦsinβ'),[['条件','sinβ ≠ 0 の場合。'],['次','この式をx方向へ代入する。']],'β=0は別途元の連立式で扱う。ここでは両物体が斜めに進む。'),
 S('x方向に代入','式をまとめる','V = Vₐ(cosα + sinα cotβ)',F('V = V<sub>A</sub>(cosα + sinα · cosβ/sinβ)'),[['分母','sinβ にそろえる。'],['分子','cosαsinβ + sinαcosβ。']],'三角関数の加法定理へつなぐ。'),
 S('角の和が現れる','加法定理','sin(α+β) = sinαcosβ + cosαsinβ',F('sin(α+β) = sinαcosβ + cosαsinβ'),[['x式','V = Vₐ sin(α+β)/sinβ'],['したがって','Vₐ = V sinβ/sin(α+β)']],'sin(α+β)が0でない非退化の場合。'),
 S('Aの速さ','結果①','Vₐ = V sinβ / sin(α+β)',F('V<sub>A</sub> = V sinβ / sin(α+β)'),[['読み方','相手Bの角度βが分子。'],['検算','単位は速さ。']],'板書右上の結果。αとβを逆にしやすい。'),
 S('Bの速さ','結果②','Vᵦ = V sinα / sin(α+β)',velocities,[['求め方','y方向の式へVₐを戻す。'],['読み方','相手Aの角度αが分子。']],'mが等しいため対称な形。'),
 S('角度が同じなら','対称性を確認','α = β なら Vₐ = Vᵦ。',scene('after'),[['理由','2つの式の分母は同じ。'],['速さ','Vₐ = Vᵦ = V/(2cosα)。']],'sin2α=2sinαcosαを使う。角度だけ同じでも弾性衝突とは限らない。'),
 S('エネルギーも保存？','別の問い','運動量保存だけでは決まらない。',energy,[['衝突前','K前 = ½mV²'],['衝突後','K後 = ½mVₐ² + ½mVᵦ²']],'外力の力積を無視しても、変形・熱・音へエネルギーが移ることがある。力学的エネルギー保存を勝手に足さない。'),
 S('速度をベクトルで見る','板書の別解','初めの速度 = 衝突後2本の和。',scene('after'),[['等質量','V⃗ = V⃗ₐ + V⃗ᵦ'],['2本のなす角','α + β。']],'質量mでベクトル運動量保存を割った式。初速度Bはゼロ。'),
 S('両辺の長さを二乗','余弦との関係','V² = Vₐ² + Vᵦ² + 2VₐVᵦcos(α+β)',F('V² = V<sub>A</sub>² + V<sub>B</sub>²<br>+ 2V<sub>A</sub>V<sub>B</sub>cos(α+β)'),[['根拠','ベクトルの内積。'],['残る項','2本の速度のなす角で決まる。']],'角度が90°なら交差項が0。'),
 S('失われた運動エネルギー','板書のΔE','ΔE = mVₐVᵦcos(α+β)',F('ΔE = mV<sub>A</sub>V<sub>B</sub>cos(α+β)','ΔE = K前 − K後'),[['式','½m(V²−Vₐ²−Vᵦ²)'],['意味','熱・音・変形などへ移った分。']],'ΔEは失われた運動エネルギーとして正に定義。追加のエネルギー源がない通常の衝突ではΔE≥0。'),
 S('弾性衝突なら','直角が出る','ΔE = 0 だから α + β = 90°。',scene('right-angle'),[['条件','衝突後の速さが両方とも0でない。'],['図','2本の速度ベクトルが直交。']],'等質量、B初め静止、外力の力積なし、運動エネルギー保存の条件。一般の衝突に直角を当てはめない。'),
 S('覚えること','まとめ','xとyで運動量を保存する。',velocities,[['速さ','相手の角度が分子になる。'],['弾性なら','2本の進行方向は直角。']],'IMG_3973の構成・連立・加法定理・エネルギー差・直角条件を抽出。')
];
