// Modified with the assistance of Claude Code (claude.ai)

var defaultOptions = {
  headings: 'h1, h2',
  scope: '.markdown-section',

  // To make work
  title: '',
  listType: 'ul',
}

// Element builders
var tocHeading = function(Title) {
  return document.createElement('h2').appendChild(
    document.createTextNode(Title)
  )
}

var aTag = function(src) {
  var a = document.createElement('a');

  // Headings that are themselves a markdown link (e.g. "## [Week 1](page.md)")
  // render as two sibling <a> tags, since Docsify's own auto-generated
  // anchor (class="anchor") can't nest another <a> inside it. Prefer that
  // real link over the self-anchor, which would otherwise contribute only
  // whatever precedes it (e.g. a leading icon) with a same-page href.
  var link = src.querySelector('a:not(.anchor)') || src.firstChild;
  var content = link.innerHTML;

  // Use this to clip text w/ HTML in it.
  // https://github.com/arendjr/text-clipper
  a.innerHTML = content;
  a.href = link.href;

  // In order to remove this gotta fix the styles.
  a.setAttribute('class', 'anchor');

  return a
};

// Each heading on the page and its link in the table of contents
var tocItems = [];

// The heading whose link was last clicked, and how far the reader has scrolled
// away from it since
var clickedHeading = null;
var scrolledAway = 0;
var lastScrollY = 0;
var lastPageHeight = 0;

var getTop = function(heading) {
  return heading.getBoundingClientRect().top;
};

var highlightLink = function(currentLink) {
  tocItems.forEach(function(item) {
    if (item.link === currentLink) {
      item.link.classList.add('active');
      item.link.setAttribute('aria-current', 'location');
    } else {
      item.link.classList.remove('active');
      item.link.removeAttribute('aria-current');
    }
  });
};

// Scrolls a long table of contents so the highlighted link can be seen
var keepLinkInView = function(link) {
  var toc = document.querySelector('.page_toc');
  if (!toc) {
    return;
  }
  var tocPosition = toc.getBoundingClientRect();
  var linkPosition = link.getBoundingClientRect();

  if (linkPosition.top < tocPosition.top) {
    toc.scrollTop = toc.scrollTop - (tocPosition.top - linkPosition.top);
  } else if (linkPosition.bottom > tocPosition.bottom) {
    toc.scrollTop = toc.scrollTop + (linkPosition.bottom - tocPosition.bottom);
  }
};

// Highlights the heading that an address links to, if it is on this page
var highlightHeadingAt = function(address) {
  tocItems.forEach(function(item) {
    if (item.link.href === address) {
      clickedHeading = item.heading;
      scrolledAway = 0;
      highlightLink(item.link);
      keepLinkInView(item.link);
    }
  });
};

// Follows clicks in the table of contents and in the sidebar
var onClick = function(e) {
  var clickedLink = e.target.closest('a');
  if (clickedLink) {
    highlightHeadingAt(clickedLink.href);
  }
};

// Follows links straight to a heading, and the Back and Forward buttons
var onAddressChange = function() {
  highlightHeadingAt(window.location.href);
};

// Highlights the last heading above the middle of the window, like Docsify's
// sidebar does
var highlightCurrentHeading = function() {
  if (tocItems.length === 0) {
    return;
  }
  var pageScroll = document.documentElement.scrollHeight - window.innerHeight;

  // The whole page can be seen, so there is no single heading to highlight
  if (pageScroll <= 0) {
    highlightLink(null);
    return;
  }

  var middle = window.innerHeight / 2;
  var currentLink = tocItems[0].link;

  if (window.scrollY >= pageScroll - 2) {
    // At the end of the page it is always the last heading
    currentLink = tocItems[tocItems.length - 1].link;
  } else if (window.scrollY > 0) {
    tocItems.forEach(function(item) {
      if (getTop(item.heading) < middle) {
        currentLink = item.link;
      }
    });
  }
  highlightLink(currentLink);
  keepLinkInView(currentLink);
};

// The page's height changes as images and embeds load, or with the window
var onPageResize = function() {
  if (!clickedHeading) {
    highlightCurrentHeading();
  }
};

// Keeps a clicked link highlighted until the reader scrolls away from its heading
var onScroll = function() {
  var pageHeight = document.documentElement.scrollHeight;
  var scrollStep = window.scrollY - lastScrollY;

  // Images and embeds change the page's height as they load, and the browser may
  // then scroll by itself. That isn't the reader scrolling, so it doesn't count.
  if (pageHeight !== lastPageHeight) {
    scrollStep = 0;
  }
  lastScrollY = window.scrollY;
  lastPageHeight = pageHeight;

  if (clickedHeading) {
    var top = getTop(clickedHeading);
    var topBefore = top + scrollStep;
    var movedAway = Math.abs(top) - Math.abs(topBefore); // negative when moving closer
    scrolledAway = Math.max(0, scrolledAway + movedAway);

    if (scrolledAway < 100) {
      return;
    }
    clickedHeading = null;
  }
  highlightCurrentHeading();
};

var createList = function(wrapper, count) {
  while (count--) {
    if(wrapper){
	    wrapper = wrapper.appendChild(
	      document.createElement('ul')
	    );
    }
    if (count && wrapper) {
      wrapper = wrapper.appendChild(
        document.createElement('li')
      );
    }
  }

  return wrapper;
};

//------------------------------------------------------------------------

var getHeaders = function(selector) {
  var headings2 = document.querySelectorAll(selector);
  var ret = [];

  [].forEach.call(headings2, function(heading) {
    ret = ret.concat(heading);
  });

  return ret;
};

var getLevel = function(header) {
  var decs = header.match(/\d/g);

  return decs ? Math.min.apply(null, decs) : 1;
};

var jumpBack = function(currentWrapper, offset) {
  while (offset--) {
    if (!currentWrapper.parentElement) {
      break;
    }
    currentWrapper = currentWrapper.parentElement;
  }

  return currentWrapper;
};

var buildTOC = function(options) {
  var ret = document.createElement('ul');
  var wrapper = ret;
  var lastLi = null;
  var selector = options.headings
    .split(',')
    .map(function(h) { return options.scope + ' ' + h.trim(); })
    .join(',');
  var headers = getHeaders(selector).filter(function(heading) {
    // Card titles are links to other pages, not sections of this one
    var isCardTitle = heading.closest('.card');
    return heading.id && !isCardTitle;
  });

  tocItems = [];
  clickedHeading = null;

  headers.reduce(function(prev, curr, index) {
    var currentLevel = getLevel(curr.tagName);
    var offset = currentLevel - prev;

    wrapper = (offset > 0)
      ? createList(lastLi, offset)
      : jumpBack(wrapper, -offset * 2)

    wrapper = wrapper || ret;

    var li = document.createElement('li');

    var link = aTag(curr);
    wrapper.appendChild(li).appendChild(link);
    tocItems.push({ heading: curr, link: link });

    lastLi = li;

    return currentLevel;
  }, getLevel(options.headings));

  return ret;
};

// Tracks the navbar's actual rendered height (0 when Docsify collapses it
// out of view at narrow widths) so CSS can clear it without reserving
// space for a navbar that isn't actually on screen.
var updateNavbarHeightVar = function () {
  var appNav = document.querySelector('.app-nav');
  var height = appNav ? appNav.getBoundingClientRect().height : 0;
  document.documentElement.style.setProperty('--toc-navbar-height', height + 'px');
};

// Deferred to the next tick: right after mount/render the navbar may not
// have finished laying out under the current viewport's responsive state yet.
var scheduleNavbarHeightUpdate = function () {
  setTimeout(updateNavbarHeightVar, 0);
};

// Docsify plugin functions
function plugin(hook, vm) {
  var userOptions = vm.config.toc;

  hook.mounted(function () {
    var content = window.Docsify.dom.find(".content");
    if (content) {
      var nav = window.Docsify.dom.create("aside", "");
      nav.classList.add("nav");
      window.Docsify.dom.before(content, nav);
    }

    scheduleNavbarHeightUpdate();
    window.addEventListener('resize', scheduleNavbarHeightUpdate);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onAddressChange);
    window.addEventListener('resize', onPageResize);
    new ResizeObserver(onPageResize).observe(window.Docsify.dom.find('.markdown-section'));
  });

  hook.doneEach(function () {
    scheduleNavbarHeightUpdate();

    var nav = document.querySelectorAll('.nav')[0]
    var t = Array.from(document.querySelectorAll('.nav'))

    if (!nav) {
      return;
    }

  	const toc = buildTOC(userOptions);

    // A page needs at least three headings, not counting its title, for a table of contents
    var headingCount = tocItems.length;
    if (headingCount > 0 && tocItems[0].heading.tagName === 'H1') {
      headingCount = headingCount - 1;
    }
    if (headingCount < 3) {
      nav.innerHTML = null
      return;
    }

    // Fix me in the future
		var title = document.createElement('p');
		title.innerHTML = userOptions.title;
		title.setAttribute('class', 'title');

		// Mobile-only accordion toggle; hidden and inert on desktop via CSS.
		// No [type] attribute on purpose: some themes style any button carrying
		// one like a pill button, which can clobber this flat bar look.
		var toggle = document.createElement('button');
		toggle.setAttribute('class', 'page_toc-toggle');
		toggle.setAttribute('aria-expanded', 'false');
		toggle.setAttribute('aria-controls', 'page_toc-panel');
		toggle.innerHTML = userOptions.title || 'On this page';

		var panel = document.createElement('div');
		panel.id = 'page_toc-panel';
		panel.setAttribute('class', 'page_toc-panel');
		panel.appendChild(toc);

		var container = document.createElement('div');
		container.setAttribute('class', 'page_toc');

		toggle.onclick = function (e) {
		  e.preventDefault(); // guard against accidental form submit; no [type] attr to key off of
		  var isOpen = container.classList.toggle('open');
		  toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		};

		container.appendChild(title);
		container.appendChild(toggle);
		container.appendChild(panel);

    // Existing TOC
    var tocChild = document.querySelectorAll('.nav .page_toc');

    if (tocChild.length > 0) {
      tocChild[0].parentNode.removeChild(tocChild[0]);
    }

    // Screen readers use this as the name of the table of contents
    nav.setAttribute('aria-label', toggle.textContent);

    nav.appendChild(container);
    highlightCurrentHeading();
    onAddressChange();
  });
}

// Docsify plugin options
window.$docsify['toc'] = Object.assign(defaultOptions, window.$docsify['toc']);

// Docsify-This can set these options in the page address. Standard Docsify
// sites don't have this function.
if (typeof getURLParameterByName === 'function') {
  // toc-headings URL param always wins, even over a site's own explicit
  // toc.headings config, so it works as a genuine override (matching how
  // toc/toc-narrow/standalone etc. already behave elsewhere in docsify-this).
  var tocheadings = getURLParameterByName(['toc-headings','tocHeadings'], null, null, window.location.href, true);
  if (typeof tocheadings === 'string' && tocheadings) {
    window.$docsify['toc'].headings = tocheadings;
  }

  // toc-title URL param always wins, same override behavior as toc-headings above.
  var tocTitle = getURLParameterByName(['toc-title','tocTitle'], null, null, window.location.href, true);
  if (typeof tocTitle === 'string' && tocTitle) {
    window.$docsify['toc'].title = tocTitle;
  }
}

window.$docsify.plugins = [].concat(plugin, window.$docsify.plugins);
