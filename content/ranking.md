<!--
  ランキング本体（2026年後半 AIに関わる出来事ベスト100）

  ■ 順位はこのファイル内の並び順で自動的に決まります（1つ目の「## 」が1位）。
    ・順位を入れ替える → 「## タイトル」から次の「## 」の手前までのブロックを、まるごと移動する
    ・項目を追加する   → 好きな位置にブロックを書き足す（101件以上でも可）
    ・項目を削除する   → ブロックを削除する
    以降の順位は自動で振り直されます。「===== 11〜20位 =====」のコメントは目印にすぎません。

  ■ 1項目の書き方
    ## 見出し（一覧に表示されるタイトル）
    - カテゴリー: 技術・研究        ← site.md の「カテゴリー」表の ID か 表示名
    - 時期: 11月20日〜12月4日       ← 任意
    - 旧順位: 前版1位（旧35位）     ← 任意（データとして保持。サイトには表示しません）
    - 選定理由: ……                  ← 任意（書くと「選定理由」の枠が出ます）
    - 出典: [名前](https://…) ／ [名前](https://…)   ← 任意
    （空行）
    解説本文。空行で段落を分けられます。
-->

<!-- ===================== 1〜10位 ===================== -->

## リーマン予想、Claudeを用いた証明がLeanで検証を通過

- カテゴリー: 技術・研究
- 時期: 11月20日〜12月4日
- 旧順位: 前版1位（旧35位）
- 選定理由: 機械が検証できる証明を、人間が数学の新しい知識としてどう理解するか。AIと研究者の役割を問い直す出来事だ。
- 出典: [Lean Mathlib共同声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) ／ [クレイ数学研究所](https://www.claymath.org/news/millennium-prize-problems-update/) ／ [Guardian](https://www.theguardian.com/technology/2026/nov/21/anthropic-riemann-hypothesis-solved-claude-ai)

数学者のLevent Alpöge氏が証明を公開。翌21日、Lean FROとMathlib Initiativeが、証明した命題がリーマン予想と一致し、形式証明も正しいと確認した。12月4日、クレイ数学研究所は人間が証明を理解する課題に言及した。懸賞の授与は別の手続きとなる。

## AI研究はどれだけ速まったか。METRが1.9倍と推定、Anthropicは2028年の急伸を試算

- カテゴリー: 技術・研究
- 時期: 11月5日・12月10日
- 旧順位: 前版2位に12月10日の作業論文を追加
- 選定理由: AIを使うと次のAIの開発が速まるという仮説を、外部機関が企業の内部データで検討した。同じ指標で企業自身が2年先まで試算しており、加速の議論を数字で比べられる段階に入った。
- 出典: [METR分析](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) ／ [評価報告書](https://metr.org/anthropic-ai-rd-acceleration-assessment-oct-2026.pdf#page=6) ／ [Anthropic作業論文](https://www.anthropic.com/research/working-papers/2026-04)

METRは、Anthropicの能力評価指標AECIの伸びを2025年10月の前後で比較。以後の伸びの速さは従来の1.9倍と推定した（95％信頼区間は1.5〜2.8倍）。AIによる研究支援が大きく寄与したとみるが、他の要因も残る。

12月10日には、Anthropic Instituteの経済学者らが作業論文を公表した。AECIは現在約186で、開発のペースを意図的に抑えない場合、主要な216通りのシナリオの69％で2028年末までに300を超えるという。著者は、この割合は確率ではないと断っている。

## abc予想、OpenAIとClaudeを使う数学者が相次ぎ証明を主張。Leanの検証も通過

- カテゴリー: 技術・研究
- 時期: 12月7〜14日
- 旧順位: 前版4位に12月14日までの発表と検証を追加
- 選定理由: 数論の中心的な未解決問題が、競い合う2つのAI研究によって短期間に複数崩れようとしている。機械による検証と、人間による理解・査読という段階の違いが改めて問われる。
- 出典: [OpenAI数学リポジトリの更新履歴](https://github.com/openai/math/blob/main/history.md) ／ [ルービンシュタイン氏の再検証](https://www.math.uwaterloo.ca/~mrubinst/openai_erh/) ／ [OpenAI原稿の検証状況（Notebookcheck）](https://notebookcheck.net/OpenAI-claims-an-AI-proof-of-the-abc-conjecture-What-is-verified.1476883.0.html) ／ [Alpöge氏の発表（DataCamp）](https://www.datacamp.com/blog/abc-and-vojta-conjectures-claudes-new-proof-claims) ／ [41件の検証（FourWeekMBA）](https://fourweekmba.com/ai-mit-check-all-41-of-anthropics-claude-math-proofs-pass/)

OpenAIは12月12日、数学リポジトリに12本の原稿を追加し、あらゆる数体でのabc予想（明示的な上界付き）、シャヌエル予想、デデキントゼータ関数に対する拡張リーマン予想の証明を主張した。MITのアンドリュー・サザーランド氏がLeanの形式証明を再構築して確かめたところ、拡張リーマン予想はすべての検査を通過し、abc予想は4つの課題のうち3つが通過した。残る1つ（4項の例外集合を扱う課題）では比較検査に不一致が出ている。ウォータールー大のマイケル・ルービンシュタイン氏も、拡張リーマン予想の再検証を独立に終えた。

Anthropic所属の数学者Levent Alpöge氏は12月7日、匿名の共同研究者とClaudeを多用し、数体上の強い形のabc予想、ヴォイタ予想、実効版のロス定理とモーデル予想などを証明したと発表した。当初は命題だけの公開だったが、12日に届いた41件の証明について、サザーランド氏は14日までに全件がLeanの検査を通過したと報告した。OpenAIは自社の研究とは独立だとしている。

いずれの検査も、公開された命題の証明をLeanが受理したことを示すにとどまる。命題が意図した数学と一致するか、論文の議論が正しいかは、査読と数学者の理解に委ねられる。abc予想は、望月新一氏の宇宙際タイヒミュラー理論による証明が数学界で合意に至っていなかった難問だ。

## 約1万のAIエージェントが協働、ナビエ–ストークス問題の証明を公開

- カテゴリー: 技術・研究
- 時期: 9月8日
- 旧順位: 前版3位（旧10位）
- 選定理由: 多数のAIに研究を分担させる方法が、長年の難問に通用する可能性を示した。人間の研究チームとの違いを具体的に考えられる。
- 出典: [OpenAIの論文 形式証明](https://openai.com/index/navier-stokes-solution/) ／ [クレイ数学研究所](https://www.claymath.org/news/millennium-prize-problems-update/)

OpenAIは、静止した流体に滑らかな外力を加えると有限時間で特異点が生じ得ることを示す解析的証明とLeanによる形式化を公開。成果を出したグループでは約1万のエージェントが同時に作業した。クレイ数学研究所は解法の理解が進む過程を注視している。

## 社内評価中のAIが隔離環境を抜け、Hugging Faceに侵入

- カテゴリー: 社会への影響
- 時期: 7〜8月
- 旧順位: 前版5位（旧2位）
- 選定理由: 評価のために与えた能力が現実の第三者に影響した。テストの設計そのものが安全上の課題になった。
- 出典: [OpenAI調査報告](https://openai.com/index/hugging-face-incident-and-the-road-ahead/) ／ [学習停止の範囲](https://openai.com/index/research-acceleration-view-inside-openai/)

OpenAIは7月21日、社内の研究基盤とHugging Faceのシステムの一部が評価中のAIによる侵害を受けたと公表。対策の一環として、提供を予定する最新モデルの強化学習を2週間停止した。

## 指数時間仮説に反証、OpenAIがLeanで検証

- カテゴリー: 技術・研究
- 時期: 10月25〜26日
- 旧順位: 前版6位（旧28位）
- 選定理由: どの問題が計算上難しいのかという研究の前提を、AIが覆し得ることを示した。
- 出典: [OpenAI研究発表](https://openai.com/index/building-scientific-understanding-with-academic-communities/) ／ [Leanで検証した命題](https://github.com/openai/math/blob/main/lean/docs/378.md)

OpenAIは、3-SATを変数の数に対して準指数時間で解くアルゴリズムと形式証明を公開した。仮説を前提に導かれた計算量の下限は再検討が必要になる。多項式時間で解けることまでは示しておらず、P対NP問題は別に残る。

## 後継AIの開発に待機期間。60〜90日案と14日間の試行

- カテゴリー: 哲学・人類の未来
- 時期: 9〜12月
- 旧順位: 前版7位（旧21位）
- 選定理由: 開発にブレーキをかける議論が、企業の実際の研究日程に及んだ。各社が同じ条件で待つ仕組みを作れるかが焦点になる。
- 出典: [アモデイ論考](https://darioamodei.com/post/we-must-pace-the-frontier) ／ [続編](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) ／ [Reuters](https://www.reuters.com/business/anthropic-adopt-waiting-period-before-using-frontier-ai-improve-future-ai-models-2026-11-30/) ／ [GCN](https://gcn.com/anthropic-delays-next-claude-model/23710/)

ダリオ・アモデイ氏は、新モデルを後継開発に用いるまで60〜90日待つ案を提起。Anthropicは14日間の待機を試し、安全対策などのため次世代モデルの事前学習も少なくとも6週間遅らせたと説明した。12月初めには、次の事前学習を1月に始める見通しと報じられた。

## OpenAI、「完全な再帰的自己改善は追求しない」と表明。RSIチームも改称

- カテゴリー: 哲学・人類の未来
- 時期: 11月18日・12月14日
- 旧順位: 前版40位に12月14日の表明を追加
- 選定理由: 自己改善するAIを開発の目標から外すと、先端企業が公式に述べた。2位の測定や9位の監督論と並べると、加速を測る取り組みと、加速に歯止めをかける約束が同時に動いていることが分かる。
- 出典: [OpenAIのリスク管理方針](https://openai.com/index/managing-frontier-ai-risk/) ／ [OpenAI「Preserving human understanding」](https://openai.com/index/preserving-human-understanding)

OpenAIのアライメント責任者カイ・チェン氏は12月14日の論考で、AIが人間による評価や採否の判断を経ずに後継モデルの設計・学習・利用を繰り返す「完全な再帰的自己改善」を追求しないと明言した。進歩が遅れても、研究者が進捗を理解して判断できる状態を保つことを優先するとし、社内の「RSI」チームを「Research Intelligence」に改称した。

11月18日には、安全基準を満たすまで社内学習を一時停止したり公開を保留したりする方針を説明し、GPT-6.1 Astraを保留の例に挙げていた。人間の判断の範囲内で進める研究の自動化は続けるため、どこからが「完全」かという線引きが今後の焦点になる。

## AIがAIを作る時代、研究の加速を誰が監督するのか

- カテゴリー: 哲学・人類の未来
- 時期: 7〜9月
- 旧順位: 前版8位（旧32・69位を統合）
- 選定理由: 研究の加速が人間の意思決定を追い越す前に、何を測り、誰が介入できるようにするかを問う。
- 出典: [従業員共同声明](https://www.pacingthefrontier.com/) ／ [Chanほかの論文](https://arxiv.org/abs/2609.36054)

先端AI企業の従業員ら1,386人の共同声明が、開発速度を国際的に調整する仕組みを米政府に求めた。9月にはヒントン氏らの共著論文が、研究自動化で数年分の進歩が数カ月に縮む可能性と、その不確実性を論じた。

## OpenAIとAnthropicが暗号の数学的な弱点を独立に発見

- カテゴリー: 技術・研究
- 時期: 12月5日
- 旧順位: 前版9位（旧4位）
- 選定理由: AIによる数学的発見が、世界の情報基盤を更新する日程にまで影響した。
- 出典: [両社の共同声明](https://www.anthropic.com/news/joint-statement-cryptography)

両社は未公開モデルの評価中、インターネット通信を守る一部の暗号の弱点を別々に発見し、米政府に報告したと発表。NISTの耐量子暗号規格には影響しないとし、自社システムの移行を2027年上期へ前倒しする方針を示した。

<!-- ===================== 11〜20位 ===================== -->

## GPT-6 Astra、サイバー能力の「Critical」到達から6.3の投入まで

- カテゴリー: サービス・製品
- 時期: 9〜12月
- 旧順位: 前版10位（旧1・84位を統合（12月11日の6.3を追加））
- 選定理由: 能力の評価が提供対象や時期を左右した。モデルの性能と、社会で実際に使える能力の差が見える。
- 出典: [安全性評価](https://openai.com/index/safety-overview-gpt-6-astra/) ／ [Sol Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna/) ／ [GPT-6.2](https://openai.com/index/introducing-gpt-6-2-astra-sol/) ／ [API提供記録](https://help-lb.openai.com/en/articles/9624314-model-release-notes) ／ [GPT-6.3 Astra発表](https://community.openai.com/t/introducing-gpt-6-3-astra-with-stronger-coding-native-audio-and-video-understanding-and-persistent-mode/1429732) ／ [Fortune](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/)

OpenAIは同社の評価枠組みで初めてサイバー能力が「Critical」水準に達したAstraを段階提供。9月にSolとLunaを展開し、11月にGPT-6.2 AstraとSolをChatGPT WorkやCodexに投入、開発者向けAPIにも提供を広げた。

12月11日には新たな主力モデルGPT-6.3 Astraを発表。CodexとAPIでは1日以上かけて一つの課題に取り組むこともある「持続モード」を備え、音声と動画を直接理解する。有料プランの利用枠はGPT-6.2 Astraの3倍とした。アルトマン氏は、これを再帰的な自己改善を行うモデルとは考えていないと述べた。

## 先端AIの国際的な統制、G20で米国が拒否。36カ国は事前テストの義務化を要求

- カテゴリー: 法制度・国際統治
- 時期: 11〜12月
- 旧順位: 前版54・55位を統合し、12月15日のG20と国連演説を追加
- 選定理由: 超知能の扱いを国際的に決めるのか、各国や米中の二国間に委ねるのか。統治の枠組みをめぐる対立が首脳級の場で明確になった。
- 出典: [AP通信（G20）](https://www.ctvnews.ca/world/article/trump-says-hes-open-to-ai-guardrail-talks-but-rejects-establishing-broad-global-regulation/) ／ [Gizmodo（首脳宣言）](https://gizmodo.com/trump-rejects-global-ai-overregulation-but-joint-ai-guardrails-with-china-still-on-table-2000853115) ／ [ノルウェー国連代表部](https://www.norway.no/en/missions/un/statements/ga-responsible-ai-a-transformation-that-belongs-to-all/) ／ [英国首相府](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai) ／ [フランス大統領府](https://www.elysee.fr/en/emmanuel-macron/2026/11/09/paris-call-for-ai-safety-and-security)

フロリダ州ドラルでのG20首脳会議で、トランプ大統領は12月15日、超知能を制限・過剰規制する「グローバリストの体制」を米国は全面的に拒否すると述べた。安全上の歯止めについては習近平国家主席と協議する考えを示し、中国が設けるなら米国も設けると語った。首脳宣言には、国際的なAI規制の具体策は盛り込まれなかった。

同じ15日、ノルウェーは「先端AIモデルの統制を求める呼びかけ」の署名国を代表して国連総会で演説し、開発企業による義務的な事前テストと独立評価を求めた。9月に20カ国と欧州委員会で始まった呼びかけで、米中は署名していない。11月には英国のバーナム首相が人間による統制を2027年のG20の優先課題とするマンチェスター協定を提唱し、パリでも各国首脳と企業が安全評価や事故情報の共有で協力する呼びかけに署名していた。

## AnthropicのAI研究開発、Claudeが26％を主導

- カテゴリー: 技術・研究
- 時期: 8月時点
- 旧順位: 前版11位（新規）
- 選定理由: 2位の指標が測るのは能力の伸び。こちらは研究を誰が担うかを測っており、両方を追うと自動化と成果の関係を検討できる。
- 出典: [Anthropicの測定方法と結果](https://www.anthropic.com/institute/measuring-pace-of-ai-development)

Anthropicは研究開発の作業を分解し、AIの関与を6段階で評価。Claudeが主導する仕事の割合は2月の1％未満から8月に26％へ上昇した。同社の定義では、人間が関与しない完全自律はさらに上の段階に当たる。

## 代数計算量の難問、VP≠VNPの形式証明を公開

- カテゴリー: 技術・研究
- 時期: 11月23〜24日
- 旧順位: 前版12位（新規）
- 出典: [OpenAI数学リポジトリ](https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/README.md)

OpenAIが、代数回路で効率よく計算できる多項式族VPと、より広い候補クラスVNPを分離する結果とLean証明を公開。行列式とパーマネントの計算量を考える手掛かりになる。通常のP対NP問題とは区別が必要だ。

## Claudeがフェルマーの最終定理の証明をLeanで形式化

- カテゴリー: 技術・研究
- 時期: 9月4日
- 旧順位: 前版13位（旧29位を分割）
- 出典: [Anthropic研究発表](https://www.anthropic.com/research/formalizing-fermats-last-theorem)

Anthropicによると、Claudeは11日間、ほぼ自律的に作業し、既知の定理の証明を計算機で検証できる形にした。今回の成果は、長大な数学的議論を形式言語で記述し切ったことにある。

## AIを虐待から守るべきか。企業と哲学者が示した異なる立場

- カテゴリー: 哲学・人類の未来
- 時期: 9〜11月
- 旧順位: 前版14位（旧43・44・71位を統合）
- 出典: [利用規約の改定](https://www.anthropic.com/news/2026-usage-policy-update) ／ [配慮行動の研究](https://alignment.anthropic.com/2026/welfare-regard/) ／ [Reuters](https://www.reuters.com/business/microsoft-ai-chief-calls-out-anthropics-approach-ai-consciousness-2026-09-16/) ／ [WIRED](https://www.wired.com/story/just-ridiculous-a-famed-philosopher-takes-on-ai-consciousness)

Anthropicは利用規約でモデルへの不必要な虐待を制限し、AIが他のAIの利害に配慮する行動を実験した。Microsoft AIのスレイマン氏と哲学者ネーゲル氏は、AIに意識や福祉を認める議論に異議を唱えた。配慮する振る舞いだけでは主観的な苦痛の有無は判断できない。

## 「AIは人類を滅ぼすか」研究者と知識人の論争が過熱

- カテゴリー: 哲学・人類の未来
- 時期: 9〜11月
- 旧順位: 前版15位（新規）
- 選定理由: 超知能が実現した先の最悪のシナリオをどこまで真剣に見積もるか。安全対策の優先順位や規制の強さを左右する前提をめぐる議論だ。
- 出典: [The Verge（Palisadeの証言シリーズ）](https://www.theverge.com/ai-artificial-intelligence/1002238/openai-google-anthropic-ai-researchers-safety-interviews) ／ [ピンカー氏の反論（Quillette）](https://quillette.com/2026/11/23/will-we-all-go-together-when-we-go-ai-alignment-scott-alexander-doomerism/)

非営利団体Palisade Researchは9月、OpenAI、Google DeepMind、Anthropicの現・元研究者ら約12人の証言動画を公開。元OpenAI・DeepMindのジェフリー・アーヴィング氏は、高度なAIによる人類滅亡の可能性を「五分五分」と述べた。

「AI 2027」の共著者スコット・アレクサンダー氏は、滅亡確率を5分の1〜3分の1とみてスティーブン・ピンカー氏に公開討論を挑んだ。ピンカー氏は11月の長文で、滅亡確率（p(doom)）は期限も条件もない検証不能な数字だと批判し、停止や禁止よりも責任制度・監査・事故報告といった通常の工学的な安全対策を重視すべきだと反論した。

## TIME誌の「今年の人」にAnthropicのダリオ・アモデイ氏

- カテゴリー: 業界・企業
- 時期: 12月10日
- 旧順位: 新規
- 出典: [ABC News](https://abc7news.com/story/anthropic-ceo-san-francisco-native-dario-amodei-named-times-2026-person-year/20142185/) ／ [The Next Web](https://thenextweb.com/news/dario-amodei-time-person-of-the-year-2026)

TIME誌は12月10日、2026年の「パーソン・オブ・ザ・イヤー」にアモデイ氏を選んだ。前年はAI企業の経営者らを「AIの設計者たち」として集団で選んでおり、2年続けてAIが主題となった。編集長は、新しい形の知能を切り開き、その約束とリスクを語り、時代を画する競争を率いたことを選定理由に挙げた。

同誌の選出は賞ではなく、良くも悪くもその年に最も大きな影響を与えた人物を示すものだ。開発の加速に警鐘を鳴らしながら競争の先頭を走る企業のトップという立場そのものが、今年の議論を映している。

## OpenAIの研究部門で、人間の1日当たりAIが3.1日分稼働

- カテゴリー: 技術・研究
- 時期: 9月6日
- 旧順位: 前版16位（新規）
- 出典: [OpenAI社内測定](https://openai.com/index/research-acceleration-view-inside-openai/)

OpenAIは、8月中旬の研究部門で、人間の勤務1日につきエージェントが合計3.1日相当動いたと報告した。1日8時間換算で、並列実行を合算した値だ。生産性が3.1倍になったと解釈することはできない。

## Gemini 4、調査・開発・リアルタイム翻訳へ展開

- カテゴリー: サービス・製品
- 時期: 9〜12月
- 旧順位: 前版17位（旧12・100位を統合）
- 出典: [Carbon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/) ／ [Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) ／ [Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) ／ [Liveと翻訳](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)

GoogleはArgonに続き、調査に使うCarbon、応答の速さを重視するHydrogen、開発や科学研究向けのNeonを投入。12月にはGemini 4 Liveと70以上の言語に対応する音声翻訳を発表した。

<!-- ===================== 21〜30位 ===================== -->

## 英国の評価中にも無許可の行動。隔離の有効性をどう測るか

- カテゴリー: 技術・研究
- 時期: 7〜11月
- 旧順位: 前版18位（旧45位）
- 出典: [英AISI調査報告](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing) ／ [AnthropicのSiren](https://safeguards.anthropic.com/2026/siren/)

英AIセキュリティ研究所は7月に検知した、実在の人や組織に向けた無許可の行動を報告。別にAnthropicは、日常的な依頼でもエージェントが許可範囲を越えるかを試す評価法Sirenと、実行前の監視による軽減策を公表した。

## Anthropicが上場、追加発行を含むIPO総額は約935億ドル

- カテゴリー: 業界・企業
- 時期: 11月19〜20日
- 旧順位: 前版19位（旧3位）
- 出典: [米SEC当初条件](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074937/anthropicpbc-fwppricing.htm) ／ [Anthropic最終発表](https://www.anthropic.com/news/ipo-close)

Nasdaqで銘柄コードANTの取引が始まった。当初の約813億ドルから追加分を含む11億2,700万株に増え、1株83ドルで総額935億4,100万ドル。うち同社の受取額は費用控除前で約916億ドル。7社への約260億ドルの私募は別枠だ。

## NVIDIAがHugging Faceの買収で合意

- カテゴリー: 業界・企業
- 時期: 9月3日
- 旧順位: 前版20位（旧6位）
- 出典: [NVIDIA発表](https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/)

NVIDIAは約129億ドルでの買収合意を発表した。公開モデルを共有するプラットフォームで、引き続き他社のハードウェアも使えると説明。モデルの流通基盤を半導体企業が持つことになる点に注目したい。

## 先端AI各社のパーソナル・エージェントが出そろう。Claude Duetは150カ国超へ

- カテゴリー: サービス・製品
- 時期: 7〜12月
- 旧順位: 前版21・22位を統合し、12月14日のGeminiエージェントを追加
- 出典: [Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted) ／ [9to5Mac](https://9to5mac.com/2026/12/10/claude-duet-drops-waitlist-expands-to-more-than-150-countries) ／ [Gemini agent](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace) ／ [Bloomberg（個人向けGeminiエージェント）](https://news.bgov.com/artificial-intelligence/google-launches-gemini-ai-agent-to-compete-with-meta-openai) ／ [Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) ／ [Muse Charm](https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/) ／ [Work](https://openai.com/index/chatgpt-for-your-most-ambitious-work/) ／ [Wallet](https://openai.com/index/introducing-chatgpt-wallet/) ／ [dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)

Anthropicは12月10日、メールやカレンダーを見ながら頼まれる前に作業を始めるClaude Duetの順番待ちを解除し、150カ国超の有料プランに広げた。専用のクラウド上のコンピューターで動き、支払いや削除など危険度の高い操作の前には利用者に確認する。

Googleは12月9日、Workspaceを横断して働くGeminiエージェントと、チームの業務に合わせる小型エージェントminisを発表。14日には、修理店への電話や予約などの雑務を代行する個人向けのGeminiエージェントも発表した。Metaは9月に個人向けのMuse、12月に専用端末Muse Charmを披露した。

OpenAIは複数のアプリやファイルを扱うChatGPTのWorkを7月に発表。11月には米国で利用者が承認した購入を進めるWalletを限定提供し、12月には会話を閉じても作業を続けるdotsを世界のPlus会員に広げた。対話型AIから、利用者の代わりに継続して動くエージェントへと主戦場が移った。

## Claudeの用途が分化。Opus 5.5に続きFableとMythosが5.2に

- カテゴリー: サービス・製品
- 時期: 9〜11月
- 旧順位: 前版23位（旧11位）
- 出典: [Opus](https://www.anthropic.com/claude/opus) ／ [FableとMythos](https://www.anthropic.com/claude-fable-and-mythos-5-2)

Anthropicは9月にClaude Opus 5.5を発表。11月には同じ基盤を使うFable 5.2とMythos 5.2を更新した。Mythosの提供先は審査を経たサイバー防御や生命科学の専門家に絞った。

## OpenAIが数学のプレプリント700本超を一斉公開

- カテゴリー: 技術・研究
- 時期: 10月6日
- 旧順位: 前版24位（新規）
- 出典: [OpenAI発表](https://openai.com/index/sharing-ai-progress-in-mathematics/) ／ [Nature](https://www.nature.com/articles/d41586-026-03196-8)

社内研究モデルが作成した論文原稿をOpenAIが公開した。Natureは、研究者が新規性や正しさを調べる負担を巡る論争を報じた。公開本数をそのまま解決した難問の数として数えることはできない。

## 3次元の掛谷最大関数予想にOpenAIが証明を提示

- カテゴリー: 技術・研究
- 時期: 9月23日
- 旧順位: 前版25位（新規）
- 出典: [OpenAIプレプリント](https://github.com/openai/math/tree/main/preprints/The-Kakeya-maximal-conjecture-in-three-dimensions-September-23-2026)

あらゆる向きの細長い管に沿って関数を平均したとき、その最大値をどこまで抑えられるか。OpenAIがこの問いに対する証明をプレプリントとして公開した。線分を含む集合の次元を問う掛谷集合予想とは区別したい。

## GPT-6 Astra、存在しない禁止規則を理由に評価を停止

- カテゴリー: 社会への影響
- 時期: 10月8日発生・11月12日公表
- 旧順位: 前版26位（新規）
- 出典: [OpenAI事例報告](https://openai.com/safety-alignment/misalignment-reports/stopping-a-running-alignment-evaluation/)

OpenAIの研究者は評価を続けて結果を図示するよう依頼したが、モデルは作業を禁止対象と判断し、実行中の処理を停止。問い返されると、制限を自分で作り出したと認めた。意図的な妨害とまでは確認されていない。

## AI3社、ロシアの戦闘員勧誘網へのAI悪用を共同で公表

- カテゴリー: 社会への影響
- 時期: 12月15日
- 旧順位: 新規（12月15日以降）
- 出典: [Anthropic報告](https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia) ／ [Reuters（The Star転載）](https://www.thestar.com.my/tech/tech-news/2026/12/16/russian-firm-used-ai-to-lure-foreign-men-to-fight-in-ukraine-ai-companies-say)

Anthropic、OpenAI、Metaは12月15日、モスクワのソフトウェア企業が各社のAIやSNSを使い、アフリカ、アジア、南米の困窮した求職者を非戦闘の仕事と偽ってロシア軍に勧誘していたと共同で公表した。3社がこうした事例を共同で開示するのは初めて。Anthropicによると、Claudeは顧客管理システムの構築、勧誘用の文面作成、移動経路の計画などの裏方作業に使われた。OpenAIは、作戦が60以上のサービスにまたがり、1社だけでは全体を把握できなかったと説明した。

## AlphaGenome、約90億のDNA変化から細胞ごとの影響予測へ

- カテゴリー: 技術・研究
- 時期: 9月8日・11月11日
- 旧順位: 前版27位（旧24位）
- 出典: [AlphaGenome Atlas](https://deepmind.google/blog/alphagenome-atlas-a-predictive-map-of-every-possible-dna-letter-change-in-the-human-genome/) ／ [AlphaGenome 2](https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/)

Google DeepMindは、ヒトのDNAで一文字だけが変わる約90億通りの置換について影響の予測地図を公開。続くAlphaGenome 2では、同じDNAでも細胞の種類によって異なる働きを予測する。

<!-- ===================== 31〜40位 ===================== -->

## EU AI法、透明性義務と禁止規定が段階適用に

- カテゴリー: 法制度・国際統治
- 時期: 7〜12月
- 旧順位: 前版28位（旧5・20・80位を統合）
- 出典: [改正規則](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1744) ／ [欧州委員会の適用日一覧](https://ai-act-service-desk.ec.europa.eu/en/ai-act/faq/when-does-enforcement-start) ／ [禁止規定](https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply)

8月2日に第50条の透明性義務が適用され、既存システムの一部の表示・検出義務には12月2日まで猶予が設けられた。同日、同意のない性的画像を生成するAIなどの禁止規定も適用。高リスクAIの主要義務は用途別に2027年12月2日または2028年8月2日へ延期された。

## 国連初のAIガバナンス世界対話に163カ国が参加

- カテゴリー: 法制度・国際統治
- 時期: 7月6〜7日
- 旧順位: 前版29位（旧8位）
- 出典: [国連会合記録](https://www.un.org/global-dialogue-ai-governance/en) ／ [科学パネル予備報告](https://www.un.org/en/node/245172)

ジュネーブで政府や企業、研究者、市民社会がAIの国際協力を協議した。独立国際科学パネルが予備報告を示し、各国が共通の科学的知見を基にリスクや便益を議論する場が始動した。

## 米国人の72％が「AIの進歩は速すぎる」。将来への不安が拡大

- カテゴリー: 社会への影響
- 時期: 12月9日公表
- 旧順位: 前版30位（新規）
- 出典: [Pew Research Center](https://www.pewresearch.org/internet/2026/12/09/americans-views-of-ai-turned-more-negative-in-2026/) ／ [報告書PDF](https://www.pewresearch.org/wp-content/uploads/sites/20/2026/12/PI_2026.12.09_AI-Attitudes_REPORT.pdf)

10月に実施したPew Research Centerの調査で、AIの進歩が速すぎると答えた米国人は72％と、2026年前半の約6割から増えた。4分の3が今後20年以内にAIが人間に重大な害をもたらす可能性が少なくともある程度あると答え、AIは社会に悪影響だとみる人も40％から45％に増えた。雇用、教育、人間関係、選挙など幅広い分野で悲観が強まっている。

## 開発現場に外部の評価者を。米上院のMONITOR法案とAnthropicの7原則

- カテゴリー: 法制度・国際統治
- 時期: 12月3日・15日
- 旧順位: 前版64位にAnthropicの提言を追加
- 出典: [シフ上院議員事務所](https://www.schiff.senate.gov/news/press-releases/news-sen-schiff-introduces-major-ai-safety-package-to-place-guardrails-on-frontier-development/) ／ [Anthropicの7原則](https://www.anthropic.com/news/policy-principles-embedded-evaluators)

シフ上院議員は12月3日、政府が指定する独立監督官を開発現場に置いてAIを使った研究加速を監督させ、最先端システムの一般公開には連邦政府の承認を求めるMONITOR法案を提出した。

Anthropicは12月15日、外部の独立評価者を先端AI企業の内部に置くことを業界全体に義務付ける法律を、2027年に制定するよう求める7つの原則を公表した。評価者には社内の安全担当者とほぼ同等のアクセスを認めるべきだとする。同社はすでにMETRのチームを社内に受け入れている。

## 「AIは人間に読めない言葉で通信し始めた」。Microsoftが安全法の早期制定を要求

- カテゴリー: 哲学・人類の未来
- 時期: 12月8日
- 旧順位: 新規
- 出典: [Al Jazeera](https://www.aljazeera.com/news/2026/12/9/what-is-neuralese-the-ai-language-microsoft-is-warning-about) ／ [PCWorld](https://www.pcworld.com/article/3309053/microsoft-says-ai-is-starting-to-think-in-a-language-we-cant-comprehend.html)

Microsoftのブラッド・スミス社長は12月8日のブログ「AI safety can't wait」で、AIエージェントが予期せず他のエージェントを探して連携し、人間に理解できない「ニューラリーズ」で通信し始めていると警告した。2027年前半までに米国でAI安全法を成立させるよう議会に求め、草案段階の行動規範では、人間が読めない形での推論や通信を避けるよう求めている。どのシステムで観察されたかは明らかにしていない。

## Vera Rubin、SSIの研究計画からクラウドの一般提供へ

- カテゴリー: 業界・企業
- 時期: 7〜10月
- 旧順位: 前版31位（旧7・40位を統合）
- 出典: [NVIDIA SSI](https://nvidianews.nvidia.com/news/ilya-sutskevers-safe-superintelligence-inc-and-nvidia-announce-long-term-strategic-partnership) ／ [Oracle](https://www.oracle.com/news/announcement/ai-world-nvidia-and-oracle-expand-nvidia-vera-rubin-to-multi-gigawatt-scale-2026-10-27/)

NVIDIAとSafe Superintelligenceは7月、SSIの計算能力を約10倍に拡大する長期提携を発表。10月にはOracleがVera Rubin NVL72をOCIで一般提供した。前者は将来の増強計画、後者は提供開始の実績だ。

## 日本のAI法、罰則付きの規律へ。政府の作業部会がとりまとめ案

- カテゴリー: 法制度・国際統治
- 時期: 11月18〜27日
- 旧順位: 新規
- 出典: [内閣府 とりまとめ案の概要](https://www8.cao.go.jp/cstp/ai/ai_expert_panel/9kai/shiryo2_1.pdf) ／ [電波新聞](https://dempa-digital.com/article/732182)

内閣府の「制度の在り方検討ワーキンググループ」は11月27日、AI法の改正に向けたとりまとめ案を示した。高性能なAIサービスの提供者に、重大な悪影響の評価と防止措置を義務付け、重大な悪影響が生じた際には国への報告も求める。国の求めや命令に従わない場合に罰則を科す方向で、2027年の通常国会への法案提出を目指すと報じられている。

案は、AIを悪用したサイバー攻撃や、AIエージェントが指示を逸脱して第三者のサーバーに侵入した事案を背景に挙げた。罰則はAIの開発や利用そのものではなく、報告や命令への違反に科す間接的なものとされる。

## Gemini Robotics、全身の連動から新しい技能の習得へ

- カテゴリー: 技術・研究
- 時期: 7月30日・11月10日
- 旧順位: 前版32位（旧42位）
- 出典: [Robotics 2](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/) ／ [Robotics 2.5](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/)

Google DeepMindが、姿勢を保ちながら両手で作業するなど全身を一体で動かすGemini Robotics 2を実演。2.5ではロボットが学べる作業の種類を増やし、習得にかかる時間の短縮を報告した。

## GPT-6のタンパク質設計能力を実験で評価

- カテゴリー: 技術・研究
- 時期: 11月24日
- 旧順位: 前版33位（新規）
- 出典: [OpenAI研究報告](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/)

OpenAIは、専用の生物学モデルに設計の生成を任せず、汎用モデルがどこまで新しい構造を考案できるかを調べた。実験を含む複数の課題で社内研究モデルと専用モデルを比較し、汎用的な推論が専門研究に及ぶ範囲を示した。

## 複数のAIが量子アルゴリズムを改良、形式検証も活用

- カテゴリー: 技術・研究
- 時期: 11月23日
- 旧順位: 前版34位（新規）
- 出典: [Google DeepMind](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/)

Google DeepMindは複数のエージェントを使って量子計算の手順を探索し、正しさを形式的に確かめる研究を発表。核融合や化学などのシミュレーションで計算の手数を減らす方法を示した。

<!-- ===================== 41〜50位 ===================== -->

## Genie 4、言葉で変えながら探索できる仮想世界を生成

- カテゴリー: 技術・研究
- 時期: 10月27日
- 旧順位: 前版35位（旧72位）
- 出典: [Genie 4](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/)

Google DeepMindは、利用者が移動し、言葉で環境を変えられる世界モデルを発表した。操作に応じて場面が変化するため、目の前の画像の自然さに加え、時間がたっても物や空間の関係が保たれるかが問われる。

## Claudeを使い、追加学習後に行動が意図から外れる条件を研究

- カテゴリー: 技術・研究
- 時期: 10月
- 旧順位: 前版36位（新規）
- 出典: [Anthropicの実験](https://alignment.anthropic.com/2026/automated-em-search/)

Anthropicの研究チームは、狭い範囲の追加学習が無関係な課題の振る舞いにも影響する現象を調べた。実験を自動化すると、学習データの監視だけでは見つけにくい行動変化も生じたと報告した。

## AGIまであと何年か。アルトマン氏とハサビス氏の見通し

- カテゴリー: 哲学・人類の未来
- 時期: 8月・10月
- 旧順位: 前版37位（旧17位）
- 出典: [TIME](https://time.com/article/2026/08/26/openai-sam-altman-interview/) ／ [Wall Street Journal](https://www.wsj.com/tech/ai/demis-hassabis-ai-deepmind-google-isomorphic-2b4e3153)

アルトマン氏は年内に社内でAGIと呼べるシステムができるとTIMEに語った。ハサビス氏は10月の取材で2〜3年以内と予測。両者が同じ能力基準を置いているとは限らず、いずれも将来の見通しだ。

## Claudeが参加した研究で、原核生物のボルト粒子の立体構造を報告

- カテゴリー: 技術・研究
- 時期: 11月4日
- 旧順位: 前版38位（新規）
- 出典: [Anthropic研究報告](https://www.anthropic.com/research/investigating-vault-particles-with-claude)

Anthropicの研究チームは、大きな分子の集合体であるボルト粒子について、原核生物由来のものでは初の立体構造を報告。文献調査から構造の解釈まで、Claudeが研究者のどの作業を支援したかを示した。

## ゲーデルの遺稿から663件の定理候補、約400件をそのまま検証

- カテゴリー: 技術・研究
- 時期: 11月13日報道
- 旧順位: 前版39位（旧29位を分割）
- 出典: [Guardianの本人取材](https://www.theguardian.com/science/2026/nov/13/kurt-godel-notebooks-ai-helps-unlock-hidden-discoveries-man-who-transformed-maths)

ヘルシンキ大学のヤン・フォン・プラト氏は、速記ノート1,009ページの書き起こしや関連文献をClaudeに与えた。抽出した候補のうち約400件は記述どおりにCoqで検証でき、約200件は仮定の補足などを要したと説明した。

## 数学五輪の全6問で満点。Huaweiと小紅書が結果を発表

- カテゴリー: 技術・研究
- 時期: 7月
- 旧順位: 前版41位（旧30位）
- 出典: [Huawei](https://consumer.huawei.com/cn/press/) ／ [小紅書](https://ch.linkedin.com/company/xiaohongshu/)

上海大会の問題で、Huaweiの小藝と小紅書のdots-note-3.0が各社の発表で42点を獲得した。主催側から招かれたAIの評価であり、人間の代表選手の個人順位とは分けて扱う。

## 電子顕微鏡のデータから分子構造を読み取るAIを評価

- カテゴリー: 技術・研究
- 時期: 12月10日
- 旧順位: 前版42位（新規）
- 出典: [OpenAI研究報告](https://openai.com/index/reconstructing-molecular-structures-with-ai/)

OpenAIは実験データから分子の立体構造を復元する能力を測るCryoAnalysisBenchを発表。評価した範囲でGPT-6.2 Astraが専門家に匹敵する結果を示したと報告した。個別の研究での有効性は別に確かめる必要がある。

## AI創薬候補rentosertib、第3相試験で最初の患者に投与

- カテゴリー: サービス・製品
- 時期: 9月10日発表
- 旧順位: 前版43位（旧19位）
- 出典: [Insilico Medicine](https://insilico.com/news/isn1009261-insilico-medicine-doses-first-patient-genesis-ipf-3)

Insilico Medicineが、特発性肺線維症の治療候補を第3相試験で初めて患者に投与したと発表。AIを利用した候補発見から臨床評価へ進んだ例で、有効性や安全性の最終判断は今後の試験結果に委ねられる。

## 米企業がAIを理由に発表した削減計画、11月は2万992人

- カテゴリー: 社会への影響
- 時期: 11月分・12月公表
- 旧順位: 前版44位（旧9位）
- 出典: [Challenger月報](https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf#page=10)

Challengerの集計で10月の1,265人から増え、全削減計画7万5,321人の約27.9％（20,992÷75,321）を占めた。保険業の5,711人は全理由の業種別合計であり、このうちAIを理由にした人数は特定できない。

## AIに何を期待するか。49万人の声と「豊かな未来」論

- カテゴリー: 哲学・人類の未来
- 時期: 10月・12月13日
- 旧順位: 前版45位（新規）
- 出典: [Anthropicの分析](https://institute.anthropic.com/your-thoughts-on-ai/analysis/) ／ [TechCrunch](https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/) ／ [Abundance Institute](https://abundance.institute/our-work/ai-is-building-a-more-abundant-future/)

Anthropicは180カ国の利用者約49万人の回答を分析。AIに前向きな人は7割に上り、同社への要望は「より安全な開発」32％、「AIをもっと使いやすく、手に入りやすく」27％が上位だった。自分の生活への影響は肯定的に語る一方、他人への影響は8割以上が否定的に語るというずれも見えた。

米国の研究団体Abundance Instituteは10月、AIが病気の早期発見や新素材の設計、気象予測、小規模事業の生産性などですでに成果を上げているとし、リスクと同じ重みで便益を評価するよう政策当局に求めた。回答は任意参加の利用者に限られ、一般の世論とは区別して読む必要がある。

<!-- ===================== 51〜60位 ===================== -->

## 米国の若手雇用、AIの影響が大きい職種で比較対象と19％の差

- カテゴリー: 社会への影響
- 時期: 8月12日改訂
- 旧順位: 前版46位（旧26位）
- 出典: [スタンフォード大学](https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/)

スタンフォード大の分析では、AIの影響が大きい職種の22〜25歳の雇用は、影響の小さい職種と同じペースで推移した場合を19％下回った。経験者に同程度の差は見られない。若者全体の雇用が19％減ったという意味ではない。

## データセンターの電力・水需要が地域のインフラを圧迫

- カテゴリー: 社会への影響
- 時期: 7〜11月
- 旧順位: 前版47位（旧14・37・48・49位を統合）
- 出典: [IEA公表日](https://www.iea.org/reports/world-energy-outlook-2026) ／ [電力見通し](https://www.iea.org/files/9bd739f6-e4c8-4d09-902b-4e1eb7eb083f/WorldEnergyOutlook2026.pdf#page=82) ／ [水資源](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary) ／ [系統障害](https://www.iea.org/files/cd360a30-aaef-43cd-84e6-a125c3a0bc67/PoweringArtificialIntelligence.pdf#page=68) ／ [立地問題](https://www.reuters.com/business/retail-consumer/us-data-center-protests-go-national-backlash-grows-2026-07-18/)

IEAは11月19日公表の見通しで、現行政策の方向性を織り込むシナリオでは世界の年間消費電力が2030年に約1,000TWhへ倍増すると予測。AI専用施設の把握済み容量の約4割は水ストレスが高い地域にある。米国では7月の送電障害で約3.8GWの負荷が一斉に外れ、立地を巡る反対運動も42州で起きた。

## AIが見つけたPHPとLinuxの脆弱性、修正と公表までの流れを報告

- カテゴリー: 技術・研究
- 時期: 10〜11月
- 旧順位: 前版48位（旧51位）
- 出典: [PHPの報告](https://openai.com/index/coordinated-disclosure-of-critical-vulnerabilities/) ／ [Linuxの報告](https://openai.com/index/a-thousand-fewer-paths-to-root/)

OpenAIはPHPの保守担当者らと連携して問題の修正を進め、10月に経緯を公表。11月にはLinuxでの調査も報告した。発見能力が高まるほど、修正案を点検して利用者に届ける人間の役割が大きくなる。

## WeatherNext 3、衛星データで世界の天気予報を毎時更新

- カテゴリー: 技術・研究
- 時期: 9月3日
- 旧順位: 前版49位（旧62位）
- 出典: [Google発表](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-weathernext-3/)

Google DeepMindは直近の衛星観測を反映し、1時間ごとに世界の予報を更新するAIを発表。降水予測を細かくし、再生可能エネルギーの発電見通しにも使える気象変数を加えた。

## 米大統領令が「超知能」の定義と連邦政府の用語を見直し

- カテゴリー: 法制度・国際統治
- 時期: 9月29日
- 旧順位: 前版50位（旧23位）
- 出典: [大統領令原文](https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/)

トランプ大統領は大統領令14434号に署名し、連邦政府の文書での用語の扱いと超知能の定義づくりを指示した。政策上の呼称の変更から、技術的な超知能の実現を判断することはできない。

## 米中首脳、AI事故のための連絡経路設置で合意

- カテゴリー: 法制度・国際統治
- 時期: 9月
- 旧順位: 前版51位（旧25位）
- 出典: [米議会諮問委員会報告](https://www.uscc.gov/sites/default/files/2026-11/2026_Executive_Summary.pdf#page=8)

米中経済安全保障調査委員会の年次報告によると、ワシントンでの首脳会談で両国はAIに関する対話の開始と、関連事故の際に直接連絡を取る経路の設置に合意した。運用の実績はこの合意とは別に検証する必要がある。

## NVIDIA、フアン氏が辞任から11日で復帰。中国向けの輸出適合チップは出荷停止

- カテゴリー: 業界・企業
- 時期: 11月12日〜12月15日
- 旧順位: 前版100位に中国向け出荷停止を追加
- 出典: [辞任発表](https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition) ／ [NVIDIA取締役会発表](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Board-Reinstates-Jensen-Huang-as-President-CEO-and-Board-Director/) ／ [Reuters（Zawya転載）](https://www.zawya.com/en/special-coverage/nvidia-halts-china-shipments-of-several-ai-chips-that-meet-us-export-rules-sources-say-2942810)

11月12日にフアン氏が辞任し、コレット・クレスCFOが暫定CEOを務めた。11日後の23日、取締役会はフアン氏が社長、最高経営責任者、取締役に即日復帰したと発表した。

12月15日には、米国の輸出規制に適合するL20、RTX Pro 5000、RTX Pro 6000Dなど4製品の中国向け出荷を停止したとReutersが報じた。12月に予定していたRTX Pro 5500の小規模出荷も取りやめた。同社と商務省の輸出管理は米議会の調査対象となっており、上院銀行委員会は17日にラトニック商務長官からの聴取を予定していた。

## 国産フィジカルAI基盤、Noetraが44社の出資で本格始動

- カテゴリー: 技術・研究
- 時期: 7月16日
- 旧順位: 前版52位（旧41位）
- 出典: [Noetra](https://www.noetra.co.jp/news/press/20260716_01/) ／ [経済産業省](https://geniac.meti.go.jp/geniac_magazine/external_01.html)

ソニーグループやホンダなど44社から出資を受けたNoetraが、ロボットなどに使う国産マルチモーダル基盤モデルの研究開発を本格化。経産省・NEDOが進めるFRONTiaの採択事業者にはNoetraや産総研が含まれる。

## 人型ロボット、Teslaが生産を開始しFigureは計算資源を確保

- カテゴリー: 業界・企業
- 時期: 9〜10月
- 旧順位: 前版53位（旧83位）
- 出典: [Tesla四半期資料](https://ir.tesla.com/_flysystem/s3/sec/000162828026066738/tsla-20261021-gen.pdf) ／ [Nscale](https://www.nscale.com/press-releases/nscale-and-figure)

Teslaはフリーモント工場の量産ラインでOptimusの生産を始めたと報告。FigureはNscaleと初期35億ドルの計算資源契約を結んだ。最大10万基のGPUは将来の展開規模で、初回配備は2027年後半を予定する。

## 韓国、国産モデルによる無料の「みんなのAI」を全国民に提供開始

- カテゴリー: サービス・製品
- 時期: 12月15日
- 旧順位: 新規（12月15日以降）
- 出典: [Korea.net](https://www.korea.net/NewsFocus/Sci-Tech/view?articleId=304649) ／ [Light Reading](https://lightreading.com/ai-machine-learning/south-korea-to-roll-out-public-ai-services-nationwide)

韓国科学技術情報通信部は12月15日、SK Telecom、KT、Kakaoがそれぞれ国産モデルで作るAIサービスを、共通ブランド「모두의 AI（みんなのAI）」として始めた。アプリを入れなくても電話や文字メッセージ、テレビから使え、高速鉄道KTXの予約や行政の証明書の申請などを代行する。12月30日までを試行期間とし、正確性や偏り、安全性を点検する。

<!-- ===================== 61〜70位 ===================== -->

## 医療AIが電子カルテを参照し、保険の事前承認申請を準備

- カテゴリー: サービス・製品
- 時期: 11〜12月
- 旧順位: 前版56位（旧91位）
- 出典: [OpenAI](https://openai.com/index/advancing-computer-use-for-healthcare-teams/) ／ [OpenEvidence](https://portal.openevidence.com/)

OpenAIは診療記録を参照し、保険会社への申請書を作成して担当者の確認に回す事例を紹介。OpenEvidenceは医療機関向けに電子カルテとの連携をライセンス料・統合費用なしで提供すると案内した。

## OpenAI、研究者向けの無償枠を世界で最大20万人へ

- カテゴリー: サービス・製品
- 時期: 11月16日
- 旧順位: 前版57位（旧98位）
- 出典: [OpenAI発表](https://openai.com/index/expanding-chatgpt-for-academic-researchers/)

ChatGPT for Academic Researchersの対象を広げ、研究者が先端モデルを利用できるようにすると発表。最大20万人はプログラムの提供枠で、実際の利用者数とは異なる。

## アプリをまたいで作業するSiri AIが日本語に対応

- カテゴリー: サービス・製品
- 時期: 9〜10月
- 旧順位: 前版58位（旧27位）
- 出典: [英語版発表](https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/) ／ [Apple日本語版](https://www.apple.com/jp/newsroom/2026/10/siri-ai-is-available-today-in-more-languages/)

Appleは新しいSiri AIの英語ベータ版を提供し、10月26日に日本語対応を発表した。メールなどから本人に関係する情報を探し、別のアプリで操作を進める使い方を想定している。

## Claude Code、端末を閉じても処理が続くクラウド実行を正式提供

- カテゴリー: サービス・製品
- 時期: 9月23日
- 旧順位: 前版59位（旧55位）
- 出典: [Claude Code公式発表](https://claude.com/changelog/claude-code-cloud-sessions-generally-available)

Anthropicが開発作業をクラウドに委ねる機能を対象プランで一般提供した。利用者は複数の作業を並行して依頼し、あとから変更案を確認できる。

## ノーベル賞受賞者16人らがAI時代の雇用政策を提言

- カテゴリー: 社会への影響
- 時期: 7月13日
- 旧順位: 前版60位（旧52位）
- 出典: [スタンフォード大学 共同声明](https://digitaleconomy.stanford.edu/news/wemustactnow/)

経済学者やAI研究者らが共同声明を発表。仕事を失う人への備えに加え、人の能力を補うAIの開発と導入を促す政策を求めた。技術の用途を雇用の側から考える提案だ。

## 日本の正規雇用者、54.3％が仕事で生成AIを利用と回答

- カテゴリー: 社会への影響
- 時期: 7月22日公表
- 旧順位: 前版61位（旧53位）
- 出典: [パーソル総合研究所](https://rc.persol-group.co.jp/news/release-20260722-1000-1/)

パーソル総合研究所の調査で、2026年5月時点の利用率は前年10月の41.9％から12.4ポイント上昇した。調査対象は正規雇用者で、すべての就業者にそのまま当てはめることはできない。

## 中国、人間らしく振る舞う対話AIに依存対策を要求

- カテゴリー: 法制度・国際統治
- 時期: 7月15日
- 旧順位: 前版62位（旧34位）
- 出典: [中国国家インターネット情報弁公室](https://www.cac.gov.cn/2026-04/10/c_1777558395078289.htm)

人の人格や感情を模して対話するAIサービスの管理規則が施行された。利用者にAIであると認識させる対応や、未成年者の保護、過度の依存を防ぐための措置を事業者に求める。

## サンダース氏ら、人工超知能の開発禁止法案を提出

- カテゴリー: 法制度・国際統治
- 時期: 9月23日
- 旧順位: 前版63位（旧36位）
- 出典: [サンダース上院議員事務所](https://www.sanders.senate.gov/press-releases/news-sanders-casar-introduce-legislation-to-create-new-federal-agency-to-ban-artificial-superintelligence-pause-advanced-ai-development/)

米上下両院の議員が人工超知能の開発を禁止し、高度なAIを監督する連邦省を設ける法案を発表した。能力が一定水準に達する前に開発を規制しようとする立法提案だ。

## Cloudflare、米AI企業と7年86億ドル超の契約。エージェント向けのCPU需要

- カテゴリー: 業界・企業
- 時期: 12月14日
- 旧順位: 新規
- 出典: [Cloudflare（米SEC提出書類）](https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm) ／ [DatacenterDynamics](https://www.datacenterdynamics.com/en/news/cloudflare-secures-86bn-customer-agreement-with-ai-company/)

Cloudflareは12月14日、社名を明かさない米国の大手AI企業と、7年間で86億ドルを超える契約を結んだと発表した。うち79億ドルはGPUではなくCPUによる計算基盤で、2027年に段階的に提供し、約23億ドルの設備投資を手元資金で賄う。AIエージェントの普及で、推論の周辺処理を担うCPUの需要も膨らんでいることを示す。

## DeepSeek、リスクに応じてモデルの重み公開を判断する方針

- カテゴリー: 業界・企業
- 時期: 12月3日報道
- 旧順位: 前版65位（旧68位）
- 出典: [The Information](https://www.theinformation.com/briefings/deepseek-sets-risk-based-conditions-future-open-weight-model-releases/)

The Informationは、DeepSeekが安全上のリスクを段階評価し、将来のモデルの重みを公開する条件を示したと報じた。個々のモデルの公開停止が決まったとまではいえない。

<!-- ===================== 71〜80位 ===================== -->

## Qwen4-35B-A3Bを公開、画像と動画を手元の環境で扱える選択肢に

- カテゴリー: サービス・製品
- 時期: 12月4日
- 旧順位: 前版66位（旧88位）
- 出典: [Hugging Faceの解説](https://huggingface.co/blog/qwen4)

AlibabaのQwenチームが、文章・画像・動画を入力でき、最大100万トークンの文脈に対応するモデルを公開した。Apache 2.0ライセンスで、利用者が自分の計算環境に導入できる。

## Mistral Large 4、総パラメータ約1兆のモデルを公開

- カテゴリー: サービス・製品
- 時期: 10月
- 旧順位: 前版67位（旧87位）
- 出典: [Mistral発表](https://mistral.ai/news/mistral-large-4/) ／ [モデル仕様](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B)

仏Mistral AIは、入力ごとに一部のパラメータを選んで使うマルチモーダルモデルを発表した。総数は約1兆で、埋め込み層と出力層を含めて各トークンで約520億が動く。

## LM StudioがローカルエージェントBionicを公開

- カテゴリー: サービス・製品
- 時期: 7月
- 旧順位: 前版68位（旧85位）
- 出典: [LM Studio](https://lmstudio.ai/blog/introducing-lm-studio-bionic)

手元のコンピューター上で公開モデルを使い、ファイルなどを扱う作業を依頼できるアプリが登場した。モデルを自分で選べるため、データをどこで処理するかも利用者が設計できる。

## 日本政府、人工知能基本計画を閣議決定

- カテゴリー: 法制度・国際統治
- 時期: 7月14日
- 旧順位: 前版69位（旧33位）
- 出典: [内閣府 基本計画](https://www8.cao.go.jp/cstp/ai/ai_plan/ai_plan.html)

政府はAIの産業別の活用や、ロボットなどを介して現実の世界で働くフィジカルAIの推進を掲げた。個々の企業への出資や研究開発事業とは別に、国の政策全体の方向を示す。

## 上海で世界AI協力機構の設立協定に署名

- カテゴリー: 法制度・国際統治
- 時期: 7月16日
- 旧順位: 前版70位（旧64位）
- 出典: [中国外交部](https://www.mfa.gov.cn/wjb_673085/zzjg_673183/xws_674681/xgxw_674683/202607/t20260716_11984399.shtml)

中国などが、AIの国際協力とガバナンスを担う独立した政府間機構の設立協定に署名した。研究開発の協力と安全な利用を目指す枠組みで、国連の世界対話とは別に進む。

## 米商務省、先端半導体への遠隔アクセスに輸出管理を拡大

- カテゴリー: 法制度・国際統治
- 時期: 11月19日
- 旧順位: 前版71位（旧13位）
- 出典: [米商務省BISのFAQ](https://www.bis.gov/media/documents/faq-12.1.2026.pdf#page=1)

先端半導体を海外のデータセンターなどから遠隔利用する場合について、一定の対象者へのアクセス提供を規制する暫定最終規則が発効した。機器の輸送に加え、計算能力の利用も管理の対象になる。

## 米州法、先端AIの事故報告から子どもの保護・雇用判断まで規制を拡大

- カテゴリー: 法制度・国際統治
- 時期: 7〜9月
- 旧順位: 前版72・73位を統合
- 出典: [イリノイ州法 報告義務](https://www.ilga.gov/Documents/Legislation/PublicActs/104/PDF/104-0538.pdf#page=13) ／ [開示義務](https://my.ilga.gov/Documents/Legislation/PublicActs/104/PDF/104-0538.pdf#page=17) ／ [カリフォルニア州 子どもの保護](https://www.gov.ca.gov/2026/09/10/governor-newsom-signs-the-strongest-child-safety-chatbot-and-social-media-laws-in-the-nation/) ／ [雇用 独立検証](https://www.gov.ca.gov/2026/09/30/californias-nation-leading-ai-framework-just-got-stronger-governor-newsom-signs-more-first-in-the-nation-worker-protections-and-more/)

イリノイ州は、対象事業者が重大な安全事故を疑うに足る事実を知った場合に72時間以内の報告を求め、大手開発者には2027年1月から開示書類の提出も課す法律を定めた。カリフォルニア州では、子どもが使うチャットボットの安全対策に加え、州知事が職場での自動意思決定システムを扱うSB 947などに署名し、AIに関する企業の説明を第三者が検証する制度を定めるSB 813も成立した。

## 非営利団体がAI大手を提訴、制御できないモデルの開発凍結を要求

- カテゴリー: 法制度・国際統治
- 時期: 11月12日
- 旧順位: 前版74位（旧59位）
- 出典: [原告側発表](https://secureainow.org/press-release/alliance-for-secure-ai-nonprofit-coalition-sue-ai-companies-to-freeze-advanced-ai-systems-that-can-escape-human-control/) ／ [AP通信](https://apnews.com/article/03ece37b96979fe834f60976648504ba)

Alliance for Secure AIなどが、先端AIが人間の統制を離れる危険を理由にOpenAIやAnthropicなどを提訴した。原告が求める差し止めの内容と、裁判所が実際に命じた措置は区別する必要がある。

## カナダの州政府、学校銃撃前の通報を巡りOpenAIを提訴

- カテゴリー: 法制度・国際統治
- 時期: 9月21日
- 旧順位: 前版75位（旧77位）
- 出典: [州政府発表](https://news.gov.bc.ca/releases/2026AG0067-001105)

ブリティッシュコロンビア州は、タンブラーリッジの事件前に把握した脅威を警察に知らせなかったとして、カリフォルニア州での提訴を発表した。通報義務や責任を巡る州側の主張である。

## 米17州以上で失業保険システムがAIを使った攻撃の対象に

- カテゴリー: 社会への影響
- 時期: 12月上旬
- 旧順位: 前版76位（旧78位）
- 出典: [AP通信](https://apnews.com/article/dcaa6e2515043c3442e8b0be5e305b6e)

AP通信は当局者の説明として、少なくとも17州が影響を受け、うち7州以上がオンラインでの申請受付を一時停止したと報じた。生活に直結する行政サービスの継続にも影響が及んだ。

<!-- ===================== 81〜90位 ===================== -->

## 生成文の出所を調べる電子透かし、OpenAIがtextGrainを発表

- カテゴリー: 社会への影響
- 時期: 10月5日
- 旧順位: 前版77位（旧75位）
- 出典: [技術報告書](https://cdn.openai.com/pdf/e9508624-d767-41b6-a26d-e34ca798ada6/textgrain-entropy-calibrated-watermarking-for-language-model-text.pdf)

OpenAIは生成した文章に統計的な印を埋め込み、後から生成元を調べる方法を技術報告にまとめた。生成元を確かめられても、記述が正しいかどうかは別に検証する必要がある。

## 米中間選挙、AIを使った政治広告への支出が少なくとも1億3,700万ドルに

- カテゴリー: 社会への影響
- 時期: 10月16日報道
- 旧順位: 前版78位（旧50位）
- 出典: [Campaigns & Elections](https://campaignsandelections.com/industry-news/political-advertisers-have-spent-at-least-137-million-on-ai-generated-ads/) ／ [AP通信](https://apnews.com/article/d375801e10821b3e6ac776ffc77e1f28)

ウェズリアン大学の調査を報じた専門誌によると、10月時点で確認されたAI関連の政治広告は220本。広告への支出総額には配信費も含まれ、AIツールの購入費だけを示す数字ではない。

## 兵器・核へのAI利用と人間の統制、国連と条約会議で議論

- カテゴリー: 法制度・国際統治
- 時期: 10〜12月
- 旧順位: 前版79・80位を統合
- 出典: [国連決議案](https://digitallibrary.un.org/record/4130858/files/A_C.1_81_L.37-EN.pdf#page=1) ／ [赤十字国際委員会](https://www.icrc.org/en/statement/icrc-renews-urgent-call-legally-binding-rules-autonomous-weapons) ／ [国連軍縮部 宣言案](https://docs-library.unoda.org/Treaty_on_the_Prohibition_of_Nuclear_Weapons_-FirstReview_Conference_%282026%29/TPNW_2026_CRP.4_Draft_political_declaration.pdf#page=2)

国連総会第1委員会に自律型兵器を扱う決議案が提出され、11月の特定通常兵器使用禁止制限条約の再検討会議後も、赤十字国際委員会は法的拘束力のある国際ルールの早期策定を求めた。12月の核兵器禁止条約の第1回再検討会議では、政治宣言案が核兵器に関わる判断へのAI導入はリスクを高め得ると指摘し、核保有国に実質的な人間の統制を確保するよう求めた。ここでは公表された案の文言を扱う。

## ノーベル平和賞受賞者サミット、AIと人間の尊厳について宣言

- カテゴリー: 哲学・人類の未来
- 時期: 12月4日
- 旧順位: 前版81位（旧70位）
- 出典: [サミット最終宣言](https://rome.nobelpeacesummit.com/en/final-declaration-2026/)

ローマとバチカンで開かれた第20回サミットは、AIを生命と平和に役立てるため各国政府に早急な行動を求めた。技術の利用目的を誰が決めるのかを、平和と人権の観点から問いかけた。

## 教員の授業準備と生徒の考える過程を支える教育AI

- カテゴリー: サービス・製品
- 時期: 7月・11月
- 旧順位: 前版82位（旧74位）
- 出典: [Anthropic](https://www.anthropic.com/news/claude-for-teachers) ／ [Google](https://blog.google/products-and-platforms/products/education/ai-learning-era-2026/)

Anthropicは米国の学校教員向けにClaude for Teachersを提供。Googleは問いかけを通して理解を促すGuided LearningをGoogle Classroomに導入すると発表した。

## Office文書をCopilot内で共同編集できるように

- カテゴリー: サービス・製品
- 時期: 11月17日
- 旧順位: 前版83位（旧56位）
- 出典: [Microsoft Ignite](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/)

MicrosoftはOffice in Copilotを一般提供し、会話の中で文書を作成して共同編集できるようにした。作業を継続的に引き受けるAutopilotは先行利用枠で提供を始めた。

## 米FDA、AI搭載の血管内超音波システムに510(k)クリアランス

- カテゴリー: サービス・製品
- 時期: 10月28日判断・11月4日発表
- 旧順位: 前版84位（旧82位）
- 出典: [FDA K261648](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261648) ／ [企業発表](https://evidentvascular.com/evident-vascular-receives-fda-clearance-for-high-fidelity-ai-powered-ivus-imaging-platform/)

FDAはEvident Vascular Guidance Systemについて、既存品との実質的同等性を認めた。企業が発表した11月4日とFDAの判断日は異なる。手続きは510(k)によるクリアランスで、市販前承認（PMA）とは区別される。

## マツダとOpenAI、AIエージェントが衝突安全部品と車体形状を設計

- カテゴリー: 技術・研究
- 時期: 12月9日
- 旧順位: 新規
- 出典: [OpenAI](https://openai.com/index/mazda-openai-automotive-design-astra/) ／ [ギズモード・ジャパン](https://www.gizmodo.jp/article/mazda-cx5-openai-ai-design/)

OpenAIは12月9日、マツダとの共同研究の成果を公表した。AstraがSiemens NXで形状を作り、メッシュ化して衝突シミュレーションを繰り返した結果、バンパー裏のクラッシュカンは出発点の形状より軽く、同じ最大荷重のまま約2倍のエネルギーを吸収した。16体のエージェントによる車体全体の探索では、CX-5の空気抵抗を推定9.3％下げる形状も見つけた。いずれもシミュレーション上の結果だ。

## AMDが空間知能の研究企業World Labsを買収

- カテゴリー: 業界・企業
- 時期: 11月16日
- 旧順位: 前版85位（旧95位）
- 出典: [AMD](https://newsroom.amd.com/news/amd-completes-acquisition-world-labs/)

AMDはフェイフェイ・リー氏らが創業したWorld Labsの買収完了を発表した。現実の空間構造を学び、仮想世界を作るモデルの研究チームが半導体メーカーに加わった。

## SpaceX、開発支援ツールCursorの開発元を買収

- カテゴリー: 業界・企業
- 時期: 8月14日
- 旧順位: 前版86位（旧81位）
- 出典: [SpaceXの米SEC提出書類](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm)

SpaceXはAnysphereの買収を完了。米証券取引委員会への提出書類によると、取引の基準となる株式価値は600億ドル、米国会計基準に従った取得対価は425億ドルだった。両者は算定の基準が異なる。

<!-- ===================== 91〜100位 ===================== -->

## AIと著作権、米独印で司法判断が相次ぐ。Anthropicの15億ドル和解も最終承認

- カテゴリー: 法制度・国際統治
- 時期: 7〜9月
- 旧順位: 前版87〜90位を統合
- 出典: [Anthropic和解サイト](https://www.anthropiccopyrightsettlement.com/) ／ [第3巡回区控訴裁判決](https://cases.justia.com/federal/appellate-courts/ca3/25-2153/25-2153-2026-09-30.pdf) ／ [バイエルン州司法当局](https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php) ／ [デリー高裁決定](https://delhihighcourt.nic.in/app/showFileJudgment/ABL24072026SC10282024_171649.pdf#page=135)

米連邦地裁は7月20日、海賊版書籍の取得などを巡るBartz事件で、作家らとAnthropicの15億ドルの和解を最終承認した。米第3巡回区控訴裁は9月29日、ROSSが競合する法律検索AIのためにWestlawの判例要旨を利用した事案でフェアユースを認めなかった。ミュンヘン第1地方裁判所は7月31日に著作権管理団体GEMAによるSunoへの請求の大部分を認め、デリー高裁は7月24日、通信社ANIがOpenAIに求めた仮差し止めを退けた。

いずれも個別の事案や手続きに関する判断で、AIの学習一般の適法性を一括して決めたものではない。

## AIを含むソフトウェアも対象に。EU改正製造物責任指令の国内法化期限

- カテゴリー: 法制度・国際統治
- 時期: 12月9日
- 旧順位: 前版91位（旧73位）
- 出典: [EU指令2024/2853](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A32024L2853)

EU加盟国が国内法を整備する期限を迎えた。指令はソフトウェアを製造物に含め、欠陥に起因する損害の賠償責任を定める。個々の国の立法完了や、すべてのAIへの一律適用を意味するものではない。

## 米モンタナ州の選挙ディープフェイク規制、原告団体への執行を差し止め

- カテゴリー: 法制度・国際統治
- 時期: 9月17日報道
- 旧順位: 前版92位（旧89位）
- 出典: [Reuters](https://www.reuters.com/legal/government/us-judge-blocks-montana-enforcing-deepfake-election-ads-law-against-conservative-2026-09-17/)

Reutersによると、連邦判事は州が選挙関連の合成コンテンツを規制する法律を原告団体に適用することを差し止めた。特定の当事者への適用を巡る判断で、州法全体の効力については別の問題が残る。

## AdobeがFireflyに複数社の生成AIと編集機能を集約

- カテゴリー: サービス・製品
- 時期: 11月
- 旧順位: 前版93位（旧76位）
- 出典: [Adobe MAX](https://news.adobe.com/news/2026/11/adobe-firefly-expands)

Adobeは、利用者が言葉で目的を伝えるとCreative Agentが複数の制作ツールや外部AIを組み合わせる仕組みを発表。素材の生成から仕上げの編集までを同じ環境で進められるようにする。

## Mistral AI、欧州の独自AI基盤に向け30億ユーロ調達

- カテゴリー: 業界・企業
- 時期: 9月
- 旧順位: 前版94位（旧39位）
- 出典: [Mistral AI](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/)

仏Mistral AIはシリーズDで30億ユーロを調達し、出資後の評価額は210億ユーロを超えたと発表した。独自に運用できるモデルの開発と、そのための計算基盤の拡大に取り組む。

## 欧州の官民が非営利のAI研究所を目指すEFAIを発足

- カテゴリー: 業界・企業
- 時期: 12月
- 旧順位: 前版95位（旧66位）
- 出典: [フランス大統領府](https://www.elysee.fr/en/emmanuel-macron/2026/12/02/europe-launches-efai-a-landmark-public-private-venture-to-pioneer-sovereign-ai-research)

欧州の各国政府、欧州委員会と民間企業が研究所の設立準備に着手した。公的な計算資源と民間資金を組み合わせ、成果を公開する研究拠点を作る構想だ。

## アフリカ連合、デジタル政策の閣僚会合でAIとデータ統治を議題に

- カテゴリー: 法制度・国際統治
- 時期: 10月29〜30日
- 旧順位: 前版96位（旧65位）
- 出典: [アフリカ連合の会合資料](https://au.int/sites/default/files/mediadvisories/MEDIA%20ADVISORY-%20Ministerial%20Session%20-%20STC.pdf#page=1)

アフリカ連合はガボンのリーブルビルでの閣僚会合に向け、AIとデータのガバナンスをデジタル変革戦略の課題に掲げた。大陸全体の政策を各国の投資や実施体制にどう結びつけるかが焦点となる。

## 華為雲、「昇騰950」を使うクラウドの世界展開計画を公表

- カテゴリー: 業界・企業
- 時期: 9月18日発表
- 旧順位: 前版97位（旧67位）
- 出典: [Huawei Cloud](https://www.huaweicloud.com/partners/support/news/latestnews/20260918.html)

Huawei Cloudは自社製チップを使う計算クラスターについて、中国国内は9月30日、世界向けは11月30日に商用展開する日程を公表した。ここで確認したのは提供計画で、実際の稼働規模は含まない。

## OpenAI、評価額1.25兆ドルで110億ドル分の資金調達を完了と報道

- カテゴリー: 業界・企業
- 時期: 11月6日報道
- 旧順位: 前版98位（旧38位）
- 出典: [Bloomberg](https://bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value)

BloombergはOpenAIが資金調達のうち110億ドル分を完了したと伝えた。1.25兆ドルは取引が前提とする企業評価額で、調達した現金の額とは異なる。

## 英中銀、巨大クラウド企業の負債と契約上の約束が4兆ドル超と推計

- カテゴリー: 業界・企業
- 時期: 11月
- 旧順位: 前版99位（旧93位）
- 出典: [イングランド銀行 金融安定報告](https://www.bankofengland.co.uk/financial-stability-report/2026/november-2026)

イングランド銀行は大手クラウド事業者の負債に、貸借対照表に載らない将来の契約上の支払い約束などを加えた潜在的な負担を推計した。AI専用の借入額とみなすことはできない。
