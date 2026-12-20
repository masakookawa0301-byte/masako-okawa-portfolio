// PCで日本語の文章を文節の切れ目で改行させる（BudouX）。
// 切れ目の印だけを入れ、実際の改行ルールは style.css の .phrase（PC幅のみ）で効かせる。
// 表示が切り替わるたびに #content 内の見出し・本文へ適用する。
import {HTMLProcessingParser} from './vendor/budoux/html_processor.js';
import {model} from './vendor/budoux/data/models/ja.js';

const parser=new HTMLProcessingParser(model,{separator:'\u200b',className:'phrase'});
const TARGETS='h1,h2,h3,h4,p,li,figcaption,dd,dt';
const content=document.getElementById('content');

function apply(root){
  root.querySelectorAll(TARGETS).forEach(el=>{
    if(el.dataset.phrased||el.closest('[data-phrased]')||!/[\u3040-\u30ff\u3400-\u9fff]/.test(el.textContent))return;
    el.dataset.phrased='1';
    parser.applyToElement(el);
  });
}
if(content){
  apply(content);
  new MutationObserver(()=>apply(content)).observe(content,{childList:true,subtree:true});
}
