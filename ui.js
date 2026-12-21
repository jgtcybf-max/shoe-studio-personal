'use strict';

// Optional mount(container) may return a cleanup function for the next navigation.
const modules = [
  { id: 'season', group: '工作空间', title: '上新看板', intro: '按季节和款式查看准备进度。' },
  { id: 'daily', group: '工作空间', title: '每日生产', intro: '区分收到的素材和加工后的成片。' },
  { id: 'library', group: '素材准备', title: '视频库', intro: '按货号查找原片和不同版本。' },
  { id: 'source', group: '素材准备', title: '溯源下载', intro: '追踪素材的原始来源。' },
  { id: 'opt', group: '视频制作', title: '特征优化', intro: '管理单条素材的处理版本。' },
  { id: 'mix', group: '视频制作', title: '堆量混剪', intro: '组合相同货号的镜头。' },
  { id: 'templates', group: '视频制作', title: '我的混剪模板', intro: '管理可复用的分镜结构。' },
  { id: 'sync', group: '视频制作', title: '声画对接', intro: '对齐口播和画面时间点。' },
  { id: 'audit', group: '视频制作', title: '素材审查', intro: '查看待检查的视频。' },
  { id: 'single', group: '批量制作', title: '一刀不剪', intro: '保留原片的镜头顺序。' },
  { id: 'products', group: '批量制作', title: '多商品生产', intro: '按商品划分批次。' },
  { id: 'flow', group: '批量制作', title: '流程中心', intro: '组织多个制作步骤。' },
  { id: 'tasks', group: '批量制作', title: '任务记录', intro: '查看任务进度和输出位置。' },
];
const $ = selector => document.querySelector(selector);
const stack = [];
let cleanup;

function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

const home = {
  id: 'home', title: '首页', group: '工作空间',
  intro: '选择模块查看扩展位置。公开框架未连接业务数据。',
  mount(container) {
    const grid = add(container, 'div', '');
    grid.className = 'grid';
    for (const item of modules) {
      const card = add(grid, 'button', '');
      add(card, 'b', item.title + '　›');
      add(card, 'small', item.intro);
      card.onclick = () => visit(item);
    }
  },
};

function visit(item) {
  if (stack.at(-1) === item) return;
  stack.push(item);
  render();
}

function render() {
  const item = stack.at(-1);
  if (typeof cleanup === 'function') cleanup();
  cleanup = null;
  $('#back').disabled = stack.length < 2;
  $('#current').textContent = item.title;
  $('h1').textContent = item === home ? '视频工作台' : item.title;
  $('#intro').textContent = item.intro;
  for (const link of document.querySelectorAll('nav button')) {
    if (link.id === item.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const content = $('#content');
  content.replaceChildren();
  if (item.mount) cleanup = item.mount(content);
  else {
    const panel = add(content, 'article', '');
    add(panel, 'b', '模块尚未接入');
    add(panel, 'p', '在 ui.js 中为 ' + item.id + ' 添加 mount(container) 即可扩展。');
    add(panel, 'button', '回到首页').onclick = () => visit(home);
  }
  $('main').scrollTop = 0;
}

let group;
for (const item of [home, ...modules]) {
  if (group !== item.group) add($('#nav'), 'small', group = item.group);
  const link = add($('#nav'), 'button', item.title);
  link.id = item.id;
  link.onclick = () => visit(item);
}
$('#back').onclick = () => {
  if (stack.length > 1) stack.pop();
  render();
};
visit(home);
