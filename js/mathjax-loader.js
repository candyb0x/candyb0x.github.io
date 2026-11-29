/* 按需加载 MathJax 3，并适配 Redefine 的 Swup 单页无刷新切换 */
(function () {
  var MATHJAX_CDN = 'https://lib.baomitu.com/mathjax/3.2.2/es5/tex-mml-chtml.js';
  var loading = false;

  function hasMathFlag() {
    return !!document.querySelector('.redefine-math-flag');
  }

  function typeset() {
    if (!hasMathFlag()) return;

    if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
      if (typeof window.MathJax.typesetClear === 'function') {
        window.MathJax.typesetClear();
      }
      window.MathJax.typesetPromise().catch(function () {});
      return;
    }

    if (loading) return;
    loading = true;

    window.MathJax = {
      tex: {
        inlineMath: [['$', '$'], ['\\(', '\\)']],
        displayMath: [['$$', '$$'], ['\\[', '\\]']],
        skipTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      },
      options: {
        ignoreHtmlClass: 'tex2jax_ignore',
        processHtmlClass: 'tex2jax_process'
      },
      startup: {
        pageReady: function () {
          return window.MathJax.startup.defaultPageReady();
        }
      }
    };

    var script = document.createElement('script');
    script.src = MATHJAX_CDN;
    script.async = true;
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', typeset);
  } else {
    typeset();
  }

  function bindSwup(swup) {
    if (!swup || !swup.hooks || swup._mathjaxBound) return;
    swup._mathjaxBound = true;
    swup.hooks.on('page:view', typeset);
  }

  if (window.swup) {
    bindSwup(window.swup);
  } else {
    window.addEventListener('redefine:swup:ready', function (e) {
      bindSwup(e && e.detail ? e.detail.swup : window.swup);
    });
  }
})();
