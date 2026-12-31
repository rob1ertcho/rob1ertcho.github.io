
(function(){
  "use strict";

  /* 1. 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function(){
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.textContent = open ? '关闭 ✕' : '菜单 ☰';
  });
  mainNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 1024){
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.textContent = '菜单 ☰';
    }
  });

  /* 2. 搜索 + 标签筛选 */
  var searchInput = document.getElementById('searchInput');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#worksList .card'));
  var filterResult = document.getElementById('filterResult');
  var emptyTip = document.getElementById('emptyTip');
  var activeTag = '全部';

  function applyFilter(){
    var kw = (searchInput.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function(card){
      var tags = card.getAttribute('data-tags') || '';
      var text = (card.textContent || '').toLowerCase() + ' ' + tags.toLowerCase();
      var tagOk = (activeTag === '全部') || tags.indexOf(activeTag) !== -1;
      var kwOk = (kw === '') || text.indexOf(kw) !== -1;
      var visible = tagOk && kwOk;
      card.style.display = visible ? '' : 'none';
      if(visible) shown++;
    });
    filterResult.textContent = '当前显示 ' + shown + ' 个条目，共 ' + cards.length + ' 个。';
    emptyTip.classList.toggle('show', shown === 0);
  }

  searchInput.addEventListener('input', applyFilter);

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.setAttribute('aria-pressed','false'); });
      chip.setAttribute('aria-pressed','true');
      activeTag = chip.getAttribute('data-tag');
      applyFilter();
    });
  });
  applyFilter();

  /* 3. Toast 提示 */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 4. 点赞数字变化 */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  likeBtn.addEventListener('click', function(){
    var n = parseInt(likeCount.textContent, 10) || 0;
    if(liked){ n -= 1; } else { n += 1; }
    liked = !liked;
    likeCount.textContent = String(n);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    showToast(liked ? '感谢点赞，已记录你的反馈' : '已取消点赞');
  });

  /* 5. 收藏状态切换 */
  var favBtn = document.getElementById('favBtn');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favBtn.setAttribute('aria-pressed', faved ? 'true' : 'false');
    favBtn.classList.toggle('fav-on', faved);
    favBtn.textContent = faved ? '已收藏 ★' : '收藏本篇';
    showToast(faved ? '已收藏，可在下次回看时找到' : '已取消收藏');
  });

  /* 6. 复制链接 */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制到剪贴板');
      }).catch(function(){
        showToast('复制未成功，请手动复制地址栏链接');
      });
    } else {
      showToast('当前环境不支持自动复制，请手动复制地址栏链接');
    }
  });

  /* 7. 分享提示 */
  document.getElementById('tipBtn').addEventListener('click', function(){
    showToast('分享提示：把本页链接发给同伴，一起回看动作记录');
  });

  /* 8. 留言展开 */
  var commentToggle = document.getElementById('commentToggle');
  var commentList = document.getElementById('commentList');
  var expanded = false;
  commentToggle.addEventListener('click', function(){
    expanded = !expanded;
    commentList.querySelectorAll('.comment-more').forEach(function(el){
      el.classList.toggle('show', expanded);
    });
    commentToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    commentToggle.textContent = expanded ? '收起留言' : '展开更多留言';
  });

  /* 9. FAQ 展开折叠 */
  document.querySelectorAll('.faq-q').forEach(function(btn){
    btn.addEventListener('click', function(){
      var item = btn.closest('.faq-item');
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 10. 作者信息弹窗 */
  var authorModal = document.getElementById('authorModal');
  var authorBtn = document.getElementById('authorBtn');
  var authorClose = document.getElementById('authorClose');

  function openModal(){
    authorModal.classList.add('show');
    authorClose.focus();
  }
  function closeModal(){
    authorModal.classList.remove('show');
    authorBtn.focus();
  }
  authorBtn.addEventListener('click', openModal);
  authorClose.addEventListener('click', closeModal);
  authorModal.addEventListener('click', function(e){
    if(e.target === authorModal){ closeModal(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && authorModal.classList.contains('show')){ closeModal(); }
  });

  /* 11. 回到顶部 */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 320){ toTop.classList.add('show'); }
    else { toTop.classList.remove('show'); }
  }, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

})();
