/* Independent desktop/overlay sidebar widths; no course-progress dependency. */
(() => {
  'use strict';
  const KEY = 'cpp-course-dock-widths-v1';
  function init() {
    const handle = document.getElementById('dockResizeHandle');
    const panel = document.getElementById('aiPanel');
    if (!handle || !panel) return;
    const root = document.documentElement;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (_) {}
    if (!saved || typeof saved !== 'object') saved = {};
    const widths = {desktop: Number.isFinite(saved.desktop) ? saved.desktop : 380, overlay: Number.isFinite(saved.overlay) ? saved.overlay : 400};
    let drag = null;
    const mode = () => matchMedia('(max-width:1320px)').matches ? 'overlay' : 'desktop';
    function limits(which = mode()) {
      const vw = root.clientWidth || innerWidth;
      const side = document.body.classList.contains('sidebar-closed') ? 0 : 286;
      const max = Math.max(1, which === 'overlay' ? Math.min(720, vw - 16) : Math.min(720, vw - side - 360));
      return {min: Math.min(280, max), max};
    }
    const clamp = (n,l) => Math.round(Math.max(l.min, Math.min(l.max,n)));
    function apply() {
      ['desktop','overlay'].forEach(which => root.style.setProperty('--dock-width-' + which, clamp(widths[which],limits(which)) + 'px'));
      const l = limits(), value = clamp(widths[mode()],l);
      handle.setAttribute('aria-valuemin',String(l.min)); handle.setAttribute('aria-valuemax',String(l.max));
      handle.setAttribute('aria-valuenow',String(value)); handle.setAttribute('aria-valuetext',value + ' 像素');
    }
    function persist() { try { localStorage.setItem(KEY,JSON.stringify(widths)); } catch (_) {} }
    function finish(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const id=drag.id; drag=null; document.body.classList.remove('dock-resizing');
      if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
      persist();
    }
    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0 || drag) return;
      e.preventDefault(); drag={id:e.pointerId,mode:mode(),x:e.clientX,width:panel.getBoundingClientRect().width};
      handle.setPointerCapture(e.pointerId); document.body.classList.add('dock-resizing');
    });
    handle.addEventListener('pointermove',e => { if(drag && e.pointerId===drag.id) {widths[drag.mode]=clamp(drag.width+drag.x-e.clientX,limits(drag.mode));apply();} });
    ['pointerup','pointercancel','lostpointercapture'].forEach(name => handle.addEventListener(name,finish));
    handle.addEventListener('keydown',e => {
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault(); const m=mode(),l=limits(),now=clamp(widths[m],l),step=e.shiftKey?40:10;
      widths[m]=clamp(e.key==='Home'?l.min:e.key==='End'?l.max:now+(e.key==='ArrowLeft'?step:-step),l); apply();persist();
    });
    window.addEventListener('resize',()=>{if(drag)finish({pointerId:drag.id});apply();});
    new MutationObserver(apply).observe(document.body,{attributes:true,attributeFilter:['class']});
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
