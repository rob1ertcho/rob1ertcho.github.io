
(function(){
  "use strict";

  /* 1. 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var navPanel = document.getElementById('navPanel');
  navToggle.addEventListener('click', function(){
    var open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navToggle.setAttribute('aria-label', open ? '打开导航菜单' : '关闭导航菜单');
    navPanel.classList.toggle('open', !open);
    var nav = navPanel.querySelector('.main-nav');
    if(nav){ nav.classList.toggle('open', !open); }
  });
  navPanel.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 880){
      navToggle.setAttribute('aria-expanded','false');
      navPanel.classList.remove('open');
      var nav = navPanel.querySelector('.main-nav');
      if(nav){ nav.classList.remove('open'); }
    }
  });

  /* 2. 场景搜索 + 标签筛选 */
  var searchInput = document.getElementById('sceneSearch');
  var clearBtn = document.getElementById('clearSearch');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#sceneGrid .card-link'));
  var emptyNote = document.getElementById('emptyNote');
  var activeTag = 'all';

  function applyFilter(){
    var q = searchInput.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var text = card.textContent.toLowerCase();
      var tags = (card.getAttribute('data-tags') || '').toLowerCase();
      var matchQuery = !q || text.indexOf(q) !== -1 || tags.indexOf(q) !== -1;
      var matchTag = activeTag === 'all' || tags.indexOf(activeTag.toLowerCase()) !== -1;
      var show = matchQuery && matchTag;
      card.style.display = show ? '' : 'none';
      if(show){ visible++; }
    });
    emptyNote.classList.toggle('show', visible === 0);
  }

  searchInput.addEventListener('input', applyFilter);
  clearBtn.addEventListener('click', function(){
    searchInput.value = '';
    activeTag = 'all';
    chips.forEach(function(c){
      c.setAttribute('aria-pressed', c.getAttribute('data-filter') === 'all' ? 'true' : 'false');
    });
    applyFilter();
    searchInput.focus();
  });
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      activeTag = chip.getAttribute('data-filter');
      chips.forEach(function(c){
        c.setAttribute('aria-pressed', String(c === chip));
      });
      applyFilter();
    });
  });

  /* 3. 点赞数字变化 */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    likeBtn.setAttribute('aria-pressed', String(liked));
    var n = parseInt(likeCount.textContent, 10) || 0;
    likeCount.textContent = String(liked ? n + 1 : Math.max(0, n - 1));
    likeBtn.querySelector('span').textContent = liked ? '♥' : '♡';
  });

  /* 4. 收藏状态切换 */
  var favBtn = document.getElementById('favBtn');
  var favText = document.getElementById('favText');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favBtn.setAttribute('aria-pressed', String(faved));
    favText.textContent = faved ? '已收藏' : '收藏本篇';
    favBtn.querySelector('span').textContent = faved ? '★' : '☆';
    showToast(faved ? '已加入收藏，感谢你的喜欢' : '已取消收藏');
  });

  /* 5. 复制链接 Toast */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    function ok(){ showToast('链接已复制，可以分享给家人'); }
    function fail(){ showToast('复制失败，请手动复制地址栏链接'); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(ok, fail);
    } else {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly','');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        ok();
      } catch(err) {
        fail();
      }
      document.body.removeChild(ta);
    }
  });

  /* 6. 分享提示 */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function(){
    if(navigator.share){
      navigator.share({
        title: document.title,
        text: '关于怎么暗示女儿可不可以的沟通参考',
        url: window.location.href
      }).catch(function(){});
    } else {
      showToast('可复制当前链接，发给家人一起讨论');
    }
  });

  /* 7. FAQ 展开折叠 */
  Array.prototype.forEach.call(document.querySelectorAll('.faq-q'), function(btn){
    btn.addEventListener('click', function(){
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var panel = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('open', !expanded);
    });
  });

  /* 8. 回到顶部 */
  var toTop = document.getElementById('toTop');
  var ticking = false;
  function onScroll(){
    if(ticking){ return; }
    ticking = true;
    window.requestAnimationFrame(function(){
      toTop.classList.toggle('show', window.scrollY > 420);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
  onScroll();

  /* Toast 工具 */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){
      toastEl.classList.remove('show');
    }, 2600);
  }
})();
