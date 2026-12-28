const projects = [
  {title:'教育・情報誌のデザインと制作進行',description:'Ｓｋｙ株式会社で教育関係者向け情報誌「学校とICT」、情報セキュリティ分野の「SKYSEA NEWS」などの誌面を制作しています。',details:[['SCOPE','「学校とICT」は47,000部・年6回・1号56〜64ページ。毎号3〜7コンテンツのデザイン・レイアウトを担当。'],['ROLE','ライターを含む約7名の制作チームで校正依頼の時期調整、確認状況の把握、入稿、色校正の返却、承認依頼、納品までの進行管理を担当。'],['APPROACH','確認が滞る場合は関係者に働きかけ、上司と相談しながら校正と関係者チェックの進め方を調整。日程に合わせて制作フローを改善しています。']]},
  {title:'紙・Web・LINEをつなぐ、伝え方の改善',description:'教員向けオンラインセミナーや教育支援ソフトの教材紹介で、読み手のメリットが具体的に伝わる構成とコピーを工夫しています。',details:[['IMPROVEMENT','教員向けオンラインセミナーのLINE告知画像で、体験できる内容と、無料・途中入退室OKなど参加しやすい条件を明示しました。見直し後、クリック数が増加しました。'],['TEAM RESULT','「2学期の発表ノート教材」では、元教員の企画担当者と連携。チームの施策としてLINEクリックユーザー361人・Web閲覧1,130件・教材ダウンロード230件につながりました。'],['MEASUREMENT','上司と共同で流入元を識別できるQRコードの導入を提案。GA4で紙媒体からの流入を確認し、同教材では誌面QRコード経由で約70件の流入を確認しています。']]},
  {title:'生成AIを活用した、制作業務の効率化',description:'生成AIとの対話によるコード生成を活用し、制作現場の定型作業や確認業務を支えるツールを作成しています。',details:[['VIDEO','PythonによるPowerPoint内の動画一括抽出・静止画取得アプリを作成。約300本の処理を約3時間→約20分に短縮（概算）。'],['QUALITY','Geminiを活用した校正・検版ツールを作成。画像内の誤植検知、修正前後のPDF比較、朱書きとの照合に活用し、目視確認を補助。'],['AUTOMATION','Adobe製品向けスクリプト、InDesignへのPDF自動配置、テキスト連結・配置調整を支援する仕組みを作成。GA4データの分析・可視化やアンケート結果のWeb可視化にも取り組んでいます。']]} ,
  {title:'イラストレーションの企画・ディレクション',description:'伝えたい内容に合わせてイラストを企画・発注し、デザインへ展開。調査結果の可視化にも図やイラストを活用してきました。',details:[['POPPY','ペタビット株式会社で、通信教材「ポピー」の外表紙を約1年半担当。企画考案、進捗管理、イラスト発注、デザイン制作まで一貫して進行。'],['VISUALIZE','受験生・保護者やアウトドアブランドのユーザー意識を調査。図やイラストで可視化し、チーム・クライアントと認識を共有。'],['ROLE','職務経歴書に記載されている担当範囲は、企画・イラスト発注・デザイン制作・調査結果の可視化です。']]},
  {title:'リサーチから企画・改善へ',description:'読み手やユーザーの理解と、制作後の反応の確認。定性・定量の両面から、よりよい伝え方を探してきました。',details:[['USER RESEARCH','アンケートによる定量調査、デプスインタビュー等の定性調査、カスタマージャーニーマップ作成・ペルソナ分析を経験。'],['PROPOSAL','朝日学情と連携し、月桂冠の新卒採用サイト改修に向けた市場調査・提案資料を作成。自動車ディーラーの採用サイト・採用パンフレットの提案に向けた市場動向の整理も担当し、受注に貢献。'],['ANALYSIS','GA4とUTMパラメーターで流入・反応を確認。生成AIによる分析・可視化も活用し、数値を企画・デザインの改善につなげる取り組みを進めています。']]}
];

projects[1].title='LINE公式アカウントの案内チラシ';
projects[1].description='SKYMENU Cloud公式LINEの登録案内チラシ。新学期は新任の先生向けに配信内容を一覧で見せ、ほかの号ではチャット機能を打ち出したり、「友だち登録はお済みですか？」と問いかけたりと、号ごとに見せ方を変えました。情報誌「学校とICT」に同封し、1回の配布で約100〜200名の登録増加につながっています。';
projects[1].images=[
 {src:'assets/line-chat.webp',width:1132,height:1600,caption:'チャット質問サービスの開始案内',alt:'SKYMENU Cloud LINE公式アカウントのチャット質問サービス開始を案内するチラシ'},
 {src:'assets/line-registration.webp',width:1132,height:1600,caption:'公式アカウント・配信内容の紹介',alt:'イベント案内、実践事例、新機能情報とチャット質問を紹介するLINE登録案内チラシ'},
 {src:'assets/line-0017.webp',width:1132,height:1600,caption:'実践事例・イベント情報の案内',alt:'実践事例やイベント情報、チャット質問の利用を案内するLINE公式アカウントのチラシ'},
 {src:'assets/line-2023.webp',width:1132,height:1600,caption:'授業づくりに役立つ情報の紹介',alt:'実践事例、教材、イベント情報とぱっと見活用法の配信を紹介するLINE公式アカウントのチラシ'}
];

projects[4].title='タラスブルバ｜ペルソナ分析・カスタマージャーニーマップ';
projects[4].description='アウトドアへの関心の有無でユーザーを分け、各4タイプのペルソナを整理。認知・情報収集から比較、検討、購入に至る行動や思考、感情の変化を可視化したリサーチ資料です。';
projects[4].detailLabel='整理した内容';
projects[4].details=[['PERSONA','アウトドアに関心がある人・ない人それぞれ4タイプを設定し、属性や行動の特徴、ゴール・課題点を整理。'],['JOURNEY','認知興味・情報収集・比較・検討・アウトドア製品購入の5フェーズで、場所、チャネル、行動・タッチポイント、思考、感情曲線を整理。'],['INSIGHT','関心がある人とない人の違いを比較し、既存コミュニティからの情報収集、実物を試す体験、日常で使える製品への関心など、アプローチを考えるためのインサイトをまとめています。']];
projects[4].images=[{"src": "assets/taras-boulba-cjm-1.webp", "caption": "関心がある人のペルソナ", "alt": "タラスブルバのリサーチ資料：関心がある人のペルソナ", "width": 2000, "height": 1415}, {"src": "assets/taras-boulba-cjm-2.webp", "caption": "関心がある人のカスタマージャーニー", "alt": "タラスブルバのリサーチ資料：関心がある人のカスタマージャーニー", "width": 2200, "height": 1556}, {"src": "assets/taras-boulba-cjm-3.webp", "caption": "関心がない人のペルソナ", "alt": "タラスブルバのリサーチ資料：関心がない人のペルソナ", "width": 2200, "height": 1556}, {"src": "assets/taras-boulba-cjm-4.webp", "caption": "関心がない人のカスタマージャーニー", "alt": "タラスブルバのリサーチ資料：関心がない人のカスタマージャーニー", "width": 2200, "height": 1556}];

function itemRatio(item){return (item.previewHeight||item.height||1600)/(item.previewWidth||item.width||1132)}
const isLongArtwork=item=>(item.height||1600)/(item.width||1132)>3;
// 「改善前」はグレー、「改善後」は青で統一する（画像の中の表記も同じ色）。
function appendMarked(caption,text){
  for(const part of text.split(/(改善[前後](?!の))/)){
    if(!/^改善[前後]$/.test(part)){caption.append(part);continue;}
    const mark=document.createElement('span');mark.className=part==='改善前'?'mark-before':'mark-after';mark.textContent=part;caption.append(mark);
  }
}
function createArtworkFigure(item,label,className,openAll){
  const figure=document.createElement('figure');figure.className=className;
  const link=document.createElement('a');link.href=item.src;link.setAttribute('aria-label',item.caption+(openAll?'を拡大（この作品の全画像を並べて表示）':'を拡大表示'));
  const img=document.createElement('img');img.src=item.previewSrc||item.src;img.alt=item.alt;
  img.width=item.previewWidth||item.width||1132;img.height=item.previewHeight||item.height||1600;img.decoding='async';img.loading='lazy';
  link.append(img);
  const caption=document.createElement('figcaption');
  appendMarked(caption,label+(isLongArtwork(item)?'（上部プレビュー・クリックで全体）':''));
  if(item.clicks){
    const result=document.createElement('strong');result.textContent='クリック数：'+item.clicks;
    caption.append(document.createElement('br'),result);
  }
  if(item.pages){
    link.setAttribute('aria-label',item.caption+'の記事全体（全'+item.pages.length+'見開き）を表示');link.setAttribute('aria-haspopup','dialog');
    const note=document.createElement('span');note.className='flyer-pages-note';note.textContent='クリックで記事をすべて読む（全'+item.pages.length+'見開き）';
    caption.append(document.createElement('br'),note);
  }
  link.addEventListener('click',event=>{
    event.preventDefault();
    if(item.pages)openPageList(item.caption.replace('（見開き）',''),item.pages,{numbered:true});
    else if(openAll)openAll();
    else openImage(link.href,img.alt,label,isLongArtwork(item));
  });
  figure.append(link,caption);return figure;
}
// 複数点の作品は、切り替えなしで全点を並べ（点数が多い作品は代表のみ表示し、残りは折りたたむ）、どれを押しても全点を並べた拡大表示を開く（記事の中面を持つ作品は記事ごとに開く）。3点以上は縦長3列・横長2列（スマホは縦長2列・横長1列）。
// カードタイプのLINE配信：拡大表示では、実際と同じように右へスライドしてカードをめくる。画面に全部入るときは並べるだけ。
function createSlider(item){
  const frame=document.createElement('div');frame.className='card-frame';
  const track=document.createElement('div');track.className='card-track';track.tabIndex=0;track.setAttribute('role','group');track.setAttribute('aria-label',item.caption+'。横に並ぶ画像'+item.slides.length+'枚');
  item.slides.forEach(slide=>{
    const img=document.createElement('img');img.src=slide.src;img.alt=slide.alt;img.width=slide.width;img.height=slide.height;img.decoding='async';img.loading='lazy';img.draggable=false;
    track.append(img);
  });
  const bar=document.createElement('div');bar.className='card-bar';
  const hint=document.createElement('span');hint.className='card-hint';hint.textContent='右へスライド';
  const count=document.createElement('span');count.className='card-count';
  const step=()=>track.children[1].offsetLeft-track.children[0].offsetLeft;
  const max=()=>track.scrollWidth-track.clientWidth;
  const current=()=>track.scrollLeft>=max()-2&&max()>0?item.slides.length-1:Math.min(item.slides.length-1,Math.round(track.scrollLeft/step()));
  const move=by=>track.scrollTo({left:Math.min(max(),(current()+by)*step()),behavior:motionPreference.matches?'auto':'smooth'});
  const [prev,next]=[['前のカードへ','‹',-1],['次のカードへ','›',1]].map(([label,mark,by])=>{
    const button=document.createElement('button');button.type='button';button.className='card-arrow';button.setAttribute('aria-label',label);button.textContent=mark;button.addEventListener('click',()=>move(by));return button;
  });
  const update=()=>{bar.hidden=max()<=2;const i=current();count.textContent=(i+1)+' / '+item.slides.length;prev.disabled=i===0;next.disabled=i===item.slides.length-1};
  track.addEventListener('scroll',update,{passive:true});
  new ResizeObserver(update).observe(track);
  bar.append(hint,count,prev,next);frame.append(track,bar);
  return frame;
}
// 大きさのちがう画像を、同じ大きさの範囲（4:5。改善前後の比較は横長）に収めた一覧用のサムネイル。背景は付けず、下端と左端をそろえる。＋と枚数は、画像の文字に重ならないように画像の下へ置く。
function createTile(item,openAll){
  const slide=item.slides?.[0];
  const figure=createArtworkFigure(slide?{...slide,caption:item.caption}:item,item.caption,'flyer-pair-item is-tile'+(item.compare?' is-wide':''),openAll);
  const link=figure.querySelector('a'),ratio=itemRatio(slide||item),frame=item.compare?.78:1.25,width=Math.min(1,frame/ratio);
  figure.style.setProperty('--tile-image',width*100+'%');
  if(slide){const badge=document.createElement('span');badge.className='tile-count';badge.textContent=item.badge;figure.querySelector('figcaption').prepend(badge);}
  return figure;
}
function createGallery(items,title='',allLabel='',tiles=false){
  const gallery=document.createElement('div');gallery.className='flyer-gallery';
  if(items.length===1){
    const [item]=items,figure=createArtworkFigure(item,item.caption,'flyer-main'),img=figure.querySelector('img');
    img.classList.toggle('portrait-artwork',itemRatio(item)>1.15);img.classList.toggle('long-artwork',isLongArtwork(item));
    gallery.append(figure);return gallery;
  }
  if(items.length===2){
    gallery.classList.add('flyer-pair-gallery');
    if(items.every(item=>itemRatio(item)>1))gallery.classList.add('is-portrait-pair');
  }else gallery.classList.add('flyer-all-gallery');
  const hasPages=items.some(item=>item.pages);
  const folds=items.some(item=>item.pick),rest=[];
  items.forEach((item,index)=>{
    const openAll=hasPages?undefined:()=>openWork(title||'作品画像',items,index);
    const figure=tiles?createTile(item,openAll):createArtworkFigure(item,(folds?'':(index+1)+' / '+items.length+'　')+item.caption,'flyer-pair-item',openAll);
    if(!tiles&&itemRatio(item)<.84)figure.classList.add('is-wide');
    if(!tiles&&isLongArtwork(item))figure.classList.add('is-long');
    if(folds&&!item.pick){figure.hidden=true;rest.push(figure);}
    gallery.append(figure);
  });
  // 点数が多い作品は、pick を付けた代表だけを見せ、残りはボタンで開く。
  if(folds){
    const more=document.createElement('button');more.type='button';more.className='flyer-view-all flyer-more';
    const setOpen=open=>{rest.forEach(figure=>{figure.hidden=!open});more.setAttribute('aria-expanded',String(open));more.textContent=open?'閉じる':'残りの'+rest.length+'点も見る'};
    more.addEventListener('click',()=>{
      const open=more.getAttribute('aria-expanded')!=='true';setOpen(open);
      if(!open)more.scrollIntoView({block:'center'});
    });
    setOpen(false);gallery.append(more);
  }
  if(allLabel){
    const allPages=items.flatMap(item=>item.pages||[item]);
    const all=document.createElement('button');all.type='button';all.className='flyer-view-all';all.setAttribute('aria-haspopup','dialog');
    all.textContent=allLabel+'（全'+allPages.length+'見開き）';
    all.addEventListener('click',()=>openPageList(title||'作品画像',allPages));
    gallery.append(all);
  }
  return gallery;
}

projects.push({title:'UNION｜タベゴロー卓上カレンダー',description:'UNIONのバナナのキャラクター「タベゴロー」を用いた卓上カレンダー。日付に加え、卸売市場の休市日・開市日を記号で掲載した、仕事で使えるカレンダーです。トムソン加工（型抜き）を使い、台紙のバナナ形の窓から見える色が、1月から12月にかけて緑から黄色へ変わり、バナナがだんだん熟れていく様子を表現しました。紙面の下部では毎年、バナナの豆知識や、育成から黄色く熟れて販売されるまでの流れをイラストで紹介し、LINEスタンプへの誘導も盛り込みました。',details:[]});

projects[5].images=[
 {src:'assets/union-calendar-1.webp',caption:'卓上カレンダーの全体写真',alt:'UNIONのロゴとタベゴロー、卸売市場の休市日・開市日を掲載した2021年1月の卓上カレンダー',width:2400,height:1800},
 {src:'assets/union-calendar-2.webp',caption:'紙面下部｜バナナの豆知識、販売までの流れ、LINEスタンプの案内',alt:'タベゴローのイラスト、バナナの豆知識、育成から販売までの流れの図解、LINEスタンプの案内を掲載したカレンダーの紙面',width:2400,height:1800}
];
projects[3].title='通信教材「ポピー」｜外表紙の企画・ディレクション';
projects[3].description='通信教材「ポピー」の外表紙を約1年半担当し、企画考案から進捗管理、デザイン制作まで進行しました。クイズの内容や配置するイラストの候補をクライアントに提示し、会話を重ねながら内容を決定。確定後はイラストレーターに外注し、修正依頼など細かく対応しました。各地の文化や名所を地図とクイズで紹介した、2019年度の外表紙を掲載しています。';
projects[3].details=[];
projects[3].images=[
 {pick:true,src:'assets/popy-6-2019-04.webp',width:2528,height:1700,caption:'小学ポピー6年・2019年4月号｜ヨーロッパ（1936年ベルリンオリンピック）',alt:'ヨーロッパの地図と1936年ベルリンオリンピックの聖火リレークイズを組み合わせた小学ポピー6年4月号の外表紙'},
 {src:'assets/popy-5-2019-05.webp',width:2505,height:1700,caption:'小学ポピー5年・2019年5月号｜アメリカ（1996年アトランタオリンピック）',alt:'アメリカの地図と1996年アトランタオリンピックの聖火リレークイズを組み合わせた小学ポピー5年5月号の外表紙'},
 {src:'assets/popy-6-2019-06.webp',width:2517,height:1700,caption:'小学ポピー6年・2019年6月号｜中国（2008年ペキンオリンピック）',alt:'中国の地図と2008年ペキンオリンピックの聖火リレークイズを組み合わせた小学ポピー6年6月号の外表紙'},
 {pick:true,src:'assets/popy-5-2019-07.webp',previewSrc:'assets/thumb/popy-5-2019-07.webp',previewWidth:1000,previewHeight:675,width:2517,height:1700,caption:'小学ポピー5年・2019年7月号｜オーストラリア（2000年シドニーオリンピック）',alt:'オーストラリアの地図と2000年シドニーオリンピックの聖火リレークイズを組み合わせた小学ポピー5年7月号の外表紙'},
 {src:'assets/popy-6-2019-08.webp',previewSrc:'assets/thumb/popy-6-2019-08.webp',previewWidth:1000,previewHeight:672,width:2528,height:1700,caption:'小学ポピー6年・2019年8月号｜ブラジル（2016年リオオリンピック）',alt:'ブラジルの地図と2016年リオオリンピックの聖火リレークイズを組み合わせた小学ポピー6年8月号の外表紙'},
 {src:'assets/popy-5-2019-09.webp',previewSrc:'assets/thumb/popy-5-2019-09.webp',previewWidth:1000,previewHeight:672,width:2528,height:1700,caption:'小学ポピー5年・2019年9月号｜スペイン（1992年バルセロナオリンピック）',alt:'スペインの地図と1992年バルセロナオリンピックの聖火リレークイズを組み合わせた小学ポピー5年9月号の外表紙'},
 {pick:true,src:'assets/popy-6-2019-10.webp',previewSrc:'assets/thumb/popy-6-2019-10.webp',previewWidth:1000,previewHeight:679,width:2505,height:1700,caption:'小学ポピー6年・2019年10月号｜イギリス（2012年ロンドンオリンピック）',alt:'イギリスの地図と2012年ロンドンオリンピックの聖火リレークイズを組み合わせた小学ポピー6年10月号の外表紙'},
 {src:'assets/popy-5-2019-11.webp',previewSrc:'assets/thumb/popy-5-2019-11.webp',previewWidth:1000,previewHeight:675,width:2517,height:1700,caption:'小学ポピー5年・2019年11月号｜イタリア（2006年トリノオリンピック）',alt:'イタリアの地図と2006年トリノオリンピックの聖火リレークイズを組み合わせた小学ポピー5年11月号の外表紙'},
 {src:'assets/popy-1-1.webp',previewSrc:'assets/thumb/popy-1-1.webp',previewWidth:1000,previewHeight:675,width:2517,height:1700,caption:'小学ポピー6年・2019年12月号｜カナダ（2010年バンクーバーオリンピック）',alt:'カナダの地図と2010年バンクーバーオリンピックの聖火リレークイズを組み合わせた小学ポピー6年12月号の外表紙'},
 {pick:true,src:'assets/popy-5-2020-01.webp',previewSrc:'assets/thumb/popy-5-2020-01.webp',previewWidth:1000,previewHeight:675,width:2517,height:1700,caption:'小学ポピー5年・2020年1月号｜ロシア（2014年ソチオリンピック）',alt:'ロシアの地図と2014年ソチオリンピックの聖火リレークイズを組み合わせた小学ポピー5年1月号の外表紙'}
];
projects.push({
 title:'病院｜利用体験の整理とデジタルサイネージ提案',
 description:'病院の利用経験者8名へのグループインタビューをもとに、待ち時間、接客、院内の情報提供に関するニーズを整理した資料です。良い体験・悪い体験を比較し、待ち時間・受付番号の表示、病気の説明、癒しの動画、院内マップなど、デジタルサイネージで届ける情報の提案につなげています。',
 detailLabel:'調査から提案への流れ',
 details:[['RESEARCH','調査人数と方法は掲載資料の記載に基づきます。ホワイトボード写真では、利用体験を付箋で分類し、待ち時間やコミュニケーションの課題を整理しています。'],['PROPOSAL','患者への情報提供に加え、病院の案内・求人、スタッフ向け教育や連絡事項の配信も提案。資料に示す導入メリットは提案段階のもので、実測された改善成果ではありません。']],
 images:[
  {src:'assets/hospital-research-1.webp',width:2200,height:1556,caption:'1. 病院経営・患者・業務の課題を整理',alt:'病院を取り巻く課題を病院経営、患者、業務の3つの視点で整理した資料'},
  {src:'assets/hospital-research-2.webp',width:2200,height:1556,caption:'2. グループインタビューからニーズを抽出',alt:'病院利用経験者8名へのグループインタビューから良い体験と悪い体験を比較しニーズを整理した資料'},
  {src:'assets/hospital-research-3.webp',width:2200,height:1556,caption:'3. ニーズをサイネージの配信内容へ展開',alt:'病院案内、患者とのコミュニケーション、スタッフ教育の3方向でデジタルサイネージの活用を提案した資料'},
  {src:'assets/hospital-workshop.webp',caption:'利用体験を整理したホワイトボード',alt:'病院での良い体験と悪い体験、情報提供の課題を付箋と手書きで整理したホワイトボード',width:2400,height:1350}
 ]
});
projects.push({
 title:'クラウディア｜2018年カレンダー',
 description:'ブライダル衣装の写真と月間カレンダーを組み合わせた、2018年のカレンダー。表紙と12か月分を掲載しています。',details:[],
 images:[1,3,4,5,6,7,8,9,10,11,12,13,14].map(page=>({src:'assets/kuraudia-'+page+'.webp',previewSrc:'assets/thumb/kuraudia-'+page+'.webp',pick:[3,8,11,14].includes(page),previewWidth:1000,previewHeight:673,width:2231,height:1501,caption:'2018年カレンダー｜'+(page===1?'表紙':(page-2)+'月'),alt:page===1?'「wedding CALENDAR 2018」の金色の文字を配置した2018年カレンダーの表紙':'ブライダル衣装の写真と日付を組み合わせた2018年'+(page-2)+'月のカレンダー'}))
});
projects.push({
 title:'クラウディア｜メルマガ「KLDnews」',
 description:'新作ドレス・タキシードやカタログの紹介、人気商品のランキングを届けるメールマガジン。共通のレイアウトを使いながら、各号のテーマに合わせて衣装写真と見出しを展開しています。各号の上部をプレビュー表示し、クリックすると縦長の全体をご覧いただけます。',details:[],
 images:[
  {src:'assets/kldnews-flower-dress.webp',previewSrc:'assets/kldnews-flower-dress-preview.webp',previewWidth:620,previewHeight:1180,width:620,height:4200,caption:'フラワードレスの紹介',alt:'フラワードレスの紹介と衣装の人気ランキングを掲載した縦長のクラウディアのメルマガ'},
  {src:'assets/kldnews-trend-dress.webp',previewSrc:'assets/kldnews-trend-dress-preview.webp',previewWidth:620,previewHeight:1180,width:620,height:4200,caption:'トレンドドレスの紹介',alt:'トレンドドレスの紹介と衣装の人気ランキングを掲載した縦長のクラウディアのメルマガ'},
  {src:'assets/kldnews-navy-tuxedo.webp',previewSrc:'assets/kldnews-navy-tuxedo-preview.webp',previewWidth:1240,previewHeight:2359,width:1240,height:8396,caption:'ネイビータキシードの紹介',alt:'ネイビータキシードの紹介と衣装の人気ランキングを掲載した縦長のクラウディアのメルマガ'},
  {src:'assets/kldnews-new-catalog.webp',previewSrc:'assets/kldnews-new-catalog-preview.webp',previewWidth:620,previewHeight:1180,width:620,height:4200,caption:'新カタログの紹介',alt:'新カタログの紹介と衣装の人気ランキングを掲載した縦長のクラウディアのメルマガ'},
  {src:'assets/kldnews-1.webp',previewSrc:'assets/kldnews-1-preview.webp',previewWidth:2200,previewHeight:4187,width:2200,height:14904,caption:'新作タキシードの紹介',alt:'新作タキシードの紹介と衣装の人気ランキングを掲載した縦長のクラウディアのメルマガ'}
 ]
});
// PDF portfolio: unique works only; original document is unchanged.
projects.push(...[
  {
    "title": "クラーク記念国際高等学校｜札幌校 学校案内",
    "description": "札幌校の特色を伝える学校案内。「安心感とやさしさ」を軸にパンフレット全体のデザインをディレクションしました。学習システムを見開きのピラミッド図で整理し、コースごとの特徴を写真・図・誌面構成で伝えています。",
    "details": [],
    "images": [
      {
        "src": "assets/clark-spread-2.webp",
        "width": 2404,
        "height": 1741,
        "caption": "学習システムの見開き",
        "alt": "クラーク記念国際高等学校｜札幌校 学校案内：学習システムの見開き"
      },
      {
        "src": "assets/clark-spread-3.webp",
        "width": 2404,
        "height": 1741,
        "caption": "カリキュラム・学校生活",
        "alt": "クラーク記念国際高等学校｜札幌校 学校案内：カリキュラム・学校生活"
      },
      {
        "src": "assets/clark-spread-4.webp",
        "width": 2404,
        "height": 1741,
        "caption": "留学・国際コース",
        "alt": "クラーク記念国際高等学校｜札幌校 学校案内：留学・国際コース"
      },
      {
        "src": "assets/clark-spread-6.webp",
        "width": 2404,
        "height": 1741,
        "caption": "スポーツ・多様な学習コース",
        "alt": "クラーク記念国際高等学校｜札幌校 学校案内：スポーツ・多様な学習コース"
      }
    ]
  },
  {
    "title": "タイガー｜抗菌メッキ製品の同梱チラシ",
    "description": "ケニファインシリーズの認知と購入促進を目的とした同梱チラシ。リピーターを対象に、製品の特徴から家庭での使い方、関連製品、購入サイトへと読み進められる構成を設計しました。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-kenifine-1.webp",
        "width": 1188,
        "height": 1681,
        "caption": "表面｜製品の特徴を図解",
        "alt": "タイガー｜抗菌メッキ製品の同梱チラシ：表面｜製品の特徴を図解"
      },
      {
        "src": "assets/portfolio-kenifine-2.webp",
        "width": 1188,
        "height": 1681,
        "caption": "裏面｜使用シーンと関連製品",
        "alt": "タイガー｜抗菌メッキ製品の同梱チラシ：裏面｜使用シーンと関連製品"
      }
    ]
  },
  {
    "title": "ダイイチ｜婦人服ブランドのリーフレット",
    "description": "高級婦人服の3ブランドを紹介するリーフレット。各ブランドのイメージに合わせて背景加工とレイアウトを制作。撮影前にデザインラフを作成し、カメラマンへ仕上がりのイメージを共有しました。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-daiichi-1.webp",
        "width": 1446,
        "height": 931,
        "caption": "表面｜3ブランドの世界観",
        "alt": "ダイイチ｜婦人服ブランドのリーフレット：表面｜3ブランドの世界観"
      },
      {
        "src": "assets/portfolio-daiichi-2.webp",
        "width": 1446,
        "height": 937,
        "caption": "裏面｜商品紹介",
        "alt": "ダイイチ｜婦人服ブランドのリーフレット：裏面｜商品紹介"
      }
    ]
  },
  {
    "title": "神戸市｜プロモーション用表紙・シンボル提案",
    "description": "神戸市の東京圏プロモーション業務の企画コンペに参加。アートディレクターの指示のもと、神戸の海（Harbor）と山（Hills）をシンボル化したマークと小冊子の表紙を提案しました。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-kobe-1.webp",
        "width": 1244,
        "height": 1760,
        "caption": "海と山を象徴する表紙案",
        "alt": "神戸市｜プロモーション用表紙・シンボル提案：海と山を象徴する表紙案"
      }
    ]
  },
  {
    "title": "パソナ｜きょうと福祉就活サポートプログラム",
    "description": "就職を目指す学生に向けた告知チラシ。親しみやすいメインビジュアルのイラストからデザインまで制作し、プログラムの特徴や参加の流れを読み取りやすく整理しました。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-welfare-1.webp",
        "width": 1188,
        "height": 1681,
        "caption": "表面｜イラストを用いた告知",
        "alt": "パソナ｜きょうと福祉就活サポートプログラム：表面｜イラストを用いた告知"
      },
      {
        "src": "assets/portfolio-welfare-2.webp",
        "width": 1188,
        "height": 1681,
        "caption": "裏面｜特徴・参加の流れ",
        "alt": "パソナ｜きょうと福祉就活サポートプログラム：裏面｜特徴・参加の流れ"
      }
    ]
  },
  {
    "title": "大阪エリア｜地図に使う施設イラスト",
    "description": "大阪府内の複数の地図に配置する施設イラストをIllustratorで制作。実際の建物の特徴をシンプルな形にまとめ、地図を制作するデザイナーが使いやすいデータへ調整しました。地図担当のデザイナーとチームで進めた案件です。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-osaka-1.webp",
        "width": 1568,
        "height": 1894,
        "caption": "施設・建物のイラスト",
        "alt": "大阪エリア｜地図に使う施設イラスト：施設・建物のイラスト"
      },
      {
        "src": "assets/portfolio-osaka-2.webp",
        "width": 1494,
        "height": 783,
        "caption": "名所・施設などのイラスト",
        "alt": "大阪エリア｜地図に使う施設イラスト：名所・施設などのイラスト"
      },
      {
        "src": "assets/portfolio-osaka-3.webp",
        "width": 1450,
        "height": 1013,
        "caption": "地図への展開例（チーム制作）",
        "alt": "大阪エリア｜地図に使う施設イラスト：地図への展開例（チーム制作）"
      }
    ]
  },
  {
    "title": "中村藤吉本店｜オンラインストアへの誘導カード提案",
    "description": "店舗でのコミュニケーションをきっかけにオンラインストアへ誘導するカードを企画・提案。抹茶パフェと生茶ゼリーを題材に、印象に残るイラストとデザインを制作しました。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-nakamura-1.webp",
        "width": 469,
        "height": 774,
        "caption": "A案｜抹茶パフェ",
        "alt": "中村藤吉本店｜オンラインストアへの誘導カード提案：A案｜抹茶パフェ"
      },
      {
        "src": "assets/portfolio-nakamura-2.webp",
        "width": 469,
        "height": 774,
        "caption": "B案｜生茶ゼリー",
        "alt": "中村藤吉本店｜オンラインストアへの誘導カード提案：B案｜生茶ゼリー"
      }
    ]
  },
  {
    "title": "学情｜採用バナーのイラスト",
    "description": "朝日学情ナビに掲載する企業の採用募集バナーを制作。イラストラフをクライアントに確認してもらいながら、段階的に仕上げました。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-gakujo-1.webp",
        "width": 1040,
        "height": 570,
        "caption": "採用募集用Webバナー",
        "alt": "学情｜採用バナーのイラスト：採用募集用Webバナー"
      }
    ]
  },
  {
    "title": "料理をテーマにした年賀状",
    "description": "社内スタッフに配る年賀状を、イラストからデザインまで制作。料理をテーマに展開し、イラストはPhotoshopを使って描いています。",
    "details": [],
    "images": [
      {
        "src": "assets/portfolio-newyear-1.webp",
        "width": 658,
        "height": 955,
        "caption": "2019年｜鍋料理",
        "alt": "料理をテーマにした年賀状：2019年｜鍋料理"
      },
      {
        "src": "assets/portfolio-newyear-2.webp",
        "width": 1128,
        "height": 763,
        "caption": "2020年｜チーズとねずみ",
        "alt": "料理をテーマにした年賀状：2020年｜チーズとねずみ"
      }
    ]
  }
]);
projects.push(...[
  {
    "title": "ノートルダム｜保護者向け学校広報物",
    "description": "保護者の方へ配布する学校広報物「Notre Dame Times」。先生からの指示に沿って制作を担当しました。海外研修の様子や学校生活、保護者への案内を写真とともに掲載しています。",
    "details": [],
    "images": [
      {
        "src": "assets/notredame-1.webp",
        "width": 2381,
        "height": 1684,
        "caption": "表紙・裏表紙",
        "alt": "表紙・裏表紙"
      },
      {
        "src": "assets/notredame-2.webp",
        "width": 2381,
        "height": 1684,
        "caption": "中面｜オーストラリア海外研修・学校生活",
        "alt": "中面｜オーストラリア海外研修・学校生活"
      }
    ]
  },
  {
    "title": "アシックス｜展示会用製品紹介パネル",
    "description": "アシックスの展示会で使用する、木製バット「OIL FINISH WOOD」の製品紹介パネル。オイルフィニッシュ加工の特徴、ウレタン塗装との違い、使用選手のコメントを横長の展示用パネルにまとめています。",
    "details": [],
    "images": [
      {
        "src": "assets/asics-1.webp",
        "width": 3200,
        "height": 873,
        "caption": "OIL FINISH WOOD｜展示会パネル",
        "alt": "OIL FINISH WOOD｜展示会パネル"
      }
    ]
  }
]);


// USB作品の追加（2026-10-25）
projects[0].images=[{"src": "assets/ict-04.webp", "width": 2600, "height": 1851, "caption": "文部科学省に聞く｜生成AIを教師のパートナーに（見開き）", "alt": "情報誌「学校とICT」の誌面：文部科学省に聞く｜生成AIを教師のパートナーに"}, {"src": "assets/ict-01.webp", "width": 2600, "height": 1851, "caption": "解説｜校務DXの現状と生成AIの利活用（見開き）", "alt": "情報誌「学校とICT」の誌面：解説｜校務DXの現状と生成AIの利活用"}, {"src": "assets/ict-06.webp", "width": 2600, "height": 1851, "caption": "インタビュー｜今こそ教師の指導性の発揮を（見開き）", "alt": "情報誌「学校とICT」の誌面：インタビュー｜今こそ教師の指導性の発揮を"}, {"src": "assets/ict-07.webp", "width": 2600, "height": 1851, "caption": "レポート｜学校とICTフォーラム2026 対談（見開き）", "alt": "情報誌「学校とICT」の誌面：レポート｜学校とICTフォーラム2026 対談"}, {"src": "assets/ict-08.webp", "width": 2600, "height": 1851, "caption": "インタビュー｜教職員同士のコミュニケーションで「チームで働く学校」へ（見開き）", "alt": "情報誌「学校とICT」の誌面：インタビュー｜教職員同士のコミュニケーションで「チームで働く学校」へ"}, {"src": "assets/ict-13.webp", "width": 2600, "height": 1851, "caption": "Information｜発表ノート教材の紹介・SKYMENU Cloud オンラインセミナー（見開き）", "alt": "情報誌「学校とICT」の誌面：Information｜発表ノート教材の紹介・SKYMENU Cloud オンラインセミナー（見開き）"}, {"src": "assets/ict-12.webp", "width": 2600, "height": 1851, "caption": "製品紹介｜マインドシート（見開き）", "alt": "情報誌「学校とICT」の誌面：製品紹介｜マインドシート"}, {"src": "assets/ict-10.webp", "width": 2600, "height": 1878, "caption": "Teacher's Community Site｜「先生教えて！」から質問をピックアップ（見開き）", "alt": "情報誌「学校とICT」の誌面：Teacher's Community Site｜「先生教えて！」から質問をピックアップ"}, {"src": "assets/ict-11.webp", "width": 2600, "height": 1851, "caption": "お知らせ｜SKYMENUエキスパートTeacher募集（見開き）", "alt": "情報誌「学校とICT」の誌面：お知らせ｜SKYMENUエキスパートTeacher募集"}];
// 2見開き目以降。ギャラリーには記事の1見開き目だけを出し、クリックで記事全体を開く。
for(const [id,count] of [['04',4],['01',4],['06',4],['07',4],['08',3]]){
  const item=projects[0].images.find(image=>image.src==='assets/ict-'+id+'.webp');
  item.pages=[item];
  for(let n=2;n<=count;n++)item.pages.push({...item,pages:undefined,src:'assets/ict-'+id+'-p'+n+'.webp',caption:item.caption.replace('（見開き）','（'+n+'見開き目）'),alt:item.alt+'（'+n+'見開き目）'});
}
// 一覧の小さい画像は軽い縮小版を使う（原寸を9枚同時に読むとスマホで重いため）。
for(const item of projects[0].images)item.thumbSrc=item.src.replace('assets/','assets/thumb/');
projects[0].phraseTitle=true;
projects[0].allLabel='全記事・全ページを並べて見る';
projects[0].title='「学校とICT」｜SKYMENU導入校・教育委員会向け情報誌';
projects[0].description='学習活動ソフトウェア「SKYMENU」を導入している教育委員会・学校に無料で届ける、ICT活用教育の情報誌（偶数月発行）。文部科学省への取材記事や有識者インタビュー、全国の学校の実践事例などを掲載しています。レイアウト〜印刷までの進行管理を担当しました。';
projects[0].details=[['TEAM','ライターを含む約7名の制作チームで、取材記事の執筆から校正、進行管理までを分担しています。']];
const usb={};
usb.line=projects.push({"title": "SKYMENU Cloud LINE公式アカウント｜配信画像・バナー", "description": "SKYMENU CloudのLINE公式アカウントで教員向けに配信した画像。オンラインセミナーや勉強会の告知、実践事例、発表ノート教材、活用術の紹介などです。", "images": [{"src": "assets/line-community-before-after.webp", "clicks": "約240件 → 300件以上", "width": 1660, "height": 890, "caption": "発表ノート教材の活用事例告知（左：改善前／右：改善後）", "alt": "LINEの活用事例告知の比較。改善前は活用事例の紹介、改善後は先生方が投稿した発表ノート教材の具体例を掲載", "pick": true, "compare": true}, {"src": "assets/line-before-after.webp", "clicks": "従来の目安 約120〜140件 → 248件", "width": 1660, "height": 1290, "caption": "オンラインセミナー告知の改善（左：改善前／右：改善後）", "alt": "LINEのオンラインセミナー告知画像の改善前と改善後の比較。改善後は体験できる内容に加え、無料・途中入退室OKなどの参加条件を示している", "pick": true, "compare": true}, {"src": "assets/line-mykatsuyo-tall.webp", "width": 900, "height": 1520, "caption": "「マイ活用」テーマ：「背景画像の設定」の活用（改善後）", "alt": "LINE公式アカウントの配信画像：コミュニティサイト「マイ活用」の紹介。2つの事例を縦長の1枚で見せている", "pick": true}, {"caption": "「マイ活用」テーマ：グループフォルダ（改善前）", "slides": [{"src": "assets/line-card-folder-1.webp", "width": 780, "height": 701, "caption": "グループフォルダ「写真を保存し、クラスで共有」", "alt": "LINE公式アカウントの配信画像：グループフォルダ「写真を保存し、クラスで共有」"}, {"src": "assets/line-card-folder-2.webp", "width": 780, "height": 701, "caption": "グループフォルダ「課題や資料を保存 ペーパレスへ」", "alt": "LINE公式アカウントの配信画像：グループフォルダ「課題や資料を保存 ペーパレスへ」"}, {"src": "assets/line-card-folder-3.webp", "width": 780, "height": 701, "caption": "グループフォルダ「自主勉強ノートを共有」", "alt": "LINE公式アカウントの配信画像：グループフォルダ「自主勉強ノートを共有」"}], "badge": "カード3枚", "pick": true}, {"src": "assets/line-mindsheet.webp", "width": 900, "height": 1306, "caption": "新機能「マインドシート」の紹介", "alt": "LINE公式アカウントの配信画像：新機能「マインドシート」の紹介", "pick": true}, {"src": "assets/line-summer-ideas.webp", "width": 900, "height": 1262, "caption": "夏休みまでの活用アイデア3選", "alt": "LINE公式アカウントの配信画像：夏休みまでの活用アイデア3選", "pick": true}, {"src": "assets/line-seminar-june.webp", "width": 900, "height": 1353, "caption": "6月のオンラインセミナー告知", "alt": "LINE公式アカウントの配信画像：6月のオンラインセミナー告知", "pick": true}, {"src": "assets/line-msg-10.webp", "width": 682, "height": 957, "caption": "オンラインセミナー「はじめてのSKYMENU」", "alt": "LINE公式アカウントの配信画像：オンラインセミナー「はじめてのSKYMENU」", "pick": true}, {"src": "assets/line-annual-update.webp", "width": 900, "height": 1074, "caption": "年次更新の操作ガイド・説明動画の案内", "alt": "LINE公式アカウントの配信画像：年次更新の操作ガイド・説明動画の案内"}, {"src": "assets/line-seminar-schedule.webp", "width": 900, "height": 973, "caption": "2025年度のセミナー日程と3月のオンラインセミナー告知", "alt": "LINE公式アカウントの配信画像：2025年度のセミナー日程と3月のオンラインセミナー告知"}, {"src": "assets/line-banner-3.webp", "width": 896, "height": 1225, "caption": "オンライン勉強会「探究的な学びを充実させる授業づくり」", "alt": "LINE公式アカウントの配信画像：オンライン勉強会「探究的な学びを充実させる授業づくり」"}, {"src": "assets/line-msg-02.webp", "width": 900, "height": 1326, "caption": "EDIX東京 校務用スマートフォン整備の相談案内", "alt": "LINE公式アカウントの配信画像：EDIX東京 校務用スマートフォン整備の相談案内"}, {"src": "assets/line-msg-01.webp", "width": 678, "height": 1004, "caption": "EDIX東京 講演の案内", "alt": "LINE公式アカウントの配信画像：EDIX東京 講演の案内"}, {"src": "assets/line-msg-04.webp", "width": 678, "height": 1027, "caption": "オンライン座談会「校内研修のリ・デザイン」", "alt": "LINE公式アカウントの配信画像：オンライン座談会「校内研修のリ・デザイン」"}, {"src": "assets/line-msg-08.webp", "width": 676, "height": 854, "caption": "ITスキル・リテラシー教材の案内", "alt": "LINE公式アカウントの配信画像：ITスキル・リテラシー教材の案内"}, {"src": "assets/line-msg-06.webp", "width": 678, "height": 848, "caption": "11・12月のオンラインセミナー告知", "alt": "LINE公式アカウントの配信画像：11・12月のオンラインセミナー告知"}, {"src": "assets/line-msg-09.webp", "width": 678, "height": 678, "caption": "活用事例の投稿募集", "alt": "LINE公式アカウントの配信画像：活用事例の投稿募集"}, {"src": "assets/line-msg-07.webp", "width": 900, "height": 918, "caption": "校内研修 投稿大公開", "alt": "LINE公式アカウントの配信画像：校内研修 投稿大公開"}, {"src": "assets/line-banner-1.webp", "width": 896, "height": 896, "caption": "実践事例の紹介（千葉県松戸市立上本郷第二小学校）", "alt": "LINE公式アカウントの配信画像：実践事例の紹介（千葉県松戸市立上本郷第二小学校）"}, {"src": "assets/line-case-pair.webp", "width": 1136, "height": 1383, "caption": "実践事例の紹介（千葉県習志野市立鷺沼小学校・茨城県ばら野学園 那珂市立菅谷西小学校）", "alt": "LINE公式アカウントの配信画像：小学校2校の実践事例を上下に並べた紹介。「導入5分で、ねらいを意識させる［発表ノート］教材」と「「伝える」手段を選択できる1年生に」"}, {"caption": "10・11月のオンラインセミナー告知", "slides": [{"src": "assets/line-card-seminar-1.webp", "width": 780, "height": 1028, "caption": "10・11月セミナーの開催案内", "alt": "LINE公式アカウントの配信画像：10・11月セミナーの開催案内"}, {"src": "assets/line-card-seminar-2.webp", "width": 780, "height": 1028, "caption": "「思考テンプレートで意見を整理しよう！」", "alt": "LINE公式アカウントの配信画像：「思考テンプレートで意見を整理しよう！」"}, {"src": "assets/line-card-seminar-3.webp", "width": 780, "height": 1028, "caption": "「効率よく教材を作ろう！」", "alt": "LINE公式アカウントの配信画像：「効率よく教材を作ろう！」"}, {"src": "assets/line-card-seminar-4.webp", "width": 780, "height": 1028, "caption": "「ライブ公開提出箱の操作方法を解説！」", "alt": "LINE公式アカウントの配信画像：「ライブ公開提出箱の操作方法を解説！」"}], "badge": "カード4枚"}, {"caption": "「先生教えて！」に届いた質問と先生方のコメント", "slides": [{"src": "assets/line-card-teacher-1.webp", "width": 780, "height": 701, "caption": "「先生教えて！」質問「三角形の敷き詰め教材を作成する方法は？」", "alt": "LINE公式アカウントの配信画像：「先生教えて！」質問「三角形の敷き詰め教材を作成する方法は？」"}, {"src": "assets/line-card-teacher-2.webp", "width": 780, "height": 701, "caption": "「先生教えて！」コメント「図形のしき詰め教材を作りました！」", "alt": "LINE公式アカウントの配信画像：「先生教えて！」コメント「図形のしき詰め教材を作りました！」"}, {"src": "assets/line-card-teacher-3.webp", "width": 780, "height": 701, "caption": "「先生教えて！」コメント「パワーポイントで作成できます！」", "alt": "LINE公式アカウントの配信画像：「先生教えて！」コメント「パワーポイントで作成できます！」"}], "badge": "カード3枚"}], "details": [], "tiles": true})-1;
usb.pamph=projects.push({"title": "学習活動ソフトウェア「SKYMENU 2025」｜パンフレット", "description": "SKYMENU Pro 2025（コンピュータ教室向け）とSKYMENU Class 2025（タブレット端末向け）のパンフレット。表紙と中面のレイアウトを担当しました。", "images": [{"src": "assets/skymenu-pro-cover.webp", "width": 1407, "height": 2000, "caption": "SKYMENU Pro 2025｜表紙", "alt": "SKYMENU Pro 2025 パンフレットの表紙"}, {"src": "assets/skymenu-pro-spread.webp", "width": 2600, "height": 1849, "caption": "SKYMENU Pro 2025｜見開き", "alt": "SKYMENU Pro 2025 パンフレットの見開き"}, {"src": "assets/skymenu-class-cover.webp", "width": 1407, "height": 2000, "caption": "SKYMENU Class 2025｜表紙", "alt": "SKYMENU Class 2025 パンフレットの表紙"}, {"src": "assets/skymenu-class-spread.webp", "width": 2600, "height": 1847, "caption": "SKYMENU Class 2025｜見開き", "alt": "SKYMENU Class 2025 パンフレットの見開き"}], "details": []})-1;
usb.flyers=projects.push({"title": "SKYMENU｜セミナー・コミュニティサイトのチラシ", "description": "SKYMENU Cloudのオンラインセミナー告知チラシなど。カスタマーサポートチームからの依頼を受け、通年でレイアウトを担当しました。", "images": [{"src": "assets/sky-seminar-flyer.webp", "width": 1406, "height": 2000, "caption": "SKYMENU Cloud オンラインセミナー", "alt": "SKYMENU Cloud オンラインセミナーの告知チラシ"}, {"src": "assets/sky-tcs-flyer.webp", "width": 1405, "height": 2000, "caption": "Teacher's Community Site・エキスパートTeacher募集", "alt": "SKYMENU Teacher's Community SiteとエキスパートTeacher募集のチラシ"}], "details": []})-1;
usb.style=projects.push({"title": "採用情報誌「Skyスタイル」｜表紙", "description": "Ｓｋｙ株式会社の採用情報誌の表紙。「Skyスタイル Magazine Vol.12」と「好働力! Magazine」の2点を掲載しています。", "images": [{"src": "assets/sky-style-cover-1.webp", "width": 1407, "height": 2000, "caption": "Skyスタイル Magazine Vol.12", "alt": "採用情報誌 Skyスタイル Magazine Vol.12 の表紙"}, {"src": "assets/sky-style-cover-2.webp", "width": 1407, "height": 2000, "caption": "好働力! Magazine", "alt": "採用情報誌 好働力! Magazine の表紙"}], "details": []})-1;
usb.interview=projects.push({"title": "「SKYSEA Client View NEWS」｜SKYSEA導入ユーザー向け情報誌", "description": "Ｓｋｙ株式会社のソフトウェア「SKYSEA Client View」（情報漏えい対策とIT機器の運用管理を支援）を導入しているユーザーにお届けする情報誌。導入事例や、セキュリティ専門家へのインタビューなどを掲載しています。対談記事と、寄稿による連載記事「のみぞうのちょっと一息しませんか？」のレイアウトを担当。連載は毎号テーマに合わせて見せ方を工夫し、読者を飽きさせない誌面づくりを心がけました。", "images": [{"src": "assets/skysea-interview-1.webp", "width": 2600, "height": 1851, "caption": "対談記事｜ハードニング競技会からひも解くSKYSEA Client Viewの真価（1–2ページ）", "alt": "SKYSEA Client Viewのインタビュー記事 1–2ページの見開き"}, {"src": "assets/skysea-interview-2.webp", "width": 2600, "height": 1877, "caption": "対談記事｜ハードニング競技会からひも解くSKYSEA Client Viewの真価（3–4ページ）", "alt": "SKYSEA Client Viewのインタビュー記事 3–4ページの見開き"}, {"src": "assets/column-1.webp", "width": 2600, "height": 1865, "caption": "連載記事「のみぞうのちょっと一息しませんか？」第1回", "alt": "連載コラム第1回の見開き"}, {"src": "assets/column-3.webp", "width": 2600, "height": 1848, "caption": "連載記事「のみぞうのちょっと一息しませんか？」第3回", "alt": "連載コラム第3回の見開き"}, {"src": "assets/column-4.webp", "width": 2600, "height": 1846, "caption": "連載記事「のみぞうのちょっと一息しませんか？」第4回", "alt": "連載コラム第4回の見開き"}, {"src": "assets/column-5.webp", "width": 2600, "height": 1856, "caption": "連載記事「のみぞうのちょっと一息しませんか？」第5回", "alt": "連載コラム第5回の見開き"}], "details": []})-1;
usb.column=projects.push({"title": "「SKYSEA Client View NEWS」｜連載コラム「のみぞうのちょっと一息しませんか？」", "description": "同誌で連載している、セキュリティや技術をテーマにしたコラム。毎回共通の誌面フォーマットで、回ごとのテーマに合わせて見出しや図版を展開しています。第1・3・4・5回のレイアウトを担当しました。", "images": [{"src": "assets/column-1.webp", "width": 2600, "height": 1865, "caption": "第1回｜何から始めたらいいかわからないあなたへ", "alt": "連載コラム第1回の見開き"}, {"src": "assets/column-3.webp", "width": 2600, "height": 1848, "caption": "第3回｜セキュリティトレーニングツール「ZANSIN」で遊ぼう！", "alt": "連載コラム第3回の見開き"}, {"src": "assets/column-4.webp", "width": 2600, "height": 1846, "caption": "第4回｜あなたの知らない技術同人誌の世界", "alt": "連載コラム第4回の見開き"}, {"src": "assets/column-5.webp", "width": 2600, "height": 1856, "caption": "第5回｜やってみようCTF", "alt": "連載コラム第5回の見開き"}], "details": []})-1;
usb.shiori=projects.push({"title": "2025年度パートナー懇親会｜観光のしおり", "description": "Ｓｋｙ株式会社のパートナー懇親会（福岡）の観光のしおり。表紙にスケジュールと地図、中面に訪問先の写真と案内図を掲載しています。", "images": [{"src": "assets/shiori-1.webp", "width": 2600, "height": 1839, "caption": "表紙・スケジュール", "alt": "パートナー懇親会 観光のしおりの表紙とスケジュール"}, {"src": "assets/shiori-2.webp", "width": 2600, "height": 1839, "caption": "中面｜太宰府天満宮", "alt": "観光のしおり中面 太宰府天満宮の紹介と案内図"}], "details": []})-1;
usb.logo=projects.push({"title": "クチュール クレオ｜ロゴ", "description": "「COUTURE CREO（クチュール クレオ）」のロゴ。ウェディングらしい丸みを帯びた形に、和の縁起の良さを感じさせる要素を取り入れました。今後の化粧品展開も見据え、先進的な印象と柔らかさを両立させています。", "images": [{"src": "assets/couture-creo-logo.webp", "width": 2000, "height": 1415, "caption": "ロゴの組み方のバリエーション", "alt": "COUTURE CREO クチュール クレオのロゴ"}], "details": []})-1;
projects[usb.line].details=projects[1].details;projects[1].details=[];
projects[1].images.unshift(...[{"src": "assets/line-flyer-scan-2.webp", "width": 1124, "height": 1600, "caption": "授業づくりに役立つ情報が満載", "alt": "SKYMENU Cloud LINE公式アカウントを案内するチラシ：授業づくりに役立つ情報が満載（2）"}, {"src": "assets/line-flyer-scan-4.webp", "width": 1123, "height": 1600, "caption": "友だち登録の案内", "alt": "SKYMENU Cloud LINE公式アカウントを案内するチラシ：友だち登録の案内"}]);
{const d=projects.find(p=>p.title==='ダイイチ｜婦人服ブランドのリーフレット');d.images.push(...[{"src": "assets/daiichi-scan-1.webp", "width": 2200, "height": 1415, "caption": "別のリーフレット（1）", "alt": "ダイイチ 婦人服ブランドの別のリーフレット（1）"}, {"src": "assets/daiichi-scan-2.webp", "width": 2200, "height": 1425, "caption": "別のリーフレット（2）", "alt": "ダイイチ 婦人服ブランドの別のリーフレット（2）"}]);d.description=d.description.replace('高級婦人服の3ブランドを紹介するリーフレット。','高級婦人服の3ブランドを紹介するリーフレット（2点掲載）。');}
usb.hapyo=projects.push({"title": "「2学期の発表ノート教材」", "description": "教員向けコミュニティサイトで公開した2学期向けの［発表ノート］教材を、情報誌「学校とICT」とLINEで紹介し、コミュニティサイトの教材ページへ案内しました。元教員の企画担当者と相談しながら、教材の内容や見せ方を改善して掲載しています。", "details": [], "images": [{"src": "assets/ict-05.webp", "width": 2600, "height": 1851, "caption": "情報誌「学校とICT」の誌面（34-35ページ）", "alt": "情報誌「学校とICT」に掲載した2学期の発表ノート教材の見開き（34-35ページ）"}, {"src": "assets/ict-05-p2.webp", "width": 2600, "height": 1852, "caption": "情報誌「学校とICT」の誌面（36-37ページ）", "alt": "情報誌「学校とICT」に掲載した2学期の発表ノート教材の見開き（36-37ページ）"}, {"src": "assets/line-banner-5.webp", "width": 900, "height": 1234, "caption": "LINE公式アカウントの配信画像", "alt": "LINE公式アカウントで配信した2学期の発表ノート教材の画像"}, {"src": "assets/hapyo-web.webp", "previewSrc": "assets/hapyo-web-preview.webp", "previewWidth": 800, "previewHeight": 1520, "width": 800, "height": 6880, "caption": "コミュニティサイトの記事ページ", "alt": "SKYMENU Teacher's Community Siteに掲載した2学期の発表ノート教材の記事ページ全体"}], "showDetails": true})-1;
{const lp=projects[usb.line];projects[usb.hapyo].details=lp.details.filter(d=>d[0]!=='IMPROVEMENT');lp.details=lp.details.filter(d=>d[0]==='IMPROVEMENT');}
projects[usb.line].details.unshift(["COMMUNITY","先生方がコミュニティサイトに投稿した発表ノート教材を前面に出し、実際の事例が見られることを見出しで伝えました。見直し後、クリック数が増加しました。"]);
projects[usb.line].details.push(["FOCUS","「マイ活用」の紹介で使っていたカードタイプは、右へスライドして見る複数のカードでクリック先が分かれ、見てほしい記事への導線が分散していました。配信ごとに届けたい事例を絞り、教材画面や授業風景が伝わる縦長タイプなどのレイアウトに変更。見直し後、クリック数が増加しました。"]);
for(const t of ['UNION｜タベゴロー卓上カレンダー','クラウディア｜2018年カレンダー']){const c=projects.find(p=>p.title===t);if(c)c.description+='日付のコマ入れ作業や、読み上げ校正の進行も担当しました。';}
// AI section: three tools, each with its own image (2026-10-25)
const aiStart=projects.length;
projects.push(
 {title:'校正エージェント｜朱書きの自動転記',
  description:'校正チームと共同で、Geminiを使った校正エージェントを作成しました。ページ数が多い原稿でも校正の品質が落ちないよう、確認作業を複数のサブエージェントに分担させる仕組みを構築。さらにGitLab上でPythonを使い、校正結果をPDFに朱書きとして自動で書き込む仕組みを開発。社内で使えるようGitLab Pagesで公開し、校正エージェントの出力の最後にこの仕組みを案内する運用にしました。',
  details:[],
  images:[{src:'assets/ai-proofreading.webp',width:1600,height:960,caption:'校正エージェントの指摘をPDFの朱書きへ自動転記する流れ（図はイメージ）',alt:'複数ページのPDF原稿を、Geminiの校正エージェントが複数のサブエージェントに分担して確認し、GitLabとPythonで校正結果をPDFに朱書きとして自動記入する流れを示す図'}]},
 {title:'デジタル検版アプリ｜朱書き漏れの防止',
  description:'入稿前や色校修正後は、変更箇所を校正紙に朱書きして印刷会社へ伝えます。修正中に意図しない変化が起きることもあり、目視だけでは朱書きの書き漏れが起きやすい状況でした。修正前後のPDFを比較して変更箇所を表示するアプリをGeminiを活用して作成し、朱書きの漏れ（＝印刷会社への伝達漏れ）を防止。インストール不要で、ブラウザーにドラッグ＆ドロップするだけで使える形にしました。',
  details:[],
  images:[{src:'assets/ai-kenpan.webp',width:1600,height:1200,caption:'修正前後のPDFを比較し、変更箇所を検出（架空のサンプルデータ）',alt:'検版アプリの画面。修正前と修正後のPDFを読み込み、テキストの変更一覧と重ね合わせ表示で差分を示している'}]},
 {title:'動画一括抽出アプリ｜作業時間の短縮',
  description:'PowerPoint内の動画を一括で抽出し、静止画も取得できるアプリを、Geminiを活用してPythonで作成。約300本の処理を約3時間から約20分に短縮しました（概算）。',
  details:[],
  images:[{src:'assets/ai-video.webp',width:1600,height:1000,caption:'PowerPoint内の動画を一括抽出',alt:'PowerPointファイルから約300本の動画を一括抽出し、作業時間を約3時間から約20分に短縮したことを示す図'}]},
 {title:'社内報の社員紹介ページ｜更新に強い表組の仕組み',
  description:'データ結合で配置した顔写真と氏名の表組を、Geminiを活用して作成したスクリプトで一括連結。退職者を削除すると自動で表が詰まり、掲載漏れの人も後から追加できます。手動でズレた枠の整列や、7列→5列といった列数の変更にも対応し、人の入れ替わりや仕様変更があっても組み直さずに済む仕組みにしました。',
  details:[],
  images:[{src:'assets/ai-indesign.webp',width:1600,height:1600,caption:'表組の一括連結・削除・整列・列数変更（イラストは架空）',alt:'データ結合で配置した表組をスクリプトで連結し、削除すると自動で詰まり、整列や列数変更にも対応する流れを示す図'}]},
 {title:'個人のSNS｜手描きキャラクターの投稿画像をAIで制作',
  description:'仕事とは別に、個人で運用しているSNSのアカウントで、投稿画像の制作ラインを作っています。キャラクターはオリジナルで、元絵は自分で手描きしました。元絵をもとにAIにキャラクターの三面図を描かせ、毎回それを見本として渡して、AIエージェント2つが分業して投稿画像を制作する仕組みです。Claudeが作者の分身として投稿案・依頼書の作成と合否の判定を行い、Codexが三面図と見本画像をもとに描きます。作者の判断を「不合格の目安」として文章にしてAIに引き継ぎ、文章ではなく見本の画像で指示することで絵柄を安定させました。2026年11月〜2027年1月前半で約115枚の投稿画像を制作。生成AIを使ったショート動画の制作にも取り組んでいます。',
  details:[],
  steps:[
   {who:'作者',tone:'me',title:'元絵',text:'キャラクターの元絵を自分で手描きする。AIがこの元絵をもとに三面図を描く。'},
   {who:'Claude',tone:'claude',title:'投稿案',text:'過去のネタと反応の分析を参照し、半月分の案を出す。'},
   {who:'Claude',tone:'claude',title:'依頼書',text:'1枚ごとに絵柄・構図・表情と、見本にする過去の投稿画像を指定する。'},
   {who:'Codex',tone:'codex',title:'生成',text:'三面図と見本画像をもとに描き、画像と生成ログを保存する。'},
   {who:'Claude',tone:'claude',title:'判定',text:'作者の判断を書き溜めた「不合格の目安」をもとに、1枚ずつ合否を出す。'},
   {who:'作者',tone:'me',title:'確認・投稿',text:'合格した画像を確認して投稿する。気づいた点は判断基準に書き足す。'}],
  samples:[{src:'assets/sns-yuzuyu.webp',caption:'ゆず湯',alt:'ゆず湯につかる猫のキャラクターの水彩風イラスト'},
   {src:'assets/sns-jizo.webp',caption:'雪のお地蔵さん',alt:'雪の中でお地蔵さんと並んで手を合わせる猫のキャラクターの墨絵風イラスト'},
   {src:'assets/sns-daikon.webp',caption:'大根でよろける',alt:'八百屋の前で大きな大根を抱えてよろける猫のキャラクター'},
   {src:'assets/sns-engawa.webp',caption:'大みそかの縁側',alt:'大みそかの夜、縁側でお茶を手に庭を眺める猫の後ろ姿'}],
  video:{src:'assets/ai-sns-video.mp4',poster:'assets/ai-sns-video-poster.webp',width:854,height:480,caption:'生成AIで制作したショート動画',label:'生成AIで制作したショート動画。猫のキャラクターが煩悩を天ぷらにして揚げる物語'}},
 {title:'ウェディングフェアのチラシ｜MCP連携で制作',
  description:'個人での取り組みとして、ClaudeをMCPで外部ツールと連携し、自分の過去の制作物を参考資料として渡し、AIにディレクションしながらチラシを制作しました。題材は架空のホテルのウェディングフェアで、ホテル名・住所・電話番号・QRコードはすべてサンプルです。',
  details:[],
  images:[{src:'assets/ai-wedding-flyer.webp',width:827,height:1169,caption:'架空のホテルのウェディングフェアのチラシ（作例）',alt:'森のチャペルで挙式する新郎新婦の写真を大きく使い、開催日、料理の試食・会場見学・個別相談の3つの内容、予約案内を配置したA4縦のチラシ'}]}
);
usb.xsol=projects.push({"title": "XSOL（エクソル）｜蓄電池導入提案ツール「停電レス・救」", "description": "蓄電池販売企業エクソル（XSOL）のパンフレット制作に向けて市場調査を実施。蓄電池を新たに購入する人、パワーコンディショナーを買い替える人など、ユーザーごとに自分がどこに当てはまり、何をすればメリットを感じられるかがわかる図を展開するよう紙面を企画。最終の仕上げは別のデザイナーが担当しています。", "images": [{"src": "assets/xsol-resq-flowchart.webp", "width": 1994, "height": 1410, "caption": "お客様のニーズ別に最適な製品タイプを振り分けるフローチャート", "alt": "XSOLの蓄電池提案ツール「停電レス・救」より、お客様のニーズ別に太陽光発電・蓄電池の製品タイプA〜Dを振り分けるフローチャート"}], "details": []})-1;
usb.cucumber=projects.push({title:'おいしい東北パッケージデザイン展2015｜入選',
  description:'福島の「んめ〜きゅうり」は、成安造形大学在学中に制作したパッケージデザインです。福島県のきゅうりの漬け物を題材にし、学生部門で入選しました。漬け物の食べ方は人それぞれで、切ってお皿に盛る人もいれば、そのままかぶりつきたい人もいます。そこで、夏は外へ持ち出してかぶりつけて、家では食べる分だけ切って残りを箱ごと冷蔵庫で保存できる、色々な食べ方に応えるパッケージを考えました。形は少し曲がったきゅうりを思わせる、ゆるやかにねじれた縦長の箱です。商品名の「んめ〜」は現地の方言で「うまい」という意味で、地元の方に親しみを持ってもらえる名前にしました。ロゴは筆で何度も書いて検討した手描き文字です。',
  details:[],
  images:[{src:'assets/student-cucumber-catalog.webp',width:1090,height:1056,caption:'作品集に掲載された入選作品',alt:'緑のグラデーションにきゅうりの粒を描いた、ねじれた縦長の箱3本。手描きの「福島の んめ〜きゅうり」のロゴ入り'},
   {src:'assets/student-cucumber-photo.webp',width:1132,height:1472,caption:'手に持ったところ',alt:'ねじれた縦長のきゅうりのパッケージを手に持った写真'},
   {src:'assets/student-cucumber-net.webp',width:1132,height:1601,caption:'展開図',alt:'ねじれた形に組み上がるパッケージの展開図。「旨さのきわみ 夏秋きゅうり」のコピー入り'},
   {src:'assets/student-cucumber-logo.webp',width:1600,height:1425,caption:'ロゴの手描き検討',alt:'筆で何度も書いた「んめ〜」「きゅうり」の文字の検討'}]})-1;
usb.otsu=projects.push({title:'広報おおつ｜表紙デザイン（8月1日号採用）',
  description:'大津市の広報誌「広報おおつ」の表紙デザイン。2013年8月1日号のテーマは「行政改革」。行政改革をイメージできる言葉として money・life・people・result の4つを選び、円グラフや庁舎、人のアイコンで「OTSU」の文字に組み立てました。複数案を作り、この案が採用されています。2013年1月1日号は特集「認知症 SMILE 大津」に合わせ、ハートの中に笑顔の家族を描いています。',
  details:[],
  images:[{src:'assets/student-otsu-0801.webp',width:1132,height:1599,caption:'2013年8月1日号',alt:'広報おおつ2013年8月1日号の表紙。円グラフや庁舎、人のアイコンでOTSUの文字を組み立てたデザイン'},
   {src:'assets/student-otsu-0101.webp',width:1132,height:1602,caption:'2013年1月1日号',alt:'広報おおつ2013年1月1日号の表紙。ピンクのハートの中に笑顔の家族のイラスト'}]})-1;
usb.phiten=projects.push({title:'ファイテン「足王」｜広告ポスター（広告賞応募作）',
  description:'2013年秋に発売されたランニングソックス「足王（ソッキング）」の宣伝広告。京都広告賞の課題として制作し、応募しました。ソックス界の王様である「足王」と、百獣の王であるライオンという二つの王様を組み合わせ、「ライオンが強いのは実はソッキングをはいているからかも。」というコピーを添えています。ライオンはペンで描いたイラストです。',
  details:[],
  images:[{src:'assets/student-phiten.webp',width:1600,height:1131,caption:'広告ポスター',alt:'赤地に、水色の靴下をはいたライオンのペン画。「百獣王（ライオンキング）×足王（ソッキング）」の縦書きコピーとphitenのロゴ'}]})-1;
usb.water=projects.push({title:'Water For Life｜水滴と花のタイポグラフィ',
  description:'「水」の一文字を、水滴や花で表現したポスターのシリーズ。1枚目は、「水」と印刷した紙の上にアクリル板をのせ、きれいな水と濁った水をスポイトで垂らして文字を形づくりました。シリーズとして、花と葉で「水」を表現した2枚目へ展開しています。',
  details:[],
  images:[{src:'assets/student-water-drop.webp',width:1132,height:1597,caption:'水滴で描いた「水」',alt:'青いグラデーションの上に、透明な水滴を並べて「水」の字を形づくったポスター'},
   {src:'assets/student-water-flower.webp',width:1132,height:1599,caption:'花で描いた「水」（シリーズ展開）',alt:'黒い地面の上に、色とりどりの花と葉を並べて「水」の字を形づくったポスター'}]})-1;
usb.grad=projects.push({title:'卒業制作｜展示パネルと展示計画',
  description:'広告・IT・マーケティングの用語を、イラストと図で紹介する学生制作です。展示計画では、幅5,520mmの壁面に3テーマを配置し、パネルやポスターのサイズ、間隔、掲出高さを正面図で検討しました。',
  details:[['PANEL','「Brand equity」のパネルでは、D・A・アーカーの似顔絵と番号付きの短い解説を組み合わせ、ブランド・エクイティの4要素を整理しました。']],
  images:[{src:'assets/student-grad-original-wall-plan.webp',width:2048,height:1228,caption:'展示計画案｜当時の図面をもとに整理',alt:'幅5520mmの壁面に広告、IT、マーケティングの3テーマの展示物を配置した計画案。パネル寸法、間隔、掲出高さと、人の身長との比較を記載。破線は未完成・配置予定の枠。'},
   {src:'assets/student-grad-brand-equity.webp',width:1486,height:1048,caption:'展示パネル「Brand equity」',alt:'黄緑の地に、眼鏡をかけた男性の似顔絵と、ブランド・エクイティの4つの要素を番号つきで説明したパネル'}]})-1;
usb.tankyu=projects.push({
  title:'探究的な学びを充実させる授業づくり｜公開勉強会',
  description:'教員向けの「SKYMENU エキスパートTeacher スキルアップ公開勉強会」（2025年10月開催）。チラシとLINEで事前に告知し、開催後は、当日の内容を紹介する情報誌「学校とICT」のレポート誌面を制作しました。',
  details:[['ROLE','担当：告知チラシ、LINE配信画像、コミュニティサイト掲載用素材、当日のPowerPoint表紙、情報誌の誌面デザイン。']],
  images:[
   {src:'assets/tq-flyer-front.webp',width:1280,height:1811,caption:'告知チラシ｜表面',alt:'5つの授業エレメンツと開催情報を掲載した公開勉強会のチラシ表面'},
   {src:'assets/tq-flyer-back.webp',width:1280,height:1811,caption:'告知チラシ｜裏面',alt:'告知チラシの裏面・当日プログラム'},
   {src:'assets/line-banner-3.webp',width:896,height:1225,caption:'LINE｜告知画像',alt:'「探究的な学びを充実させる授業づくり」のLINE告知画像'},
   {src:'assets/tq-report-spread.webp',width:1850,height:1317,caption:'情報誌「学校とICT」｜開催レポート 1見開き目',alt:'「探究的な学びを充実させる授業づくり」の勉強会を紹介する「学校とICT」の見開き'},
   {src:'assets/tq-report-spread-2.webp',width:2200,height:1567,caption:'情報誌「学校とICT」｜開催レポート 2見開き目',alt:'開催レポート 2見開き目'},
   {src:'assets/tq-report-spread-3.webp',width:2200,height:1567,caption:'情報誌「学校とICT」｜開催レポート 3見開き目',alt:'開催レポート 3見開き目'},
   {src:'assets/tq-report-spread-4.webp',width:2200,height:1567,caption:'情報誌「学校とICT」｜開催レポート 4見開き目',alt:'開催レポート 4見開き目'}
  ]
})-1;
const featuredProjects={
  'ダイイチ｜婦人服ブランドのリーフレット':{
    pairs:[
      ['リーフレット A','assets/portfolio-daiichi-1.webp','assets/portfolio-daiichi-2.webp'],
      ['リーフレット B','assets/daiichi-scan-1.webp','assets/daiichi-scan-2.webp']
    ]
  },
  '通信教材「ポピー」｜外表紙の企画・ディレクション':{
    competition:{src:'assets/popy-6-cover-competition.webp',width:524,height:734,caption:'小学ポピー6年・4月号｜コンペ提出案',alt:'キリンと棒高跳びを題材にした小学ポピー6年4月号の表紙コンペ提出案'}
  }
};
function createPairedPreviews(items,pairs,title){
  const host=document.createElement('div');host.className='featured-work-gallery';
  for(const [name,frontPath,backPath] of pairs){
    const front=items.find(i=>i.src===frontPath),back=items.find(i=>i.src===backPath);
    if(!front||!back)continue;
    const row=document.createElement('section');row.className='leaflet-pair';
    const title=document.createElement('h4');title.textContent=name;
    const grid=document.createElement('div');grid.className='featured-work-grid paired-preview-grid';
    for(const [side,item] of [['表面',front],['裏面',back]]){
      const figure=document.createElement('figure');figure.className='featured-work-figure';
      const img=document.createElement('img');img.src=item.previewSrc||item.src;img.alt=item.alt;
      img.width=item.previewWidth||item.width;img.height=item.previewHeight||item.height;img.loading='lazy';img.decoding='async';
      const caption=document.createElement('figcaption');const label=document.createElement('strong');label.textContent=side;caption.append(label);
      const button=document.createElement('button');button.type='button';button.className='paired-preview-button';
      button.setAttribute('aria-label',name+'の'+side+'を拡大（表裏を並べて表示）');button.setAttribute('aria-haspopup','dialog');
      button.append(img);button.addEventListener('click',()=>openWork(name,[{...front,caption:'表面'},{...back,caption:'裏面'}]));figure.append(button);
      figure.append(caption);grid.append(figure);
    }
    row.append(title,grid);host.append(row);
  }
  if(!host.children.length)return createGallery(items,title);
  return host;
}
function createFeaturedGallery(items,config,title){
  if(config.pairs)return createPairedPreviews(items,config.pairs,title);
  const host=createGallery(items,title);
  if(config.competition){
    const section=document.createElement('section');section.className='popy-competition';
    const heading=document.createElement('h4');heading.textContent='表紙コンペ提出案';
    section.append(heading,createArtworkFigure(config.competition,config.competition.caption,'flyer-pair-item'));
    host.append(section);
  }
  return host;
}
usb.anniversary=projects.push({
  title:'エクジット｜10周年記念ロゴ',
  description:'2016年制作。エクジット株式会社の設立10周年を記念したロゴデザイン。',
  details:[],
  images:[{src:'assets/exit-10th-anniversary.png',width:160,height:178,caption:'10周年記念ロゴ',alt:'赤と金で10th Anniversaryを表現したエクジットの10周年記念ロゴ'}]
})-1;
usb.logoTool=projects.push({
  title:'ロゴの一括差し替えツール｜表紙の更新作業を自動化',
  description:'ロゴ情報の変更に伴い、マニュアルなどの表紙を更新するためのツールをPythonで制作しました。レイアウトは変えずに、複数の紙面のロゴだけを一括で差し替えられます。GitLabを通じて社内に展開しました。',
  details:[],
  images:[{src:'assets/ai-logo.webp',width:1600,height:960,caption:'複数の表紙のロゴをまとめて差し替え（ロゴ・紙面は架空）',alt:'複数の紙面に入った同じロゴを、写真や文字を動かさずに、Pythonで新しいロゴへ一括で差し替える流れを示す図'}]
})-1;
// 点数の多い作品で、最初に見せる代表の画像。残りはボタンで開く（createGallery の pick）。
const featuredImages=[
  [projects[0],['ict-04','ict-01','ict-07','ict-12']],
  [projects[1],['line-flyer-scan-2','line-chat','line-2023']],
  [projects[usb.tankyu],['tq-flyer-front','tq-flyer-back','line-banner-3','tq-report-spread']],
  [projects[usb.interview],['skysea-interview-1','column-1']],
  [projects[8],['kldnews-flower-dress','kldnews-navy-tuxedo','kldnews-new-catalog']]
];
featuredImages.forEach(([project,names])=>{
  project.images=project.images.map(item=>names.includes(item.src.slice(7,-5))?{...item,pick:true}:item);
});
const panels={profile:[],design:[{heading:'文教関連'},0,1,usb.line,{heading:"他媒体との連携",cross:true},usb.hapyo,usb.tankyu,usb.pamph,usb.flyers,usb.interview,usb.style,9,18,19,10,11,13,5,7,8,usb.logo,usb.anniversary],illustration:[3,14,15,16,17],research:[usb.xsol,4,6],ai:[aiStart,aiStart+1,aiStart+2,aiStart+3,usb.logoTool,aiStart+4,aiStart+5],student:[usb.cucumber,usb.phiten,usb.water,usb.otsu,usb.grad]};
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let workObserver;
function revealWorks(){
  if(motionPreference.matches||!('IntersectionObserver' in window))return;
  workObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-revealed');workObserver.unobserve(entry.target);}
  }),{threshold:0,rootMargin:'0px 0px -24px 0px'});
  content.querySelectorAll('.project').forEach(article=>{article.classList.add('will-reveal');workObserver.observe(article)});
}
motionPreference.addEventListener('change',()=>{workObserver?.disconnect();content.querySelectorAll('.will-reveal').forEach(article=>article.classList.remove('will-reveal'));});
// トップを流れる作品：[作品番号, 画像名]。同じ作品の画像が隣り合わないよう、2点ある作品は段を分ける。
// 表示には assets/loop/ の縮小画像（同じファイル名）を使うので、追加するときは縮小画像も用意する。
const introRows=[
 [[0,'ict-04'],[usb.interview,'column-1'],[usb.pamph,'skymenu-pro-cover'],[1,'line-flyer-scan-2'],[usb.hapyo,'line-banner-5'],[usb.style,'sky-style-cover-1'],[usb.flyers,'sky-seminar-flyer'],[3,'popy-6-2019-04'],[5,'union-calendar-1'],[7,'kuraudia-11'],[8,'kldnews-flower-dress'],[11,'portfolio-daiichi-1'],[13,'portfolio-welfare-1'],[14,'portfolio-osaka-3'],[15,'portfolio-nakamura-1'],[17,'portfolio-newyear-2'],[19,'asics-1'],[4,'taras-boulba-cjm-1'],[usb.xsol,'xsol-resq-flowchart'],[aiStart+5,'ai-wedding-flyer'],[usb.logo,'couture-creo-logo']],
 [[0,'ict-12'],[usb.interview,'skysea-interview-1'],[usb.pamph,'skymenu-class-spread'],[1,'line-chat'],[usb.hapyo,'ict-05'],[usb.style,'sky-style-cover-2'],[usb.line,'line-msg-07'],[usb.tankyu,'tq-flyer-front'],[3,'popy-5-2019-09'],[5,'union-calendar-2'],[7,'kuraudia-3'],[8,'kldnews-navy-tuxedo'],[11,'daiichi-scan-1'],[9,'clark-spread-2'],[14,'portfolio-osaka-1'],[15,'portfolio-nakamura-2'],[17,'portfolio-newyear-1'],[16,'portfolio-gakujo-1'],[18,'notredame-1'],[10,'portfolio-kenifine-1'],[6,'hospital-research-1']]
];
introRows.forEach(row=>{for(let i=row.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[row[i],row[j]]=[row[j],row[i]];}});
function mountWorkLoop(){
 const title=content.querySelector('.intro-title');
 if(title){
  title.setAttribute('aria-label','Portfolio');title.replaceChildren();
  ['Portfolio.'].forEach((text,row)=>{const word=document.createElement('span');word.className='title-word';word.setAttribute('aria-hidden','true');[...text].forEach((letter,i)=>{const span=document.createElement('span');span.className='title-letter'+(letter==='.'?' title-dot':'');span.textContent=letter;span.style.setProperty('--letter-order',i+row*4);word.append(span)});title.append(word)});
 }
 const host=content.querySelector('.intro-works');if(!host)return;
 host.className='work-loop';host.setAttribute('aria-label','掲載作品のピックアップ');host.replaceChildren();
 const atmosphere=document.createElement('div');atmosphere.className='work-atmosphere';atmosphere.setAttribute('aria-hidden','true');
 ['orbit-ring','orbit-disc','orbit-dot'].forEach(name=>{const shape=document.createElement('span');shape.className=name;atmosphere.append(shape)});host.append(atmosphere);
 const toolbar=document.createElement('div');toolbar.className='work-loop-toolbar';
 const label=document.createElement('span');label.textContent='SELECTED WORKS';
 const pause=document.createElement('button');pause.type='button';pause.textContent='一時停止';pause.setAttribute('aria-pressed','false');
 pause.addEventListener('click',()=>{const paused=host.classList.toggle('is-paused');pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'再生する':'一時停止';host.closest('.intro').classList.toggle('is-motion-paused',paused)});
 toolbar.append(label,pause);
 host.append(toolbar);
 introRows.forEach((selection,row)=>{
  let rowWidth=0;
  const viewport=document.createElement('div');viewport.className='work-loop-viewport tile-viewport';
  const track=document.createElement('div');track.className='work-loop-track tile-track'+(row?' tile-track-reverse':'');
  const group=document.createElement('div');group.className='work-loop-group tile-group';
  selection.forEach(([index,name],order)=>{
   const project=projects[index],item=project.images.find(image=>image.src==='assets/'+name+'.webp');
   const view=Object.keys(panels).find(key=>panels[key].includes(index));
   const link=document.createElement('a');link.className='work-tile tile-tone-'+(order%3);link.href='#'+view;link.setAttribute('aria-label',project.title+'：'+view+'を見る');
   const ratio=(item.previewWidth||item.width)/(item.previewHeight||item.height);
   const tileWidth=ratio<.9?142:(order%2?220:260);rowWidth+=tileWidth+14;
   link.style.setProperty('--tile-width',tileWidth+'px');
   link.style.setProperty('--tile-height',row?'158px':'188px');
   const image=document.createElement('img');image.src='assets/loop/'+name+'.webp';image.alt=item.alt;image.width=item.previewWidth||item.width;image.height=item.previewHeight||item.height;image.decoding='async';
   const caption=document.createElement('span');caption.textContent={design:'Design',illustration:'Illustration',research:'Research',ai:'AI'}[view]+' ↗';
   link.append(image,caption);group.append(link);
  });
  // 点数が変わっても流れる速さが変わらないよう、段の長さから1周の秒数を決める（px/秒）。
  track.style.setProperty('--loop-time',(rowWidth/(row?62:97)).toFixed(1)+'s');
  const copy=group.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.querySelectorAll('a').forEach(link=>link.tabIndex=-1);
  track.append(group,copy);viewport.append(track);host.append(viewport);
 });
}
const content=document.querySelector('#content');
const profile=document.querySelector('#profile-template');
const buttons=[...document.querySelectorAll('[data-view]')];
function showView(view,{resetScroll=false}={}){
  if(!(view in panels))return;
  if(resetScroll&&!window.matchMedia('(max-width: 650px)').matches)window.scrollTo({top:0,left:0,behavior:'instant'});
  document.querySelector('.sidebar').classList.remove('is-menu-open');
  document.querySelector('.mobile-menu-toggle').setAttribute('aria-expanded','false');
  workObserver?.disconnect();
  buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
  content.getAnimations?.().forEach(animation=>animation.cancel());
  content.replaceChildren();
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    content.animate?.([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'ease-out'});
  }
  if(view==='profile'){content.append(profile.content.cloneNode(true));mountWorkLoop();return;}
  const heading=document.createElement('h2');heading.className='section-heading';heading.dataset.kicker={design:'GRAPHIC DESIGN',illustration:'ILLUSTRATION & DIRECTION',research:'RESEARCH & INSIGHT',ai:'AI & WORKFLOW',student:'EXTRA'}[view];const headingText=document.createElement('span');headingText.textContent={design:'Design',illustration:'Illustration',research:'Research',ai:'AI',student:'学生時代の制作'}[view];heading.append(headingText);content.append(heading);
  let crossSection;
  panels[view].forEach(index=>{
    if(typeof index==='object'&&index.cross){
      crossSection=document.createElement('section');crossSection.className='cross-media-section';crossSection.setAttribute('aria-labelledby','cross-media-heading');
      const h=document.createElement('h3');h.id='cross-media-heading';h.className='group-heading';h.textContent=index.heading;
      const intro=document.createElement('p');intro.className='group-lead';intro.textContent='教材紹介と公開勉強会。紙とデジタルを使い分け、届けたい情報に合わせて見せ方を変えた2つの事例です。';
      crossSection.append(h,intro);content.append(crossSection);return;
    }
    if(typeof index==='object'){const gh=document.createElement('h3');gh.className='group-heading';gh.textContent=index.heading;content.append(gh);if(index.lead){const gl=document.createElement('p');gl.className='group-lead';gl.textContent=index.lead;content.append(gl);}return;}
    const project=projects[index];const article=document.createElement('article');article.className=index===usb.anniversary?'project anniversary-logo-project':'project';
    let image;
    if(project.steps){
      image=document.createElement('ol');image.className='flow-steps';
      project.steps.forEach((step,i)=>{const li=document.createElement('li');li.className='flow-step tone-'+step.tone;
        const who=document.createElement('span');who.className='flow-who';who.textContent=step.who;
        const h=document.createElement('h4');const num=document.createElement('span');num.className='flow-num';num.textContent=String(i+1);h.append(num,step.title);
        const t=document.createElement('p');t.textContent=step.text;li.append(who,h,t);
        image.append(li);});
    }else if(project.images){
      const featured=featuredProjects[project.title];
      image=featured?createFeaturedGallery(project.images,featured,project.title):createGallery(project.images,project.title,project.allLabel,project.tiles);
    }else{
      image=document.createElement('div');image.className='image-placeholder';image.setAttribute('role','img');image.setAttribute('aria-label',project.title+'の画像配置予定枠');const imageLabel=document.createElement('span');imageLabel.textContent='画像準備中';image.append(imageLabel);
    }
    const title=document.createElement('h3');title.textContent=project.title;if(project.phraseTitle)title.className='phrase-title';
    const description=document.createElement('p');description.textContent=project.description;
    const detailParagraphs=project.details.map(([,value])=>{const paragraph=document.createElement('p');paragraph.textContent=value;return paragraph});
    article.append(title,description,...detailParagraphs,image);
    if(project.reference){
      const link=document.createElement('a');link.href=project.reference.url;link.textContent=project.reference.label;
      link.target='_blank';link.rel='noopener noreferrer';
      const row=document.createElement('p');row.append(link);article.insertBefore(row,image);
    }
    if(project.samples){const grid=document.createElement('div');grid.className='sample-grid';const label=document.createElement('p');label.className='sample-label';label.textContent='制作した投稿画像';
      project.samples.forEach((item,index)=>{const f=document.createElement('figure');const a=document.createElement('a');a.href=item.src;a.setAttribute('aria-label',item.caption+'を拡大表示');const im=document.createElement('img');im.src=item.src;im.alt=item.alt;im.width=800;im.height=800;im.loading='lazy';a.append(im);a.addEventListener('click',e=>{e.preventDefault();openWork('制作した投稿画像',project.samples.map(sample=>({...sample,width:800,height:800})),index)});const c=document.createElement('figcaption');c.textContent=item.caption;f.append(a,c);grid.append(f)});
      article.append(label,grid);}
    if(project.video){const vf=document.createElement('figure');vf.className='flyer-main project-video';const video=document.createElement('video');video.src=project.video.src;video.poster=project.video.poster;video.width=project.video.width;video.height=project.video.height;video.controls=true;video.playsInline=true;video.preload='none';video.setAttribute('aria-label',project.video.label);const vc=document.createElement('figcaption');vc.textContent=project.video.caption;vf.append(video,vc);article.append(vf);}
    const target=crossSection&&(index===usb.hapyo||index===usb.tankyu)?crossSection:content;
    target.append(article);
  });
  revealWorks();
}
function currentView(){const view=location.hash.slice(1);return view in panels?view:'profile'}
buttons.forEach(button=>button.addEventListener('click',()=>{
 const view=button.dataset.view;
 if(location.hash!=='#'+view)history.pushState(null,'','#'+view);
 showView(view,{resetScroll:true});
 if(window.matchMedia('(max-width: 650px)').matches)content.scrollIntoView({block:'start',behavior:'auto'});
}));
window.addEventListener('popstate',()=>showView(currentView(),{resetScroll:true}));
window.addEventListener('hashchange',()=>showView(currentView(),{resetScroll:true}));
showView(currentView());

const viewer=document.querySelector('#image-viewer');
const viewerImage=document.querySelector('#viewer-image');
const viewerCaption=document.querySelector('#viewer-caption');
const viewerPair=document.createElement('section');
viewerPair.className='viewer-pair-content';
viewerPair.hidden=true;
viewerCaption.after(viewerPair);
// 作品の全画像を1画面に並べて開く。押した画像が下のほうにあるときは、そこまで送る。
function openWork(name,items,start=0){openPageList(name,items,{work:true,start})}
function openPageList(name,items,{numbered=false,work=false,start=0}={}){
 viewer.classList.remove('viewer-long');
 viewer.classList.add('viewer-pair','viewer-report');viewer.classList.toggle('viewer-work',work);
 viewer.setAttribute('aria-label',name+'（全'+items.length+'点）');
 const title=document.createElement('h2');title.textContent=name;
 const grid=document.createElement('div');grid.className='viewer-pair-grid viewer-report-grid';
 if(work&&items.length===2&&items.every(item=>itemRatio(item)>1))grid.classList.add('is-portrait-pair');
 items.forEach((item,i)=>{
   const figure=document.createElement('figure');
   if(work&&(items.length===2||item.slides||itemRatio(item)<.84))figure.classList.add('is-wide');
   const caption=document.createElement('figcaption');appendMarked(caption,(i+1)+' / '+items.length+(numbered?' 見開き':'　'+(item.caption||'')));
   if(item.slides){figure.classList.add('is-cards');figure.append(caption,createSlider(item));grid.append(figure);return}
   const img=document.createElement('img');img.src=item.src;img.alt=item.alt;
   img.width=item.width;img.height=item.height;img.decoding='async';
   if(i>0)img.loading='lazy';
   const zoom=document.createElement('button');zoom.type='button';zoom.className='viewer-page-zoom';
   zoom.setAttribute('aria-pressed','false');zoom.setAttribute('aria-label',(i+1)+'枚目を文字が読める大きさに拡大');
   zoom.append(img);
   zoom.addEventListener('click',event=>{
     const box=zoom.getBoundingClientRect();
     const x=event.detail?(event.clientX-box.left)/box.width:0,y=event.detail?(event.clientY-box.top)/box.height:0;
     const zoomed=scroller.classList.toggle('is-zoomed');figure.classList.toggle('is-zoomed',zoomed);zoom.setAttribute('aria-pressed',String(zoomed));
     const after=zoom.getBoundingClientRect();
     scroller.scrollLeft=x*after.width-scroller.clientWidth/2;
     if(event.detail)viewer.scrollTop+=after.top+y*after.height-event.clientY;
   });
   const scroller=document.createElement('div');scroller.className='viewer-page-scroll';scroller.append(zoom);
   figure.append(caption,scroller);grid.append(figure);
 });
 const hint=document.createElement('p');hint.className='viewer-page-hint';hint.textContent=(work?'画像':'ページ')+'を押すと拡大、もう一度押すと元に戻ります。';
 viewerPair.replaceChildren(title,hint,grid);viewerPair.hidden=false;
 viewer.showModal();viewer.scrollTop=0;document.body.classList.add('viewer-open');
 if(start){
   const box=grid.children[start].getBoundingClientRect();
   if(box.bottom>viewer.clientHeight)viewer.scrollTop=box.top-70;
 }
}
function openImage(src,alt,caption,isLong=false){
 viewer.classList.toggle('viewer-long',isLong);
 viewerImage.src=src;viewerImage.alt=alt;viewerCaption.textContent=caption.replace('（上部プレビュー・クリックで全体）','');
 viewer.showModal();document.body.classList.add('viewer-open');
}
document.querySelector('.viewer-close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>{
 document.body.classList.remove('viewer-open');
 viewerImage.removeAttribute('src');
 viewer.classList.remove('viewer-pair','viewer-report','viewer-work');
 viewerPair.hidden=true;viewerPair.replaceChildren();
 viewer.setAttribute('aria-label','作品の拡大表示');
});

// Keep category and keyboard scroll targets below the mobile navigation.
const mobileSidebar=document.querySelector('.sidebar');
if('ResizeObserver' in window){
 new ResizeObserver(()=>{
  const navHeight=mobileSidebar.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--mobile-nav-height',(navHeight+16)+'px');
  if(!mobileSidebar.classList.contains('is-compact'))document.documentElement.style.setProperty('--expanded-nav-height',navHeight+'px');
 }).observe(mobileSidebar);
}

let mobileNavFrame=0;
function updateCompactNavigation(){
 mobileNavFrame=0;
 if(!window.matchMedia('(max-width: 650px)').matches){mobileSidebar.classList.remove('is-compact');return;}
 if(window.scrollY>160)mobileSidebar.classList.add('is-compact');
 else if(window.scrollY<8)mobileSidebar.classList.remove('is-compact');
}
window.addEventListener('scroll',()=>{if(!mobileNavFrame)mobileNavFrame=requestAnimationFrame(updateCompactNavigation)},{passive:true});
window.addEventListener('resize',updateCompactNavigation);
updateCompactNavigation();

const mobileMenuToggle=document.querySelector('.mobile-menu-toggle');
function closeMobileMenu(){mobileSidebar.classList.remove('is-menu-open');mobileMenuToggle.setAttribute('aria-expanded','false')}
mobileMenuToggle.addEventListener('click',()=>{
 const open=mobileMenuToggle.getAttribute('aria-expanded')!=='true';
 mobileMenuToggle.setAttribute('aria-expanded',String(open));mobileSidebar.classList.toggle('is-menu-open',open);
});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobileSidebar.classList.contains('is-menu-open')){closeMobileMenu();mobileMenuToggle.focus()}});
document.addEventListener('click',event=>{if(!mobileSidebar.contains(event.target))closeMobileMenu()});

// 開いたままの古いページを、公開中の版に合わせて読み直す。index.html の app.js / style.css の ?v= を見比べる。
const assetVersions=doc=>['script[src^="app.js"]','link[href^="style.css"]'].map(selector=>{const el=doc.querySelector(selector);return el?el.getAttribute('src')||el.getAttribute('href'):''}).join('|');
let lastVersionCheck=0;
async function reloadIfOutdated(){
 if(document.hidden||viewer.open||Date.now()-lastVersionCheck<60000)return;
 lastVersionCheck=Date.now();
 try{
  const response=await fetch(location.pathname,{cache:'no-store'});if(!response.ok)return;
  const latest=assetVersions(new DOMParser().parseFromString(await response.text(),'text/html'));
  if(!latest.includes('app.js')||latest===assetVersions(document))return;
  // 同じ版で読み直しを繰り返さない。
  if(sessionStorage.getItem('reloaded-for')===latest||viewer.open)return;
  sessionStorage.setItem('reloaded-for',latest);location.reload();
 }catch{}
}
document.addEventListener('visibilitychange',reloadIfOutdated);
window.addEventListener('pageshow',reloadIfOutdated);
window.addEventListener('focus',reloadIfOutdated);
