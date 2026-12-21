/* 今天吃啥 · 统一扁平插画图标系统（离线可用、零缺字、零撞图） */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.JZC_ICONS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var S = '#4A3426'; // 统一暖棕描边

  /* 公共辅助：把内部图形包成标准 48x48 SVG */
  function wrap(inner, cls) {
    return '<svg class="jzc-ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="' + S + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  /* 149 种食材独立矢量插画（与 data/ingredients.json 一一对应） */
  var ING = {
    /* ============ 蔬菜 (48) ============ */
    '土豆': '<ellipse cx="24" cy="25" rx="16" ry="12" transform="rotate(-12 24 25)" fill="#D8A76B"/>'
      + '<ellipse cx="20" cy="20" rx="7" ry="3.2" transform="rotate(-15 20 20)" fill="#E9C28D" stroke="none"/>'
      + '<circle cx="17" cy="26" r="1.4" fill="#8C6239" stroke="none"/><circle cx="29" cy="22" r="1.5" fill="#8C6239" stroke="none"/>'
      + '<circle cx="27" cy="30" r="1.2" fill="#8C6239" stroke="none"/><circle cx="33" cy="26" r="1.1" fill="#8C6239" stroke="none"/>',

    '西红柿': '<ellipse cx="24" cy="27" rx="15.5" ry="13.5" fill="#EE533F"/>'
      + '<ellipse cx="18.5" cy="21.5" rx="4.2" ry="2.2" transform="rotate(-25 18.5 21.5)" fill="#FF9C8A" stroke="none"/>'
      + '<path d="M24 14l-2-5M24 14l2-5" stroke="#4D8B3A" stroke-width="2.6"/>'
      + '<path d="M24 13c-3 0-6 2-8 4 3 0 5.5 0 8 1.5 2.5-1.5 5-1.5 8-1.5-2-2-5-4-8-4z" fill="#63A845"/>'
      + '<path d="M24 14c-1.5 2-2.5 4.2-2.5 6.2 1.2-1 2.2-1.8 2.5-2.6.3.8 1.3 1.6 2.5 2.6 0-2-1-4.2-2.5-6.2z" fill="#4E9435"/>',

    '青椒': '<path d="M24 14c-2.5-2-8.5-2.2-10.5 2.5-2 4.8-1 15 1.8 20.2 1.8 3.2 5.4 3.6 8.7 2.2 3.3 1.4 6.9 1 8.7-2.2 2.8-5.2 3.8-15.4 1.8-20.2C32.5 11.8 26.5 12 24 14z" fill="#59B847"/>'
      + '<path d="M20 15c-1.5 6-1.5 14 0 22M28 15c1.5 6 1.5 14 0 22" stroke="#3D8E31" stroke-width="1.8"/>'
      + '<path d="M16 20c-.6 3-.3 6.5.4 9" stroke="#A6E38E" stroke-width="2.6"/>'
      + '<path d="M24 14c0-4 2-6 4.5-6.5" stroke="#4D8B3A" stroke-width="3.2"/>',

    '尖椒': '<path d="M35 12c-3 7-8 19-20 27-3 2-5 1.2-4-1.5 2.5-8.5 9-20.5 17-27.5 3-2.5 8 0 7 2z" fill="#3E9E3B"/>'
      + '<path d="M31 15c-5 7-10 14-16 19.5" stroke="#96DF7A" stroke-width="2.2"/>'
      + '<path d="M31 11c2.5-3 6-4.5 8-3.5" stroke="#4B7E32" stroke-width="2.8"/>'
      + '<path d="M28 10.5c2 2.5 5 4.2 7.5 3.5-.5-2-2.5-4.5-7.5-3.5z" fill="#63B244"/>',

    '彩椒': '<path d="M17 15c-2.2-1.6-6.8-1.5-8.2 2.5-1.5 4.5-.8 12.8 1.5 17.5 1.5 2.8 4.4 3 6.7 1.8 2.3 1.2 5.2 1 6.7-1.8 2.3-4.7 3-13 1.5-17.5-1.4-4-6-4.1-8.2-2.5z" fill="#F2B824"/>'
      + '<path d="M17 15c0-3 1.5-5 3.5-5.5" stroke="#4D8B3A" stroke-width="2.6"/>'
      + '<path d="M31 17c-2.2-1.6-6.8-1.5-8.2 2.5-1.5 4.5-.8 12.8 1.5 17.5 1.5 2.8 4.4 3 6.7 1.8 2.3 1.2 5.2 1 6.7-1.8 2.3-4.7 3-13 1.5-17.5-1.4-4-6-4.1-8.2-2.5z" fill="#E8493A"/>'
      + '<path d="M31 17c0-3 1.5-5 3.5-5.5" stroke="#4D8B3A" stroke-width="2.6"/>'
      + '<path d="M27.5 22c-.4 3-.2 6 .4 8" stroke="#FFA094" stroke-width="2.2"/>',

    '茄子': '<path d="M33 14c3.5 5 1 16-6.5 22.5-6.5 5.5-14 4.5-16.5.8-2.4-3.5-.2-8.5 5.2-11.2 6.8-3.4 9.8-8.2 12.6-12.5 1.5-2.2 3.8-1.5 5.2.4z" fill="#7D41A8"/>'
      + '<path d="M18 33c4.2.5 8.5-1.8 11.8-6" stroke="#BA88DF" stroke-width="2.4"/>'
      + '<path d="M26.5 13c1.5-2.5 5.5-4.5 9.5-2 1.5 2.5.5 6-2 7.5-2.5-2-4-2.5-7.5-5.5z" fill="#5CA341"/>'
      + '<path d="M33 10.5c2-2 4-3 5.5-2.8" stroke="#4B7E32" stroke-width="3"/>',

    '豆角': '<path d="M11 35C16 24 23 15 32 9" stroke="#5EA942" stroke-width="5.5"/>'
      + '<path d="M17 38C22 27 29 18 38 11" stroke="#4E9435" stroke-width="5.5"/>'
      + '<path d="M11 35C16 24 23 15 32 9" stroke="#9EE078" stroke-width="1.6"/>'
      + '<path d="M17 38C22 27 29 18 38 11" stroke="#85CE63" stroke-width="1.6"/>'
      + '<path d="M13 31l3 2M21 21l3 2M28 13l3 2M19 34l3 2M27 24l3 2M34 15l3 2" stroke="#3B7228" stroke-width="1.6"/>',

    '白菜': '<path d="M24 8c-9 0-14 7-13 18 1 9 5.5 14 13 14s12-5 13-14c1-11-4-18-13-18z" fill="#A6D97C"/>'
      + '<path d="M24 10c-5 2-7 10-7 28h14c0-18-2-26-7-28z" fill="#F4F7E6"/>'
      + '<path d="M24 12v25M17 20c2 2 5 3 7 3s5-1 7-3M16 28c2.5 1.8 5 2.5 8 2.5s5.5-.7 8-2.5" stroke="#B7C99E" stroke-width="1.7"/>'
      + '<path d="M12 16c2-5 6-8 12-8s10 3 12 8c-3-1-5 1-8 1s-3-2-4-2-1 2-4 2-5-2-8-1z" fill="#7EC258"/>',

    '小白菜': '<path d="M15 24c-4-4-5-12-1-15 3.5-2.5 8 1 10 5 2-4 6.5-7.5 10-5 4 3 3 11-1 15l-3 13H18l-3-13z" fill="#5CB146"/>'
      + '<path d="M18 23c-1.5 2-1.5 8 0 15h12c1.5-7 1.5-13 0-15-2 2-4 3-6 3s-4-1-6-3z" fill="#EEF5DC"/>'
      + '<path d="M24 26v12M20 24l-2.5-9M28 24l2.5-9" stroke="#3D852F" stroke-width="1.6"/>',

    '娃娃菜': '<path d="M24 11c-7.5 0-11.5 6.5-10.5 16 .8 7 4 12 10.5 12s9.7-5 10.5-12c1-9.5-3-16-10.5-16z" fill="#FCE588"/>'
      + '<path d="M24 12c-4.2 2-5.8 9-5.8 26h11.6c0-17-1.6-24-5.8-26z" fill="#FFFBE6"/>'
      + '<path d="M15 16c2.5-3.5 5.5-5 9-5s6.5 1.5 9 5c-2.5 1-4.5 2.5-9 2.5s-6.5-1.5-9-2.5z" fill="#9ED367"/>'
      + '<path d="M24 14v23M18 25c2 1.2 4 1.8 6 1.8s4-.6 6-1.8" stroke="#D8BF6B" stroke-width="1.5"/>',

    '包菜': '<circle cx="24" cy="25" r="15" fill="#77C35B"/>'
      + '<path d="M13 28c2-9 9-14 17-12-2 10-8 16-17 12z" fill="#A8DF83"/>'
      + '<path d="M17 15c7-3 15 1 17 10-6 6-14 5-17-10z" fill="#94D56E"/>'
      + '<path d="M24 10c-5 5-7 11-5 19M35 20c-6 2-11 6-13 13M11 26c6 1 11 4 13 10" stroke="#4D8F3B" stroke-width="1.7"/>',

    '菠菜': '<path d="M22 33c-8-2-13-11-9-20 5-2 13 3 13 14" fill="#3D9A43"/>'
      + '<path d="M26 33c8-2 13-11 9-20-5-2-13 3-13 14" fill="#2E8537"/>'
      + '<path d="M24 31v-17c-4 1-6 6-5 12" fill="#4DB450"/>'
      + '<path d="M24 32v9M24 36l-3 4M24 36l3 4" stroke="#C94E61" stroke-width="2.6"/>',

    '空心菜': '<path d="M15 39l8-20M24 40l4-21M32 39l-2-19" stroke="#53B146" stroke-width="3.6"/>'
      + '<ellipse cx="23" cy="14" rx="4" ry="8" transform="rotate(-12 23 14)" fill="#47A03C"/>'
      + '<ellipse cx="32" cy="16" rx="3.5" ry="7.5" transform="rotate(24 32 16)" fill="#58B74B"/>'
      + '<ellipse cx="14" cy="20" rx="3.5" ry="6.5" transform="rotate(-40 14 20)" fill="#58B74B"/>'
      + '<circle cx="15" cy="39" r="2.2" fill="#DFF2CC" stroke="#3E8231" stroke-width="1.4"/>'
      + '<circle cx="24" cy="40" r="2.2" fill="#DFF2CC" stroke="#3E8231" stroke-width="1.4"/>',

    '油麦菜': '<path d="M24 39c-5-8-7-19-5-30 2-1.5 5 1 6 6 2-5 5-7 7-5 2 10-1 21-8 29z" fill="#6EC24F"/>'
      + '<path d="M24 39c-2-10-1-20 2-28" stroke="#EAF5D2" stroke-width="2.4"/>'
      + '<path d="M18 37c-5-7-8-14-8-22 3-1 6 2 8 7M30 37c5-6 8-13 9-20-3-1-6 1-9 6" fill="#57AE3D"/>',

    '生菜': '<path d="M12 27c-3-4-2-10 3-12 1-5 7-7 11-4 4-3 10-1 11 4 5 2 6 8 3 12 0 6-6 11-14 11s-14-5-14-11z" fill="#7ED45D"/>'
      + '<path d="M16 29c1-7 4-11 8-11s7 4 8 11c-2 5-5 8-8 8s-6-3-8-8z" fill="#B6EB8C"/>'
      + '<path d="M24 20v16M20 26c1.5 1.5 2.5 2 4 2s2.5-.5 4-2" stroke="#539E3B" stroke-width="1.6"/>',

    '芹菜': '<path d="M18 40c-1-10-1-18-3-26M24 41V13M30 40c1-10 1-18 3-26" stroke="#85CE5B" stroke-width="4.4"/>'
      + '<path d="M18 40c-1-10-1-18-3-26M24 41V13M30 40c1-10 1-18 3-26" stroke="#539138" stroke-width="1.2"/>'
      + '<path d="M15 14c-4-1-6-4-3-6 2-1.5 5 1 6 4M24 13c-3-3-2-6 0-6s3 3 0 6M33 14c4-1 6-4 3-6-2-1.5-5 1-6 4" fill="#4BA23C"/>',

    '韭菜': '<path d="M16 40c-1-10-4-20-6-29M21 40c-1-11-1-22 1-31M27 40c1-11 3-22 6-30M32 40c2-9 5-17 7-25" stroke="#4CA844" stroke-width="3.2"/>'
      + '<path d="M14 37h20v4H14z" fill="#EFE4C8" stroke="#9F8B69" stroke-width="1.6"/>',

    '蒜黄': '<path d="M16 40c-1-10-3-19-5-27M21 40c0-11 0-22 2-31M27 40c1-11 3-21 5-29M32 40c2-9 4-17 6-24" stroke="#F4D34E" stroke-width="3.6"/>'
      + '<path d="M16 40c-1-10-3-19-5-27M27 40c1-11 3-21 5-29" stroke="#C79F28" stroke-width="1.1"/>'
      + '<path d="M14 36h20v4H14z" fill="#FBF2D2" stroke="#B69C54" stroke-width="1.5"/>',

    '蒜苔': '<path d="M14 39C14 24 20 14 28 11c4-1.5 8 1 9 4" stroke="#53AD42" stroke-width="3.8"/>'
      + '<path d="M21 40C21 26 26 17 34 15c3-.8 6 1.2 7 3.5" stroke="#3F9131" stroke-width="3.6"/>'
      + '<ellipse cx="38" cy="15.5" rx="3.4" ry="2" transform="rotate(28 38 15.5)" fill="#CBE899"/>'
      + '<ellipse cx="41" cy="19" rx="3" ry="1.8" transform="rotate(30 41 19)" fill="#CBE899"/>',

    '蒜苗': '<path d="M19 40V22L11 10M25 40V20l11-10M29 40V24l9-6" stroke="#4BA643" stroke-width="3.6"/>'
      + '<path d="M19 40v-9M25 40v-10M29 40v-8" stroke="#F4F2E4" stroke-width="4.4"/>'
      + '<path d="M17 40h15" stroke="#C9B99B" stroke-width="2"/>',

    '香菜': '<path d="M24 41V20M24 31l-9-8M24 28l9-7" stroke="#4C9D3E" stroke-width="2.2"/>'
      + '<path d="M15 23c-4 0-6-3-4-5 1-3 5-2 6 1-2-2 1-5 3-3 1 2 0 5-2 6z" fill="#5DBB4D"/>'
      + '<path d="M33 21c4 0 6-3 4-5-1-3-5-2-6 1 2-2-1-5-3-3-1 2 0 5 2 6z" fill="#5DBB4D"/>'
      + '<path d="M24 19c-4-1-5-5-2-7 1-3 3-3 4 0 3 2 2 6-2 7z" fill="#6BCB58"/>',

    '西兰花': '<path d="M20 28l-2 12h12l-2-12" fill="#8BC964"/>'
      + '<path d="M14 27c-5-1-6-8-1-11 0-5 6-8 11-5 5-3 11 0 11 5 5 3 4 10-1 11-3 3-17 3-20 0z" fill="#3E913D"/>'
      + '<circle cx="17" cy="20" r="3" fill="#54B050" stroke="none"/><circle cx="24" cy="16" r="3.5" fill="#54B050" stroke="none"/><circle cx="31" cy="20" r="3" fill="#54B050" stroke="none"/>',

    '菜花': '<path d="M15 31c-4-1-6-6-4-10l5 3M33 31c4-1 6-6 4-10l-5 3" fill="#7DC45A"/>'
      + '<path d="M19 30l-1 9h12l-1-9" fill="#DCE5C2"/>'
      + '<path d="M14 27c-4-1-5-7-1-10 0-5 6-8 11-5 5-3 11 0 11 5 4 3 3 9-1 10-3 3-17 3-20 0z" fill="#FBF6E6"/>'
      + '<path d="M19 21c1-2 3-2 4 0M25 18c1-2 3-2 4 0M22 25c1-1.5 3-1.5 4 0" stroke="#D1C7AA" stroke-width="1.6"/>',

    '黄瓜': '<path d="M9 36c-2-3 0-8 5-13L29 10c4-3 8-2 10 1s1 7-3 11L21 35c-5 4-10 4-12 1z" fill="#4BA344"/>'
      + '<circle cx="31" cy="29" r="8" fill="#60B856"/>'
      + '<circle cx="31" cy="29" r="5.6" fill="#E9F6D8" stroke="none"/>'
      + '<path d="M31 25.5v7M27.5 29h7" stroke="#CBE3AD" stroke-width="1.4"/>'
      + '<circle cx="19" cy="24" r="1" fill="#2D6A29" stroke="none"/><circle cx="24" cy="19" r="1" fill="#2D6A29" stroke="none"/>',

    '西葫芦': '<path d="M8 31c0-4 6-7 15-8l12-1c4 0 5 4 4 8s-4 7-9 7l-14 0c-5 0-8-2.5-8-6z" fill="#77B954"/>'
      + '<path d="M12 27c6-1.5 14-2 22-1.5M12 32c6 1 14 1 21 0" stroke="#A7DC7D" stroke-width="2"/>'
      + '<path d="M39 26l3-1" stroke="#4D7E30" stroke-width="3"/>'
      + '<circle cx="16" cy="34" r="6.5" fill="#F6F6DD"/>'
      + '<circle cx="16" cy="34" r="3.2" fill="#E8E8BE" stroke="none"/>',

    '丝瓜': '<path d="M9 35c4-9 12-18 24-25 3-1.5 6 0 6 3 0 11-11 23-24 27-4 1-7-2-6-5z" fill="#5AAE44"/>'
      + '<path d="M13 33c5-8 11-15 21-21M18 35c5-7 10-13 17-18" stroke="#39782A" stroke-width="1.8"/>'
      + '<path d="M38 11l3-3" stroke="#3E6E2E" stroke-width="2.6"/>',

    '苦瓜': '<path d="M10 34c-2-5 4-14 12-20 7-5 14-5 16 0 2 5-3 14-12 20-8 5-14 4-16 0z" fill="#3C9942"/>'
      + '<path d="M16 26c1.5-2 3-3 5-2M23 19c1.5-2 3-3 5-2M20 31c1.5-1.5 3.5-2 5-1M28 24c1.5-1.5 3-2 4.5-1" stroke="#78CA6D" stroke-width="2.2"/>'
      + '<path d="M38 13l3-2" stroke="#2D6A2E" stroke-width="2.6"/>',

    '莴笋': '<path d="M11 38l14-24 8 6-14 20z" fill="#9BD178"/>'
      + '<path d="M22 16c2-5 7-8 11-8 1 4-1 9-5 12" fill="#5AA848"/>'
      + '<path d="M26 14c4-3 9-3 12-1-2 4-5 7-10 8" fill="#46963A"/>'
      + '<ellipse cx="15" cy="39" rx="5.5" ry="3.5" transform="rotate(34 15 39)" fill="#DDF2C1"/>',

    '冬瓜': '<path d="M10 28c0-9 6-15 14-15s14 6 14 15v5c-4 3-9 4-14 4s-10-1-14-4v-5z" fill="#528A52"/>'
      + '<path d="M12 28c0-7.5 5-13 12-13s12 5.5 12 13v2c-4 2.5-8 3.2-12 3.2s-8-.7-12-3.2v-2z" fill="#EEF5E4"/>'
      + '<path d="M17 29c2 1.5 5 2 7 2s5-.5 7-2" stroke="#C5D4AE" stroke-width="1.8"/>'
      + '<circle cx="21" cy="27" r="1" fill="#A99E76" stroke="none"/><circle cx="27" cy="27" r="1" fill="#A99E76" stroke="none"/><circle cx="24" cy="24" r="1" fill="#A99E76" stroke="none"/>',

    '南瓜': '<path d="M10 34C10 19 20 12 33 15l5 16c-9 6-19 8-28 3z" fill="#F28B2C"/>'
      + '<path d="M13 32c1-11 8-16 17-15l3 12c-7 4-14 5-20 3z" fill="#FBB348"/>'
      + '<path d="M19 31c1-6 4-10 8-11" stroke="#E0751C" stroke-width="1.8"/>'
      + '<circle cx="25" cy="26" r="1.4" fill="#FFF0C4" stroke="none"/><circle cx="29" cy="24" r="1.4" fill="#FFF0C4" stroke="none"/><circle cx="28" cy="29" r="1.4" fill="#FFF0C4" stroke="none"/>',

    '胡萝卜': '<path d="M31 15l-19 23c-1.5 1.8-4.2-.8-2.5-2.5L32 15z" fill="#F07B2B"/>'
      + '<path d="M29 14c4 0 8 4 6 8L15 37c-2.5 2-5.5-.8-3.5-3.5L27 16c.8-1 1.3-2 2-2z" fill="#F07B2B"/>'
      + '<path d="M20 24l3 3M25 19l3 3M16 29l2.5 2.5" stroke="#C55C18" stroke-width="1.8"/>'
      + '<path d="M32 14c2-4 5-7 7-6M33 15c4-2 8-1 8 2M31 13c0-4 1-7 3-7" stroke="#4D9E3F" stroke-width="2.6"/>',

    '白萝卜': '<path d="M24 14c7 0 10 6 9 14-1 7-6 12-9 14-3-2-8-7-9-14-1-8 2-14 9-14z" fill="#FAF6EB"/>'
      + '<path d="M15.5 22c1-5 4-8 8.5-8s7.5 3 8.5 8c-3-1-5.5-1.5-8.5-1.5s-5.5.5-8.5 1.5z" fill="#B6E088" stroke="none"/>'
      + '<path d="M24 14c7 0 10 6 9 14-1 7-6 12-9 14-3-2-8-7-9-14-1-8 2-14 9-14z"/>'
      + '<path d="M20 29c1 2 2 3 4 3M25 24c1 0 2 0 3 .4" stroke="#CEC4B0" stroke-width="1.6"/>'
      + '<path d="M24 14c-1-4-4-7-7-6M24 14V7M24 14c1-4 4-7 7-6" stroke="#4D9E3F" stroke-width="2.6"/>',

    '洋葱': '<path d="M24 11c-2 4-13 8-13 18 0 7 6 11 13 11s13-4 13-11c0-10-11-14-13-18z" fill="#9E569B"/>'
      + '<path d="M24 14c-3 5-7 10-7 16s3 9 7 10c4-1 7-4 7-10s-4-11-7-16z" fill="#C485C0"/>'
      + '<path d="M24 15v25M20 40l1 2M24 40v3M28 40l-1 2" stroke="#6E3A6B" stroke-width="1.6"/>'
      + '<path d="M24 11V7" stroke="#856544" stroke-width="2.6"/>',

    '大葱': '<path d="M13 38L27 21" stroke="#F6F4E8" stroke-width="6"/>'
      + '<path d="M22 40L32 23" stroke="#F6F4E8" stroke-width="6"/>'
      + '<path d="M27 21l8-11M27 21l-3-12M32 23l9-9" stroke="#4EA843" stroke-width="4.5"/>'
      + '<path d="M13 38L27 21M22 40L32 23" stroke="#C8C1AA" stroke-width="1.2"/>',

    '豆芽': '<path d="M16 14c2 9-3 17-3 25M24 13c1 10-1 18-1 27M32 16c2 8-1 16-2 24" stroke="#F2EEDF" stroke-width="3.6"/>'
      + '<ellipse cx="16" cy="13" rx="4" ry="2.8" transform="rotate(-20 16 13)" fill="#F7D053"/>'
      + '<ellipse cx="24" cy="12" rx="4" ry="2.8" fill="#F7D053"/>'
      + '<ellipse cx="32" cy="15" rx="4" ry="2.8" transform="rotate(20 32 15)" fill="#F7D053"/>',

    '毛豆': '<path d="M9 32c1-7 10-17 20-20 5-1.5 10 0 11 4 1 5-6 13-16 18-7 3.5-15 3-15-2z" fill="#6BB64B"/>'
      + '<circle cx="17" cy="29" r="4.2" fill="#9DE06F"/><circle cx="25" cy="23" r="4.2" fill="#9DE06F"/><circle cx="33" cy="18" r="3.8" fill="#9DE06F"/>',

    '豌豆': '<path d="M9 31c5-4 13-7 22-8 5-.5 8 1.5 8 4 0 3.5-7 7-16 8-7 .8-13-.5-14-4z" fill="#59B347"/>'
      + '<circle cx="16" cy="21" r="4.2" fill="#82D15A"/><circle cx="25" cy="17" r="4.2" fill="#96DF6E"/><circle cx="34" cy="20" r="3.8" fill="#82D15A"/>'
      + '<circle cx="14.8" cy="19.8" r="1" fill="#E8FAD6" stroke="none"/><circle cx="23.8" cy="15.8" r="1" fill="#E8FAD6" stroke="none"/>',

    '玉米': '<path d="M16 32c-4-7 2-20 12-23 5-1.5 9 2 8 8-2 10-12 19-20 15z" fill="#F8CA36"/>'
      + '<path d="M22 14l9 9M18 19l9 9M27 11l6 6M22 25l-4-4M26 11l-7 17M32 15l-8 16" stroke="#D59A1D" stroke-width="1.4"/>'
      + '<path d="M13 38c-2-7 1-14 5-17 0 6 2 11 7 14-3 3-8 5-12 3z" fill="#59AD43"/>'
      + '<path d="M15 39c6 1 13-2 17-8-4-1-9 0-14 3" fill="#72C457"/>',

    '莲藕': '<circle cx="24" cy="25" r="15" fill="#EFE0CC"/>'
      + '<circle cx="24" cy="16" r="2.6" fill="#B59371"/><circle cx="31.5" cy="20.5" r="2.6" fill="#B59371"/>'
      + '<circle cx="31.5" cy="29.5" r="2.6" fill="#B59371"/><circle cx="24" cy="34" r="2.6" fill="#B59371"/>'
      + '<circle cx="16.5" cy="29.5" r="2.6" fill="#B59371"/><circle cx="16.5" cy="20.5" r="2.6" fill="#B59371"/>'
      + '<circle cx="24" cy="25" r="2.1" fill="#B59371"/>',

    '山药': '<path d="M10 35L28 11c2.5-3 7.5 1 5 4L15 39c-2.5 3-7.5-1-5-4z" fill="#C9A27C"/>'
      + '<circle cx="13" cy="36.5" r="4.5" fill="#FBF5EC"/>'
      + '<path d="M22 22l1 1M26 17l1 1M19 28l1 1" stroke="#8F6A4A" stroke-width="1.6"/>',

    '芋头': '<ellipse cx="22" cy="26" rx="12" ry="11" fill="#9E745B"/>'
      + '<circle cx="31" cy="31" r="8.5" fill="#F5EEF8"/>'
      + '<circle cx="28" cy="29" r="1" fill="#8C5FA1" stroke="none"/><circle cx="33" cy="28" r="1" fill="#8C5FA1" stroke="none"/>'
      + '<circle cx="30" cy="34" r="1" fill="#8C5FA1" stroke="none"/><circle cx="35" cy="33" r="1" fill="#8C5FA1" stroke="none"/>'
      + '<path d="M16 20c3-1 6-1 9 1" stroke="#6E4D3B" stroke-width="1.6"/>',

    '竹笋': '<path d="M24 8C16 17 12 29 14 38c6 3 14 3 20 0 2-9-2-21-10-30z" fill="#E8C98F"/>'
      + '<path d="M16 22c4-2 12-2 16 0M14 30c5-2 15-2 20 0M19 15c3-1 7-1 10 0" stroke="#B68B4C" stroke-width="2"/>'
      + '<path d="M14 38c3-2 7-3 10-3s7 1 10 3" fill="#FFF3CF"/>',

    '秋葵': '<path d="M11 35L27 11c2-3 6 0 4 4L19 38c-2 3-9-1-8-3z" fill="#5CB347"/>'
      + '<path d="M18 32l8-13" stroke="#9EE078" stroke-width="1.8"/>'
      + '<circle cx="32" cy="31" r="7.5" fill="#4E9E3C"/>'
      + '<path d="M32 25.5l1.8 3.6 3.9.5-2.9 2.7.7 3.9-3.5-1.9-3.5 1.9.7-3.9-2.9-2.7 3.9-.5z" fill="#E2F5CC" stroke="none"/>',

    '黄花菜': '<path d="M15 39c3-10 7-19 13-27M21 40c2-11 4-19 8-28M27 39c0-10 1-17 4-24" stroke="#E0A538" stroke-width="3.2"/>'
      + '<path d="M28 12l4-4M28 12l-1-5M29 12l5 1" stroke="#F6C85A" stroke-width="2.4"/>'
      + '<path d="M16 32h13" stroke="#B87F24" stroke-width="2.2"/>',

    '酸菜': '<path d="M10 33c0-8 6-14 14-14s14 6 14 14c0 5-5 8-14 8s-14-3-14-8z" fill="#EBD06B"/>'
      + '<path d="M14 27c4-3 10-3 14 0M16 33c5-2 11-2 16 0M20 22c3 2 6 3 10 2" stroke="#C59D34" stroke-width="2.2"/>'
      + '<path d="M18 15c1 2 0 4-1 5M24 13c1 2 0 4-1 5M30 15c1 2 0 4-1 5" stroke="#D9B442" stroke-width="1.8"/>',

    '酸豆角': '<rect x="10" y="21" width="9" height="6" rx="3" transform="rotate(-25 14 24)" fill="#B69148"/>'
      + '<rect x="21" y="17" width="9" height="6" rx="3" transform="rotate(15 25 20)" fill="#C8A252"/>'
      + '<rect x="16" y="30" width="9" height="6" rx="3" transform="rotate(10 20 33)" fill="#A6823B"/>'
      + '<rect x="28" y="28" width="9" height="6" rx="3" transform="rotate(-20 32 31)" fill="#B69148"/>',

    '红薯': '<path d="M9 32c-1-6 7-15 16-19 7-3 13-1 14 4 1 6-6 15-16 19-7 3-13 1-14-4z" fill="#B84A5E"/>'
      + '<ellipse cx="14" cy="31" rx="4.5" ry="6" transform="rotate(-35 14 31)" fill="#F6B84C"/>'
      + '<path d="M26 16c2 0 4 1 5 2" stroke="#DC8091" stroke-width="2"/>',

    '柿子': '<ellipse cx="24" cy="27" rx="15" ry="12.5" fill="#F26F21"/>'
      + '<ellipse cx="18" cy="23" rx="4.5" ry="2.2" transform="rotate(-20 18 23)" fill="#FFB070" stroke="none"/>'
      + '<path d="M16 16c2.5-2.5 5.5-2.5 8 0 2.5-2.5 5.5-2.5 8 0-1.5 3-4.5 4.2-8 2.8-3.5 1.4-6.5.2-8-2.8z" fill="#5B8F3B"/>'
      + '<path d="M24 14v-3.5" stroke="#5E4025" stroke-width="2.8"/>',

    '豌豆尖': '<path d="M24 40V18M24 31l-9-8M24 26l9-8" stroke="#4FA642" stroke-width="2.4"/>'
      + '<ellipse cx="14" cy="22" rx="5.5" ry="3.8" transform="rotate(-28 14 22)" fill="#7AD15E"/>'
      + '<ellipse cx="34" cy="18" rx="5.5" ry="3.8" transform="rotate(28 34 18)" fill="#68C44F"/>'
      + '<path d="M24 18c-3-4-2-9 2-9 3 0 4 5-2 9z" fill="#92DF72"/>'
      + '<path d="M24 14c3-5 8-5 9-2" stroke="#4FA642" stroke-width="1.6"/>',

    /* ============ 肉蛋 (29) ============ */
    '五花肉': '<path d="M9 21l24-8 7 8v12l-24 8-7-8V21z" fill="#DE6B63"/>'
      + '<path d="M9 21l24-8 7 8-24 8-7-8z" fill="#FDE9DF"/>'
      + '<path d="M16 29v12M16 33l24-8M16 37l24-8" stroke="#F8E1D6" stroke-width="2.6"/>'
      + '<path d="M9 21l24-8 7 8v12l-24 8-7-8V21z" fill="none"/>',

    '腊肉': '<path d="M24 7v6" stroke="#8C6239" stroke-width="2.2"/>'
      + '<path d="M16 13h16v25c0 2-2 3-4 3H20c-2 0-4-1-4-3V13z" fill="#9E3B2B"/>'
      + '<path d="M21 13h5v28h-5z" fill="#E8B968" stroke="none"/>'
      + '<path d="M29 13h3v28h-3z" fill="#7D291C" stroke="none"/>'
      + '<path d="M16 13h16v25c0 2-2 3-4 3H20c-2 0-4-1-4-3V13z"/>'
      + '<path d="M19 19v12M23 18v16" stroke="#F7D996" stroke-width="1.3" opacity=".7"/>'
      + '<circle cx="24" cy="16" r="1.4" fill="#FFF3D6"/>',

    '腊肠': '<path d="M10 34c-1-3 3-8 10-14 6-5 12-10 15-8 3 2-1 9-8 16-7 7-15 9-17 6z" fill="#B5382E"/>'
      + '<ellipse cx="33" cy="15" rx="4.5" ry="6" transform="rotate(35 33 15)" fill="#E36559"/>'
      + '<circle cx="32" cy="13.5" r="1.1" fill="#FBE5D8" stroke="none"/><circle cx="34.5" cy="16" r="1.1" fill="#FBE5D8" stroke="none"/>'
      + '<circle cx="20" cy="26" r="1.3" fill="#FBE5D8" stroke="none"/><circle cx="26" cy="21" r="1.3" fill="#FBE5D8" stroke="none"/>'
      + '<path d="M11 33l-3 3" stroke="#C9A27A" stroke-width="2"/>',

    '培根': '<path d="M9 17c5-4 10 3 15-1s10 2 15-2l1 7c-5 4-10-2-15 2s-10-3-15 1l-1-7z" fill="#DC5A5A"/>'
      + '<path d="M10 20c5-4 10 3 15-1s10 2 14-2" stroke="#FCE3D7" stroke-width="2.5"/>'
      + '<path d="M8 29c5-4 10 3 15-1s10 2 15-2l1 7c-5 4-10-2-15 2s-10-3-15 1l-1-7z" fill="#CC4D4D"/>'
      + '<path d="M9 32c5-4 10 3 15-1s10 2 14-2" stroke="#FCE3D7" stroke-width="2.5"/>',

    '火腿': '<ellipse cx="22" cy="25" rx="13" ry="10" transform="rotate(-15 22 25)" fill="#F39DA3"/>'
      + '<ellipse cx="28" cy="28" rx="11" ry="8.5" transform="rotate(-10 28 28)" fill="#EC7F8A"/>'
      + '<path d="M23 26c3-2 7-2 10 0" stroke="#FCD5D8" stroke-width="2"/>',

    '午餐肉': '<rect x="10" y="16" width="24" height="19" rx="3" fill="#E87D7B"/>'
      + '<rect x="16" y="21" width="22" height="15" rx="3" fill="#F29995"/>'
      + '<path d="M20 26l14 0M20 31l14 0" stroke="#D16462" stroke-width="1.6"/>'
      + '<circle cx="24" cy="23.5" r=".9" fill="#FDE5DF" stroke="none"/><circle cx="32" cy="28.5" r=".9" fill="#FDE5DF" stroke="none"/>',

    '瘦肉': '<path d="M11 26c-1-7 6-13 15-13 8 0 13 5 11 12-2 7-8 12-16 11-6-.7-9.5-4.5-10-10z" fill="#E26D6B"/>'
      + '<path d="M16 25c2-4 7-6 12-5" stroke="#F9C1BE" stroke-width="2.4"/>'
      + '<path d="M19 31c4 0 8-2 11-5" stroke="#F9C1BE" stroke-width="1.8"/>',

    '猪肉末': '<path d="M10 35c1-12 7-18 14-18s13 6 14 18H10z" fill="#DF726C"/>'
      + '<circle cx="17" cy="29" r="2.2" fill="#F4A59E" stroke="none"/><circle cx="24" cy="25" r="2.4" fill="#F4A59E" stroke="none"/>'
      + '<circle cx="30" cy="30" r="2.1" fill="#F4A59E" stroke="none"/><circle cx="21" cy="32" r="1.8" fill="#BD504B" stroke="none"/>'
      + '<circle cx="27" cy="21" r="1.6" fill="#BD504B" stroke="none"/>',

    '排骨': '<path d="M11 32L32 11l6 6L17 38z" fill="#C95944"/>'
      + '<circle cx="13" cy="36" r="4" fill="#F7EFE1"/><circle cx="35" cy="14" r="4" fill="#F7EFE1"/>'
      + '<path d="M17 26l5 5M24 19l5 5" stroke="#E88B77" stroke-width="2"/>',

    '猪蹄': '<path d="M16 12h12l4 15c1 5-2 11-8 12s-12-3-12-9l4-18z" fill="#D57E48"/>'
      + '<path d="M24 39v-6M18 35l4-3M30 35l-4-3" stroke="#9B4E24" stroke-width="2.2"/>'
      + '<ellipse cx="22" cy="12" rx="6" ry="3" fill="#F4E3CE"/>',

    '猪肘': '<path d="M12 29c0-9 6-15 15-14 7 1 11 6 10 13-1 7-6 11-14 11-7 0-11-4-11-10z" fill="#C4603C"/>'
      + '<circle cx="28" cy="22" r="4.5" fill="#F7EFE1"/>'
      + '<path d="M16 26c1-4 4-6 7-6" stroke="#E69271" stroke-width="2.4"/>',

    '肥肠': '<path d="M11 26c0-7 6-11 13-11s13 4 13 11c0 6-5 10-12 10-6 0-10-4-10-8 0-4 4-7 9-7 4 0 7 2 7 5" fill="#E39D6E" stroke-width="3.2"/>'
      + '<path d="M14 25c2-4 6-6 10-6" stroke="#F8D2B4" stroke-width="1.8"/>',

    '猪肚': '<path d="M11 29c0-8 5-14 13-14 8 0 14 5 14 12 0 5-5 10-12 10-5 0-9-1-12-3l-3-5z" fill="#F1E1CE"/>'
      + '<path d="M17 24c4-3 10-3 14 0M18 30c4 2 8 2 12 0" stroke="#CBB195" stroke-width="1.8"/>',

    '猪肝': '<path d="M10 29c0-9 8-14 19-12 6 1 10 5 9 11-1 5-6 9-12 8-4 0-6-2-9-2-4 0-7-2-7-5z" fill="#8C333B"/>'
      + '<path d="M16 23c4-2 8-2 12-1" stroke="#BF656D" stroke-width="2.4"/>',

    '牛肉': '<path d="M10 26c-1-8 6-14 16-14 8 0 13 5 12 12-1 8-8 13-17 13-7 0-10-4-11-11z" fill="#B53737"/>'
      + '<path d="M15 22c4-3 9-4 14-2" stroke="#F8D8D8" stroke-width="2.2"/>'
      + '<path d="M16 29c5-2 10-2 15-4" stroke="#F4C5C5" stroke-width="1.8"/>'
      + '<circle cx="31" cy="21" r="2.2" fill="#FBE8E3" stroke="none"/>',

    '牛腩': '<rect x="11" y="18" width="14" height="14" rx="4" fill="#B83B35"/>'
      + '<rect x="23" y="21" width="14" height="14" rx="4" fill="#A02F2A"/>'
      + '<path d="M13 24h10M26 28h9" stroke="#F6D7C3" stroke-width="2.2"/>',

    '牛肚': '<path d="M11 26c0-6 5-11 13-11s13 5 13 11-5 11-13 11-13-5-13-11z" fill="#E8D8C2"/>'
      + '<path d="M16 22l3 3M23 21l3 3M30 22l-3 3M17 29l3-3M24 30l3-3M30 29l-2-3" stroke="#A68B6B" stroke-width="1.8"/>',

    '羊肉': '<path d="M11 33L21 23" stroke="#F7EFE1" stroke-width="5.2"/>'
      + '<circle cx="10" cy="34" r="3" fill="#F7EFE1"/>'
      + '<path d="M18 24c1-7 8-13 15-12 6 1 9 6 8 12-2 8-10 12-17 11-5-1-7-5-6-11z" fill="#D4504A"/>'
      + '<path d="M23 18c4-1 8 0 10 3" stroke="#FBE3DA" stroke-width="2.4"/>',

    '鸭肉': '<path d="M12 28c0-9 6-15 15-14 7 1 11 7 10 14-1 7-7 11-14 11-6 0-11-4-11-11z" fill="#B85734"/>'
      + '<path d="M14 21c5-4 13-4 19 0" stroke="#DE8559" stroke-width="2.6"/>'
      + '<path d="M22 31l7-7" stroke="#F5E4D0" stroke-width="3.2"/>',

    '鸭血': '<rect x="11" y="18" width="15" height="14" rx="2.5" fill="#7D1F2A"/>'
      + '<rect x="22" y="21" width="15" height="14" rx="2.5" fill="#942632"/>'
      + '<path d="M25 25h6" stroke="#C96470" stroke-width="2"/>',

    '鸡肉': '<path d="M12 29c0-8 6-14 14-14s12 6 12 13c0 7-5 11-13 11s-13-4-13-10z" fill="#E8B98A"/>'
      + '<path d="M18 22c3-2 7-2 10 0" stroke="#FBE2C6" stroke-width="2.6"/>'
      + '<circle cx="24" cy="28" r="2.8" fill="#F8EFE2"/>',

    '鸡腿': '<path d="M15 33l-5 5M12 31l-3 3" stroke="#F7EFE1" stroke-width="4.5"/>'
      + '<path d="M16 32c-2-5 1-14 9-19 6-4 13-2 14 4 1 7-5 14-12 16-5 2-9 1-11-1z" fill="#E29A52"/>'
      + '<path d="M25 18c4-2 8-1 9 2" stroke="#FBD096" stroke-width="2.2"/>',

    '鸡胸肉': '<path d="M11 32c0-8 8-18 19-18 6 0 9 4 8 10-2 9-12 14-21 13-4 0-6-2-6-5z" fill="#F6C8BE"/>'
      + '<path d="M18 27c4-4 9-7 13-7" stroke="#FFEAE4" stroke-width="2.2"/>',

    '鸡翅': '<path d="M9 28c0-6 6-12 16-14 8-1.5 14 2 14 8 0 6-6 11-15 11-8 0-15-1-15-5z" fill="#DC833E"/>'
      + '<path d="M15 24c5-4 12-5 17-3" stroke="#FBC38A" stroke-width="2.4"/>',

    '鸡爪': '<path d="M24 38V24M24 24L13 15M24 24l11-9M24 24V10" stroke="#E8B87E" stroke-width="5.2"/>'
      + '<circle cx="13" cy="14" r="2.3" fill="#E8B87E"/><circle cx="24" cy="9.5" r="2.3" fill="#E8B87E"/><circle cx="35" cy="14" r="2.3" fill="#E8B87E"/>',

    '鸡胗': '<path d="M12 29c-2-7 4-15 12-15s14 7 12 14c-1 6-6 9-12 7-6 2-11-1-12-6z" fill="#B5494F"/>'
      + '<path d="M17 20c3 3 11 3 14 0" stroke="#E0B6B8" stroke-width="2.6"/>'
      + '<path d="M19 29c2-2 8-2 10 0" stroke="#8C2F35" stroke-width="1.8"/>',

    '鸡蛋': '<ellipse cx="19" cy="24" rx="10" ry="13" fill="#F9E5C9"/>'
      + '<ellipse cx="16" cy="19" rx="2.5" ry="4" transform="rotate(15 16 19)" fill="#FFFDF8" stroke="none"/>'
      + '<ellipse cx="30" cy="30" rx="10" ry="8" fill="#FFFFFF"/>'
      + '<circle cx="30" cy="30" r="4.6" fill="#F9B22B"/>',

    '咸鸭蛋': '<ellipse cx="24" cy="25" rx="14" ry="13" fill="#DDEBF0"/>'
      + '<ellipse cx="24" cy="26" rx="12" ry="9" fill="#FFFFFF"/>'
      + '<circle cx="24" cy="26" r="5.6" fill="#EF6F22"/>'
      + '<circle cx="22.2" cy="24.2" r="1.4" fill="#FFC38A" stroke="none"/>',

    '鹌鹑蛋': '<ellipse cx="17" cy="26" rx="7" ry="9.5" fill="#F3ECDC"/>'
      + '<ellipse cx="30" cy="25" rx="7.5" ry="10" fill="#EAE0CE"/>'
      + '<circle cx="16" cy="23" r="1.3" fill="#6E5240" stroke="none"/><circle cx="19" cy="29" r="1.4" fill="#6E5240" stroke="none"/>'
      + '<circle cx="28" cy="21" r="1.5" fill="#6E5240" stroke="none"/><circle cx="32" cy="27" r="1.2" fill="#6E5240" stroke="none"/>'
      + '<circle cx="28" cy="30" r="1.3" fill="#6E5240" stroke="none"/>',

    '皮蛋': '<ellipse cx="24" cy="25" rx="13" ry="11.5" fill="#463C38"/>'
      + '<ellipse cx="24" cy="25" rx="10.5" ry="8.5" fill="#6E5C4E" stroke="none"/>'
      + '<circle cx="24" cy="25" r="5.4" fill="#6E7866"/>'
      + '<circle cx="24" cy="25" r="2.2" fill="#9AA38C" stroke="none"/>'
      + '<path d="M16 20l2 2M30 29l2-2" stroke="#D1C2B0" stroke-width="1.2"/>',

    /* ============ 水产 (12) ============ */
    '鲈鱼': '<path d="M8 24c5-8 16-11 25-6l7-6v24l-7-6c-9 5-20 2-25-6z" fill="#9EB0BA"/>'
      + '<path d="M14 28c6 3 13 2 18-1" stroke="#EAF1F5" stroke-width="2.4"/>'
      + '<circle cx="16" cy="22" r="1.8" fill="#4A3426" stroke="none"/>'
      + '<path d="M22 18v12" stroke="#6E808A" stroke-width="1.6"/>',

    '草鱼': '<path d="M8 24c5-8 16-11 25-6l7-6v24l-7-6c-9 5-20 2-25-6z" fill="#7FA185"/>'
      + '<path d="M22 14l4-4 3 5M22 34l3 4 3-4" fill="#C97F6B"/>'
      + '<circle cx="16" cy="22" r="1.8" fill="#4A3426" stroke="none"/>'
      + '<path d="M21 19c1.5 3 1.5 7 0 10" stroke="#4D6E52" stroke-width="1.6"/>',

    '鲫鱼': '<path d="M8 25c5-10 17-12 26-5l6-6v22l-6-6c-9 7-21 5-26-5z" fill="#D4C29A"/>'
      + '<path d="M15 28c5 3 11 3 16 0" stroke="#F8F0DC" stroke-width="2.2"/>'
      + '<circle cx="16" cy="23" r="1.8" fill="#4A3426" stroke="none"/>',

    '黄花鱼': '<path d="M8 24c5-8 16-11 25-6l7-6v24l-7-6c-9 5-20 2-25-6z" fill="#F2BE46"/>'
      + '<path d="M14 27c6 3 13 3 18 0" stroke="#FFE99B" stroke-width="2.6"/>'
      + '<circle cx="16" cy="22" r="1.8" fill="#4A3426" stroke="none"/>'
      + '<path d="M22 18c1.5 4 1.5 8 0 12" stroke="#C58E1B" stroke-width="1.6"/>',

    '带鱼': '<path d="M8 31l14-14 6 6-14 14z" fill="#C9D6DE"/>'
      + '<path d="M22 25l12-12 6 6-12 12z" fill="#E1EAF0"/>'
      + '<path d="M13 31l7-7M26 24l7-7" stroke="#FFFFFF" stroke-width="2"/>',

    '鳕鱼': '<path d="M10 28c0-8 7-13 18-13 7 0 10 4 10 10 0 8-8 12-19 12-6 0-9-4-9-9z" fill="#FAF7F0"/>'
      + '<path d="M10 28c0-8 7-13 18-13 3 0 6 1 8 2-8-1-16 3-20 11h-6z" fill="#6E7C85" stroke="none"/>'
      + '<path d="M10 28c0-8 7-13 18-13 7 0 10 4 10 10 0 8-8 12-19 12-6 0-9-4-9-9z"/>'
      + '<path d="M17 29c4-3 10-3 15-1" stroke="#DFD8C8" stroke-width="1.8"/>',

    '虾': '<path d="M35 16c-2-5-9-7-16-4-7 3-10 11-7 17 2 4 6 6 10 5" stroke="#EC704B" stroke-width="8"/>'
      + '<path d="M22 34l-3 5M24 35l1 5M35 16l4-5M36 18l5-1" stroke="#4A3426" stroke-width="1.8"/>'
      + '<circle cx="33" cy="14" r="1.5" fill="#4A3426" stroke="none"/>',

    '虾仁': '<path d="M32 16c-3-4-11-5-17 0s-6 14 0 19c4 3 10 3 13 0" stroke="#F89A7E" stroke-width="7.8"/>'
      + '<path d="M29 19c-4-2-9-1-12 2" stroke="#FCD2C4" stroke-width="2"/>',

    '鱿鱼': '<path d="M24 8l-9 17c-1 2 0 4 2 4h14c2 0 3-2 2-4L24 8z" fill="#F4C2C2"/>'
      + '<path d="M17 29c-2 4-1 8-3 11M22 29c0 4 1 8 0 12M27 29c1 4 0 8 1 12M31 29c2 4 2 8 4 10" stroke="#E89FA0" stroke-width="3.2"/>'
      + '<circle cx="24" cy="19" r="3.6" fill="#FFFFFF"/>',

    '花蛤': '<path d="M10 29c2-11 9-16 14-16s12 5 14 16H10z" fill="#E3CEB2"/>'
      + '<path d="M18 15l-3 13M24 13v15M30 15l3 13" stroke="#9C8061" stroke-width="1.6"/>'
      + '<path d="M12 29c0 6 5 10 12 10s12-4 12-10H12z" fill="#F39856"/>',

    '螃蟹': '<ellipse cx="24" cy="27" rx="12" ry="9" fill="#E85A34"/>'
      + '<path d="M13 21c-4-4-5-8-2-10 2-1 5 2 5 5M35 21c4-4 5-8 2-10-2-1-5 2-5 5" fill="#E85A34"/>'
      + '<path d="M12 27l-5 2M13 31l-5 4M36 27l5 2M35 31l5 4" stroke="#4A3426" stroke-width="2.2"/>'
      + '<circle cx="20" cy="21" r="1.4" fill="#4A3426" stroke="none"/><circle cx="28" cy="21" r="1.4" fill="#4A3426" stroke="none"/>',

    '生蚝': '<path d="M10 26c1-10 8-15 15-15 7 0 13 6 13 14 0 8-7 13-15 13s-14-4-13-12z" fill="#C4C0B8"/>'
      + '<ellipse cx="24" cy="26" rx="9" ry="7" fill="#FBF4E4"/>'
      + '<path d="M16 14c1 2 0 4-1 6M32 15c-1 2 0 4 1 5" stroke="#8C867B" stroke-width="1.6"/>',

    /* ============ 豆制品 (7) ============ */
    '豆腐': '<path d="M9 21l15-8 15 8v12l-15 8-15-8V21z" fill="#FBF4E2"/>'
      + '<path d="M9 21l15-8 15 8-15 8-15-8z" fill="#FFFDF7"/>'
      + '<path d="M24 29v12M16 25l15-8M24 29l15-8" stroke="#D9CAA8" stroke-width="1.6"/>'
      + '<path d="M9 21l15-8 15 8v12l-15 8-15-8V21z" fill="none"/>',

    '豆干': '<rect x="10" y="16" width="18" height="18" rx="3" fill="#B57B48"/>'
      + '<rect x="20" y="21" width="18" height="18" rx="3" fill="#C98E55"/>'
      + '<path d="M25 27h8M25 32h8" stroke="#8F5C30" stroke-width="1.5"/>',

    '豆腐皮': '<path d="M10 20l18-7 10 8-18 7-10-8z" fill="#F5E5BF"/>'
      + '<path d="M10 26l18-7 10 8-18 7-10-8z" fill="#ECD6A4"/>'
      + '<path d="M10 32l18-7 10 8-18 7-10-8z" fill="#F5E5BF"/>',

    '腐竹': '<path d="M9 27L31 11c2-1.5 5 2 3 4L12 31c-2 1.5-5-2-3-4z" fill="#EAC163"/>'
      + '<path d="M13 33L35 17c2-1.5 5 2 3 4L16 37c-2 1.5-5-2-3-4z" fill="#F4D37C"/>',

    '油豆腐': '<circle cx="19" cy="23" r="8.5" fill="#E3A140"/>'
      + '<circle cx="30" cy="29" r="8.5" fill="#D48E2E"/>'
      + '<circle cx="27" cy="26" r="1.2" fill="#F9CE82" stroke="none"/><circle cx="32" cy="31" r="1.2" fill="#A66A1D" stroke="none"/>'
      + '<circle cx="16" cy="20" r="1.3" fill="#F9CE82" stroke="none"/>',

    '冻豆腐': '<path d="M10 22l14-8 14 8v12l-14 8-14-8V22z" fill="#F2EAD4"/>'
      + '<path d="M10 22l14 8 14-8" fill="none"/>'
      + '<path d="M24 30v12" fill="none"/>'
      + '<circle cx="18" cy="21" r="1.2" fill="#BBA988" stroke="none"/><circle cx="25" cy="19" r="1.3" fill="#BBA988" stroke="none"/>'
      + '<circle cx="30" cy="22" r="1.1" fill="#BBA988" stroke="none"/><circle cx="16" cy="30" r="1.2" fill="#BBA988" stroke="none"/>'
      + '<circle cx="20" cy="35" r="1.1" fill="#BBA988" stroke="none"/><circle cx="31" cy="32" r="1.3" fill="#BBA988" stroke="none"/>',

    '素鸡': '<ellipse cx="22" cy="26" rx="12" ry="9.5" transform="rotate(-18 22 26)" fill="#F3E5C2"/>'
      + '<ellipse cx="28" cy="28" rx="9" ry="7" transform="rotate(-12 28 28)" fill="#E6C98C"/>'
      + '<path d="M24 28c2-2 6-2 7 0s-2 3-4 2" stroke="#B69155" stroke-width="1.6"/>',

    '魔芋': '<rect x="10" y="17" width="18" height="17" rx="3" fill="#8C8B88"/>'
      + '<rect x="20" y="21" width="18" height="16" rx="3" fill="#A6A39D"/>'
      + '<circle cx="15" cy="22" r="1" fill="#4A4946" stroke="none"/><circle cx="25" cy="27" r="1.1" fill="#4A4946" stroke="none"/>'
      + '<circle cx="32" cy="31" r="1" fill="#4A4946" stroke="none"/><circle cx="28" cy="24" r=".9" fill="#5E5C58" stroke="none"/>'
      + '<circle cx="14" cy="30" r=".9" fill="#5E5C58" stroke="none"/><circle cx="23" cy="33" r="1" fill="#4A4946" stroke="none"/>',

    '面筋': '<circle cx="20" cy="24" r="9.5" fill="#D59A54"/>'
      + '<circle cx="30" cy="29" r="9.5" fill="#C48742"/>'
      + '<path d="M16 21c2-2 5-2 7 0M26 26c2-1 5-1 7 1M24 33c3 1 6 0 8-2" stroke="#9C6528" stroke-width="1.5"/>'
      + '<circle cx="18" cy="26" r="1.1" fill="#F2C98A" stroke="none"/><circle cx="32" cy="25" r="1.2" fill="#F2C98A" stroke="none"/>',

    /* ============ 菌菇 (9) ============ */
    '香菇': '<path d="M20 26v12c0 1.5 8 1.5 8 0V26z" fill="#EFE4D0"/>'
      + '<path d="M9 26c0-10 7-16 15-16s15 6 15 16H9z" fill="#8C5939"/>'
      + '<path d="M21 15l6 6M27 15l-6 6" stroke="#F8E7CF" stroke-width="2.4"/>',

    '金针菇': '<path d="M18 39c0-10-3-16-6-22M22 39V15M26 39V14M30 39c0-10 3-16 6-21" stroke="#FBF6E8" stroke-width="3.2"/>'
      + '<path d="M18 39c0-10-3-16-6-22M22 39V15M26 39V14M30 39c0-10 3-16 6-21" stroke="#CBBFA4" stroke-width="1"/>'
      + '<circle cx="12" cy="16" r="2.8" fill="#F2E7CF"/><circle cx="22" cy="13" r="3" fill="#F2E7CF"/>'
      + '<circle cx="27" cy="12" r="2.8" fill="#F2E7CF"/><circle cx="36" cy="17" r="2.8" fill="#F2E7CF"/>'
      + '<rect x="16" y="34" width="16" height="5" rx="2" fill="#E8DCC4"/>',

    '平菇': '<path d="M22 38c0-6 2-12 2-16M26 38c0-5-1-10-1-14" stroke="#F3ECE0" stroke-width="4.2"/>'
      + '<path d="M9 25c2-8 9-12 15-8 3-4 11-5 15 2-4 5-12 7-17 4-4 4-9 4-13 2z" fill="#C4B6A6"/>'
      + '<path d="M14 23c4-2 8-1 10 1" stroke="#EFE6DA" stroke-width="1.8"/>',

    '杏鲍菇': '<path d="M19 19l-2 20h14l-2-20z" fill="#F7F1E4"/>'
      + '<path d="M14 19c1-7 6-10 10-10s9 3 10 10H14z" fill="#B68F68"/>'
      + '<path d="M21 26c1 0 3 0 4 1" stroke="#D8CEBC" stroke-width="1.6"/>',

    '木耳': '<path d="M12 29c-3-4-2-10 4-12 1-5 8-8 12-4 5-3 11 0 11 6 3 4 1 10-5 12-4 5-17 5-22-2z" fill="#463E3C"/>'
      + '<path d="M17 26c1-4 5-7 9-6 2 3 0 7-4 8M28 22c3-1 6 1 5 4" stroke="#7A706D" stroke-width="2"/>',

    '银耳': '<path d="M12 28c-3-3-2-9 3-11 0-5 5-8 9-6 4-3 10 0 11 5 5 2 6 8 2 11 0 5-5 8-10 7-5 2-12 0-15-6z" fill="#FBF8F0"/>'
      + '<path d="M17 24c2-3 5-3 7 0 2-3 5-3 7 0M20 30c3-2 6-2 9 0" stroke="#D9CEB8" stroke-width="1.8"/>',

    '口蘑': '<path d="M20 26v11c0 1.5 8 1.5 8 0V26z" fill="#EFEAE0"/>'
      + '<path d="M11 26c0-9 6-15 13-15s13 6 13 15c0 1.5-26 1.5-26 0z" fill="#FAF8F2"/>'
      + '<ellipse cx="19" cy="17" rx="3.2" ry="1.8" transform="rotate(-22 19 17)" fill="#FFFFFF" stroke="none"/>',

    '茶树菇': '<path d="M17 39l2-23M24 39l0-25M31 39l-2-21" stroke="#E8D8BC" stroke-width="3.4"/>'
      + '<path d="M15 17c1-4 7-4 8 0zM20 15c1-4 7-4 8 0zM25 19c1-4 7-4 8 0z" fill="#A66D3E"/>',

    '海鲜菇': '<path d="M16 38c0-8-1-15-2-20M22 39V15M27 39V14M32 38c0-8 1-14 2-18" stroke="#F8F5EE" stroke-width="3.4"/>'
      + '<circle cx="14" cy="17" r="3" fill="#B5A695"/><circle cx="22" cy="14" r="3.2" fill="#B5A695"/>'
      + '<circle cx="27" cy="13" r="3" fill="#B5A695"/><circle cx="34" cy="17" r="2.8" fill="#B5A695"/>'
      + '<rect x="15" y="34" width="18" height="5" rx="2" fill="#DED5C6"/>',

    /* ============ 主食 (22) ============ */
    '面条': '<path d="M10 17c5-4 10 4 15 0s9 4 13 0M10 25c5-4 10 4 15 0s9 4 13 0M10 33c5-4 10 4 15 0s9 4 13 0" stroke="#F4D388" stroke-width="4.5"/>'
      + '<path d="M10 17c5-4 10 4 15 0s9 4 13 0M10 25c5-4 10 4 15 0s9 4 13 0M10 33c5-4 10 4 15 0s9 4 13 0" stroke="#B68B42" stroke-width="1"/>',

    '面粉': '<path d="M13 15h22l3 24H10l3-24z" fill="#F8F2E4"/>'
      + '<path d="M15 15l-2-5h22l-2 5" fill="#E8D8BC"/>'
      + '<ellipse cx="24" cy="28" rx="7" ry="6" fill="#FFFFFF" stroke="#D5C5A8" stroke-width="1.6"/>'
      + '<path d="M24 24v8M21 26l3-1M27 26l-3-1M21 29l3-1M27 29l-3-1" stroke="#C99C4A" stroke-width="1.5"/>',

    '大米': '<path d="M10 36c2-11 7-17 14-17s12 6 14 17H10z" fill="#FAF8F2"/>'
      + '<ellipse cx="19" cy="29" rx="3.2" ry="1.8" transform="rotate(-25 19 29)" fill="#FFFFFF" stroke="#CFC8B8" stroke-width="1.2"/>'
      + '<ellipse cx="26" cy="25" rx="3.2" ry="1.8" transform="rotate(20 26 25)" fill="#FFFFFF" stroke="#CFC8B8" stroke-width="1.2"/>'
      + '<ellipse cx="29" cy="31" rx="3.2" ry="1.8" transform="rotate(-10 29 31)" fill="#FFFFFF" stroke="#CFC8B8" stroke-width="1.2"/>'
      + '<ellipse cx="22" cy="33" rx="3.2" ry="1.8" transform="rotate(15 22 33)" fill="#FFFFFF" stroke="#CFC8B8" stroke-width="1.2"/>',

    '米饭': '<path d="M11 26c0-6 6-11 13-11s13 5 13 11H11z" fill="#FFFFFF"/>'
      + '<path d="M9 26h30c-1 8-7 13-15 13S10 34 9 26z" fill="#E85A3A"/>'
      + '<path d="M19 39h10" stroke="#4A3426" stroke-width="2.4"/>'
      + '<path d="M18 21c1-.5 2-.5 3 0M25 19c1-.5 2-.5 3 0" stroke="#D1CFC7" stroke-width="1.5"/>',

    '小米': '<path d="M10 36c2-11 7-17 14-17s12 6 14 17H10z" fill="#F6C84C"/>'
      + '<circle cx="19" cy="30" r="1.4" fill="#D59A1D" stroke="none"/><circle cx="24" cy="25" r="1.4" fill="#D59A1D" stroke="none"/>'
      + '<circle cx="28" cy="31" r="1.4" fill="#D59A1D" stroke="none"/><circle cx="23" cy="33" r="1.3" fill="#FFF0A8" stroke="none"/>',

    '黑米': '<path d="M10 36c2-11 7-17 14-17s12 6 14 17H10z" fill="#3D313F"/>'
      + '<ellipse cx="19" cy="29" rx="2.6" ry="1.4" transform="rotate(-25 19 29)" fill="#6C5770" stroke="none"/>'
      + '<ellipse cx="26" cy="25" rx="2.6" ry="1.4" transform="rotate(20 26 25)" fill="#6C5770" stroke="none"/>'
      + '<ellipse cx="28" cy="31" rx="2.6" ry="1.4" transform="rotate(-10 28 31)" fill="#6C5770" stroke="none"/>',

    '玉米糁': '<path d="M10 36c2-11 7-17 14-17s12 6 14 17H10z" fill="#F2AE3B"/>'
      + '<rect x="18" y="28" width="3" height="2.4" rx=".6" fill="#D4841D" stroke="none"/>'
      + '<rect x="24" y="23" width="3" height="2.4" rx=".6" fill="#FFE082" stroke="none"/>'
      + '<rect x="27" y="30" width="3" height="2.4" rx=".6" fill="#D4841D" stroke="none"/>',

    '玉米面': '<path d="M13 15h22l3 24H10l3-24z" fill="#FCE588"/>'
      + '<path d="M15 15l-2-5h22l-2 5" fill="#EAC14C"/>'
      + '<path d="M17 28c4-3 10-3 14 0" stroke="#C5901E" stroke-width="1.8"/>',

    '荞面': '<path d="M10 36c2-11 7-17 14-17s12 6 14 17H10z" fill="#C2AB91"/>'
      + '<circle cx="19" cy="30" r="1.2" fill="#8C745B" stroke="none"/><circle cx="25" cy="26" r="1.2" fill="#8C745B" stroke="none"/>'
      + '<circle cx="28" cy="32" r="1.2" fill="#8C745B" stroke="none"/>',

    '糯米': '<path d="M10 35L24 11l14 24H10z" fill="#63A354"/>'
      + '<circle cx="24" cy="29" r="6" fill="#FFFFFF"/>'
      + '<circle cx="22" cy="27.5" r="1" fill="#D9D2C4" stroke="none"/><circle cx="26" cy="28" r="1" fill="#D9D2C4" stroke="none"/>',

    '绿豆': '<circle cx="17" cy="26" r="5" fill="#5D9E4A"/><circle cx="28" cy="21" r="5" fill="#6FB359"/>'
      + '<circle cx="27" cy="32" r="5" fill="#529140"/>'
      + '<path d="M15.5 24.5h2M26.5 19.5h2M25.5 30.5h2" stroke="#D8F0C2" stroke-width="1.4"/>',

    '粉条': '<path d="M12 13c4 10-2 16 4 26M19 12c4 10-2 17 4 27M26 12c4 10-2 17 4 27M33 13c4 10-2 16 4 26" stroke="#C5CBD1" stroke-width="3.4"/>'
      + '<path d="M10 25h28" stroke="#9C7A56" stroke-width="2.4"/>',

    '粉丝': '<ellipse cx="24" cy="25" rx="14" ry="11" fill="#F4F6F8"/>'
      + '<ellipse cx="24" cy="25" rx="10" ry="7.2" stroke="#CBD2D9" stroke-width="1.8"/>'
      + '<ellipse cx="24" cy="25" rx="6" ry="3.8" stroke="#CBD2D9" stroke-width="1.6"/>',

    '米线': '<path d="M10 19c6-3 10 3 15 0s9 3 13 0M10 26c6-3 10 3 15 0s9 3 13 0M10 33c6-3 10 3 15 0s9 3 13 0" stroke="#FAF8F4" stroke-width="4.6"/>'
      + '<path d="M10 19c6-3 10 3 15 0s9 3 13 0M10 26c6-3 10 3 15 0s9 3 13 0M10 33c6-3 10 3 15 0s9 3 13 0" stroke="#CFCBC2" stroke-width="1"/>',

    '土豆粉': '<path d="M12 20c5-4 10 4 14 0s7 4 10 0M12 29c5-4 10 4 14 0s7 4 10 0" stroke="#F6E9C9" stroke-width="5.6"/>'
      + '<path d="M12 20c5-4 10 4 14 0s7 4 10 0M12 29c5-4 10 4 14 0s7 4 10 0" stroke="#C5B084" stroke-width="1.2"/>',

    '意面': '<path d="M13 38L32 10M18 39L37 11M22 39L28 9" stroke="#F4CA54" stroke-width="3.2"/>'
      + '<path d="M15 26l14 4" stroke="#E05A40" stroke-width="2.6"/>',

    '年糕': '<ellipse cx="20" cy="22" rx="9" ry="5.5" transform="rotate(-25 20 22)" fill="#FAF8F2"/>'
      + '<ellipse cx="27" cy="28" rx="9" ry="5.5" transform="rotate(-25 27 28)" fill="#FFFFFF"/>'
      + '<ellipse cx="27" cy="34" rx="9" ry="4.5" transform="rotate(-25 27 34)" fill="#F2ECE0"/>',

    '汤圆': '<circle cx="17" cy="27" r="7.5" fill="#FFFFFF"/><circle cx="31" cy="27" r="7.5" fill="#FFFFFF"/>'
      + '<circle cx="24" cy="18" r="7.5" fill="#FFFFFF"/>'
      + '<circle cx="24" cy="18" r="2.8" fill="#463C38" stroke="none"/>',

    '饺子皮': '<circle cx="21" cy="22" r="12" fill="#FAF0D8"/>'
      + '<circle cx="25" cy="26" r="12" fill="#FFF8E6"/>'
      + '<circle cx="28" cy="30" r="11" fill="#FBF2DA"/>',

    '馄饨皮': '<rect x="11" y="13" width="20" height="20" rx="2" fill="#FAF0D8"/>'
      + '<rect x="16" y="18" width="20" height="20" rx="2" fill="#FFF8E6"/>',

    '手抓饼': '<circle cx="24" cy="25" r="15" fill="#E8BA66"/>'
      + '<path d="M14 21c5-2 10 2 15-1M13 27c6-2 13 3 21 0M16 33c5-1 10 1 15-1" stroke="#B88233" stroke-width="1.8"/>'
      + '<circle cx="19" cy="24" r="1.2" fill="#51943C" stroke="none"/><circle cx="29" cy="29" r="1.2" fill="#51943C" stroke="none"/>',

    '馍': '<ellipse cx="24" cy="28" rx="15" ry="11" fill="#FBF1DA"/>'
      + '<path d="M10 27c2-9 7-13 14-13s12 4 14 13" fill="#FFF8E8"/>'
      + '<circle cx="24" cy="24" r="7" stroke="#DCAA62" stroke-width="2.2" fill="none"/>',

    '凉粉': '<path d="M9 21l15-7 15 7v11l-15 8-15-8V21z" fill="#EDEBE3"/>'
      + '<path d="M9 21l15-7 15 7-15 7-15-7z" fill="#FCFCF8"/>'
      + '<path d="M17 17.5l14 7M24 28v12" stroke="#D1CCC0" stroke-width="1.4"/>'
      + '<path d="M9 21l15-7 15 7v11l-15 8-15-8V21z" fill="none"/>'
      + '<path d="M12 24c4 1 6 3 9 2" stroke="#FFFFFF" stroke-width="1.8" opacity=".8"/>',

    /* ============ 其他 (22) ============ */
    '花生': '<path d="M15 35c-5-2-6-9-1-13 2-2 4-3 5-5 1-3 3-6 7-7 6-1 11 4 10 10-1 3-3 5-5 6-2 2-3 4-5 6-3 4-7 5-11 3z" fill="#DEAC6E"/>'
      + '<path d="M16 25l3 3M22 19l4 4M20 31l4-4" stroke="#B68346" stroke-width="1.4"/>',

    '板栗': '<path d="M24 10c-9 5-13 14-12 22 0 5 5 8 12 8s12-3 12-8c1-8-3-17-12-22z" fill="#8C482C"/>'
      + '<path d="M14 33c3-3 17-3 20 0 1 4-4 7-10 7s-11-3-10-7z" fill="#E3C49A"/>'
      + '<ellipse cx="19" cy="21" rx="2.5" ry="4" transform="rotate(20 19 21)" fill="#BA7250" stroke="none"/>',

    '腰果': '<path d="M27 12c-8-1-15 6-14 15 1 7 7 12 14 11 4 0 5-4 2-7-4-3-4-9 0-12 3-3 2-7-2-7z" fill="#F2D8A6"/>'
      + '<path d="M19 22c0-3 2-5 4-6" stroke="#FFFFFF" stroke-width="2"/>',

    '核桃': '<circle cx="24" cy="25" r="14" fill="#BA824D"/>'
      + '<path d="M24 11v28M16 17c3 2 3 6 0 8 3 2 3 6 0 8M32 17c-3 2-3 6 0 8-3 2-3 6 0 8" stroke="#7A4C25" stroke-width="1.8"/>',

    '莲子': '<ellipse cx="18" cy="24" rx="6.5" ry="8" fill="#FAF2DF"/>'
      + '<ellipse cx="30" cy="24" rx="6.5" ry="8" fill="#F5E8CD"/>'
      + '<ellipse cx="24" cy="32" rx="6.5" ry="6.5" fill="#FFF8E8"/>'
      + '<circle cx="18" cy="18" r="1.1" fill="#8C7355" stroke="none"/><circle cx="30" cy="18" r="1.1" fill="#8C7355" stroke="none"/>',

    '红枣': '<ellipse cx="20" cy="26" rx="8" ry="11.5" transform="rotate(-18 20 26)" fill="#B82C2E"/>'
      + '<ellipse cx="30" cy="24" rx="7.5" ry="10.5" transform="rotate(20 30 24)" fill="#9E2226"/>'
      + '<path d="M16 21c1-2 2-3 4-3M27 18c1-1 3-1 4 0" stroke="#E86E70" stroke-width="1.8"/>',

    '枸杞': '<ellipse cx="16" cy="29" rx="5.5" ry="3.2" transform="rotate(-25 16 29)" fill="#E83B2E"/>'
      + '<ellipse cx="27" cy="20" rx="5.5" ry="3.2" transform="rotate(20 27 20)" fill="#F0483A"/>'
      + '<ellipse cx="29" cy="32" rx="5.5" ry="3.2" transform="rotate(-10 29 32)" fill="#D93226"/>'
      + '<circle cx="20" cy="21" r="1.3" fill="#4D8B3A" stroke="none"/>',

    '紫菜': '<path d="M11 26c-1-8 5-14 13-14s14 6 13 14c-1 8-6 13-13 13s-12-5-13-13z" fill="#2F3B36"/>'
      + '<path d="M16 21c3 2 6 0 9 3s6-1 8 2M15 30c4-1 7 2 11 0" stroke="#53685E" stroke-width="1.8"/>',

    '海带': '<path d="M13 38c-2-8 6-12 4-20s-2-10 4-11c6-1 10 4 8 11s-4 12 4 20" stroke="#3F6E42" stroke-width="6.5"/>'
      + '<path d="M13 38c-2-8 6-12 4-20s-2-10 4-11c6-1 10 4 8 11s-4 12 4 20" stroke="#649C64" stroke-width="1.8"/>',

    '醪糟': '<path d="M11 24h26c-1 9-6 14-13 14s-12-5-13-14z" fill="#FFFDF7"/>'
      + '<ellipse cx="24" cy="24" rx="13" ry="4.5" fill="#F2EAD4"/>'
      + '<circle cx="20" cy="24" r="1.2" fill="#D5BA6E" stroke="none"/><circle cx="27" cy="24.5" r="1.2" fill="#D5BA6E" stroke="none"/>'
      + '<path d="M19 14c0 2 1.5 3 1.5 5M27 13c0 2 1.5 3 1.5 5" stroke="#C9B99B" stroke-width="1.6"/>',

    '浆水菜': '<path d="M14 17h20l2 20c0 2-2 4-4 4H16c-2 0-4-2-4-4l2-20z" fill="#DDF0DC"/>'
      + '<rect x="13" y="13" width="22" height="5" rx="2" fill="#C97D4C"/>'
      + '<path d="M17 26c3-3 5 3 8 0s5 2 6 0M17 33c3-2 6 2 10 0" stroke="#539A50" stroke-width="2.4"/>',

    '梅干菜': '<path d="M10 34c2-11 7-16 14-16s12 5 14 16H10z" fill="#5E4632"/>'
      + '<path d="M16 28l3 2M24 23l3 2M28 30l3-2M20 31l3-1" stroke="#8F6E50" stroke-width="2"/>',

    '榨菜': '<path d="M12 24c4-3 8 2 12-1M14 31c5-2 10 2 15-1M24 22c4-2 8 2 12 0" stroke="#C5883C" stroke-width="4.5"/>'
      + '<circle cx="19" cy="24" r="1" fill="#A62D21" stroke="none"/><circle cx="29" cy="30" r="1" fill="#A62D21" stroke="none"/>',

    '红豆': '<ellipse cx="17" cy="26" rx="5.5" ry="4.5" transform="rotate(-20 17 26)" fill="#9E2A31"/>'
      + '<ellipse cx="29" cy="21" rx="5.5" ry="4.5" transform="rotate(15 29 21)" fill="#B5383E"/>'
      + '<ellipse cx="27" cy="33" rx="5.5" ry="4.5" transform="rotate(-10 27 33)" fill="#8C2228"/>'
      + '<path d="M15.5 24.5h2M27.5 19.5h2M25.5 31.5h2" stroke="#F6E5E5" stroke-width="1.3"/>',

    '红糖': '<path d="M10 36c2-12 7-17 14-17s12 5 14 17H10z" fill="#8C4828"/>'
      + '<rect x="15" y="13" width="8" height="7" rx="2" fill="#A65A35"/>'
      + '<rect x="26" y="16" width="7" height="6" rx="2" fill="#75391E"/>',

    '苹果': '<path d="M24 16c-5-4-13-1-13 9 0 9 5 15 10 15 1.5 0 2.5-.7 3-.7s1.5.7 3 .7c5 0 10-6 10-15 0-10-8-13-13-9z" fill="#E8423A"/>'
      + '<ellipse cx="17" cy="23" rx="2.5" ry="4" transform="rotate(12 17 23)" fill="#FF9C94" stroke="none"/>'
      + '<path d="M24 16V9" stroke="#6E4427" stroke-width="2.6"/>'
      + '<path d="M24 12c3-4 8-4 10-1-2 4-7 4-10 1z" fill="#5CB347"/>',

    '梨': '<path d="M24 11c-4 0-5 5-6 9-2 4-6 7-6 12 0 6 5 9 12 9s12-3 12-9c0-5-4-8-6-12-1-4-2-9-6-9z" fill="#F2D15E"/>'
      + '<ellipse cx="18" cy="29" rx="2.4" ry="4" transform="rotate(15 18 29)" fill="#FFF2B3" stroke="none"/>'
      + '<path d="M24 11V7" stroke="#6E4427" stroke-width="2.6"/>',

    '香蕉': '<path d="M35 12c2 11-3 22-14 27-4 2-9 2-11-1 8-2 16-9 19-20 1-4 4-7 6-6z" fill="#FAD23C"/>'
      + '<path d="M32 15c-2 9-8 16-16 20" stroke="#FFE98A" stroke-width="2.2"/>'
      + '<path d="M35 12l2-3M10 38l-2 1" stroke="#6E4E2E" stroke-width="2.4"/>',

    '菠萝': '<ellipse cx="24" cy="29" rx="11.5" ry="12" fill="#F5BA2C"/>'
      + '<path d="M16 24l14 14M22 18l12 12M14 32l12-12M20 39l13-13" stroke="#B87A14" stroke-width="1.6"/>'
      + '<path d="M24 17l-6-8 6 3 0-6 3 6 5-3-4 8z" fill="#4DA33E"/>',

    '柠檬': '<ellipse cx="24" cy="25" rx="14.5" ry="11" transform="rotate(-15 24 25)" fill="#F9DC34"/>'
      + '<ellipse cx="24" cy="25" rx="10" ry="7" transform="rotate(-15 24 25)" fill="#FFF49E" stroke="none"/>'
      + '<path d="M16 22c2-3 6-4 10-4" stroke="#FFFFFF" stroke-width="2"/>',

    '牛奶': '<path d="M14 17h20v23H14z" fill="#FFFFFF"/>'
      + '<path d="M14 17l5-8h10l5 8H14z" fill="#78BCEB"/>'
      + '<path d="M14 25h20v8H14z" fill="#CBE8FA" stroke="none"/>'
      + '<path d="M14 17h20v23H14z" fill="none"/>'
      + '<path d="M20 29h8" stroke="#4F97CC" stroke-width="2"/>',

    '芝士': '<path d="M10 24L33 13l5 11v13H10V24z" fill="#F7C234"/>'
      + '<path d="M10 24L33 13l5 11H10z" fill="#FFE066"/>'
      + '<circle cx="19" cy="31" r="2.6" fill="#D9981A"/><circle cx="30" cy="30" r="3.1" fill="#D9981A"/>'
      + '<circle cx="26" cy="20" r="1.8" fill="#E3AA1F" stroke="none"/>',

    '黄豆': '<circle cx="17" cy="26" r="6" fill="#ECC355"/>'
      + '<circle cx="29" cy="20" r="6" fill="#F4D26A"/>'
      + '<circle cx="28" cy="32" r="6" fill="#DFB442"/>'
      + '<path d="M14.5 23.5c1.5-1 3-1 4 0M26.5 17.5c1.5-1 3-1 4 0M25.5 29.5c1.5-1 3-1 4 0" stroke="#FFF4C4" stroke-width="1.5"/>'
  };

  /* 分类标签图标 */
  var CAT_SVG = {
    '常用': '<path d="M24 8l4.9 10 11 1.6-8 7.8 1.9 11L24 33.2 14.2 38.4l1.9-11-8-7.8 11-1.6z" fill="#F7C234"/>',
    '蔬菜': ING['白菜'],
    '肉蛋': ING['五花肉'],
    '水产': ING['鲈鱼'],
    '豆制品': ING['豆腐'],
    '菌菇': ING['香菇'],
    '主食': ING['面条'],
    '其他': ING['花生']
  };

  /* 厨具图标（8 种） */
  var CW_SVG = {
    'stove': '<ellipse cx="22" cy="27" rx="14" ry="8" fill="#5D5148"/><ellipse cx="22" cy="26" rx="11" ry="5.5" fill="#7D6F63"/>'
      + '<path d="M35 26l6-4" stroke="#4A3426" stroke-width="3.6"/><circle cx="19" cy="26" r="2.5" fill="#F9B22B"/>'
      + '<path d="M16 14c1 2-1 3 0 5M24 12c1 2-1 3 0 5" stroke="#E8552F" stroke-width="2"/>',
    'pan': '<ellipse cx="20" cy="25" rx="13" ry="9" fill="#59524D"/><ellipse cx="20" cy="25" rx="10" ry="6.2" fill="#706660"/>'
      + '<path d="M32 28l9 6" stroke="#C9643B" stroke-width="4"/><circle cx="18" cy="24" r="3" fill="#FFFFFF" stroke="none"/><circle cx="18" cy="24" r="1.5" fill="#F9B22B" stroke="none"/>',
    'ricecooker': '<rect x="10" y="18" width="28" height="20" rx="8" fill="#F7EFE4"/><path d="M12 22h24" stroke="#E8552F" stroke-width="3"/>'
      + '<rect x="17" y="12" width="14" height="6" rx="3" fill="#D5C8B8"/><circle cx="24" cy="31" r="3" fill="#E8552F"/>',
    'steamer': '<rect x="10" y="21" width="28" height="9" rx="2" fill="#E6B86C"/><rect x="10" y="30" width="28" height="9" rx="2" fill="#D9A657"/>'
      + '<path d="M10 21c2-6 8-9 14-9s12 3 14 9H10z" fill="#F2CD85"/><path d="M21 12h6" stroke="#8C5D29" stroke-width="3"/>',
    'pressure': '<rect x="10" y="20" width="28" height="19" rx="6" fill="#C9C5BF"/><path d="M10 20h28v-4c0-2-6-3-14-3s-14 1-14 3v4z" fill="#78716A"/>'
      + '<rect x="21" y="9" width="6" height="4" rx="1" fill="#E8552F"/><path d="M38 24h4M6 24h4" stroke="#4A3426" stroke-width="3"/>',
    'microwave': '<rect x="6" y="14" width="36" height="23" rx="4" fill="#F5F0E8"/><rect x="10" y="19" width="20" height="13" rx="2" fill="#7E8D96"/>'
      + '<circle cx="35.5" cy="22" r="2" fill="#E8552F"/><circle cx="35.5" cy="29" r="2" fill="#B5A89A"/><path d="M10 37v3M38 37v3" stroke="#4A3426" stroke-width="2.6"/>',
    'oven': '<rect x="7" y="12" width="34" height="27" rx="4" fill="#E6D8C8"/><rect x="12" y="21" width="24" height="13" rx="2" fill="#6E5847"/>'
      + '<path d="M15 27h18" stroke="#E8823A" stroke-width="2.2"/><circle cx="15" cy="16.5" r="1.8" fill="#E8552F"/><circle cx="24" cy="16.5" r="1.8" fill="#4A3426"/><circle cx="33" cy="16.5" r="1.8" fill="#4A3426"/>',
    'airfryer': '<path d="M14 12h20c2 0 4 4 4 12s-2 15-5 15H15c-3 0-5-7-5-15s2-12 4-12z" fill="#59504A"/>'
      + '<rect x="14" y="24" width="20" height="12" rx="3" fill="#786E67"/><path d="M24 27v6" stroke="#E8552F" stroke-width="3.6"/>'
      + '<circle cx="24" cy="18" r="2.6" fill="#F7C234"/>'
  };

  /* 通用 UI 小图标 */
  var UI_SVG = {
    'search': '<circle cx="21" cy="21" r="11" stroke="#7A6552" stroke-width="3.4"/><path d="M29.5 29.5l9 9" stroke="#7A6552" stroke-width="3.6"/>',
    'clock': '<circle cx="24" cy="24" r="14" fill="#FFFDF9" stroke="#7A6552" stroke-width="3"/><path d="M24 15v9l6 4" stroke="#7A6552" stroke-width="3"/>',
    'flame0': '<circle cx="24" cy="24" r="10" fill="#4E9A5B" stroke="#2F6A3A" stroke-width="2.4"/>',
    'flame1': '<path d="M26 10c4 5 7 9 7 15 0 6-4 11-9 11s-9-5-9-11c0-4 2-7 4-9 0 3 2 4 3 4-1-4 1-7 4-10z" fill="#F27A2E" stroke="#A64611" stroke-width="2.2"/>',
    'flame2': '<path d="M26 8c5 5 8 10 8 17 0 7-4.5 12-10 12s-10-5-10-12c0-4 2-8 5-10 0 3 2 4 3 4-1-4 1-8 4-11z" fill="#D93626" stroke="#8C1D14" stroke-width="2.2"/><path d="M24 21c2 3 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8z" fill="#FCD34D" stroke="none"/>',
    'home': '<path d="M8 23l16-13 16 13" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M13 21v17h22V21" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M20 38v-9h8v9" fill="none" stroke="currentColor" stroke-width="2.8"/>',
    'book': '<path d="M11 11h22a4 4 0 0 1 4 4v24H15a4 4 0 0 1-4-4V11z" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M11 33a4 4 0 0 1 4-4h22" stroke="currentColor" stroke-width="2.8"/><path d="M19 18h10M19 24h8" stroke="currentColor" stroke-width="2.6"/>',
    'heart': '<path d="M24 39S9 30 9 19c0-5 4-9 9-9 3 0 5 1.5 6 4 1-2.5 3-4 6-4 5 0 9 4 9 9 0 11-15 20-15 20z" fill="none" stroke="currentColor" stroke-width="3.2"/>',
    'heart-on': '<path d="M24 39S9 30 9 19c0-5 4-9 9-9 3 0 5 1.5 6 4 1-2.5 3-4 6-4 5 0 9 4 9 9 0 11-15 20-15 20z" fill="#E8552F" stroke="#C9431F" stroke-width="2.4"/>',
    'shuffle': '<path d="M9 17h7l14 14h9M9 31h7l4-4M26 21l4-4h9" stroke="currentColor" stroke-width="3.2"/><path d="M35 12l5 5-5 5M35 26l5 5-5 5" stroke="currentColor" stroke-width="3"/>',
    'bowl': '<path d="M8 24h32c-1 10-7 15-16 15S9 34 8 24z" fill="#FFF3E0" stroke="#C9431F" stroke-width="2.6"/><path d="M19 18c0-3 2-4 2-7M27 18c0-3 2-4 2-7" stroke="#E8552F" stroke-width="2.4"/><path d="M16 39h16" stroke="#C9431F" stroke-width="2.8"/>'
  };

  function ingredientSvg(name, cls) {
    var inner = ING[name];
    if (!inner) {
      // 兜底：若未来新增未知食材，显示温暖圆牌 + 首字
      var ch = (name && name[0]) ? String(name[0]) : '食';
      inner = '<circle cx="24" cy="24" r="15" fill="#FBE5C8"/>'
        + '<text x="24" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="' + S + '" stroke="none">' + ch + '</text>';
    }
    return wrap(inner, 'ico-ing' + (cls ? ' ' + cls : ''));
  }

  function catSvg(id) {
    return wrap(CAT_SVG[id] || CAT_SVG['常用'], 'ico-cat');
  }

  function cookwareSvg(id) {
    return wrap(CW_SVG[id] || CW_SVG['stove'], 'ico-cw');
  }

  function uiSvg(name, cls) {
    return wrap(UI_SVG[name] || '', 'ico-ui' + (cls ? ' ' + cls : ''));
  }

  /* 根据菜谱类型/分类/厨具选择器皿样式，让配图与主料 100% 一致 */
  function pickVessel(r) {
    var cw = r.cookware || [];
    var cat = r.category || '';
    var type = r.type || '';
    var nm = r.name || '';
    if (type === '汤羹' || cat === '汤羹' || cat === '粥品甜水') return 'soup';
    if (cat === '干锅砂锅' || nm.indexOf('干锅') !== -1 || nm.indexOf('砂锅') !== -1 || nm.indexOf('煲仔饭') !== -1) return 'pot';
    if (type === '主食' && /面|粉|米线|抄手|馄饨|泡馍|胡辣汤/.test(nm)) return 'noodle';
    if (cw.indexOf('steamer') !== -1 && cw.indexOf('pressure') === -1 && type !== '汤羹') return 'steamer';
    if (cw.length === 1 && (cw[0] === 'oven' || cw[0] === 'airfryer')) return 'bake';
    if (cat === '家常凉菜') return 'cold';
    if (cat === '腊味腌菜') return 'cured';
    return 'plate';
  }

  function dishClass(r) {
    return 'dish-thumb v-' + pickVessel(r);
  }

  /* 组合菜品主图：器皿背景 + 1~2 样主料同源 SVG（零错配、零外链、离线秒开） */
  function dishHtml(r, sizeCls) {
    var vessel = pickVessel(r);
    var mains = (r && r.main) || [];
    var m1 = mains[0] ? mains[0].name : '';
    var m2 = mains[1] ? mains[1].name : '';
    var vesselBg = {
      soup: '<circle cx="24" cy="26" r="19" fill="#FFF7E6" stroke="#C98A54" stroke-width="2.2"/><circle cx="24" cy="26" r="15" fill="#FBE1B2" stroke="none"/>',
      pot: '<path d="M5 24h4M39 24h4" stroke="#4A3426" stroke-width="3.2"/><circle cx="24" cy="26" r="18" fill="#5D4A3E" stroke="#3B2A1E" stroke-width="2.2"/><circle cx="24" cy="26" r="14.5" fill="#8C5B3C" stroke="none"/>',
      noodle: '<circle cx="24" cy="26" r="19" fill="#FBEAE0" stroke="#C9593B" stroke-width="2.2"/><circle cx="24" cy="26" r="15" fill="#FFF5E6" stroke="none"/><path d="M31 6l12 9M35 5l10 8" stroke="#8C5A34" stroke-width="2" stroke-linecap="round"/>',
      steamer: '<circle cx="24" cy="26" r="19" fill="#F0CF8E" stroke="#9F7135" stroke-width="2.2"/><circle cx="24" cy="26" r="15" fill="#FAF0D4" stroke="#C99C54" stroke-width="1.4"/>',
      bake: '<rect x="5" y="10" width="38" height="30" rx="10" fill="#F5E1C8" stroke="#B67848" stroke-width="2.2"/><rect x="9" y="14" width="30" height="22" rx="7" fill="#FFF6E8" stroke="none"/>',
      cold: '<circle cx="24" cy="26" r="19" fill="#EEF7EB" stroke="#6E9F6C" stroke-width="2.2"/><circle cx="24" cy="26" r="14.5" fill="#FFFFFF" stroke="none"/>',
      cured: '<circle cx="24" cy="26" r="19" fill="#FCEAD8" stroke="#B85C34" stroke-width="2.2"/><circle cx="24" cy="26" r="14.5" fill="#FFF9F0" stroke="none"/>',
      plate: '<circle cx="24" cy="26" r="19" fill="#FFF6EB" stroke="#DFC3A4" stroke-width="2.2"/><circle cx="24" cy="26" r="14.5" fill="#FFFFFF" stroke="none"/>'
    }[vessel];

    var base = '<svg class="dish-bg" viewBox="0 0 48 48" aria-hidden="true">' + vesselBg + '</svg>';
    var layers = '';
    if (m1 && m2) {
      layers = '<span class="dish-m1">' + ingredientSvg(m1) + '</span>'
        + '<span class="dish-m2">' + ingredientSvg(m2) + '</span>';
    } else if (m1) {
      layers = '<span class="dish-m0">' + ingredientSvg(m1) + '</span>';
    }
    var spiceDot = r.spicy === 2 ? '<span class="dish-spice s2" title="中辣"></span>'
      : (r.spicy === 1 ? '<span class="dish-spice s1" title="微辣"></span>' : '');

    return '<div class="' + dishClass(r) + (sizeCls ? ' ' + sizeCls : '') + '">' + base + layers + spiceDot + '</div>';
  }

  return {
    ING: ING,
    ingredientSvg: ingredientSvg,
    catSvg: catSvg,
    cookwareSvg: cookwareSvg,
    uiSvg: uiSvg,
    dishHtml: dishHtml,
    pickVessel: pickVessel
  };
});
