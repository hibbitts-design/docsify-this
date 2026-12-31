<style>
html {
  overflow-x: hidden;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  background-attachment: fixed;
  min-height: 100%;
}

body {
  background: transparent;
}

#docs-zone {
  background: #ffffff;
  margin: 4rem -9999px 0;
  padding: 2rem 9999px;
  overflow: hidden;
  border-top: 2px solid #e2e8f0;
}

/* the HibbittsDesign.org mark, top right – the same as on the Docsify and Grav Site Tools pages */
.hd-mark-row {
  text-align: right;
  margin-bottom: 6px;
}

.markdown-section a.hd-mark {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 16px;
  color: #6b6d68 !important;
  text-decoration: none !important;
}

.markdown-section a.hd-mark img {
  height: 18px;
  width: auto;
  margin: 0;
}

.markdown-section a.hd-mark span {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
}

/* ".org" in regular weight, as in the HibbittsDesign.org graphic (the outer span's underline still runs under it) */
.markdown-section a.hd-mark .hd-org {
  font-weight: 400;
  text-decoration: none;
}

.markdown-section a.hd-mark:hover,
.markdown-section a.hd-mark:focus-visible {
  color: #3d6f9e !important;
}

.markdown-section a.hd-mark:hover span,
.markdown-section a.hd-mark:focus-visible span {
  text-decoration-color: currentColor;
}

@media (prefers-color-scheme: dark) {
  html {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    background-attachment: fixed;
  }
  #docs-zone {
    background: #0f172a;
    border-top-color: #334155;
  }
  .markdown-section a.hd-mark {
    color: #a8a6a1 !important;
  }
  .markdown-section a.hd-mark:hover,
  .markdown-section a.hd-mark:focus-visible {
    color: #7fabd6 !important;
  }
}
</style>

<div id="docsifythis">

<div class="docsifythisheader">
<div class="hd-mark-row"><a class="hd-mark" href="https://hibbittsdesign.org/">by <img src="images/hd-logo.png" width="83" height="178" alt="" data-no-zoom><span>HibbittsDesign<span class="hd-org">.org</span></span></a></div>
  <div class="logoandtext">
    <img src='images/icon.svg' alt='' />
    <div class="title-with-version"><h1><span class="highlight">Docsify&#8288;&#8211;&#8288;This</span></h1><span class="version-tag">v2.3</span></div>
  </div>
</div>

<div id="banner" style="display: none;">
  <style>
    @media (max-width: 768px) {
      #banner > div { flex-direction: column; }
      #banner a { text-align: center; }
      .hide-on-mobile { display: none !important; }
    }
  </style>
  <div style="background: linear-gradient(135deg, #fafaf9 0%, #f5f5f4 100%); border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px 24px; margin: 24px 0; display: flex; align-items: center; gap: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02), inset 0 1px 0 rgba(255,255,255,0.6);">
    <div style="flex: 1; min-width: 0;">
      <strong style="color: #92400e;">This is a preview of Docsify-This v2.0</strong>
      <div style="color: #57534e; margin-top: 2px; font-size: 18px; display: block;">
        <span class="hide-on-mobile">Preview URLs are temporary and will need to be updated when v2.0 releases.</span>
      </div>
    </div>
    <a href="https://docsify-this.net" style="background: #d97706; color: #ffffff; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-weight: 600; white-space: nowrap; box-shadow: 0 1px 2px rgba(0,0,0,0.05); transition: all 0.2s ease; flex-shrink: 0;">Switch to v1.0</a>
  </div>
</div>

<h1 style="margin-top:6px;"><span class="subhead">Instantly Turn Markdown Files into Styled Web Pages and&nbsp;Sites</span></h1>

Built on <a href="https://docsify.js.org/" style="color: inherit; text-decoration-color: currentColor;">Docsify</a>, this open-source app makes Markdown publishing as simple as a file link. Publish pages or whole sites from GitHub or Codeberg for reading, embedding or presenting – no web server needed.  

<p>Starting a guide, course, documentation or workshop site? <a href="https://docsify-site-starter.hibbittsdesign.org/?site=docsify-this" style="display: inline-block; margin-left: 4px; padding: 3px 12px; border: 1px solid rgba(79, 70, 229, 0.15); border-radius: 8px; background-color: rgba(79, 70, 229, 0.03); color: var(--dt-link-color); font-weight: 500; text-decoration: none; white-space: nowrap;">Docsify Site Starter &rarr;</a></p>

<div id="docsifythisurlbuilder">

<h2 style="margin-top:0px;">Web Page Builder</h2>

<p>Paste a Markdown file's link, choose a layout, then publish it to share or embed.</p>

**Markdown File URL** (GitHub, Codeberg or raw source URL):  

<textarea
   style="resize: none; width: 100%; font-family: inherit; overflow: hidden; box-sizing: border-box;"
   aria-label="Markdown File URL (GitHub, Codeberg or raw source URL)"
   name="markdownFileURL"
   id="docsifythisurlfield"
   onfocus="this.select()"
   rows="1"
   onkeydown="if(event.key==='Enter'){event.preventDefault(); checkKey(event); return false;}"
   oninput="if(!CSS.supports('field-sizing', 'content')){this.style.height='auto';this.style.height=this.scrollHeight+'px';} this.value=this.value.replace(/[^a-zA-Z0-9\-._~:\/?#@!$&()*+,;=%]/g,'');"
   placeholder="Paste Markdown file URL • Choose options below or add URL parameters here">https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md</textarea>
<style>
#docsifythisurlfield {
   field-sizing: content;
   padding: 15px 10px;
}
@supports (-webkit-hyphens: none) {
   #docsifythisurlfield {
      field-sizing: auto !important;
      padding: 15px 10px !important;
      -webkit-appearance: none !important;
   }
}
</style>
<input class="docsifythisurlbuilderprimarybutton" style="margin-top: -4px;" type="button" id="btn_1" value="Publish as a Web Page" onclick="openURLs(document.getElementById('docsifythisurlfield').value)"/><br>

Page layout:

<div style="display: flex; margin-top: -3px;">

<label>
  <input type="radio" name="pagestyle" id="stylecontentonly" aria-label="Page Content Only" checked/>
  <img style="padding: 1px;" src="images/contentonly.png" alt="Page Content Only"/>
  <figcaption style="overflow-wrap: break-word; word-break: break-word; hyphens: auto; text-align: left;">Content Only</figcaption>
</label>

<label>
  <input type="radio" name="pagestyle" id="styletoc" aria-label="Page with Table of Contents"/>
  <img style="padding: 1px;" src="images/toc.png" alt="Page with Table of Contents"/>
  <figcaption style="overflow-wrap: break-word; word-break: break-word; hyphens: auto; text-align: left;">Table of Contents</figcaption>
</label>

<label>
  <input type="radio" name="pagestyle" id="stylesidebar" aria-label="Page with Docsify Sidebar (collapsible)"/>
  <img style="padding: 1px;" src="images/sidebar.png" alt="Page with Docsify Sidebar (collapsible)"/>
  <figcaption style="overflow-wrap: break-word; word-break: break-word; hyphens: auto; text-align: left;">Docsify Sidebar</figcaption>
</label>

</div>

<div class="docsifythisurlbuilderoptionsline" style="margin-right: -8px;"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="editCheck"/><label for="editCheck">Include 'Edit this Page' link with GitHub or Codeberg files (at bottom of page by default)</label></div>

<div id="docsifythisurlbuildershowhidelink"><a name='toggleDivlink' href='#' onclick='toggleDiv(this); return false;'>Show More Page Appearance Options &raquo;</a></div>

<div id="docsifythisurlbuilderoptionsDiv" style='display: none'>

<section class="builder-section" style='margin-top: 10px'>

### Page Style

<div class="pagefontsettings clearfix">

<div class="stackedlabeldropdown">
  <label for="fontfamily">Font family:</label>
  <select style="display: inline-block; vertical-align: middle; margin-right: 4px;" class="docsifythisurlbuilderoptionsline" id="fontfamily" name="fontfamily">
    <option value="Source%20Sans%203,Helvetica%20Neue,sans-serif">Source Sans 3</option>
    <option disabled="disabled">----</option>
    <option value="Arial,sans-serif">Arial, sans-serif</option>
    <option value="Helvetica,sans-serif">Helvetica, sans-serif</option>
    <option value="Helvetica%20Neue,Helvetica,Arial,sans-serif">Helvetica Neue, sans-serif</option>
    <option value="Inter,sans-serif">Inter, sans-serif</option>
    <option value="Lato%20Extended,Lato,Helvetica%20Neue,Helvetica,Arial,sans-serif">Lato, sans-serif</option>
    <option value="Open%20Sans,sans-serif">Open Sans, sans-serif</option>
    <option value="system-ui,sans-serif">System UI, sans-serif</option>
    <option value="Tahoma,sans-serif">Tahoma, sans-serif</option>
    <option value="Verdana,sans-serif">Verdana, sans-serif</option>
    <option value="Georgia,serif">Georgia, serif</option>
    <option value="Merriweather,Georgia,serif">Merriweather, serif</option>
    <option value="Times%20New%20Roman,serif">Times New Roman, serif</option>
    <option value="Courier,monospace">Courier, monospace</option>
  </select>
  <span id="fontPreview" style="display: inline-block; vertical-align: middle; margin-right: 6px; font-size: 1.2em; border: 1px dashed #ccc; padding: 2px 5px; background-color: var(--color-mono-2); color: var(--dt-text-muted); width: 118px; box-sizing: border-box; overflow: hidden; text-align: center;">AaBb 123</span>
</div>

<div class="stackedlabeldropdown">
  <label for="fontsize">Font size (px):</label>
  <input
    type="number"
    class="docsifythisurlbuilderoptionsline"
    id="fontsize"
    name="fontsize"
    value="18"
    min="10"
    max="72"
    step="1"
    style="height: 38px;width: 70px;"
  >
</div>

<div class="stackedlabeldropdown">
  <label for="lineheight">Line height:</label>
  <input
    type="number"
    class="docsifythisurlbuilderoptionsline"
    id="lineheight"
    name="lineheight"
    value="1.4"
    min="1.0"
    max="3.0"
    step="0.1"
    style="height: 38px;width: 70px;"
  >
</div>

<div class="stackedlabeldropdown">
  <label for="headerweight">Headings font weight:</label>
  <select class="docsifythisurlbuilderoptionsline" id="headerweight" name="headerweight">
    <option value="600">Semi Bold (600)</option>
    <option disabled="disabled">──</option>
    <option value="400">Normal (400)</option>
    <option value="700">Bold (700)</option>
  </select>
</div>

</div>

<div class="docsifythisurlbuilderoptionsline" style="margin-top:-10px;">Link color:<br><input aria-label="Page link color" type="text" maxlength="7" size="8" value="#0374B5" id="linkcolor" style="text-transform:uppercase" oninput="validateColorAndUpdatePreview('linkcolor', 'linkcolorpreview');" data-coloris><span id="linkcolorpreview"></span></div>

<div class="clearfix">

<div class='stackedlabeldropdown'>
  <label for="maxWidthValue">Content maximum width:</label>
  <div style="display: flex; gap: 4px; row-gap: 0px; flex-wrap: wrap; margin-left: -2px;">
    <input type="number" id="maxWidthValue" name="maxWidthValue"
      style="width: 85px; height: 38px; vertical-align: top;"
      value="840" step="10">
    <select style="height: 38px; vertical-align: top; width: 170px; margin-top: -8px; margin-bottom: -4px;"
        id="maxWidthValueUnit" name="maxWidthValueUnit" onchange="updateMaxWidthStep()">
      <option value="px" data-step="20" selected>Pixels (px)</option>
      <option value="%" data-step="10">Percent (%)</option>
      <option value="ch" data-step="5">Characters (ch)</option>
    </select>
  </div>
  <div style="margin-top: 8px; margin-bottom: 2px; opacity: 0.7; line-height: 1.4;">
  Embedding or presenting content? Try 100% for embeds and 80% for presentations
  </div>
</div>

</div>

<div class="docsifythisurlbuilderoptionsline">Title on Browser tab:<br><input aria-label="Title on Browser tab" type="text" maxlength="60" value="Published by Docsify-This" id="browserTabTitle" name="browserTabTitle"/></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="hideCredits"/><label for="hideCredits">Remove the Docsify-This credit text from bottom of page</label></div>

</section>

<section class="builder-section">

### Dark Theme

<div class="clearfix">

<div class="docsifythisurlbuilderoptionsline" style="margin-top:-10px;"><div class="stackedlabeldropdown">
  <label for="enableDarkmode">Dark mode:</label>
  <select class="docsifythisurlbuilderoptionsline" id="enableDarkmode" name="enableDarkmode">
    <option value="false">Off</option>
    <option disabled="disabled">──</option>
    <option value="auto">Match system setting</option>
    <option value="on">On</option>
  </select>
</div></div>

</div>

<div class="docsifythisurlbuilderoptionsline">Link color (dark theme):<br><input aria-label="Page link color for dark theme" type="text" maxlength="7" size="8" value="#1BA1EE" id="linkcolordarkmode" style="text-transform:uppercase" oninput="validateColorAndUpdatePreview('linkcolordarkmode', 'linkcolordarkmodepreview');" data-coloris/><span id="linkcolordarkmodepreview"></span></div>

</section>

<section class="builder-section">

### Table of Contents Options<span class="layout-status-badge" id="tocLayoutBadge">Selected Page Layout</span>

<div class="docsifythisurlbuilderoptionsline" >Headings to include in table of contents (at least one required):</div>
<div class="docsifythisurlbuilderoptionsindentedline"><input aria-label="Include h1 in table of contents" class="docsifythisurlbuildercheckbox" type="checkbox" id="toch1" checked/><label for="toch1">Heading 1 (h1)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input aria-label="Include h2 in table of contents" class="docsifythisurlbuildercheckbox" type="checkbox" id="toch2" checked><label for="toch2">Heading 2 (h2)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input aria-label="Include h3 in table of contents" class="docsifythisurlbuildercheckbox" type="checkbox" id="toch3"/><label for="toch3">Heading 3 (h3)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input aria-label="Include h4 in table of contents" class="docsifythisurlbuildercheckbox" type="checkbox" id="toch4"/><label for="toch4">Heading 4 (h4)</label></div>
<div class="docsifythisurlbuilderoptionsline toc-validation-message" id="tocValidationMessage" style="display:none;">At least one page Heading level for the Table of Contents must be selected.</div>

</section>

<section class="builder-section">

### Sidebar Display Options<span class="layout-status-badge" id="sidebarLayoutBadge">Selected Page Layout</span>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="closesidebar"/><label for="closesidebar">Automatically close Docsify Sidebar for presentations or focused reading</label></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="enableSidebarsearch"/><label for="enableSidebarsearch">Enable search box in Docsify Sidebar</label></div>

<div class="docsifythisurlbuilderoptionsline" style="margin-top:7px;">Heading levels shown in Sidebar (1-6):<br><input aria-label="Heading levels shown in Sidebar (1-6)" type="number" size="1" value="2" min="1" max="6" id="maxLevel" name="maxLevel"/></div>

<div class="clearfix">

<div class="docsifythisurlbuilderoptionsline" style="margin-top:-6px;"><div class="stackedlabeldropdown">
  <label for="sidebarposition">Sidebar position:</label>
  <select class="docsifythisurlbuilderoptionsline" id="sidebarposition" name="sidebarposition">
    <option value="left" selected>Left</option>
    <option disabled="disabled">──</option>
    <option value="right">Right</option>
  </select>
</div></div>

</div>

</section>

<section class="builder-section">

### Page Features

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="pageCopyButton"/><label for="pageCopyButton">Include Copy Page button for accessing Markdown content</label></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="zoomimages"><label for="zoomimages">Enable zoomable page images (tapping on images to enlarge them)</label></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="imageCaptions"><label for="imageCaptions">Show image alternative text as captions</label></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="spotlight"/><label for="spotlight">Enable spotlight to focus on current heading (dims surrounding content)</label></div>

</section>

<section class="builder-section">

### 'Edit this Page' Options

<div class="clearfix" style="overflow: hidden; margin-top: 5px;">

<div class="stackedlabeldropdown">
  <label for="editlinktype">Link to:</label>
  <select class="docsifythisurlbuilderoptionsline" id="editlinktype" name="editlinktype" onchange="editLinkTypeChanged()">
    <option value="page" selected>Each page's own file</option>
    <option disabled="disabled">──</option>
    <option value="repo">The whole repository</option>
  </select>
</div>

<div class="stackedlabeldropdown">
  <label for="editLinkText">Link text:</label>
  <input class="docsifythisurlbuilderoptionsline" type="text" maxlength="60" value="Edit this Page" id="editLinkText" name="editLinkText" style="height: 38px; width: 200px;"/>
</div>

</div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="editLinkTopCheck"/><label for="editLinkTopCheck">Show the link at top of page</label></div>

</section>

<input class="docsifythisurlbuilderprimarybutton" style="border:none;margin-top: 16px;" type="button" id="btn_2" value="Publish as a Web Page" onclick="openURLs(document.getElementById('docsifythisurlfield').value)"/>

<div class="docsifythisurlbuilderoptionsline toggle-wrapper" style="margin-top: 32px; margin-bottom: -27px;"><input class="toggle" type="checkbox" id="advancedwebpagebuilder" onclick="toggleDiv2(this)"/><label for="advancedwebpagebuilder">Advanced Web Page Builder Options</label></div>

<div id="docsifythisurlbuilderoptionsDiv2" style='margin-top:40px;display: none'>

<section class="builder-section">

### Link Style and Behavior

<div class="clearfix">

<div class="stackedlabeldropdown">
  <label for="linktextdecoration">Link text decoration:</label>
  <select class="docsifythisurlbuilderoptionsline" id="linktextdecoration" name="linktextdecoration" style="width: 120px;">
    <option value="underline">Underline</option>
    <option disabled="disabled">──</option>
    <option value="none">None</option>
  </select></div>

</div>

<div class="clearfix">

  <div class="stackedlabeldropdown"><div class="docsifythisurlbuilderoptionsline"><label for="linkhovercolor">Link hover color:</label><input aria-label="Link hover color" type="text" maxlength="7" size="8" value="" id="linkhovercolor" style="text-transform:uppercase" oninput="validateColorAndUpdatePreview('linkhovercolor', 'linkhovercolorpreview');" data-coloris/><span id="linkhovercolorpreview"></span></div></div>

  <div class="stackedlabeldropdown"><div class="docsifythisurlbuilderoptionsline"><label for="linkhovercolordarkmode">Link hover color (dark theme):</label><input aria-label="Page link hover color for dark theme" type="text" maxlength="7" size="8" value="" id="linkhovercolordarkmode" style="text-transform:uppercase" oninput="validateColorAndUpdatePreview('linkhovercolordarkmode', 'linkhovercolordarkmodepreview');" data-coloris/><span id="linkhovercolordarkmodepreview"></span></div></div>

</div>

<div class="clearfix">

  <div class="stackedlabeldropdown"><div class="docsifythisurlbuilderoptionsline"><label for="linkhovertextdecoration">Link hover text decoration:</label>
  <select class="docsifythisurlbuilderoptionsline" id="linkhovertextdecoration" name="linkhovertextdecoration" style="width: 120px;">
    <option value="none">None</option>
    <option disabled="disabled">──</option>
    <option value="underline">Underline</option>
  </select></div></div>

</div>

<div class="clearfix">

<div class="stackedlabeldropdown"><div class="docsifythisurlbuilderoptionsline">
<label for="externalLinkTarget">External link target:</label>
<select class="docsifythisurlbuilderoptionsline" id="externalLinkTarget" name="externalLinkTarget" style="width: 210px;">
  <option value="_top">Same window or tab</option>
  <option disabled="disabled">──</option>
  <option value="_blank">New window or tab</option>
</select></div></div>

</div>

</section>

<section class="builder-section">

### Custom Page Options

<div class="docsifythisurlbuilderoptionsline">Add '←Back' link URL (displayed at top of page):<br><input placeholder="https://example.com" aria-label="Add back link URL (displayed at top of page)" type="url" maxlength="200" value="" id="backLink" name="backLink"></div>

<div class="docsifythisurlbuilderoptionsline">Add page title (as H1 heading at top of page):<br><input aria-label="Add page title (as H1 heading at top of page)" type="text" maxlength="200" value="" id="pageTitle" name="pageTitle"></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="hypothesisenable"/><label for="hypothesisenable">Enable page annotation with Hypothes.is, an open source web annotation tool</label></div>

</section>

<section class="builder-section">

### Docsify Custom Files

<div class="docsifythisurlbuilderoptionsline">Load and display additional <a href="https://docsify.js.org/#/more-pages" target="_blank">Docsify</a> custom files (must be located at root level of remote files):</div>
<div class="docsifythisurlbuilderoptionsindentedline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="loadcustomsidebar"><label for="loadcustomsidebar">Sidebar (<code>_sidebar.md</code>)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="loadcustomnavbar"><label for="loadcustomnavbar">Navbar (<code>_navbar.md</code>)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="loadcoverpage"><label for="loadcoverpage">Coverpage (<code>_coverpage.md</code>)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="loadfavicon"><label for="loadfavicon">Favicon (<code>favicon.png</code>)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="loadcustomfooter"><label for="loadcustomfooter">Footer (<code>_footer.md</code>)</label></div>
<div class="docsifythisurlbuilderoptionsindentedline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="loadcustomcss"><label for="loadcustomcss">Custom CSS (<code>custom.css</code>)</label></div>

</section>

<!-- PATCH START: relative-paths workaround for a Docsify link issue (https://github.com/docsifyjs/docsify/issues/2430). Remove this whole section, plus the matching PATCH blocks in index.html, once fixed upstream. -->
<section class="builder-section">

### Links Within a Site

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="relativepaths"/><label for="relativepaths">Enable relative links to other site files (all links need to be relative to each file's folder)</label></div>
</section>
<!-- PATCH END -->

<section class="builder-section">

### Docsify Custom Sidebar Options

<div class="docsifythisurlbuilderoptionsline">Website name displayed in Sidebar:<br><input aria-label="Website name displayed in Sidebar" type="text" maxlength="80" value="" id="siteName" name="siteName"/></div>

<div class="docsifythisurlbuilderoptionsline">Website logo displayed in Sidebar (folder path and image filename):<br><input placeholder="/images/logo.png" aria-label="Website logo displayed in Sidebar" type="text" maxlength="80" value="" id="siteLogo" name="siteLogo"/></div>

<div class="docsifythisurlbuilderoptionsline">Page headings listed under each custom Sidebar link (0 for none, such as with a Table of Contents):<br><input aria-label="Page headings listed under each custom Sidebar link (0 for none, such as with a Table of Contents)" type="number" size="1" value="2" min="0" max="6" id="subMaxLevel" name="subMaxLevel"/></div>

<div class="docsifythisurlbuilderoptionsline" style="margin-top: 0.25rem;"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="collapsibleSidebarGroups"/><label for="collapsibleSidebarGroups">Enable collapsible Sidebar groups</label></div>
<div class="docsifythisurlbuilderoptionsindentedline" style="margin-top: 6px;"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="collapseSidebarGroups"/><label for="collapseSidebarGroups">Initially collapse all Sidebar groups (collapsible groups required)</label></div>

<div class="clearfix">

<div class="docsifythisurlbuilderoptionsline" style="margin-top:-2px;"><div class="stackedlabeldropdown" data-searchresultsource="true">
  <label for="searchresultsource">Show below each Sidebar search result (search box required):</label>
  <select class="docsifythisurlbuilderoptionsline" id="searchresultsource" name="searchresultsource">
    <option value="" selected>Automatic (breadcrumb for multiple page sites)</option>
    <option disabled="disabled">──</option>
    <option value="none">Nothing</option>
    <option value="page">Page title</option>
    <option value="breadcrumb">Full breadcrumb path</option>
  </select>
</div></div>

</div>

</section>

<section class="builder-section">

### Docsify Custom Sidebar Reading Options

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="keepmyplace"/><label for="keepmyplace">Show a Continue reading link on the home page, to the Sidebar page last read</label></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="pagination"/><label for="pagination">Enable Previous/Next page buttons and the ← → keys (follows the page order in Sidebar)</label></div>

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="stickypagination" checked/><label for="stickypagination">On phones, keep the Previous/Next page buttons in a bar at the bottom of the screen</label></div>

</section>

<section class="builder-section">

### Docsify Custom Navbar Options

<div class="docsifythisurlbuilderoptionsline"><input class="docsifythisurlbuildercheckbox" type="checkbox" id="mergeNavbar"/><label for="mergeNavbar">Move Navbar items to the top of the Sidebar on smaller screens</label></div>

</section>

<section class="builder-section">

### Docsify Custom Coverpage Colors

<div class="docsifythisurlbuilderoptionsline">Coverpage color:<br><input aria-label="Coverpage color" type="text" maxlength="7" size="8" value="#C1E1F6" id="coverpagecolor" style="text-transform:uppercase" oninput="validateColorAndUpdatePreview('coverpagecolor', 'coverpagecolorpreview');" data-coloris/><span id="coverpagecolorpreview"></span></div>

<div class="docsifythisurlbuilderoptionsline">Coverpage color (dark theme):<br><input aria-label="Coverpage color for dark theme" type="text" maxlength="7" size="8" value="#20587D" id="coverpagecolordarkmode" style="text-transform:uppercase" oninput="validateColorAndUpdatePreview('coverpagecolordarkmode', 'coverpagecolordarkmodepreview');" data-coloris/><span id="coverpagecolordarkmodepreview"></span></div>

</section>

<section class="builder-section">

### Theme Overrides

<div class="docsifythisurlbuilderoptionsline">
  <input class="docsifythisurlbuildercheckbox" type="checkbox" id="docsifyV5coretheme" onclick="disableEnableThemeStyleOptions()">
  <label for="docsifyV5coretheme">Use Docsify v5 core theme style defaults instead of Docsify-This styling</label>
  <details class="docsifythiscustomdetails">
    <summary aria-label="More information about using Docsify v5 Core Theme">
      <img src="https://raw.githubusercontent.com/hibbitts-design/docsify-this/refs/heads/main/docs/images/Info.svg" alt="Info" width="16" height="16"/>
      <span class="docsifythisinfolabel" id="docsifythisurlbuildercustomdetailslink">Learn more</span>
    </summary>
    <p>This applies the Docsify v5 core theme defaults, removing Docsify-This and Web Page Builder theme styling. To adjust the visual appearance after publishing manually add URL parameters, for example <code>&font-family=Merriweather,serif</code>, <code>&theme-color=CC0000</code>, <code>&link-color=CC0000</code>, or <code>&max-width=910px</code>.</p>
  </details>
</div>

</section>

<input class="docsifythisurlbuilderprimarybutton" style="border:none;margin-top: 10px;margin-bottom: 8px;" type="button" id="btn_3" value="Publish as a Web Page" onclick="openURLs(document.getElementById('docsifythisurlfield').value)"/>

</div>

<div id="docsifythisurlbuilderrestoredefaultsbutton"><input style="border-color: #8e8f9d; white-space: normal; overflow-wrap: break-word; word-break: break-word;" type="button" id="btn_4" value="Reset to Defaults" onclick="restoreAllDefaults()"/></div>

<p id="builderLinkLine">Want to share this with someone? <button type="button" id="builderLinkButton" onclick="copyBuilderLink()">Copy a link to this page setup</button><span id="builderLinkStatus" role="status"></span></p>

</div>

</div>

<p style="margin:8px 0 0; padding-bottom:8px; font-size:0.9em;"><span style="opacity:0.75;">Questions or feedback? Feel free to </span><a href="/#/contact.md">get in touch</a><span style="opacity:0.75;">.</span></p>

### Quickstart ⚡

1. **Have a Markdown file online?** GitHub, Codeberg, or any public Markdown file works
1. Visit the location of your file and **copy the URL from your browser's address bar**
1. Return here and **paste that URL** into the above Markdown File URL field
1. Choose a **Page layout** (try **Docsify Sidebar** for enhanced navigation)
1. For more choices, tap on the link **Show More Page Appearance Options »**
1. Tap on the button **Publish as a Web Page**

**No online Markdown file handy?** Copy and paste this example, the Jupyter Notebook README:

```text
https://github.com/jupyter/notebook/blob/main/README.md
```

[View the README with Docsify Sidebar and search →](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/jupyter/notebook/main&homepage=README.md&sidebar=true&searchbox=true&dark-mode=auto ':target=_blank')

**New to Markdown?** See this [overview of its syntax](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/hibbitts-design/markdown/main&homepage=ReadMe.md&sidebar=true&font-family=Merriweather,Georgia,serif&searchbox=true&dark-mode=auto ':target=_blank').

**Looking for a starting point?** Explore the [ready-to-use templates](/?id=ready-to-use-docsify-this-markdown-templates).

**Drafting with help from a generative AI tool?** Ask it to reply in Markdown, then review and edit the draft. Save it as a `.md` file on GitHub or Codeberg, and paste its URL above.

> [!TIP]
>
> **Learning Docsify-This?** Start with the hands-on [Leap into Open Publishing](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/paulhibbitts/published-markdown-files/main&homepage=leap-into-open-publishing-standalone-guide.md&edit-link=https://github.com/paulhibbitts/published-markdown-files/blob/main/leap-into-open-publishing-standalone-guide.md&edit-link-text=View%20Source%20Markdown%20File&edit-link-emoji=:page_facing_up:&browser-tab-title=Leap%20into%20Open%20Publishing&sidebar=true&searchbox=true&maxLevel=2&font-family=Open%20Sans,sans-serif&header-weight=600&dark-mode=auto#/) guide, then [Markdown Publishing with Docsify-This](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/hibbitts-design/publishing-with-docsify-this/main&sidebar=true&searchbox=true&edit-link=https://github.com/hibbitts-design/publishing-with-docsify-this/blob/main/README.md&maxLevel=3&browser-tab-title=Markdown%20Publishing%20with%20Docsify-This&header-weight=600&dark-mode=auto&code-copy=true#/) for step-by-step workflows – or browse the full documentation below.
>
> **Starting a guide, course, documentation or workshop site?** Answer a few questions in the [Docsify Site Starter](https://docsify-site-starter.hibbittsdesign.org/?site=docsify-this), see a live preview, and publish it with its own Docsify-This link.
>
> **Sharing or reading course notes?** See the guides for [instructors](https://hibbittsdesign.org/creating-github-course-notes.html) and [students](https://hibbittsdesign.org/viewing-github-course-notes.html).


<div id="docs-zone">

<div id='docsifythisdocsindex'>

## Everything You Need to Know about Docsify-This

**Prefer a sidebar and search?** Read this as the [Docsify-This ReadMe Docs](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this/main&homepage=README.md&sidebar=true&font-family=system-ui,sans-serif&searchbox=true&browser-tab-title=Docsify-This%20ReadMe&edit-link-text=Suggest%20an%20Edit%20on%20GitHub&maxLevel=4&zoom-images=true&dark-mode=auto&code-copy=true&page-copy-button=true). The source is on [GitHub](https://github.com/hibbitts-design/docsify-this), and questions about Docsify itself are welcome on the [Docsify Discord](https://discord.gg/docsify).

### [1. Introduction and Overview](/?id=_1-introduction-and-overview)

- [What Problem Does Docsify-This Solve?](/?id=what-problem-does-docsify-this-solve)
- [Docsify-This Core Design Principles](/?id=docsify-this-core-design-principles)
- [When is Docsify-This a Good Candidate?](/?id=when-is-docsify-this-a-good-candidate)
- [How Docsify-This Works](/?id=how-docsify-this-works)
- [Read What People are Saying about Docsify-This](/?id=read-what-people-are-saying-about-docsify-this)
- [See What People are Doing with Docsify-This](/?id=see-what-people-are-doing-with-docsify-this)

### [2. Publishing with Docsify-This](/?id=_2-publishing-with-docsify-this)

- [Overview](/?id=overview)
- [Page Appearance URL Parameters (Basic)](/?id=page-appearance-url-parameters-basic)
- [Page Appearance URL Parameters (Supplemental)](/?id=page-appearance-url-parameters-supplemental)
- [Loading Web Page Builder Configurations](/?id=loading-web-page-builder-configurations)
- [Using the Share-This.net and Publish-This.net Aliases](#using-the-share-thisnet-and-publish-thisnet-aliases)
- [Adding a Badge to Your README](#adding-a-badge-to-your-readme)
- [Embedding Docsify-This Pages into Other Platforms](/?id=embedding-docsify-this-pages-into-other-platforms)
- [Ready-to-Use Docsify-This Markdown Templates](/?id=ready-to-use-docsify-this-markdown-templates)
- [Example Content Workflows](/?id=example-content-workflows)
- [Editing Docsify-This Markdown Files on your Desktop](/?id=editing-docsify-this-markdown-files-on-your-desktop)

### [3. Customization and Advanced Usage](/?id=_3-customization-and-advanced-usage-1)

- [Supported Markdown CSS Classes](/?id=supported-markdown-css-classes)
- [Custom Markdown CSS Classes](/?id=custom-markdown-css-classes)
- [Looking for Even More Customization and Control?](/?id=looking-for-even-more-customization-and-control)

### [4. Reference Materials and Project Resources](/?id=_4-reference-materials-and-project-resources)

- [Markdown Syntax References](/?id=markdown-syntax-references)
- [Font Awesome Icons](/?id=font-awesome-icons)
- [Additional Docsify-This Examples and Templates](/?id=additional-docsify-this-examples-and-templates)
- [Additional Docsify-This Learning Materials](/?id=additional-docsify-this-learning-materials)

### [5. Tips, Techniques, and Troubleshooting](/?id=_5-tips-techniques-and-troubleshooting)

- [Content Display Tips and Techniques](/?id=content-display-tips-and-techniques)
- [Making a Markdown File Available Online](/?id=making-a-markdown-file-available-online)
- [Improving Markdown Previews in Text Editors](/?id=improving-markdown-previews-in-text-editors)
- [Troubleshooting](/?id=troubleshooting)

### [6. Support and Policies](/?id=_6-support-and-policies)

- [Privacy Policy Summary](/?id=privacy-policy-summary)
- [Content Responsibility](/?id=content-responsibility)
- [Contact and Support](/?id=contact-and-support)

</div>

What do you think about Docsify-This so far? Help shape its direction by sharing your experience in just a few minutes!

[:fa fa-comment fa-fw: Share your Docsify-This Experience](https://forms.gle/ViYu2ZdPmj6PeQ439 ":class=button-secondary-rounded")

<div id='docsifythisdocscontent'>

---

### 1. Introduction and Overview

- [What Problem Does Docsify-This Solve?](#what-problem-does-docsify-this-solve)
- [Docsify-This Core Design Principles](#docsify-this-core-design-principles)
- [When is Docsify-This a Good Candidate?](#when-is-docsify-this-a-good-candidate)
- [How Docsify-This Works](#how-docsify-this-works)
- [Read What People are Saying about Docsify-This](#read-what-people-are-saying-about-docsify-this)
- [See What People are Doing with Docsify-This](#see-what-people-are-doing-with-docsify-this)

---

#### What Problem Does Docsify-This Solve?

Docsify-This provides a quick way to transform and style [Markdown content](https://www.markdownguide.org/basic-syntax/) into visually appealing web pages without requiring a web server, website setup, build process, or in-depth technical knowledge. Designed for open publishing, from OER and course materials to READMEs, documentation and research notes, it enables almost instant publishing and seamless content distribution across multiple platforms.

With Docsify-This you can:

- Transform online Markdown files into visually styled web pages or complete websites – no technical setup or web server required
- Present your materials, courses, documentation, and projects in a clean, readable style great for workshops, presentations, and online sharing
- Maintain full control over your content by keeping files in their original locations, such as GitHub or Codeberg repositories
- Style and customize web pages with a point-and-click Web Page Builder – no coding or technical expertise required
- Enable easy collaboration with automatic "Edit this Page" links, making it simple for teams and communities to contribute content
- Share your content seamlessly across multiple platforms (LMS, websites, social media, etc.) with flexible embedding options
- Eliminate content duplication by publishing materials, courses, documentation, and projects from a single source across all your platforms
- Adapt content appearance dynamically using URL parameters to match the look and feel of any destination platform

---

#### Docsify-This Core Design Principles

- Zero setup and maintenance publishing
- Separation of content and presentation
- Platform independence and choice
- Your content, your control
- Room to grow, freedom to leave
- Support the 5 Rs of OER
- Authors helping other authors

---

#### When is Docsify-This a Good Candidate?

##### Docsify-This often works really well when you:
- Want to share the same content across multiple platforms (LMS, websites, social media, etc.)
- Need to publish materials, courses, documentation, or projects quickly without technical setup
- Want to present existing Markdown content for workshops, presentations, or online sessions
- Want a cleaner, more readable view of existing README or Markdown files on GitHub or Codeberg, without changing the source files
- Are a student whose instructor shares course notes on GitHub, and want a better way to read them, including on mobile
- Prefer simple, low-maintenance publishing (set it and forget it, no web server needed)
- Value keeping content in portable Markdown files with platform independence
- Value open education resource (OER) principles and open publishing workflows
- Are interested in using GitHub/Codeberg for version control and team collaboration
- Need clean, readable websites without coding or design skills
- Want to eliminate content duplication across your publishing workflow

##### Other publishing tools might be better candidates when you:
- Require SEO optimization and search engine discoverability for marketing purposes
- Need complex user management, approval workflows, or interactive features (contact forms, newsletters, user accounts)
- Want rich media features (e-commerce, forums, booking systems) or extensive visual customization options
- Have multiple content types requiring different layouts (events, products, news, etc.)
- Are building large, complex websites with hundreds of pages and advanced functionality
- Prefer visual page builders and online WYSIWYG editing over Markdown

**Still unsure?** Docsify-This is designed for easy entry _and_ exit – try it with your content risk-free. Your Markdown files can be used by other tools if your needs change. For more powerful Markdown file-based publishing with hosting capabilities, explore the open-source [Grav CMS](https://getgrav.org/) project.

> [!TIP]
>
> **Moving a guide or course in or out of Docsify?** The free [Docsify and Grav Site Tools](https://tools.hibbittsdesign.org/) can help:
>
> - [Grav Docsify Bridge](https://grav-docsify-bridge.hibbittsdesign.org/) – moves guides and courses between Docsify and Grav, in either direction
> - [Pressbooks Converter](https://grav-pressbooks-converter.hibbittsdesign.org/) and [Common Cartridge Converter](https://grav-common-cartridge-converter.hibbittsdesign.org/) – bring in a Pressbooks book or LMS course, then the bridge moves it into Docsify

---

#### How Docsify-This Works

Docsify-This is a customized Docsify Open Publishing Starter Kit site configured to render remote Markdown files via URL parameters in the following format (automatically created by the above Web Page Builder or by adding parameters directly after the source Markdown file URL):

<p style="word-wrap: break-word; margin-top: 1rem; padding: 6px; background-color: #666666; color: #F1F1F1; font-weight:normal; font-size: x-large; border-radius: 3px; font-family: monospace;">https://docsify-this.net?basePath=<span style="font-weight:bold">URLpath<span style="font-weight:normal">&homepage=<span style="font-weight:bold">filename.md</p>

The **basePath** Docsify parameter is the URL path containing the raw source Markdown file to render. If the file is named the expected default **README.md** then no other parameter are required, otherwise the **homepage** Docsify parameter must also be included set to the name of the file to render. An example Docsify-This URL would be:
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md

> [!NOTE]
> When using the Docsify-This Web Page Builder, a regular GitHub or Codeberg file URL (e.g. https://github.com/username/repo/blob/main/README.md) is recommended for convenience, though raw URLs (e.g. https://raw.githubusercontent.com/username/repo/main/README.md) are also fully supported. To show a repository's README, you can also just use the repository's address (e.g. https://github.com/username/repo). If you are manually constructing a Docsify-This URL (bypassing the Web Page Builder) to render a public GitHub file, you must use its raw source URL, obtainable by tapping the Raw button when viewing a file.

Docsify-This can render files from anywhere that the content of a Markdown file can be viewed within a web browser, including:

- [GitHub.com](https://github.com/)(recommended) or [Codeberg.org](https://codeberg.org/) repository
- [GitHub Gist](https://gist.github.com/) (raw source URL required)
- Personal or organizational webhost
- _Or just about anywhere a raw source Markdown file can be accessed!_

To directly render a file stored in a public GitHub repository when not using the above Web Page Builder, you need to use the raw source URL of that file (i.e. raw.githubusercontent.com) by tapping the **Raw** button when [viewing a file](https://docs.github.com/en/repositories/working-with-files/using-files/viewing-a-file). It is also possible to render a file stored in a private GitHub repository by activating GitHub Pages within that repository and then using the GitHub Pages URL of that file (i.e. username.github.io).

The appearance of rendered Markdown files can be customized by optional [URL parameters](/?id=page-appearance-url-parameters-basic) and a small set of available [CSS Classes](/?id=supported-markdown-css-classes) within source Markdown files. In addition to supporting standard Markdown, [Embed.ly](https://embed.ly/code), [H5P](https://h5p.org/), [Latex](https://github.com/scruel/docsify-latex) and [Mermaid Diagrams](https://github.com/Leward/mermaid-docsify) are included. Optionally, page annotation with [Hypothes.is](https://hypothes.is) can be enabled.

Looking for an overall introduction to publishing with Docsify-This? Check out [Markdown Publishing with Docsify-This](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/hibbitts-design/publishing-with-docsify-this/main&sidebar=true&font-family=system-ui,sans-serif&searchbox=true&edit-link=https://github.com/hibbitts-design/publishing-with-docsify-this/blob/main/README.md&maxLevel=3&browser-tab-title=Markdown%20Publishing%20with%20Docsify-This&dark-mode=auto&code-copy=true).

Docsify-This uses client-side rendering, which means your content will not be indexed by search engines like Google, Bing, or DuckDuckGo.

---

#### Read What People are Saying about Docsify-This

> I had great fun working with Docsify-This, especially as the whole process is quite simple (considering that I’m already familiar with Markdown, and a bit with Codeberg). I especially enjoyed its straightforward interface, making it very easy to generate something neat in just a few clicks, while still allowing more advanced adjustments.  
> — E. Louërat, (Nantes Université & EUniWell, the European University for Well-Being)

> I’m blown away just by the fact you put a (Markdown file) URL into Docsify-This and then you get a URL back for a web page… done! Take the URL and go. It is so seamless.  
> — J. Groom, [Reclaim Today Episode 39](https://bavatuesdays.com/reclaim-today-explores-docsify-this/) (Co-founder, Reclaim Hosting)

> I've been using Docsify-This for my graduate publishing production course, partly to explore new models in markdown publishing, but partly also to tame Canvas, which I find awkward and cumbersome. Keeping all my course notes as plain text files and deploying them through Github and Docsify-this is easy and makes my course development a breeze. Plus, I keep all my materials locally, and can use re-use them without being reliant on Canvas.  
> — J. Maxwell (Director & Associate Professor in the Publishing Program at Simon Fraser University)

> Best tool I’ve found in years - this is one of those creations that is just done right, all the way to the core.  
> — D. Malawey (Multidisciplinary Lab Coordinator, Texas A&M University)

> Docsify-This has significantly improved my WordPress themes by being able to seamlessly embed into the interface the same documentation I use in the GitHub repository. This in turn has lead me to write better docs! I've barely scratched the surface of what Docsify-This can do as a simple-to-use web publishing tool.  
> — A. Levine aka CogDog (Independent Educational Technologist)

---

#### See What People are Doing with Docsify-This

Here are a few real-world examples of how educators, researchers, developers and creators are using Docsify-This and/or its site templates:

- **[OpenLab Project Documentation](https://docsify-this.net?basePath=https://raw.githubusercontent.com/davidmalawey/openLab/main&homepage=home.md&edit-link=https://github.com/davidmalawey/openLab/blob/main&sidebar=true&browser-tab-title=OpenLab_Project&edit-link-top=true&hide-credits=true&loadFavicon=favicon.png&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&name=OpenLab_Project&searchbox=true&page-title=OpenLab&mergeNavbar=true&zoom-images=true&dark-mode=true)** - Documented robotics prototyping lab at Texas A&M University
- **[Digital Literacy Course](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/harlows/TERTL509/main/modules/introduction&homepage=overview.md&browser-tab-title=TERTL509&hide-credits=true&sidebar=true&loadSidebar=_sidebar.md&subMaxLevel=3&loadFooter=_footer.md)** - Open university course on digital literacy, which adapts Ontario Extend OER content
- **[Introduction to HCI Methods](https://docsify-this.net?basePath=https://raw.githubusercontent.com/Parsa-Rajabi/CPSC-344/main/docs&homepage=home.md&sidebar=true&loadFavicon=assets/favicon/ubc-favicon.jpg&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&name=CPSC%20344&dark-mode=auto)** - Docsify Open Course Starter Kit for UBC, as displayed by Docsify-This

BONUS: [What’s up, Doc? Docsifying the SPLOT Docs](https://cogdogblog.com/2022/08/docsifying-splot-docs/) - Blog post about using Docsify-This to provide one source of project documentation in multiple contexts.

x2 BONUS: [SFU CMPT-363 Canvas Course](https://sfu.instructure.com/courses/2602) - Paul Hibbitts' past university course using [GitHub Markdown files](https://github.com/paulhibbitts/cmpt-363-222-pages-mirror-instructure) as constraint-free Markdown/HTML content seamlessly embedded within Canvas LMS.

---

Docsify-This has been recognized as a finalist in the Open Infrastructure category for the [2024 Open Education Awards for Excellence](https://awards.oeglobal.org/2024-finalists/) – thank you to all Docsify.js.org maintainers and contributors, and to fellow open publishers, educators, and creators who share their open content with the rest of the world through Docsify-This.

---

### 2. Publishing with Docsify-This

- [Overview](#overview)
- [Page Appearance URL Parameters (Basic)](#page-appearance-url-parameters-basic)
- [Page Appearance URL Parameters (Supplemental)](#page-appearance-url-parameters-supplemental)
- [Loading Web Page Builder Configurations](/?id=loading-web-page-builder-configurations)
- [Using the Share-This.net and Publish-This.net Aliases](#using-the-share-thisnet-and-publish-thisnet-aliases)
- [Adding a Badge to Your README](#adding-a-badge-to-your-readme)
- [Embedding Docsify-This Pages into Other Platforms](#embedding-docsify-this-pages-into-other-platforms)
- [Ready-to-Use Docsify-This Markdown Templates](#ready-to-use-docsify-this-markdown-templates)
- [Example Content Workflows](#example-content-workflows)
- [Editing Docsify-This Markdown Files on your Desktop](#editing-docsify-this-markdown-files-on-your-desktop)

---

#### Overview

The visual appearance of an online Markdown file displayed as a web page by Docsify-This can be altered in the following ways:

- **Using the above Web Page Builder** – This point-and-click tool automatically generates the required Docsify-This URL with the necessary parameters
- **Adding parameters directly to the Markdown File URL field** – You can append URL parameters (like `&link-color=cc0000&font-size=16px`) in the Web Page Builder's URL field for quick customization
- **Manually adjusting URL parameters** – You can also manually modify the appearance by changing or adding specific parameters to the published Docsify-This URL

For example, to display the Markdown file located at https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main/home.md with a Docsify sidebar including headings up to 3 levels, the published Docsify-This URL would be:

<p style="word-wrap: break-word; margin-top: 1rem; padding: 6px; background-color: #666666; color: #F1F1F1; font-weight:normal; font-size: x-large; border-radius: 3px; font-family: monospace;">https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true&maxLevel=3
</p>

And here’s how Docsify-This.net displays the same URL:

<img src="https://raw.githubusercontent.com/hibbitts-design/docsify-this/refs/heads/main/docs/images/docsify-this-example-page.jpg" width="1152" height="819" class="responsive image-border-rounded" alt="Example Docsify-This URL displayed by Docsify-This"/><br>
<em>The web page displayed by Docsify-This.net, showing the Markdown file with a sidebar that includes headings up to 3 levels, as specified by the Docsify-This URL.</em>

#### Page Appearance URL Parameters (Basic)

Learn more about each of the basic Docsify-This URL parameters below, and discover what is possible when combining URL parameters and online Markdown files with a set of [ready-to-use Docsify-This markdown templates](#ready-to-use-docsify-this-markdown-templates).

**Basic URL Parameters (included in the standard Web Page Builder)**

- [browser-tab-title](/?id=browser-tab-titleconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [close-sidebar](/?id=close-sidebarconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [core-theme-styles](/?id=core-theme-stylesconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [edit-link](/?id=edit-linkconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [edit-link-text](/?id=edit-link-textconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [edit-link-top](/?id=edit-link-topconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [font-family](/?id=font-familyconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [font-size](/?id=font-sizeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [header-weight](/?id=header-weightconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [hide-credits](/?id=hide-creditsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [hypothesis](/?id=hypothesisconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [image-captions](/?id=image-captionsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [line-height](/?id=line-heightconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [link-color](/?id=link-colorconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [maxLevel](/?id=maxLevelconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [page-copy-button](/?id=page-copy-buttonconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [searchbox](/?id=searchboxconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [sidebar](/?id=sidebarconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [sidebarPosition](/?id=sidebarPositionconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [spotlight](/?id=spotlightconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [toc](/?id=tocconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [toc-headings](/?id=toc-headingsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [toc-title](/?id=toc-titleconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [zoom-images](/?id=zoom-imagesconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)

##### browser-tab-title<button type="button" class="copy-link" aria-label="Copy browser-tab-title parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&browser-tab-title=Published_by_Docsify-This').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom title on Browser tab for your web pages with the optional **browser-tab-title** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&browser-tab-title=Resources. Please note to use titles with spaces they must be [encoded](https://meyerweb.com/eric/tools/dencoder/), so "My Page" would be "My%20Page". Underscores may also be used to represent spaces.

On sites with a custom Sidebar (the **loadSidebar** parameter), each page's heading is added before this title, such as "Week 1 | CPT-363", so every page has its own Browser tab title. On a site of several courses (or guides), each in a folder whose navbar starts with its name as a site title (`:class=site-title`), pages show their course instead, such as "Module 2 | CPT363-1".

##### close-sidebar<button type="button" class="copy-link" aria-label="Copy close-sidebar parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&close-sidebar=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set the Docsify sidebar to start closed and auto-close after navigation with the optional **close-sidebar** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true&close-sidebar=true

##### core-theme-styles<button type="button" class="copy-link" aria-label="Copy core-theme-styles parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&core-theme-styles=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Apply the Docsify v5 core theme styles instead of using Docsify-This styles with the optional **core-theme-styles** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md&core-theme-styles=true. Default page elements, such as Blockquotes, will be displayed without any Docsify-This styles. All additional Docsify-This Markdown CSS classes remain available for use, including styling blockquotes with the `announcement` CSS class within HTML Blockquotes.

##### edit-link<button type="button" class="copy-link" aria-label="Copy edit-link parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&edit-link=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display a "Edit this Page" link (default location is bottom of page) with the optional **edit-link** parameter. On a site of several pages from GitHub or Codeberg, a link to a page file follows the page being shown. For example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main&edit-link=https://github.com/hibbitts-design/docsify-open-course-starter-kit/blob/main/README.md

On a site of several pages on Codeberg, for example:  
https://docsify-this.net?basePath=https://codeberg.org/api/v1/repos/paulhibbitts/docsify-this-share-move-reuse-site/raw&homepage=home.md&name=Share%2C%20Move%2C%20Reuse&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&pagination=true&searchbox=true&edit-link=https://codeberg.org/paulhibbitts/docsify-this-share-move-reuse-site/src/branch/main/home.md&edit-link-text=View%20on%20Codeberg&edit-link-emoji=:page_facing_up:

##### edit-link-text<button type="button" class="copy-link" aria-label="Copy edit-link-text parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&edit-link-text=Edit_this_Page').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Change the default text for a "Edit this Page" link with the optional **edit-link-text** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main&edit-link=https://github.com/hibbitts-design/docsify-open-course-starter-kit/blob/main/README.md&edit-link-text=View%20as%20Markdown. Please note to use text with spaces they must be [encoded](https://meyerweb.com/eric/tools/dencoder/), so "View as Markdown" would be "View%20as%20Markdown". Underscores may also be used to represent spaces.

##### edit-link-top<button type="button" class="copy-link" aria-label="Copy edit-link-top parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&edit-link-top=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Change the location of the "Edit this Page" link from the bottom of pages to be the top of pages with the optional **edit-link-top** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main&toc=true&edit-link=https://github.com/hibbitts-design/docsify-open-course-starter-kit/blob/main/README.md&edit-link-top=true

##### font-family<button type="button" class="copy-link" aria-label="Copy font-family parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&font-family=Source_Sans_3,Helvetica_Neue,sans-serif').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom font for your web pages with the optional **font-family** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&font-family=Helvetica,Arial,sans-serif. This parameter can be particularly valuable when trying to better match the visual appearance of embedded content with your destination platform. The default Docsify-This theme font is _Source Sans 3_, and the default font for the Docsify v5 core theme is _System-UI_. Please note to use fonts with spaces in their names they must be [encoded](https://meyerweb.com/eric/tools/dencoder/), so "Courier New" would be "Courier%20New". Underscores may also be used to represent spaces.

##### font-size<button type="button" class="copy-link" aria-label="Copy font-size parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&font-size=18px').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom font size for your web pages with the optional **font-size** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&font-size=16px. This parameter can be particularly valuable when trying to better match the visual appearance of embedded content with your destination platform.

##### header-weight<button type="button" class="copy-link" aria-label="Copy header-weight parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&header-weight=400').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom header font weight (default is 600 - semi-bold) for your web pages with the optional **header-weight** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&header-weight=400

##### hide-credits<button type="button" class="copy-link" aria-label="Copy hide-credits parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&hide-credits=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Hide the credits usually shown at the bottom of every displayed Docsify-This page with the optional **hide-credits** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&hide-credits=true

##### hypothesis<button type="button" class="copy-link" aria-label="Copy hypothesis parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&hypothesis=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable page annotation with [Hypothes.is](https://hypothes.is) with the optional **hypothesis** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&hypothesis=true

##### image-captions<button type="button" class="copy-link" aria-label="Copy image-captions parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&image-captions=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Turn alt text into image captions (using the semantic HTML `<figure>` and `<figcaption>` structure) with the optional **image-captions** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&image-captions=true

##### line-height<button type="button" class="copy-link" aria-label="Copy line-height parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&line-height=1.4').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom line height for your web pages with the optional **line-height** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&line-height=1.5

##### link-color<button type="button" class="copy-link" aria-label="Copy link-color parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&link-color=0374B5').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom color for all links, defined using the standard hexadecimal format _without the '#' symbol_ with the optional **link-color** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&link-color=CC0000

##### maxLevel<button type="button" class="copy-link" aria-label="Copy maxLevel parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&maxLevel=2').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set the maximum header level of the Docsify sidebar with the optional **maxLevel** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&sidebar=true&maxLevel=3

##### page-copy-button<button type="button" class="copy-link" aria-label="Copy back-link parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&page-copy-button=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Include a copy page menu, with the choices to directly copy or view page source Markdown, at the top right of your web pages with the optional page-copy-button parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&page-copy-button=true. To not include the choice for LLM discussion, use `page-copy-button=nollm`.

##### searchbox<button type="button" class="copy-link" aria-label="Copy searchbox parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&searchbox=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable the Docsify Search plugin (which currently includes matches for text and markup) on multiple page sites including a Sidebar with the optional **searchbox** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&searchbox=true

##### sidebar<button type="button" class="copy-link" aria-label="Copy sidebar parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&sidebar=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display a Docsify sidebar with the optional **sidebar** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main&sidebar=true

##### sidebarPosition<button type="button" class="copy-link" aria-label="Copy sidebarPosition parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&sidebarPosition=right').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Position the Docsify Sidebar on the right side of the page (default is left) with the optional **sidebarPosition** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main&sidebar=true&sidebarPosition=right

##### spotlight<button type="button" class="copy-link" aria-label="Copy spotlight parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&spotlight=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable Section Spotlight Mode to visually focus on the section currently in view, dimming all other sections, with the optional **spotlight** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&spotlight=true

##### toc<button type="button" class="copy-link" aria-label="Copy toc parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&toc=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display a page table of contents with the optional **toc** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&toc=true

##### toc-headings<button type="button" class="copy-link" aria-label="Copy toc-headings parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&toc-headings=h2').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set the page heading levels (i.e. h1, h2, etc.) to be included in the Page Table of Contents with the optional **toc-headings** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&toc=true&toc-headings=h1,h2,h3

##### toc-title<button type="button" class="copy-link" aria-label="Copy toc-title parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&toc-title=On%20This%20Page').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom title for the Page Table of Contents with the optional **toc-title** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&toc=true&toc-title=On%20This%20Page. Please note to use titles with spaces they must be [encoded](https://meyerweb.com/eric/tools/dencoder/), so "On This Page" would be "On%20This%20Page".

##### zoom-images<button type="button" class="copy-link" aria-label="Copy zoom-images parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&zoom-images=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable image zoom (tapping on page images to enlarge them) with the optional **zoom-images** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-markdown-content-demo/main&zoom-images=true. To exclude images, use `![](image.png ":no-zoom")`.

#### Page Appearance URL Parameters (Supplemental)

The following additional URL parameters are available for use in Docsify-This URLs, and are included in the [Advanced Web Page Builder](https://docsify-this.net?advanced=true) unless otherwise indicated.

**Supplemental URL Parameters (included in the Advanced Web Page Builder)**

- [back-link](/?id=back-linkconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [collapseSidebarGroups](/?id=collapseSidebarGroupsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [collapsibleSidebarGroups](/?id=collapsibleSidebarGroupsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [coverpage](/?id=coverpageconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [coverpage-color](/?id=coverpage-colorconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [coverpage-color-dark-mode](/?id=coverpage-color-dark-modeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [dark-mode](/?id=dark-modeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [edit-link-emoji](/?id=edit-link-emojiconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [image-captions-font-style](/?id=image-captions-font-styleconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [image-captions-image-align](/?id=image-captions-image-alignconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [image-captions-text-align](/?id=image-captions-text-alignconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [keep-my-place](/?id=keep-my-placeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [link-color-dark-mode](/?id=link-color-dark-modeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [link-color-hover](/?id=link-color-hoverconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [link-color-hover-dark-mode](/?id=link-color-hover-dark-modeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [link-text-decoration](/?id=link-text-decorationconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [link-text-decoration-hover](/?id=link-text-decoration-hoverconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [loadCSS](/?id=loadCSSconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [loadFavicon](/?id=loadFaviconconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [loadFooter](/?id=loadFooterconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [loadNavbar](/?id=loadNavbarconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [loadSidebar](/?id=loadSidebarconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [logo](/?id=logoconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [max-width](/?id=max-widthconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [mergeNavbar](/?id=mergeNavbarconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [name](/?id=nameconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [page-title](/?id=page-titleconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [pagination](/?id=paginationconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [search.resultSource](/?id=searchresultsourceconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [spotlight-headings](/?id=spotlight-headingsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [spotlight-toggle](/?id=spotlight-toggleconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [sticky-pagination](/?id=sticky-paginationconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [subMaxLevel](/?id=subMaxLevelconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [svg-icons](/?id=svg-iconsconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [theme-color](/?id=theme-colorconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [theme-color-dark-mode](/?id=theme-color-dark-modeconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [theme-classes](/?id=theme-classesconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)
- [toc-narrow](/?id=toc-narrowconst-bthisconst-origbtextcontentbtextcontentcopiedsettimeoutbtextcontentorig1500copy)

##### back-link<button type="button" class="copy-link" aria-label="Copy back-link parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&back-link=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Add a custom back link to other sites at the top of your web pages with the optional back-link parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&back-link=https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-course/main+homepage=home.md+sidebar=true. Please note that since & is used to separate URL parameters, any & characters within the back-link URL must be replaced with + characters.

##### collapseSidebarGroups<button type="button" class="copy-link" aria-label="Copy collapseSidebarGroups parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&collapseSidebarGroups=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Initially collapse all top-level Sidebar groups (Docsify custom Sidebar required) with the optional **collapseSidebarGroups** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&collapseSidebarGroups=true The **collapsibleSidebarGroups** parameter must also be included. Visitors can still expand and collapse each group, and their choices are remembered while moving between pages.

##### collapsibleSidebarGroups<button type="button" class="copy-link" aria-label="Copy collapsibleSidebarGroups parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&collapsibleSidebarGroups=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable visitors to expand and collapse top-level Sidebar groups (Docsify custom Sidebar required) by selecting a group title (or using the Enter and Space keys) with the optional **collapsibleSidebarGroups** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true Groups are displayed expanded by default. To have them initially collapsed, also include the **collapseSidebarGroups** parameter.

##### coverpage<button type="button" class="copy-link" aria-label="Copy coverpage parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&coverpage=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display a [Docsify custom coverpage](https://docsify.js.org/#/configuration?id=coverpage) with the optional **coverpage** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&coverpage=_coverpage.md

##### coverpage-color<button type="button" class="copy-link" aria-label="Copy coverpage-color parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&coverpage-color=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom color for the coverpage with the optional **coverpage-color** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&coverpage=_coverpage.md&coverpage-color=FF9E9E

##### coverpage-color-dark-mode<button type="button" class="copy-link" aria-label="Copy coverpage-color-dark-mode parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&coverpage-color-dark-mode=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom color for the coverpage in dark mode with the optional **coverpage-color-dark-mode** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&dark-mode=auto&link-color=CC0000&link-color-dark-mode=FF9E9E&coverpage=_coverpage.md&coverpage-color=FF9E9E&coverpage-color-dark-mode=4d0000

##### dark-mode<button type="button" class="copy-link" aria-label="Copy dark-mode parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&dark-mode=auto').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable dark theme or automatically switch light/dark theme based on system OS-level preference with the optional **dark-mode** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&dark-mode=auto

##### edit-link-emoji<button type="button" class="copy-link" aria-label="Copy edit-link-emoji parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&edit-link-emoji').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Change the default [emoji](https://preview.docsifyjs.org/#/emoji) for a "Edit this Page" link with the optional **edit-link-emoji** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/blob/main&edit-link-text=View%20on%20GitHub&sidebar=true&loadSidebar=_sidebar.md&searchbox=true&name=Open%20Publishing%20Space&edit-link-emoji=:file_folder: with a folder icon and link to a GitHub repository and https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&edit-link=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/refs/heads/main/home.md&edit-link-text=View%20as%20Markdown&edit-link-top=true&edit-link-emoji=page_facing_up: with a page icon and link to the raw Markdown

##### image-captions-font-style<button type="button" class="copy-link" aria-label="Copy image-captions-font-style parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&image-captions-font-style=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set the font style of image captions with the optional **image-captions-font-style** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&image-captions=true&image-captions-font-style=normal

##### image-captions-image-align<button type="button" class="copy-link" aria-label="Copy image-captions-image-align parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&image-captions-image-align=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Align image caption images with the optional **image-captions-image-align** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&image-captions=true&image-captions-text-align=right&image-captions-image-align=right

##### image-captions-text-align<button type="button" class="copy-link" aria-label="Copy image-captions-text-align parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&image-captions-text-align=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Align image caption text with the optional **image-captions-text-align** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&image-captions=true&image-captions-image-align=center&image-captions-text-align=center

##### lazy-load-images<button type="button" class="copy-link" aria-label="Copy lazy-load-images parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&lazy-load-images=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Enable the lazy loading of images by Browsers with the optional **lazy-load-images** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&lazy-load-images=true. Please note that enabling lazy loading of images may affect page scroll accuracy, for example by the Docsify Sidebar etc.

##### keep-my-place<button type="button" class="copy-link" aria-label="Copy keep-my-place parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&keep-my-place=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Show a "Continue reading" link on the home page, to the Sidebar page last read, with the optional **keep-my-place** parameter (Docsify custom Sidebar required). On a site with a folder per course or guide, each one remembers its own place. The place is kept only in the reader's own browser.

The link goes right above a guide's section cards (`card-list-sections` or `card-list-rows`) or a course's This Week box (`announcement`). Without either, it goes below the guide's cover (`guide-cover`), then below the page's heading, or else at the top of the page. Change its label with the **keepMyPlace.label** parameter, such as `keepMyPlace.label=Continue%20where%20you%20left%20off` for courses. Read a page or two, then go back to the home page to see it, for example with the:

To show it on another page instead, use **keepMyPlace.page**, and to remember only some pages, **keepMyPlace.remember** with how their names start. A course's Modules page can have a link to the last module opened with `&keep-my-place=true&keepMyPlace.label=Last%20viewed&keepMyPlace.page=modules&keepMyPlace.remember=module-`.

**Guide Site Template** (a Continue reading link above the guide's section cards)  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&keep-my-place=true

**Multiple Guides Site Template** (one for each guide, on its home page)  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true&keep-my-place=true

**Courses Site Template** (one for each course, on its home page)  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-courses-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Course%20Space%20Courses&hide-credits=true&pagination=true&searchbox=true&keep-my-place=true&keepMyPlace.label=Continue%20where%20you%20left%20off

##### link-color-dark-mode<button type="button" class="copy-link" aria-label="Copy link-color-dark-mode parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&link-color-dark-mode=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom color for all links in dark mode, defined using the standard hexadecimal format _without the '#' symbol_ with the optional **link-color-dark-mode** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&link-color=CC0000&dark-mode=auto&link-color-dark-mode=FF9E9E

##### link-color-hover<button type="button" class="copy-link" aria-label="Copy link-color-hover parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&link-color-hover=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom hover color for all links, defined using the standard hexadecimal format _without the '#' symbol_ with the optional **link-color** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&link-color=CC0000

##### link-color-hover-dark-mode<button type="button" class="copy-link" aria-label="Copy link-color-hover-dark-mode parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&link-color-hover-dark-mode=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom hover color for all links in dark mode, defined using the standard hexadecimal format _without the '#' symbol_ with the optional **link-color-hover-dark-mode** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&link-color=CC0000&dark-mode=auto&link-color-hover-dark-mode=FF9E9E

##### link-text-decoration<button type="button" class="copy-link" aria-label="Copy link-text-decoration parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&link-text-decoration=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom text decoration for all links, with the optional **link-text-decoration** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&link-text-decoration=none

##### link-text-decoration-hover<button type="button" class="copy-link" aria-label="Copy link-text-decoration-hover parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&link-text-decoration-hover=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom hover text decoration for all links, with the optional **link-text-decoration-hover** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&link-text-decoration-hover=underline

##### loadCSS<button type="button" class="copy-link" aria-label="Copy loadCSS parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&loadCSS=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Style a whole site with your own CSS file, in the same place as its Markdown files, passed with the optional **loadCSS** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&loadCSS=custom.css&link-color=8a3b12&theme-color=8a3b12

It works with every page option, including `standalone` and `embedded`. A short `custom.css` could be:

```css
.markdown-section h1, .markdown-section h2 { font-family: Georgia, serif; }
.markdown-section img { border-radius: 8px; }
```

Relative addresses in the CSS, such as `url(fonts/my-font.woff2)`, are found next to the CSS file. For link and theme colours, use the **link-color** and **theme-color** parameters, which also cover dark mode.

##### loadFavicon<button type="button" class="copy-link" aria-label="Copy loadFavicon parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&loadFavicon=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

You can set a custom Favicon from the image file passed from the optional **loadFavicon** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-markdown-content-demo/main&loadFavicon=open-access.png

##### loadFooter<button type="button" class="copy-link" aria-label="Copy loadFooter parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&loadFooter=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Load a Docsify footer from the Markdown file in the current directory passed with the optional **loadFooter** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&loadFooter=_footer.md

##### loadNavbar<button type="button" class="copy-link" aria-label="Copy loadNavbar parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&loadNavbar=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Load a [Docsify custom navbar](https://docsify.js.org/#/custom-navbar?id=custom-navbar) from the Markdown file passed with the optional **loadNavbar** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&loadNavbar=_navbar.md

##### loadSidebar<button type="button" class="copy-link" aria-label="Copy loadSidebar parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&loadSidebar=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Load a [Docsify custom sidebar](https://docsify.js.org/#/more-pages?id=sidebar) from the Markdown file passed with the optional **loadSidebar** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md

##### logo<button type="button" class="copy-link" aria-label="Copy logo parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&logo=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display a logo image for the website in a Docsify custom Sidebar (i.e. file 'logo.png) with the optional **logo** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&name=CPT-363&logo=/images/logo.png The full folder path and filename must be provided. A website name must also be provided, and will be used as the alt text for the logo.

##### max-width<button type="button" class="copy-link" aria-label="Copy max-width parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&max-width=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom max width for content of your web pages with the optional **max-width** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&core-theme-styles=true&max-width=100. If no unit is included the default unit is percentage (%). You can also specify other units like max-width=910px. When set to 100 (full width), the top and side padding of the content area is automatically removed for a flush, edge-to-edge layout.

##### mergeNavbar<button type="button" class="copy-link" aria-label="Copy mergeNavbar parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&mergeNavbar=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Merge the Navbar items to the top of the sidebar on smaller screens with the optional **mergeNavbar** Docsify parameter, for example:
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&mergeNavbar=true&name=CPT-363

##### name<button type="button" class="copy-link" aria-label="Copy name parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&name=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display the name for the website in a Docsify custom Sidebar (i.e. file '\_sidebar.md) with the optional **name** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&searchbox=true&name=CPT-363. When this parameter is provided it will be automatically used as the Browser tab title as well (after each page's heading, such as "Week 1 | CPT-363"), unless a **browser-tab-title** is set. Please note to use names with spaces they must be [encoded](https://meyerweb.com/eric/tools/dencoder/), so "My Site" would be "My%20Site". Underscores may also be used to represent spaces.

##### name-link<button type="button" class="copy-link" aria-label="Copy name-link parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&name-link=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Link the website name to one page, such as one guide's home page on a site with several guides, with the optional **name-link** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-share-move-reuse-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&name=Share%2C%20Move%2C%20Reuse&name-link=open-publishing-space/README#/open-publishing-space/README. The name in the Sidebar and a Navbar site title (`:class=site-title`) then go to that page, and a page's first-line back link to it (such as "← Guide") isn't shown – with no All Guides link in that guide's Navbar, the guide can be shared on its own. Give a page, such as `open-publishing-space/README`, not just a folder name.

##### page-title<button type="button" class="copy-link" aria-label="Copy page-title parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&page-title=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Add a custom page title at the top of your web pages with the optional **page-title** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/grav-skeleton-course-hub/refs/heads/master/pages/07.resources&homepage=page.md&page-title=Resources. Please note to use titles with spaces they must be [encoded](https://meyerweb.com/eric/tools/dencoder/), so "My Page" would be "My%20Page". Underscores may also be used to represent spaces.

##### pagination<button type="button" class="copy-link" aria-label="Copy pagination parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&pagination=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Display Pagination buttons in page content area (Docsify custom Sidebar required) with the optional **pagination** parameter – the ← → keys also go to the previous and next page – for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&searchbox=true&pagination=true

##### search.resultSource<button type="button" class="copy-link" aria-label="Copy search.resultSource parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&search.resultSource=page').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Show page context (page title or full breadcrumb path) below each search result – helpful on multi-page sites with similarly named sections – with the optional **search.resultSource** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&searchbox=true&search.resultSource=page. Defaults to `breadcrumb` when a custom Sidebar (`loadSidebar`) is loaded, otherwise `none`; override with `page` or `none`.

##### spotlight-headings<button type="button" class="copy-link" aria-label="Copy spotlight-headings parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&spotlight-headings=h2,h3').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set which heading levels are used to define sections in Spotlight Mode with the optional **spotlight-headings** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&spotlight=true&spotlight-headings=h2,h3. The default value is `h2,h3`.

##### spotlight-toggle<button type="button" class="copy-link" aria-label="Copy spotlight-toggle parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&spotlight-toggle=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Hide the Spotlight toggle button and keep Spotlight Mode always on with the optional **spotlight-toggle** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&spotlight=true&spotlight-toggle=false. When set to `false` the toggle button is hidden and Spotlight Mode can only be disabled via URL parameter.

##### sticky-pagination<button type="button" class="copy-link" aria-label="Copy sticky-pagination parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&sticky-pagination=false').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

With **pagination**, the Pagination buttons are shown in a bar fixed to the bottom of the screen on phones, as on guide pages in Grav Open Publishing Space. To keep them at the end of the page instead, use the optional **sticky-pagination** parameter set to **false**. The bar is not shown on a guide's home page (with section cards), on phones turned sideways, while the Sidebar is open, or when a page is embedded – for example (open it on a phone):  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true

##### subMaxLevel<button type="button" class="copy-link" aria-label="Copy subMaxLevel parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&subMaxLevel=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set the maximum automatic table of contents header levels in Docsify custom Sidebar (i.e. file '\_sidebar.md) with the optional **subMaxLevel** Docsify parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&subMaxLevel=1

##### svg-icons<button type="button" class="copy-link" aria-label="Copy svg-icons parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&svg-icons=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Use the SVG version of Font Awesome icons instead of Web Fonts with the optional **svg-icons** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=schedule.md&svg-icons=true

##### theme-color<button type="button" class="copy-link" aria-label="Copy theme-color parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&theme-color=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom theme color, defined using the standard hexadecimal format _without the '#' symbol_ with the optional **theme-color** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&core-theme-styles=true&theme-color=CC0000. This parameter can be particularly valuable when using the core Docsify v5 theme via `core-theme-styles` and wanting to retain the default link style.  

##### theme-color-dark-mode<button type="button" class="copy-link" aria-label="Copy theme-color-dark-mode parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&theme-color-dark-mode=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Set a custom theme color in dark mode, defined using the standard hexadecimal format _without the '#' symbol_ with the optional **theme-color-dark-mode** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-open-course-starter-kit/main/docs&homepage=resources.md&core-theme-styles=true&theme-color=CC0000&dark-mode=auto&theme-color-dark-mode=FF9E9E.  This parameter can be particularly valuable when using the core Docsify v5 theme via `core-theme-styles` and wanting to retain the default link style.  

##### theme-classes<button type="button" class="copy-link" aria-label="Copy theme-classes parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&theme-classes=').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Add one or more Docsify v5 [core theme classes](https://preview.docsifyjs.org/#/themes?id=classes) with the optional **theme-classes** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&hide-credits=true&browser-tab-title=CPT-363&theme-classes=sidebar-chevron-left,sidebar-group-box,sidebar-toggle-hamburger

##### toc-narrow<button type="button" class="copy-link" aria-label="Copy toc-narrow parameter" onclick="event.stopPropagation(); event.preventDefault(); navigator.clipboard.writeText('&toc-narrow=true').then(()=>{const b=this;const orig=b.textContent;b.textContent='copied!';setTimeout(()=>b.textContent=orig,1500)})">copy</button>

Use a less wide Page Table of Contents with the optional **toc-narrow** parameter (not included in the Advanced Web Page Builder), for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=introduction.md&toc-narrow=true. This parameter can be particularly valuable when embedding content where a smaller screen area is likely.

---

#### Loading Web Page Builder Configurations

To pre-load the Docsify-This Web Page Builder with specific options, use the `url-field` parameter along with your desired configuration parameters. This allows you to share a pre-configured builder that others can use by simply clicking "Publish as a Web Page".

Basic format:
```html
https://docsify-this.net?url-field=https://github.com/username/repo/blob/main/filename.md&sidebar=true&searchbox=true
```

You can load specific configurations in the Docsify-This Web Page Builder by also using URL parameters. This ability can be helpful in a range of situations, including producing multiple web pages/sites with consistent styling and facilitating support and collaboration among Docsify-This users.

- [Preset Load and Go Styling Configurations](/?id=preset-load-and-go-styling-configurations)
- [Custom Web Page Builder Configurations](/?id=custom-web-page-builder-configurations)

##### Preset Load and Go Styling Configurations

Use these preset Web Page Builder configurations that automatically apply optimal styling for specific contexts. Just paste your Markdown file URL and go - you can even bookmark these for instant reuse.  

**Presentations**  
*Open Sans 36px, semi-bold headers, dark mode, and hidden credits*

- Basic Presentation: [present.docsify-this.net](http://present.docsify-this.net) → *80% width*
- Presentation with Docsify Sidebar for Navigation (auto-closes): [present-nav.docsify-this.net](http://present-nav.docsify-this.net) → *55ch width, navigation up to H3*

**Presentations with Spotlight** 
*Open Sans 22px, semi-bold headers, spotlight, and hidden credits*

- Basic: [spotlight.docsify-this.net](http://spotlight.docsify-this.net)
- Presentation with Docsify Sidebar for Navigation (auto-closes): [spotlight-nav.docsify-this.net](http://spotlight-nav.docsify-this.net) → navigation up to H3*

**Learning Management Systems**  
*Visually styled for seamless embedding with full-width layout, platform-matched fonts and colors, hidden credits, and links with underline on hover*

- Brightspace: [brightspace.docsify-this.net](http://brightspace.docsify-this.net) → *Lato Extended 19px, #006fbf links (hover: #050077)*
- Canvas: [canvas.docsify-this.net](http://canvas.docsify-this.net) → *Lato Extended 16px, #0374B5 links*
- Moodle: [moodle.docsify-this.net](http://moodle.docsify-this.net) → *System-UI 15px, #0f6cbf links (hover: #0C5699)*
- Sakai: [sakai.docsify-this.net](http://sakai.docsify-this.net) → *Open Sans 14px, #0b1660 links (hover: #091242)*

> [!TIP]
> After loading any of these configs, you can further modify the generated URL by manually editing URL parameters like `&font-size=32px` or `&link-color=CC0000`. Bookmark your customized URL to create your own personal Load and Go configuration. For example, to make Basic Presentation use 32px fonts instead of 36px, just change `&font-size=36px` to `&font-size=32px` in the URL, reload the Docsify-This page and tap **Publish as a Web Page** button to view the final results.

##### Custom Web Page Builder Configurations

Along with the standard Docsify-This URL parameters, the Web Page Builder also offers the following specific parameters for creating custom configurations:

##### url-field

To pre-fill the Web Page Builder with a specific URL, use the `url-field` parameter, for example:

```html
https://docsify-this.net?url-field=https://codeberg.org/paulhibbitts/docsify-this-one-page-course/src/branch/main/home.md
```

To clear the default Markdown file URL field, use the value of `empty`.

```html
https://docsify-this.net?url-field=empty
```

**Note:** The `url-field` parameter is used only for pre-populating the Web Page Builder form. Once you click "Publish as a Web Page", the resulting URL will use `basePath` and `homepage` parameters for the rendered page.

?> You can even just type **docsify-this.net?** in front of an online Markdown file URL that you are viewing (such as files hosted on GitHub, Codeberg, or raw source files) to instantly set up the Docsify-This Web Page Builder with that file. Once the Web Page Builder loads, press the Return key – no need to leave the keyboard – to see Docsify-This display the Markdown file as a web page! For example, `https://docsify-this.net?https://github.com/hibbitts-design/docsify-this-one-page-course/blob/main/home.md`.

##### edit-link-checkbox
```html
https://docsify-this.net?url-field=https://codeberg.org/paulhibbitts/docsify-this-one-page-course/src/branch/main/home.md&edit-link-checkbox=true
```

##### edit-link-type
Choose a link to the whole repository (`repo`) instead of each page's own file (`page`, the default):
```html
https://docsify-this.net?url-field=https://codeberg.org/paulhibbitts/docsify-this-one-page-course/src/branch/main/home.md&edit-link-checkbox=true&edit-link-type=repo
```

##### show-page-options
```html
https://docsify-this.net?show-page-options=true
```

##### advanced
```html
https://docsify-this.net?advanced=true
```

For example, the following URL will display the Advanced Web Page Builder, with the Markdown file URL set to `https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main/home.md`, the site name 'CPT-363' along with a Docsify custom Sidebar and Navbar to be included: https://docsify-this.net?url-field=https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main/home.md&sidebar=true&loadSidebar=true&loadNavbar=true&name=CPT-363

The quickest way to create such a shareable URL is to use the Docsify-This Web Page Builder to generate a Docsify-This web page URL, and then replace the URL parameter `basepath` with `url-field` using the full path of the source Markdown file URL. For example, the URL https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true&maxLevel=3 would be changed to https://docsify-this.net?url-field=https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md&homepage=home.md&sidebar=true&maxLevel=3.

---

#### Using the Share-This.net and Publish-This.net Aliases

The Share-This.net and Publish-This.net aliases provide alternative ways to access Docsify-This functionality without Docsify-This branding. All Docsify-This features and URL parameters work identically with either alias. Simply replace `docsify-this.net` with `share-this.net` or `publish-this.net` in any Docsify-This URL. Note that once loaded, pages will display `docsify-this.net` in the browser URL bar.

**Examples:**
- Share-This alias: https://share-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true
- Publish-This alias: https://publish-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true

---

#### Adding a Badge to Your README

Give people a cleaner, more readable view of your README with a "View as web page" badge:

[![View as web page](images/view-as-web-page.svg)](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/jupyter/notebook/HEAD&homepage=README.md ":target=_blank")

_Choose the badge to see an example, the Jupyter Notebook README._

Copy this line into the README of a public GitHub repository, with your user name for `YOUR-NAME` and the repository's name for `YOUR-REPO`:

```markdown
[![View as web page](https://docsify-this.net/images/view-as-web-page.svg)](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/YOUR-NAME/YOUR-REPO/HEAD&homepage=README.md)
```

For a Codeberg repository, use this line instead:

```markdown
[![View as web page](https://docsify-this.net/images/view-as-web-page.svg)](https://docsify-this.net/?basePath=https://codeberg.org/api/v1/repos/YOUR-NAME/YOUR-REPO/raw&homepage=README.md)
```

To change how the page looks, add [page appearance URL parameters](#page-appearance-url-parameters-basic) to the end of the link, such as `&sidebar=true&searchbox=true`.

---

#### Embedding Docsify-This Pages into Other Platforms

A [fully responsive Docsify-This page can be embedded into an iFrame](https://demo.hibbittsdesign.org/embedded-docsify-this-iframe/).

_In general, paste the below HTML into your HTML editor and then replace the default `basepath` and `homepage` value with your own. For WordPress users: Add the code below to a Custom HTML block._

For basic embedding with a fixed height to seamlessly integrate with other destination page content:

```html
<div style="width: 100%; margin: 0; padding: 0; overflow: hidden;">
  <iframe src="https://docsify-this.net/?basePath=https://raw.githubusercontent.com/paulhibbitts/github-demo-markdown-file/main&homepage=README.md&max-width=100&hide-credits=true" 
    style="width: 100%; height: 2700px; border: none; display: block;"
    scrolling="no"
    frameborder="0">
  </iframe>
</div>
```

Once you are viewing the embedded page, you can refine the left/right margins of the content by adjusting the `max-width` parameter (default unit is %), as shown in the example Docsify-This URL above.

_Adjust the `height` value (2700px) to match your content length. Test on different devices to ensure all content is visible._

To avoid having to determine and set an appropriate height for the iframe, a scrollbar can be included:

```html
<div style="width: 100%; height: 80vh; margin: 0; padding: 0; overflow: hidden; border: 1px solid #e5e7eb; border-radius: 8px;">
    <iframe src="https://docsify-this.net/?basePath=https://raw.githubusercontent.com/paulhibbitts/github-demo-markdown-file/main&homepage=README.md&hide-credits=true" 
      style="width: 100%; height: 100%; border: none; display: block;"
      frameborder="0">
    </iframe>
</div>
```

##### Canvas LMS

[Embed content in Canvas](https://www.howtocanvas.com/create-amazing-pages-in-canvas/embedding-content)  
iFrame code example, including URL parameters to seamlessly match Docsify-This content to Canvas:

```html
<p>
  <iframe style="overflow: hidden; border: 0px #ffffff none; background: #ffffff;"
    src="https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/cmpt-363-222-pages/main&homepage=home.md&font-family=Lato%20Extended,Lato,Helvetica%20Neue,Helvetica,Arial,sans-serif&font-size=16px&hide-credits=true"
      width="800px"
      height="1400px"
      allowfullscreen="allowfullscreen">
  </iframe>
</p>
```

_If a scrollbar is present and not desired, you may want to re-edit your iFrame code and adjust the `height` value._

[How do I add an external URL as a module item?](https://community.canvaslms.com/t5/Instructor-Guide/How-do-I-add-an-external-URL-as-a-module-item/ta-p/967)  
Module external link example, with Page Table of Contents:

```html
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/cmpt-363/main/docs/222&homepage=week-02.md&toc-narrow=true&font-family=Lato%20Extended,Lato,Helvetica%20Neue,Helvetica,Arial,sans-serif&font-size=16px&hide-credits=true
```

[Creating a custom link in your course navigation using the Redirect Tool](https://help.canvas.yale.edu/m/55452/l/914676-creating-a-custom-link-in-your-course-navigation-using-the-redirect-tool)  
Redirect URL field example:

```html
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/cmpt-363-222-pages/main&homepage=resources.md&edit-link=https://github.com/paulhibbitts/cmpt-363-222-pages/blob/main/resources.md&font-family=Lato%20Extended,Lato,Helvetica%20Neue,Helvetica,Arial,sans-serif&font-size=16px&hide-credits=true
```

##### Moodle LMS

[iFrame (for embedding content within pages)](https://docs.moodle.org/401/en/Iframe)

[External tool (for adding a link to course navigation or elements)](https://docs.moodle.org/401/en/External_tool)

---

#### Ready-to-Use Docsify-This Markdown Templates

While all you need to get going with Docsify-This is a basic Markdown file, below are some templates you can use that show what is possible with Markdown, images, URL parameters, and even a few HTML snippets!

> **Rather have a guide, course, documentation or workshop site set up for you?** Instead of using a ready-made template below, the [Docsify Site Starter](https://docsify-site-starter.hibbittsdesign.org/?site=docsify-this) sets one up from a few answers, with a live preview, and publishes it to GitHub or Codeberg with its Docsify-This link.

To use these templates you would generally do the following (template specific instructions are included with each template):

1.  Sign in to [GitHub](https://github.com), or create an account if you don’t already have one.

2.  Tap **Use this template** in the chosen template repository (upper-right green button) and then choose **Create a new repository**

3.  Choose the name for your new repository to contain the files and then tap **Create repository** to copy the template files to your own GitHub account

4.  View an included Markdown file, for example **home.md**, and copy its URL.

5.  Go to https://docsify-this.net and paste the copied URL into the **Markdown File URL** field

6.  Select the page options you want (e.g. Docsify Sidebar) and tap the **Publish as a Web Page** button to view your Markdown file as a web page for sharing or embedding

To edit a file in GitHub, tap the **Pencil** icon (Edit file) in the upper-right when viewing the file, make your changes, and then tap the **Commit changes...** button to save those changes.

##### Available Docsify-This Markdown Templates

**Single pages**

- [One Page Article Template](#docsify-this-one-page-article-template)
- [One Page Course Template](#docsify-this-one-page-course-template)
- [Workshop Page Template](#docsify-this-workshop-page-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>
- [LMS Content Pages Template](#docsify-this-lms-content-pages-template)

**Guides, textbooks and documentation**

- [Guide Site Template](#docsify-this-guide-site-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>
- [Guide Site with Image Cards Template](#docsify-this-guide-site-image-cards-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>
- [Multiple Page Open Publishing Site Template](#docsify-this-multiple-page-open-publishing-site-template)
- [Multiple Guides Site Template](#docsify-this-multiple-guides-site-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>
- [Project Documentation Site Template](#docsify-this-project-documentation-site-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>

**Courses and workshops**

- [Multiple Page Course Site Template](#docsify-this-multiple-page-course-site-template)
- [Courses Site Template](#docsify-this-courses-site-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>
- [Workshop Site Template](#docsify-this-workshop-site-template) <span class="badge" style="--badge-bg-color: #15803d; --badge-text-color: #fff;">NEW</span>

**General sites**

- [Multiple Page Basic Site Template](#docsify-this-multiple-page-basic-site-template)
- [Multiple Page Blog Style Site Template](#docsify-this-multiple-page-blog-style-site-template)

<div class="row" id="docsify-this-one-page-article-template">

<div class="docsifythiscolumn35" >

[![One Page Article Template](images/docsify-this-one-page-article.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-one-page-article">One Page Article Template</a></h4>

One Page Article [home.md](https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md) file displayed by Docsify-This as a:

- [Web Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md "Docsify-This One Page Article Template - Web Page")
- [Web Page with Table of Contents including h2 and h3 Headers and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&toc=true&toc-headings=h2,h3&edit-link=https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md "Docsify-This One Page Article Template - Web Page with Table of Contents")
- [Web Page with Docsify Sidebar with maxLevel of 3 (H3) and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true&maxLevel=3&edit-link=https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md "Docsify-This One Page Article Template - Web Page with Docsify Sidebar")
- [Web Page with Docsify Sidebar with maxLevel of 3 (H3) and a 'View as Markdown' link at top of page with custom emoji](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true&maxLevel=3&edit-link=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/refs/heads/main/home.md&edit-link-text=View%20as%20Markdown&edit-link-emoji=:page_facing_up:&edit-link-top=true "Docsify-This One Page Article Template - Web Page with Docsify Sidebar")

</div>

</div>

<div class="row" id="docsify-this-one-page-course-template">

<div class="docsifythiscolumn35" >

[![One Page Course Template](images/docsify-this-one-page-course.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-course/main&homepage=home.md)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-one-page-course">One Page Course Template</a></h4>

One Page Course [home.md](https://github.com/hibbitts-design/docsify-this-one-page-course/blob/main/home.md) file displayed by Docsify-This as a:

- [Web Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-course/main&homepage=home.md "Docsify-This One Page Course Template - Web Page")
- [Web Page with Table of Contents and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-course/main&homepage=home.md&toc=true&edit-link=https://github.com/hibbitts-design/docsify-this-one-page-course/blob/main/home.md "Docsify-This One Page Course Template - Web Page with Table of Contents")
- [Web Page with Docsify Sidebar and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-course/main&homepage=home.md&sidebar=true&edit-link=https://github.com/hibbitts-design/docsify-this-one-page-course/blob/main/home.md "Docsify-This One Page Course Template - Web Page with Docsify Sidebar")

</div>

</div>

<div class="row" id="docsify-this-workshop-page-template">

<div class="docsifythiscolumn35" >

[![Workshop Page](images/docsify-this-workshop-page.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-page/main&homepage=home.md&sidebar=true&maxLevel=2&searchbox=true&font-family=Open%20Sans,sans-serif&header-weight=600&dark-mode=auto&code-copy=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-workshop-page">Workshop Page Template</a></h4>

Workshop Page [home.md](https://github.com/hibbitts-design/docsify-this-workshop-page/blob/main/home.md) file, a workshop, talk or webinar on a single page which can also be shown side by side with the tool you're discussing, including a session outline and two activities with 'Show answer' folds, displayed by Docsify-This as a:

- [Web Page with Docsify Sidebar and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-page/main&homepage=home.md&sidebar=true&maxLevel=2&searchbox=true&font-family=Open%20Sans,sans-serif&header-weight=600&dark-mode=auto&code-copy=true "Docsify-This Workshop Page - Web Page with Docsify Sidebar and Search")
- [Web Page with Table of Contents](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-page/main&homepage=home.md&toc=true&toc-headings=h2&font-family=Open%20Sans,sans-serif&header-weight=600&dark-mode=auto&code-copy=true "Docsify-This Workshop Page - Web Page with Table of Contents")
- [Web Page with Docsify Sidebar, Search and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-page/main&homepage=home.md&sidebar=true&maxLevel=2&searchbox=true&font-family=Open%20Sans,sans-serif&header-weight=600&dark-mode=auto&code-copy=true&edit-link=https://github.com/hibbitts-design/docsify-this-workshop-page/blob/main/home.md "Docsify-This Workshop Page - Web Page with Docsify Sidebar, Search and an 'Edit this Page' link")
- [Web Page in larger text without a sidebar, for a shared screen or side by side view](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-page/main&homepage=home.md&font-family=Open%20Sans,sans-serif&font-size=20px&header-weight=600&dark-mode=auto&code-copy=true "Docsify-This Workshop Page - Web Page in larger text without a sidebar, for a shared screen or side by side view")

</div>

</div>

<div class="row" id="docsify-this-lms-content-pages-template">

<div class="docsifythiscolumn35" >

[![LMS Content Pages Template](images/docsify-this-lms-content-pages.jpg ":class=docsify-this-screenshot")](https://sfu.instructure.com/courses/2602)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-lms-content-pages">LMS Content Pages Template</a></h4>

Example pages, including the use of the `font-family`, `font-size` and `hide-credits` URL parameters for seamless content embedding within the Canvas LMS, as displayed by Docsify-This:

- [Embeddable Home Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=home.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable Home Page") ([home.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/home.md))
- [Embeddable Weekly Module Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=module-01.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable Weekly Module Page") ([module-01.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/module-01.md))
- [Embeddable Schedule Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=schedule.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable Schedule Page") ([schedule.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/schedule.md))
- [Embeddable Topics Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=topics.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable Topics Page") ([topics.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/topics.md))
- [Embeddable Resources Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=resources.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable Resource Page") ([resources.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/resources.md))
- [Embeddable Guide Page - using accordion format](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=ux-techniques-guide.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable UX Techniques Guide Page (using Accordion format)") ([ux-techniques-guide.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/ux-techniques-guide.md))
- [Embeddable Contact Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-lms-content-pages/main&homepage=contact.md&font-family=Lato%20Extended,%20Lato,Helvetica%20Neue,%20Helvetica,%20Arial,%20sans-serif&font-size=16px&hide-credits=true "Embeddable Contact Page") ([contact.md](https://github.com/hibbitts-design/docsify-this-lms-content-pages/blob/main/contact.md))

View an example Canvas LMS site using Docsify-This content at https://sfu.instructure.com/courses/2602.

</div>

</div>

<div class="row" id="docsify-this-guide-site-template">

<div class="docsifythiscolumn35" >

[![Guide Site](images/docsify-this-guide-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-guide-site">Guide Site Template</a></h4>

Guide Site [home.md](https://github.com/hibbitts-design/docsify-this-guide-site/blob/main/home.md) file, including the use of the `card-list-rows` card list (text-only section cards), and a Docsify custom [Sidebar](https://github.com/hibbitts-design/docsify-this-guide-site/blob/main/_sidebar.md) with collapsible sidebar groups, displayed by Docsify-This as:

- [Website with a Docsify Sidebar, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&searchbox=true "Docsify-This Guide Site - Website with a Docsify Sidebar, Search and website name")
- [Website with a Docsify Sidebar, Pagination buttons, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true "Docsify-This Guide Site - Website with Pagination buttons, Search and website name")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a Continue reading link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&keep-my-place=true "Docsify-This Guide Site - Website with Pagination buttons, Search, website name and a Continue reading link")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a Page Table of Contents](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&subMaxLevel=0&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&toc=true&toc-headings=h2,h3#/getting-started-with-open-authoring/maintaining-an-open-reader "Docsify-This Guide Site - Website with Pagination buttons, Search, website name and a Page Table of Contents")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and initially collapsed Sidebar groups](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&collapseSidebarGroups=true "Docsify-This Guide Site - Website with a Docsify Sidebar, Pagination buttons, Search, website name and initially collapsed Sidebar groups")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a 'Source Markdown Files' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&edit-link=https://github.com/hibbitts-design/docsify-this-guide-site&edit-link-text=Source%20Markdown%20Files&edit-link-emoji=:file_folder: "Docsify-This Guide Site - Website with Pagination buttons, Search, website name and 'Source Markdown Files' link")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a 'View on GitHub' link for each page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&edit-link=https://github.com/hibbitts-design/docsify-this-guide-site/blob/main/home.md&edit-link-text=View%20on%20GitHub&edit-link-emoji=:page_facing_up: "Docsify-This Guide Site - Website with Pagination buttons, Search, website name and a 'View on GitHub' link for each page")

</div>

</div>

<div class="row" id="docsify-this-guide-site-image-cards-template">

<div class="docsifythiscolumn35" >

[![Guide Site with Image Cards](images/docsify-this-guide-site-image-cards.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-guide-site-image-cards">Guide Site with Image Cards Template</a></h4>

Guide Site with Image Cards [home.md](https://github.com/hibbitts-design/docsify-this-guide-site-image-cards/blob/main/home.md) file, including the use of the `card-list-sections` card list (a picture on each section card), and a Docsify custom [Sidebar](https://github.com/hibbitts-design/docsify-this-guide-site-image-cards/blob/main/_sidebar.md) with collapsible sidebar groups, displayed by Docsify-This as:

- [Website with a Docsify Sidebar, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&searchbox=true "Docsify-This Guide Site with Image Cards - Website with a Docsify Sidebar, Search and website name")
- [Website with a Docsify Sidebar, Pagination buttons, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true "Docsify-This Guide Site with Image Cards - Website with Pagination buttons, Search and website name")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a Continue reading link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&keep-my-place=true "Docsify-This Guide Site with Image Cards - Website with Pagination buttons, Search, website name and a Continue reading link")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and initially collapsed Sidebar groups](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&collapseSidebarGroups=true "Docsify-This Guide Site with Image Cards - Website with a Docsify Sidebar, Pagination buttons, Search, website name and initially collapsed Sidebar groups")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a 'Source Markdown Files' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&edit-link=https://github.com/hibbitts-design/docsify-this-guide-site-image-cards&edit-link-text=Source%20Markdown%20Files&edit-link-emoji=:file_folder: "Docsify-This Guide Site with Image Cards - Website with Pagination buttons, Search, website name and 'Source Markdown Files' link")
- [Website with a Docsify Sidebar, Pagination buttons, Search, website name and a 'View on GitHub' link for each page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-guide-site-image-cards/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&collapsibleSidebarGroups=true&name=Open%20Education%20Essentials&dark-mode=auto&pagination=true&searchbox=true&edit-link=https://github.com/hibbitts-design/docsify-this-guide-site-image-cards/blob/main/home.md&edit-link-text=View%20on%20GitHub&edit-link-emoji=:page_facing_up: "Docsify-This Guide Site with Image Cards - Website with Pagination buttons, Search, website name and a 'View on GitHub' link for each page")

</div>

</div>

<div class="row" id="docsify-this-multiple-page-open-publishing-site-template">

<div class="docsifythiscolumn35" >

[![Multiple Page Open Publishing Site](images/docsify-this-multiple-page-open-publishing-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&hide-credits=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site">Multiple Page Open Publishing Site Template</a></h4>

Multiple Page Open Publishing Site [home.md](https://github.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/blob/main/home.md) file, including the use of a Docsify custom [Sidebar](https://github.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/blob/main/_sidebar.md) file, displayed by Docsify-This as:

- [Website with Docsify Sidebar](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar")
- [Website with Docsify Sidebar showing only H1 headers](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&subMaxLevel=1&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar only showing level 1 headers")
- [Website with Docsify Sidebar and Page Table of Contents](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&subMaxLevel=0&toc=true&toc-headings=h2,h3&hide-credits=true#/introduction "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar and Page Table of Contents")
- [Website with Docsify Sidebar and Navbar](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar and Navbar")
- [Website with Docsify Sidebar and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&searchbox=true&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar and Search")
- [Website with Docsify Sidebar, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&searchbox=true&name=Open%20Publishing%20Space&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar and Search")
- [Website with Docsify Sidebar, Pagination buttons, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&pagination=true&searchbox=true&name=Open%20Publishing%20Space&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar, Pagination buttons, Search and website name")
- [Website with Docsify Sidebar, Search, 'Propose an Edit to this Site' link and a website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/blob/main&edit-link-text=Propose%20an%20Edit%20to%20this%20Site&sidebar=true&loadSidebar=_sidebar.md&searchbox=true&name=Open%20Publishing%20Space&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar, 'Propose an Edit to this Site' link and a website name")
- [Website with Docsify Sidebar, Search, 'Propose an Edit to this Site' link, website name and a Coverpage](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-open-publishing-site/blob/main&edit-link-text=Propose%20an%20Edit%20to%20this%20Site&sidebar=true&loadSidebar=_sidebar.md&searchbox=true&coverpage=_coverpage.md&name=Open%20Publishing%20Space&hide-credits=true "Docsify-This Multiple Page Open Publishing Site - Website with Docsify Sidebar, 'Propose an Edit to this Site' link , website name and a Coverpage")

</div>

</div>

<div class="row" id="docsify-this-multiple-guides-site-template">

<div class="docsifythiscolumn35" >

[![Multiple Guides Site](images/docsify-this-multiple-guides-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-multiple-guides-site">Multiple Guides Site Template</a></h4>

Multiple Guides Site [home.md](https://github.com/hibbitts-design/docsify-this-multiple-guides-site/blob/main/home.md) file, including the use of the `card-list` and `card-list-sections` card lists, and a Docsify custom Sidebar and Navbar for each guide (such as the [Sample Guide Sidebar](https://github.com/hibbitts-design/docsify-this-multiple-guides-site/blob/main/sample-guide/_sidebar.md)) with collapsible sidebar groups, displayed by Docsify-This as:

- [Website with a Docsify Sidebar and Navbar for each guide, and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&searchbox=true "Docsify-This Multiple Guides Site - Website with a Docsify Sidebar and Navbar for each guide, and Search")
- [Website with a Docsify Sidebar and Navbar for each guide, Pagination buttons and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true "Docsify-This Multiple Guides Site - Website with Pagination buttons and Search")
- [Website with a Docsify Sidebar and Navbar for each guide, Pagination buttons, Search and a Continue reading link for each guide](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true&keep-my-place=true "Docsify-This Multiple Guides Site - Website with Pagination buttons, Search and a Continue reading link for each guide")
- [Website with a Docsify Sidebar and Navbar for each guide, Pagination buttons, Search and initially collapsed Sidebar groups](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true&collapseSidebarGroups=true "Docsify-This Multiple Guides Site - Website with a Docsify Sidebar and Navbar for each guide, Pagination buttons, Search and initially collapsed Sidebar groups")
- [Website with a Docsify Sidebar and Navbar for each guide, Pagination buttons, Search, website name and a 'Source Markdown Files' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true&name=Open%20Publishing%20Space%20Guides&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-guides-site&edit-link-text=Source%20Markdown%20Files&edit-link-emoji=:file_folder: "Docsify-This Multiple Guides Site - Website with Pagination buttons, Search, website name and 'Source Markdown Files' link")
- [Website with a Docsify Sidebar and Navbar for each guide, Pagination buttons, Search, website name and a 'View on GitHub' link for each page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-guides-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&collapsibleSidebarGroups=true&dark-mode=auto&pagination=true&searchbox=true&name=Open%20Publishing%20Space%20Guides&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-guides-site/blob/main/home.md&edit-link-text=View%20on%20GitHub&edit-link-emoji=:page_facing_up: "Docsify-This Multiple Guides Site - Website with Pagination buttons, Search, website name and a 'View on GitHub' link for each page")

</div>

</div>

<div class="row" id="docsify-this-project-documentation-site-template">

<div class="docsifythiscolumn35" >

[![Project Documentation Site](images/docsify-this-project-docs-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-project-docs-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&pagination=true&sticky-pagination=false&searchbox=true&dark-mode=auto&name=Docsify%20Site%20Starter%20Docs&hide-credits=true&edit-link=https://github.com/hibbitts-design/docsify-this-project-docs-site/blob/main/home.md)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-project-docs-site">Project Documentation Site Template</a></h4>

Project Documentation Site [home.md](https://github.com/hibbitts-design/docsify-this-project-docs-site/blob/main/home.md) file, in the style of [docsify.js.org](https://docsify.js.org), including a Docsify [Cover Page](https://github.com/hibbitts-design/docsify-this-project-docs-site/blob/main/_coverpage.md) with a logo, key features and buttons, cards on the home page, groups of pages in folders and a Docsify custom [Sidebar](https://github.com/hibbitts-design/docsify-this-project-docs-site/blob/main/_sidebar.md), displayed by Docsify-This as:

- [Website with a Docsify Sidebar, website name and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-project-docs-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&pagination=true&sticky-pagination=false&searchbox=true&dark-mode=auto&name=Docsify%20Site%20Starter%20Docs&hide-credits=true "Docsify-This Project Documentation Site - Website with a Docsify Sidebar, website name and Search")
- [Website with a Docsify Cover Page and Sidebar, website name and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-project-docs-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&coverpage=_coverpage.md&pagination=true&sticky-pagination=false&searchbox=true&dark-mode=auto&name=Docsify%20Site%20Starter%20Docs&hide-credits=true "Docsify-This Project Documentation Site - Website with a Docsify Cover Page and Sidebar, website name and Search")
- [Website with a Docsify Cover Page and Sidebar, website name, Search and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-project-docs-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&coverpage=_coverpage.md&pagination=true&sticky-pagination=false&searchbox=true&dark-mode=auto&name=Docsify%20Site%20Starter%20Docs&hide-credits=true&edit-link=https://github.com/hibbitts-design/docsify-this-project-docs-site/blob/main/home.md "Docsify-This Project Documentation Site - Website with a Docsify Cover Page and Sidebar, website name, Search and an 'Edit this Page' link")

The same documentation is also available as a [Docsify Open Publishing Starter Kit variation](https://github.com/hibbitts-design/demo-docsify-open-publishing-starter-kit-docs), for a site of your own on GitHub Pages.

</div>

</div>

<div class="row" id="docsify-this-multiple-page-course-site-template">

<div class="docsifythiscolumn35" >

[![Multiple Page Course Site Template](images/docsify-this-multiple-page-course-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&hide-credits=true&browser-tab-title=CPT-363)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-multiple-page-course-site">Multiple Page Course Site Template</a></h4>

Multiple Page Course Site [home.md](https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main/home.md) file, including the use of a Docsify custom [Sidebar](https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main/_sidebar.md) file and Docsify custom [Navbar](https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main/_navbar.md) file merged into the Sidebar on smaller screens, displayed by Docsify-This as:

- [Website](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&hide-credits=true&browser-tab-title=CPT-363 "Docsify-This Multiple Page Course Site - Website")
- [Website with custom Favicon](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&loadFavicon=favicon.png&hide-credits=true&browser-tab-title=CPT-363 "Docsify-This Multiple Page Course Site - Website")
- [Website with logo](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&loadFavicon=favicon.png&hide-credits=true&browser-tab-title=CPT-363&logo=images/logo.png "Docsify-This Multiple Page Course Site - Website with logo")
- [Website with Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&loadFavicon=favicon.png&hide-credits=true&browser-tab-title=CPT-363&logo=images/logo.png&searchbox=true "Docsify-This Multiple Page Course Site - Website with Search")
- [Website with Pagination buttons](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&hide-credits=true&browser-tab-title=CPT-363&pagination=true "Docsify-This Multiple Page Course Site - Website with Pagination buttons")
- [Website with Pagination buttons and a Continue reading link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&hide-credits=true&browser-tab-title=CPT-363&pagination=true&keep-my-place=true "Docsify-This Multiple Page Course Site - Website with Pagination buttons and a Continue reading link")
- [Website with a 'Propose an Edit to this Site' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main&edit-link-text=Propose%20an%20Edit%20to%20this%20Site&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&hide-credits=true&browser-tab-title=CPT-363 "Docsify-This Multiple Page Course Site - Website with a 'Propose an Edit to this Site' link")
- [Website with Footer and a 'Propose an Edit to this Site' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-course-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-course-site/blob/main&edit-link-text=Propose%20an%20Edit%20to%20this%20Site&sidebar=true&loadSidebar=_sidebar.md&name=CPT-363&loadNavbar=_navbar.md&mergeNavbar=true&hide-credits=true&loadFooter=_footer.md&browser-tab-title=CPT-363 "Docsify-This Multiple Page Course Site - Website with Footer and a 'Propose an Edit to this Site' link")

</div>

</div>

<div class="row" id="docsify-this-courses-site-template">

<div class="docsifythiscolumn35" >

[![Courses Site](images/docsify-this-multiple-courses-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-courses-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Course%20Space%20Courses&hide-credits=true&pagination=true&searchbox=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-courses-site">Courses Site Template</a></h4>

Courses Site [home.md](https://github.com/hibbitts-design/docsify-this-courses-site/blob/main/home.md) file, including the use of the `card-list-courses` card list for a Courses page, and a Docsify custom Sidebar and Navbar for each course (such as the [CPT363-1 Sidebar](https://github.com/hibbitts-design/docsify-this-courses-site/blob/main/cpt363-basic/_sidebar.md)), displayed by Docsify-This as:

- [Website with a Docsify Sidebar and Navbar for each course, website name and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-courses-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Course%20Space%20Courses&hide-credits=true&searchbox=true "Docsify-This Courses Site - Website with a Docsify Sidebar and Navbar for each course, and Search")
- [Website with a Docsify Sidebar and Navbar for each course, Pagination buttons, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-courses-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Course%20Space%20Courses&hide-credits=true&pagination=true&searchbox=true "Docsify-This Courses Site - Website with Pagination buttons and Search")
- [Website with a Docsify Sidebar and Navbar for each course, Pagination buttons, Search, website name and a Continue where you left off link for each course](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-courses-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Course%20Space%20Courses&hide-credits=true&pagination=true&searchbox=true&keep-my-place=true&keepMyPlace.label=Continue%20where%20you%20left%20off "Docsify-This Courses Site - Website with Pagination buttons, Search, website name and a Continue where you left off link for each course")
- [Website with a Docsify Sidebar and Navbar for each course, Pagination buttons, Search, website name and a 'Source Markdown Files' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-courses-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Course%20Space%20Courses&hide-credits=true&pagination=true&searchbox=true&edit-link=https://github.com/hibbitts-design/docsify-this-courses-site&edit-link-text=Source%20Markdown%20Files&edit-link-emoji=:file_folder: "Docsify-This Courses Site - Website with Pagination buttons, Search, website name and 'Source Markdown Files' link")

The same courses are also available as the [Docsify Open Courses Starter Kit](https://github.com/hibbitts-design/docsify-open-courses-starter-kit), for a site of your own on GitHub Pages.

</div>

</div>

<div class="row" id="docsify-this-workshop-site-template">

<div class="docsifythiscolumn35" >

[![Workshop Site](images/docsify-this-workshop-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Publishing%20in%20an%20Afternoon&hide-credits=true&searchbox=true)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-workshop-site">Workshop Site Template</a></h4>

Workshop Site [home.md](https://github.com/hibbitts-design/docsify-this-workshop-site/blob/main/home.md) file, including a 'You'll Leave With' checklist on the workshop's home page, Learning Objectives in `[!TIP]` callouts and a 'Present this session' link on each session page, and a Docsify custom [Sidebar](https://github.com/hibbitts-design/docsify-this-workshop-site/blob/main/_sidebar.md) and [Navbar](https://github.com/hibbitts-design/docsify-this-workshop-site/blob/main/_navbar.md), displayed by Docsify-This as:

- [Website with a Docsify Sidebar and Navbar, website name and Search](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Publishing%20in%20an%20Afternoon&hide-credits=true&searchbox=true "Docsify-This Workshop Site - Website with a Docsify Sidebar and Navbar, website name and Search")
- [Website with a Docsify Sidebar and Navbar, Pagination buttons, Search and website name](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Publishing%20in%20an%20Afternoon&hide-credits=true&pagination=true&searchbox=true "Docsify-This Workshop Site - Website with a Docsify Sidebar and Navbar, Pagination buttons, Search and website name")
- [Website with a Docsify Sidebar and Navbar, Pagination buttons, Search, website name and a 'Source Markdown Files' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&dark-mode=auto&name=Open%20Publishing%20in%20an%20Afternoon&hide-credits=true&pagination=true&searchbox=true&edit-link=https://github.com/hibbitts-design/docsify-this-workshop-site&edit-link-text=Source%20Markdown%20Files "Docsify-This Workshop Site - Website with a Docsify Sidebar and Navbar, Pagination buttons, Search, website name and a 'Source Markdown Files' link")
- [Session page presented on a projector or shared screen, in large type and dark mode, with the arrow keys moving between pages](https://docsify-this.net/?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-workshop-site/main&homepage=session-01.md&sidebar=true&loadSidebar=_sidebar.md&close-sidebar=true&pagination=true&font-family=Open%20Sans,sans-serif&font-size=36px&header-weight=600&max-width=80&dark-mode=on&hide-credits=true "Docsify-This Workshop Site - Session page presented on a projector or shared screen")

The same workshop is also available as a [Docsify Open Course Starter Kit variation](https://github.com/hibbitts-design/demo-docsify-open-course-starter-kit-workshop), for a site of your own on GitHub Pages.

</div>

</div>

<div class="row" id="docsify-this-multiple-page-basic-site-template">

<div class="docsifythiscolumn35" >

[![Multiple Page Basic Site](images/docsify-this-multiple-page-basic-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site">Multiple Page Basic Site Template</a></h4>

Multiple Page Basic Site [home.md](https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site/blob/main/home.md) file and a range of page content examples, including the use of the Markdown CSS class `header-image-full-width`, displayed by Docsify-This as:

- [Website](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md "Docsify-This Multiple Page Basic Site - Website")
- [Website using the Merriweather font](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&font-family=Merriweather,Georgia,serif "Docsify-This Multiple Page Basic Site - Website using the Merriweather font")
- [Website using the Merriweather font and red links](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&font-family=Merriweather,Georgia,serif&link-color=CC0000 "Docsify-This Multiple Page Basic Site - Website using the Merriweather font and red links")
- [Website and 'Edit this Page' links](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site/blob/main/home.md "Docsify-This Multiple Page Basic Site - Website with 'Edit this Page' link")
- [Website and 'Edit this Page' links using the Merriweather font](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site/blob/main/home.md&font-family=Merriweather,Georgia,serif "Docsify-This Multiple Page Basic Site - Website with 'Edit this Page' link using the Merriweather font")
- [Website with Footer and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&loadFooter=_footer&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site/blob/main/home.md "Docsify-This Multiple Page Basic Site - Website with Footer and an 'Edit this Page' link")
- [Website with Footer and custom 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&loadFooter=_footer&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site/blob/main/home.md&edit-link-text=Suggest%20an%20Edit "Docsify-This Multiple Page Basic Site - Website with Footer and custom 'Edit this Page' link")
- [Website with 'GitHub Repository' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-basic-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-basic-site&edit-link-text=GitHub%20Repository "Docsify-This Multiple Page Basic Site - Website with 'GitHub Repository' link")

</div>

</div>

<div class="row" id="docsify-this-multiple-page-blog-style-site-template">

<div class="docsifythiscolumn35" >

[![Multiple Page Blog Style Site](images/docsify-this-multiple-page-blog-style-site.jpg ":class=docsify-this-screenshot")](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/main&homepage=home.md)

</div>

<div class="docsifythiscolumn65" >

<h4><a href="https://github.com/hibbitts-design/docsify-this-multiple-page-blog-style-site">Multiple Page Blog Style Site Template</a></h4>

Multiple Page Blog Style Site [home.md](https://github.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/blob/main/home.md) file, including the use of a responsive card list created with HTML div elements and the Markdown CSS class `header-image-full-width-headings-overlay`, displayed by Docsify-This as:

- [Website](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/main&homepage=home.md "Docsify-This Multiple Page Blog Style Site - Website")
- [Website using the Merriweather font](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/main&homepage=home.md&font-family=Merriweather,Georgia,serif "Docsify-This Multiple Page Blog Style Site - Website using the Merriweather font")
- [Website using the Merriweather font and red links](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/main&homepage=home.md&font-family=Merriweather,Georgia,serif&link-color=CC0000 "Docsify-This Multiple Page Blog Style Site - Website using the Merriweather font and red links")
- [Website and 'Edit this Page' links](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/blob/main/home.md "Docsify-This Multiple Page Blog Style Site - Website with 'Edit this Page' link")
- [Website with 'Source Markdown Files' link and custom emoji](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multiple-page-blog-style-site/main&homepage=home.md&edit-link=https://github.com/hibbitts-design/docsify-this-multiple-page-blog-style-site&edit-link-text=Source%20Markdown%20Files&edit-link-emoji=:file_folder: "Docsify-This Multiple Page Blog Style Site - Website with 'Source Markdown Files' link")
</div>

</div>

---

#### Example Content Workflows

<div class="row">
<div class="column">

![Docsify-This.net open and collaborative workflow using GitHub Markdown files](images/docsify-this-gitHub.jpg ":class=image-border-rounded")  
_Docsify-This.net open and collaborative workflow using GitHub Markdown files._

</div>
<div class="column">

![Docsify-This.net workflow using web server Markdown files](images/docsify-this-webserver.jpg ":class=image-border-rounded")
_Docsify-This.net workflow using web server Markdown files._

</div>
</div>

---

#### Editing Docsify-This Markdown Files on your Desktop

When using Docsify-This to display Markdown files located on Git-based services such as GitHub or Codeberg you can download (clone) files to your desktop for local editing and then upload (push) changes back to the online files.

For example, to edit GitHub Markdown files on your desktop you would do the following:

1. Tap **Code** on your GitHub Markdown files repository (upper-right green button)
2. Choose **Open Desktop** and follow the prompts, installing [GitHub Desktop](https://desktop.github.com/) if not already present
3. You will now be able to edit the Docsify-This Markdown files using the desktop text editor of your choice such as [Microsoft Visual Studio](https://code.visualstudio.com/), [Pulsar](https://pulsar-edit.dev/) (was Atom.io), [Typora](https://typora.io/) etc.
4. Use GitHub Desktop to push any changes to your repository.

[Learn more about getting started with GitHub Desktop](https://docs.github.com/en/desktop/overview/getting-started-with-github-desktop).

---

### 3. Customization and Advanced Usage

- [Supported Markdown CSS Classes](#supported-markdown-css-classes)
- [Custom Markdown CSS Classes](#custom-markdown-css-classes)
- [Looking for Even More Customization and Control?](#looking-for-even-more-customization-and-control)

---

#### Supported Markdown CSS Classes

- [accordion](/?id=accordion)
- [announcement](/?id=announcement)
- [badge](/?id=badge)
- [banner-image](/?id=banner-image)
- [banner-tall-image](/?id=banner-tall-image)
- [button](/?id=button)
- [button-rounded](/?id=button-rounded)
- [button-secondary](/?id=button-secondary)
- [button-secondary-rounded](/?id=button-secondary-rounded)
- [card](/?id=card)
- [card-list](/?id=card-list)
- [card-list-guides/card-list-courses/card-list-sections](/?id=card-list-guidescard-list-coursescard-list-sections)
- [card-list-rows](/?id=card-list-rows)
- [card-images-side](/?id=card-images-side)
- [card-lines-2/card-lines-3](/?id=card-lines-2card-lines-3)
- [card-titles-plain](/?id=card-titles-plain)
- [card-icons-above](/?id=card-icons-above)
- [card-rounded](/?id=card-rounded)
- [embedly-card](/?id=embedly-card)
- [header-image-fade](/?id=header-image-fade)
- [header-image-full-width](/?id=header-image-full-width)
- [header-tall-image-full-width](/?id=header-tall-image-full-width)
- [header-image-full-width-headings-overlay](/?id=header-image-full-width-headings-overlay)
- [header-tall-image-full-width-headings-overlay](/?id=header-tall-image-full-width-headings-overlay)
- [image-75/image-50/image-25](/?id=image-75image-50image-25)
- [image-75-border/image-50-border/image-25-border](/?id=image-75-borderimage-50-borderimage-25-border)
- [image-border](/?id=image-border)
- [image-border-rounded](/?id=image-border-rounded)
- [navpill](/?id=navpill)
- [responsive](/?id=responsive)
- [row/column](/?id=rowcolumn)
- [video-container-4by3](/?id=video-container-4by3)
- [video-container-16by9](/?id=video-container-16by9)

The following CSS classes are available when authoring your own Markdown content.

##### accordion

<div class="accordion">

<details>
  <summary>Example Accordion Topic One</summary>
  
  Topic one details here.
  
</details>

<details>
  <summary>Example Accordion Topic Two</summary>
  
  Topic two details here.
  
</details>

</div>

```html
<div class="accordion">
  <details>
    <summary>Topic One</summary>

    Topic one details here.
  </details>

  <details>
    <summary>Topic Two</summary>

    Topic two details here.
  </details>
</div>
```

##### announcement

When the Docsify v5 theme is enabled, to style Blockquotes similarly to the default Docsify-This style.  

<blockquote class="announcement">
  <h2>What’s Happening This Week</h2>
  <h3>How to explore the problem space?</h3>
  <h4>Important Reminders</h4>
  <ul>
    <li><a href="#">Journey Map</a> assignment <span class='badge'> Tue Jun 12th 11:59pm PDT</span></li>
    <li><a href="#">Course Reflection Log</a> assignment <span class='badge'> Fri Aug 3rd 11:59pm PDT</span></li>
  </ul>

  <h4>Required Reading</h4>
  <ul>
    <li>
      <a href="https://www.smashingmagazine.com/2014/10/the-skeptics-guide-to-low-fidelity-prototyping/">
        The Skeptic’s Guide To Low-Fidelity Prototyping
      </a>
    </li>
  </ul>

  <p>
    <a href="https://canvas.sfu.ca/courses/3703/quizzes/10787" class="button primary">
      Required Reading Quiz due Jun 4th
    </a>
  </p>
</blockquote>

```html
<blockquote class="announcement">
  <h2>What’s Happening This Week</h2>
  <h3>How to explore the problem space?</h3>
  <h4>Important Reminders</h4>
  <ul>
    <li><a href="#">Journey Map</a> assignment <span class='badge'> Tue Jun 12th 11:59pm PDT</span></li>
    <li><a href="#">Course Reflection Log</a> assignment <span class='badge'> Fri Aug 3rd 11:59pm PDT</span></li>
  </ul>

  <h4>Required Reading</h4>
  <ul>
    <li>
      <a href="https://www.smashingmagazine.com/2014/10/the-skeptics-guide-to-low-fidelity-prototyping/">
        The Skeptic’s Guide To Low-Fidelity Prototyping
      </a>
    </li>
  </ul>

  <p>
    <a href="https://canvas.sfu.ca/courses/3703/quizzes/10787" class="button primary">
      Required Reading Quiz due Jun 4th
    </a>
  </p>
</blockquote>
```

##### badge

<span class='badge'> Example Badge</span>

```html
<span class="badge"> Tue Jun 12th 11:59pm PDT</span>
```

<span class='badge' style='--badge-bg-color: #0164db; --badge-text-color: #fff;'> Example Badge with Custom Background Color and White Text</span>

```html
<span class="badge" style="--badge-bg-color: #0164db; --badge-text-color: #fff;">
  Tue Jun 12th 11:59pm PDT</span>
```

<span class='badge' style='--badge-bg-color: #e7c500; --badge-text-color: #000;'> Example Badge with Custom Background and Text Color</span>

```html
<span
  class="badge"
  style="--badge-bg-color: #e7c500; --badge-text-color: #000;">
  Tue Jun 12th 11:59pm PDT</span>
```

<span class='badge'> [Example Badge with Link](https://www.timeanddate.com/worldclock/fixedtime.html?msg=CMPT-363+Blackboard+Mini-lectures+and+Activities&iso=20220516T1430&p1=256&ah=1&am=50)</span>

```html
<span class="badge">
  [Tue May 16 2:30pm
  PT](https://www.timeanddate.com/worldclock/fixedtime.html?msg=CMPT-363+Blackboard+Mini-lectures+and+Activities&iso=20220516T1430&p1=256&ah=1&am=50)</span>
```

##### banner-image

Cropped to height of 250px on large screens, 125px on small screens.

```markdown
![UX - User Experience](images/12650723674_d5c85af332_k.jpg ":class=banner-image")
```

##### banner-tall-image

Cropped to height of 350px on large screens, 175px on small screens.

```markdown
![UX - User Experience](images/12650723674_d5c85af332_k.jpg ":class=banner-tall-image")
```

##### button

[Example Button](# ":class=button")

```markdown
[Required Reading Quiz due Jun 4th](https://canvas.sfu.ca/courses/3703/quizzes/10787 ":class=button")
```

<a class="button" href="#" target="_blank"><i class="fa fa-download fa-fw"></i>Example Button with Font Awesome Icon</a>

```markdown
[﹕fa fa-download fa-fw﹕Download](https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip ":class=button")
```

```html
<a
  class="button"
  href="https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip"
  target="_blank"
  ><i class="fa fa-download fa-fw"></i>Download</a
>
```

##### button-rounded

[Example Rounded Button](# ":class=button-rounded")

```markdown
[Required Reading Quiz due Jun 4th](https://canvas.sfu.ca/courses/3703/quizzes/10787 ":class=button-rounded")
```

<a class="button-rounded" href="#" target="_blank"><i class="fa fa-download fa-fw"></i>Example Rounded Button with Font Awesome Icon</a>

```markdown
[﹕fa fa-download fa-fw﹕Download](https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip ":class=button-rounded")
```

```html
<a
  class="button-rounded"
  href="https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip"
  target="_blank"
  ><i class="fa fa-download fa-fw"></i>Download</a
>
```

##### button-secondary

[Example Secondary Button](# ":class=button-secondary")

```markdown
[Required Reading Quiz due Jun 4th](https://canvas.sfu.ca/courses/3703/quizzes/10787 ":class=button-secondary")
```

<a class="button-secondary" href="#" target="_blank"><i class="fa fa-download fa-fw"></i>Example Secondary Button with Font Awesome Icon</a>

```markdown
[﹕fa fa-download fa-fw﹕Download](https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip ":class=button-secondary")
```

```html
<a
  class="button-secondary"
  href="https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip"
  target="_blank"
  ><i class="fa fa-download fa-fw"></i>Download</a
>
```

##### button-secondary-rounded

[Example Secondary Rounded Button](# ":class=button-secondary-rounded")

```markdown
[Required Reading Quiz due Jun 4th](https://canvas.sfu.ca/courses/3703/quizzes/10787 ":class=button-secondary-rounded")
```

<a class="button-secondary-rounded" href="#" target="_blank"><i class="fa fa-download fa-fw"></i>Example Secondary Rounded Button with Font Awesome Icon</a>

```markdown
[﹕fa fa-download fa-fw﹕Download](https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip ":class=button-secondary-rounded")
```

```html
<a
  class="button-secondary-rounded"
  href="https://creativecommons.org/wp-content/uploads/2019/02/ccheart_black.svg_.zip"
  target="_blank"
  ><i class="fa fa-download fa-fw"></i>Download</a
>
```

##### card

A card whose title is a link can be clicked anywhere – on its image, title or text – yet is still one link for keyboard and screen reader users, so its image can be a plain image rather than a second link.

Add `<!-- {docsify-ignore} -->` after a card's title to keep it out of the Sidebar's list of page headings.

<div class="card">

  ![Card Image](images/mountain.jpg)
  ## [Card Title](#)
  Card content goes here.

</div>

```html
<div class="card">

  ![Card Image](images/example.jpg)
  ## [Card Title](#)
  Card content goes here.

</div>
```

<div class="card">

  ## [Card Title](#)
  ![Card Image](images/mountain.jpg)
  Card content goes here.

</div>

```html
<div class="card">

  ## [Card Title](#)
  ![Card Image](images/example.jpg)
  Card content goes here.

</div>
```

##### card-list

Cards in a list line up across each row, and a link button in its own paragraph at the end of a card sits at the bottom.

<div class="card-list">
 <div class="card">

 ![Blog Post Image](images/mountain.jpg)

 ## [Blog Post Title Link](#)

 Blog post preview text goes here with more details about the content.  

 Jan 1, 1970. 

 [Read More](# ":class=navpill")

 </div>
 <div class="card">

 ![Blog Post Image](images/mountain.jpg)

 ## [Another Blog Post](#)

 Another blog post preview with different content.  

 Jan 1, 1970. 

 [Read More](# ":class=navpill")
    
 </div>
</div>

```html
<div class="card-list">
 <div class="card">

 ![Blog Post Image](images/example.jpg)

 ## [Blog Post Title Link](#)

 Blog post preview text goes here with more details about the content.  

 Jan 1, 1970. 

 [Read More](# ":class=navpill")

 </div>
 <div class="card">

 ![Blog Post Image](images/example.jpg)

 ## [Another Blog Post](#)

 Another blog post preview with different content.  

 Jan 1, 1970. 

 [Read More](# ":class=navpill")
    
 </div>
</div>
```

##### card-list-guides/card-list-courses/card-list-sections

A card list for guides and courses: `card-list-guides` for a list of guides, `card-list-courses` for a list of courses, and `card-list-sections` for a guide's sections. All three show three cards in a row (two on tablets, one on phones). `card-list-courses` looks the same as `card-list-guides` for now, with its own name so courses and guides can be styled apart later. For just two cards, use `card-list`, which fills the row with two.

<div class="card-list-guides">
 <div class="card">

 ![First Guide](images/mountain.jpg)

 ## [First Guide](#)

 A short guide to getting started.

 </div>
 <div class="card">

 ![Second Guide With a Longer Title](images/mountain.jpg)

 ## [Second Guide With a Longer Title](#)

 Another guide, with its text lined up with the others.

 </div>
 <div class="card">

 ![Third Guide](images/mountain.jpg)

 ## [Third Guide](#)

 One more guide.

 </div>
</div>

```html
<div class="card-list-guides">
 <div class="card">

 ![First Guide](images/example.jpg)

 ## [First Guide](#)

 A short guide to getting started.

 </div>
 <div class="card">

 ![Second Guide With a Longer Title](images/example.jpg)

 ## [Second Guide With a Longer Title](#)

 Another guide, with its text lined up with the others.

 </div>
 <div class="card">

 ![Third Guide](images/example.jpg)

 ## [Third Guide](#)

 One more guide.

 </div>
</div>
```

##### card-list-rows

A card list in rows: one card per row, across the page, for cards without images – such as a guide's sections listed one under the other. The cards look the same as in the other card lists.

<div class="card-list-rows">
 <div class="card">

 ## [First Section](#)

 A short description of this section.

 </div>
 <div class="card">

 ## [Second Section With a Longer Title](#)

 </div>
 <div class="card">

 ## [Third Section](#)

 </div>
</div>

```html
<div class="card-list-rows">
 <div class="card">

 ## [First Section](#)

 A short description of this section.

 </div>
 <div class="card">

 ## [Second Section With a Longer Title](#)

 </div>
 <div class="card">

 ## [Third Section](#)

 </div>
</div>
```

##### card-images-side

Add to `card-list-rows` to put each card's image in a column on the left, with its title and text on the right – as in Grav Open Publishing Space's side card layout. On phones the image goes back on top. Add `card-images-portrait` too to show each image whole (such as a book cover) instead of trimmed.

<div class="card-list-rows card-images-side">
 <div class="card">

 ![](images/mountain.jpg)

 ## [First Section](#)

 A short description of this section.

 </div>
 <div class="card">

 ![](images/mountain.jpg)

 ## [Second Section With a Longer Title](#)

 </div>
</div>

```html
<div class="card-list-rows card-images-side">
 <div class="card">

 ![](images/mountain.jpg)

 ## [First Section](#)

 A short description of this section.

 </div>
 <div class="card">

 ![](images/mountain.jpg)

 ## [Second Section With a Longer Title](#)

 </div>
</div>
```

##### card-lines-2/card-lines-3

Add to any card list to trim each card's text to two or three lines, so the cards stay a similar size. Leave it out to show the full text.

<div class="card-list card-lines-2">
 <div class="card">

 ![First Guide](images/mountain.jpg)

 ## [First Guide](#)

 A short guide to getting started.

 </div>
 <div class="card">

 ![Second Guide](images/mountain.jpg)

 ## [Second Guide](#)

 A longer description that goes on for a while, to show how the text is trimmed to two lines so the cards stay a similar size.

 </div>
</div>

```html
<div class="card-list card-lines-2">
 <div class="card">

 ![First Guide](images/example.jpg)

 ## [First Guide](#)

 A short guide to getting started.

 </div>
 <div class="card">

 ![Second Guide](images/example.jpg)

 ## [Second Guide](#)

 A longer description that goes on for a while, to show how the text is trimmed to two lines so the cards stay a similar size.

 </div>
</div>
```

##### card-titles-plain

Add to any card list to show each title in the text colour, underlined only on hover. The whole card stays one link.

<div class="card-list card-titles-plain">
 <div class="card">

 ## [Getting Started](#)

 Set up your first site in a few minutes.

 </div>
 <div class="card">

 ## [Guides](#)

 Publish your site and update it later.

 </div>
</div>

```html
<div class="card-list card-titles-plain">
 <div class="card">

 ## [Getting Started](#)

 Set up your first site in a few minutes.

 </div>
 <div class="card">

 ## [Guides](#)

 Publish your site and update it later.

 </div>
</div>
```

##### card-icons-above

Add to any card list to put each title's icon on its own line above the title, a little larger. Without it, the icon sits beside the title. Put a Font Awesome icon at the start of the title's link.

<div class="card-list card-icons-above">
 <div class="card">

 ## [:fas fa-rocket: Getting Started](#)

 Set up your first site in a few minutes.

 </div>
 <div class="card">

 ## [:fas fa-book: Guides](#)

 Publish your site and update it later.

 </div>
</div>

```html
<div class="card-list card-icons-above">
 <div class="card">

 ## [<i class="fas fa-rocket"></i> Getting Started](#)

 Set up your first site in a few minutes.

 </div>
 <div class="card">

 ## [<i class="fas fa-book"></i> Guides](#)

 Publish your site and update it later.

 </div>
</div>
```

##### card-rounded

<div class="card-rounded">

  ![Card Image](images/mountain.jpg)

  ## [Card Title](#)

  Card content goes here.

</div>

```html
<div class="card-rounded">

  ![Card Image](images/example.jpg)
  
  ## [Card Title](#)

  Card content goes here.

</div>
```

##### embedly-card

For linked article previews, embedded slides/videos, etc.

```html
<a
  class="embedly-card"
  data-card-controls="0"
  data-card-align="left"
  href="https://blog.prototypr.io/defining-usability-e7bf42e8abd0"
  >Defining usability</a
>
```

##### header-image-fade

Suggested width of 1200px to 2000px.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=header-image-fade")
```

##### header-image-fade-full-width

Suggested width of 1200px to 2000px, and display of Table of Contents or 'Edit this Page' links at top of page are not available.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=header-image-fade-full-width")
```

##### header-image-full-width

Suggested size of 1200px to 2000px width and 400px to 600px height, and display of Table of Contents or 'Edit this Page' links at top of page are not available. H1 and H2 headings immediately following the image receive enhanced typography styling.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=header-image-full-width")
```

##### header-tall-image-full-width

Suggested size of 1200px to 2000px width and 400px to 600px height, and display of Table of Contents or 'Edit this Page' links at top of page are not available. H1 and H2 headings immediately following the image receive enhanced typography styling.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=header-tall-image-full-width")
```

##### header-image-full-width-headings-overlay

Suggested size of 1200px to 2000px width and 400px to 600px height, and display of Table of Contents or 'Edit this Page' links at top of page are not available. H1 and H2 headings immediately following the image are positioned as overlays on the image.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=header-image-full-width-headings-overlay")

# Page Title
```

##### header-tall-image-full-width-headings-overlay

Suggested size of 1200px to 2000px width and 400px to 600px height, and display of Table of Contents or 'Edit this Page' links at top of page are not available. H1 and H2 headings immediately following the image are positioned as overlays on the image.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=header-tall-image-full-width-headings-overlay")

# Page Title
```

##### image-75/image-50/image-25

Scale images to %.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=image-75")
```

##### image-75-border/image-50-border/image-25-border

Scale images with border to %.

```markdown
![Photo of Mountain](images/mountain.jpg ":class=image-75-border")
```

##### image-border

```markdown
![Photo of Mountain](images/mountain.jpg ":class=image-border")
```

##### image-border-rounded

```markdown
![Photo of Mountain](images/mountain.jpg ":class=image-border-rounded")
```

##### navpill

[Example Navpill](# ":class=navpill")

```markdown
[GitHub](https://github.com/hibbitts-design/docsify-this ":class=navpill")
```

<a class="navpill" href="https://github.com" target="_blank"><i class="fab fa-github fa-fw"></i>Example Navpill with Font Awesome Icon</a>

```markdown
[﹕fab fa-github fa-fw﹕GitHub](https://github.com/hibbitts-design/docsify-this ":class=navpill")
```

```html
<a class="navpill" href="https://github.com" target="_blank"
  ><i class="fab fa-github fa-fw"></i>GitHub</a
>
```

##### responsive

Make raw HTML images that include size dimensions responsive.

```html
<img
  src="https://raw.githubusercontent.com/hibbitts-design/publishing-with-docsify-this/main/images/docsify-this-web-page-builder.jpg"
  width="910"
  height="682"
  class="responsive image-border"
  alt="Docsify-This Web Page Builder" />
```

##### row/column

```html
<div class="row">
  <div class="column">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
  <div class="column">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
</div>
```

##### row/column with reversed column order

```html
<div class="row reverse-columns">
  <div class="column">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
  <div class="column">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
</div>
```

##### row/column with right-aligned second column

```html
<div class="row">
  <div class="column">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
  <div class="column-right">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
</div>
```

##### video-container-4by3

```html
<div class="video-container-4by3">
  <div class="video-container-16by9">
    <iframe
      width="560"
      height="315"
      src="https://www.youtube.com/embed/lJIrF4YjHfQ"></iframe>
  </div>
</div>
```

##### video-container-16by9

Automatically added to all iFrames with the source domains 'youtube.com' or 'docs.google.com'.

```html
<div class="video-container-16by9">
  <iframe
    width="560"
    height="315"
    src="https://www.youtube.com/embed/lJIrF4YjHfQ"></iframe>
</div>
```

---

#### Custom Markdown CSS Classes

<style>
.markdown-section .mybutton, .markdown-section .mybutton:hover {
  cursor: pointer;
  color: #CC0000;
  height: auto;
  display: inline-block;
  border: 2px solid #CC0000;
  border-radius: 4rem;
  margin: 2px 0px 2px 0px;
  padding: 8px 18px 8px 18px;
  line-height: 1.2rem;
  background-color: white;
  font-family: -apple-system, "Segoe UI", "Helvetica Neue", sans-serif;
  font-weight: bold;
  text-decoration: none;
}
</style>

In addition to the Markdown CSS classes supported by Docsify-This, you can also leverage the Docsify v5 [theme system](https://preview.docsifyjs.org/#/themes?id=customization) via [CSS variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties), for example in a Markdown file:  

```
<style>
  :root {
    /* Typography */
    --font-family: system-ui,sans-serif;
    --line-height: 1.4;
    --font-size: 20px;
    --font-weight: 400;

    /* Content */
    --content-max-width: 800px;

    /* Headings */
    --heading-color: #0891b2;
    --heading-font-weight: 700;

    /* Theme */
    --theme-color: #9333ea !important;

    /* Links */
    --link-color: var(--theme-color);
    --link-color-hover: var(--theme-color);
    --link-underline-thickness: auto;
    --link-underline-thickness-hover: var(--link-underline-thickness);
    --sidebar-font-size: 18px;
  }
</style>
```

Here is an example Markdown file containing the above styles, as displayed by Docsify-This (notice no URL parameters are required for visual styling): https://docsify-this.net/?basePath=https://raw.githubusercontent.com/paulhibbitts/markdown-file-examples/main&homepage=custom-theme-vars-v5.md&sidebar=true

You can also define your own custom classes within your displayed Markdown files, for example:

[Custom CSS Class Button](# ":class=mybutton")

CSS in Markdown file:

```css
<style>
.markdown-section .mybutton, .markdown-section .mybutton:hover {
  cursor: pointer;
  color: #CC0000;
  height: auto;
  display: inline-block;
  border: 2px solid #CC0000;
  border-radius: 4rem;
  margin: 2px 0px 2px 0px;
  padding: 8px 18px 8px 18px;
  line-height: 1.2rem;
  background-color: white;
  font-family: -apple-system, "Segoe UI", "Helvetica Neue", sans-serif;
  font-weight: bold;
  text-decoration: none;
}
</style>
```

Markdown:

```markdown
[Required Reading Quiz due Jun 4th](https://canvas.sfu.ca/courses/3703/quizzes/10787 ":class=mybutton")
```

---

#### Looking for Even More Customization and Control?

Docsify-This was designed to quickly and easily display one or more remotely hosted Markdown files. For greater customization of file rendering and to ensure consistent availability, even if the public Docsify-This.net instance was no longer available, you can host your own instance of Docsify-This.

##### GitHub Instance

To host your own instance on GitHub Pages, which also supports the option of a custom domain, fork or clone the [Docsify-This](https://github.com/hibbitts-design/docsify-this) repository to your GitHub account. Then, enable GitHub Pages using the `/docs` folder.

##### Codeberg Instance

You can also have an instance of Docsify-This run on [Codeberg](https://codeberg.org/) such as https://docsify-this.codeberg.page by creating a new repository called `pages`, then choosing **paulhibbitts/docsify-this-app** in the **template** dropdown menu, choosing the **Git Content (Default Branch)** option and then tapping the **Create Repository** button.

Alternatively, you can upload the files in the Docsify-This `/docs` folder into a newly created Codeberg repository and then manually enable [Codeberg Pages](https://docs.codeberg.org/codeberg-pages/). An example Docsify-This instance running on Codeberg is available at https://codeberg.org/paulhibbitts/docsify-this-app, which uses a Branch renamed to `pages`.

##### Web Server Instance

If you want to run Docsify-This on your own web server, create a destination folder on it and then copy the files within the Docsify-This folder `/docs` to that folder. You could also use this `docs` folder as a custom domain root.

A more future-friendly setup would be to fork the Docsify-This repository (to support getting upstream updates) and use a GitHub Action such as [FTP-Deploy](https://github.com/SamKirkland/FTP-Deploy-Action) to deploy all changed repository files to a web server.

##### Limiting File Domains

You can limit the domains which remote files can be rendered from by locating the line `var allowedDomains = '';` within the `index.html` file and include your list of allowed domains separated by commas, for example `var allowedDomains = 'codeberg.org,raw.githubusercontent.com,hibbittsdesign.org';`.

##### Advanced Customization

If you want to further customize and control the display of your Markdown content, especially when rendering multiple page sites, you can install your own [Docsify Open Publishing Starter Kit](https://github.com/hibbitts-design/docsify-open-publishing-starter-kit) (that this hosted web app is based on) and store all Markdown files within that site. You can learn more about the capabilities of Docsify itself at [Docsify.js.org](https://docsify.js.org).

Looking for some help with getting a Docsify custom-This instance up and running for your organization? Paul provides a range of professional services related to Docsify-This - [contact him to learn more](https://docsify-this.net/#/?id=contact-and-support).

---

### 4. Reference Materials and Project Resources

- [Markdown Syntax References](/?id=markdown-syntax-references)
- [Font Awesome Icons](/?id=font-awesome-icons)
- [Additional Docsify-This Examples and Templates](/?id=additional-docsify-this-examples-and-templates)
- [Additional Docsify-This Learning Materials](/?id=additional-docsify-this-learning-materials)

---

#### Markdown Syntax References

- [What Is Markdown, and How Do You Use It?](https://www.howtogeek.com/448323/what-is-markdown-and-how-do-you-use-it/)
- [Markdown Cheatsheet](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet)
- [Markdown Guide](https://www.markdownguide.org/)

---

#### Font Awesome Icons

The display of [Font Awesome Free](https://fontawesome.com/icons) icons within Markdown content is supported with the following format:

:`fas fa-home fa-fw`:

The above Markdown is equivalent to the HTML markup `<i class="fas fa-home fa-fw" aria-hidden="true"></i>`.

When using the above shortcode for Font Awesome icons, it is assumed to be for decorative purposes, and so for improved accessibility an `aria-hidden="true"` attribute is automatically added to the icon. For semantic purposes, it is recommended you refer to the [Font Awesome Icons and Accessibility](https://docs.fontawesome.com/web/dig-deeper/accessibility) guidelines.

The following style prefixes are available with Docsify-This:

- fas (i.e. [Solid](https://fontawesome.com/search?o=r&m=free&s=solid))
- fab (i.e. [Brands](https://fontawesome.com/search?o=r&m=free&f=brands))

---

#### Additional Docsify-This Examples and Templates

- [Examples](/?id=examples)
- [Templates](/?id=templates)

##### Examples

**Educational/Academic Content**

_GitHub Training Manual Working Locally with Git_  
[GitHub Training Manual Working Locally with Git Markdown file](https://github.com/githubtraining/training-manual/blob/main/docs/06_working_locally.md), displayed by Docsify-This as a:

- [Web Page](https://docsify-this.net?basePath=https://raw.githubusercontent.com/githubtraining/training-manual/main/docs&homepage=06_working_locally.md "GitHub Training Manual Working Locally with Git - Web Page")
- [Web Page with Table of Contents](https://docsify-this.net?basePath=https://raw.githubusercontent.com/githubtraining/training-manual/main/docs&homepage=06_working_locally.md&toc=true&toc-headings=h2,h3 "GitHub Training Manual Working Locally with Git - Web Page with Table of Contents")
- [Web Page with Docsify Sidebar](https://docsify-this.net?basePath=https://raw.githubusercontent.com/githubtraining/training-manual/main/docs&homepage=06_working_locally.md&sidebar=true&maxLevel=3 "GitHub Training Manual Working Locally with Git - Web Page with Docsify Sidebar")

[A Collection of GitHub Markdown files with inline CSS](https://github.com/paulhibbitts/docsify-this-cmpt-363-222-site) used as a [multiple page SFU CMPT-363 course site with SFU visual branding and the Docsify Search plugin enabled](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&loadNavbar=_navbar.md&sidebar=true&loadSidebar=_sidebar.md&loadFavicon=favicon.png&dark-mode=auto&name=CMPT-363-222&searchbox=true#/course-welcome), [multiple page SFU CMPT-363 course site with SFU visual branding and website logo](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&loadNavbar=_navbar.md&sidebar=true&loadSidebar=_sidebar.md&loadFavicon=favicon.png&dark-mode=auto&name=CMPT-363-222&logo=images/logo.png#/course-welcome), an example [single Markdown file for embeddeding styled via URL parameters](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&link-color=CC0633&link-text-decoration=none&link-text-decoration-hover=underline&hide-credits=true#/course-welcome) and an example [single Markdown file with for embeddeding into Canvas styled via URL parameters](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&font-family=Lato%20Extended,Lato,Helvetica%20Neue,Helvetica,Arial,sans-serif&font-size=16px&hide-credits=true#/course-welcome).

**General Documentation & Websites**  

_Easy Markdown to Github Pages_  
[Easy Markdown to Github Pages linked set of Markdown files](https://github.com/nicolas-van/easy-markdown-to-github-pages), displayed by Docsify-This as:

- [Website](https://docsify-this.net?basePath=https://raw.githubusercontent.com/nicolas-van/easy-markdown-to-github-pages/master&homepage=README.md "Easy Markdown to Github Pages - Web Page")
- [Website with Table of Contents and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/nicolas-van/easy-markdown-to-github-pages/master&homepage=README.md&toc=true&edit-link=https://github.com/nicolas-van/easy-markdown-to-github-pages/blob/master/README.md "Easy Markdown to Github Pages - Web Page with Table of Contents")
- [Website with Docsify Sidebar and an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/nicolas-van/easy-markdown-to-github-pages/master&homepage=README.md&sidebar=true&edit-link=https://github.com/nicolas-van/easy-markdown-to-github-pages/blob/master/README.md "Easy Markdown to Github Pages - Web Page with Docsify Sidebar")

_Markdown Content Demos_  
[Standard and GitHub Flavored Markdown file](https://github.com/paulhibbitts/demo-markdown-file/blob/main/README.md), displayed by Docsify-This as a [Web Page with 'View raw Markdown' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/demo-markdown-file/main&edit-link=https://raw.githubusercontent.com/paulhibbitts/demo-markdown-file/main/README.md&edit-link-text=View%20raw%20Markdown).

[Standard and GitHub Flavored Markdown Demo Codeberg file](https://codeberg.org/paulhibbitts/demo-markdown-file/src/branch/main/README.md), displayed by Docsify-This as a [Web Page with 'View raw Markdown' link](https://docsify-this.net?basePath=https://codeberg.org/api/v1/repos/paulhibbitts/demo-markdown-file/raw&homepage=README.md&edit-link=https://codeberg.org/paulhibbitts/demo-markdown-file/raw/branch/main/README.md&edit-link-text=View%20raw%20Markdown).

[Docsify-This Markdown CSS Styles & Embeds Demo file](https://github.com/hibbitts-design/docsify-this-markdown-content-demo/blob/main/README.md), displayed by Docsify-This as a [Web Page with 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-markdown-content-demo/main&homepage=README.md&edit-link=https://github.dev/hibbitts-design/docsify-this-markdown-content-demo/blob/main/README.md) using the new [GitHub.dev web editor](https://docs.github.com/en/codespaces/the-githubdev-web-based-editor) (currently in Beta).

[Docsify-This Markdown CSS Styles & Embeds Demo file](https://github.com/hibbitts-design/docsify-this-markdown-content-demo/blob/main/README.md), displayed by Docsify-This as a [Web Page with 'View raw Markdown' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-markdown-content-demo/main&edit-link=https://raw.githubusercontent.com/hibbitts-design/docsify-this-markdown-content-demo/main/README.md&edit-link-text=View%20raw%20Markdown).

[Docsify-This Markdown CSS Styles & Embeds Demo Codeberg file](https://codeberg.org/paulhibbitts/docsify-this-markdown-content-demo/src/branch/main/README.md), displayed by Docsify-This as a [Web Page with 'View raw Markdown' link](https://docsify-this.net?basePath=https://codeberg.org/api/v1/repos/paulhibbitts/docsify-this-markdown-content-demo/raw&edit-link=https://codeberg.org/paulhibbitts/docsify-this-markdown-content-demo/raw/branch/main/README.md&edit-link-text=View%20raw%20Markdown).

[Share, Move, Reuse guides on Codeberg](https://codeberg.org/paulhibbitts/docsify-this-share-move-reuse-site), displayed by Docsify-This as a [Website with a 'View on Codeberg' link for each page](https://docsify-this.net?basePath=https://codeberg.org/api/v1/repos/paulhibbitts/docsify-this-share-move-reuse-site/raw&homepage=home.md&name=Share%2C%20Move%2C%20Reuse&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&pagination=true&searchbox=true&edit-link=https://codeberg.org/paulhibbitts/docsify-this-share-move-reuse-site/src/branch/main/home.md&edit-link-text=View%20on%20Codeberg&edit-link-emoji=:page_facing_up:)

**Technical/Specialized Content**  

_LaTeX Support Examples_  
[GitHub's LaTeX Support Examples Markdown file](https://github.com/dotcom-poland/medium-latex-support/blob/main/README.md), displayed by Docsify-This as a [Web Page with an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/dotcom-poland/medium-latex-support/main&edit-link=https://github.com/dotcom-poland/medium-latex-support/blob/main/README.md#/).

_Mermaid Diagram Examples_  
[Mermaid-Docsify Example GitHub Markdown file](https://github.com/Leward/mermaid-docsify/blob/master/example/README.md), displayed by Docsify-This as a [Web Page with an 'Edit this Page' link](https://docsify-this.net?basePath=https://raw.githubusercontent.com/Leward/mermaid-docsify/master/example&edit-link=https://github.com/Leward/mermaid-docsify/blob/master/example/README.md#/).

##### Templates

**Portfolio Templates**  

_Simple Visual Portfolio Template_  
[Docsify-This Simple Visual Portfolio Template](https://github.com/hibbitts-design/docsify-this-simple-visual-portfolio) (based on [Notion Portfolio Template](https://www.notion.so/templates/design-portfolio-notion)), displayed by Docsify-This as a:

- [Website](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-simple-visual-portfolio/main&homepage=README.md&font-size=16px&browser-tab-title=Design%20Portfolio&loadFavicon=favicon.png "Docsify-This Simple Visual Portfolio")
- [Website with automatic light/dark theme switching](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-simple-visual-portfolio/main&homepage=README.md&font-size=16px&browser-tab-title=Design%20Portfolio&loadFavicon=favicon.png&dark-mode=auto "Docsify-This Simple Visual Portfolio")
- [Website using the Merriweather font](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-simple-visual-portfolio/main&homepage=README.md&font-size=16px&browser-tab-title=Design%20Portfolio&loadFavicon=favicon.png&font-family=Merriweather,Georgia,serif "Docsify-This Simple Visual Portfolio")
- [Website with zoomable images](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-simple-visual-portfolio/main&homepage=README.md&font-size=16px&browser-tab-title=Design%20Portfolio&loadFavicon=favicon.png&zoom-images=true "Docsify-This Simple Visual Portfolio")

_Visual Portfolio Template_  
[Docsify-This Visual Portfolio Template](https://github.com/hibbitts-design/docsify-this-visual-portfolio) (based on [Notion Portfolio Template](https://www.notion.so/templates/design-portfolio-notion)), displayed by Docsify-This as a:

- [Website](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-visual-portfolio/main&homepage=README.md&sidebar=true&loadSidebar=_sidebar.md&loadFavicon=favicon.png&name=Design%20Portfolio "Docsify-This Visual Portfolio")
- [Website with automatic light/dark theme switching](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-visual-portfolio/main&homepage=README.md&sidebar=true&loadSidebar=_sidebar.md&loadFavicon=favicon.png&name=Design%20Portfolio&dark-mode=auto "Docsify-This Visual Portfolio")
- [Website with larger font size](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-visual-portfolio/main&homepage=README.md&sidebar=true&loadSidebar=_sidebar.md&loadSidebar=_sidebar.md&loadFavicon=favicon.png&name=Design%20Portfolio&font-size=20px "Docsify-This Visual Portfolio")
- [Website with zoomable images](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-visual-portfolio/main&homepage=README.md&sidebar=true&loadSidebar=_sidebar.md&loadFavicon=favicon.png&name=Design%20Portfolio&zoom-images=true "Docsify-This Visual Portfolio")
- [Website with pagination](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-visual-portfolio/main&homepage=README.md&sidebar=true&loadSidebar=_sidebar.md&loadFavicon=favicon.png&name=Design%20Portfolio&pagination=true#/ "Docsify-This Visual Portfolio")

**Site Structure Templates**  

_Multi-language Site Template_  
[Docsify-This Multi-language Site Template](https://github.com/hibbitts-design/docsify-this-multilanguage-site), displayed by Docsify-This as a:

- [Website with Docsify Sidebar and Navbar](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multilanguage-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&name=Multi-language%20Site)
- [Website with Docsify Sidebar, Navbar and Footer](https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-multilanguage-site/main&homepage=home.md&sidebar=true&loadSidebar=_sidebar.md&loadNavbar=_navbar.md&loadFooter=_footer.md&hide-credits=true&name=Multi-language%20Site)

---

#### Additional Docsify-This Learning Materials

##### Guides

[Introduction to Docsify⁠–⁠This](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/otessa-2024/main/pages&homepage=introduction-to-docsify-this.md&edit-link=https://github.com/paulhibbitts/otessa-2024&sidebar=true&edit-link-text=View%20on%20GitHub&edit-link-emoji=:file_folder:&browser-tab-title=Introduction%20to%20Docsify-This&dark-mode=auto&coverpage=_coverpage.md)  
_Introductory, beginner to intermediate._  
An introduction of Markdown publishing using the open source project Docsify⁠–⁠This.

[Self-Publishing with Docsify⁠–⁠This](https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/self-publishing-with-docsify-this/main/pages&homepage=introduction-to-self-publishing-with-docsify-this.md&edit-link=https://github.com/paulhibbitts/self-publishing-with-docsify-this&sidebar=true&maxLevel=4&edit-link-text=View%20on%20GitHub&edit-link-emoji=:file_folder:&browser-tab-title=Overview%20to%20Self-Publishing%20with%20Docsify-This&dark-mode=auto&coverpage=_coverpage.md)  
_Intermediate, with a mix of basic and advanced aspects._  
An overview to self-publishing with Markdown using the open source project Docsify⁠–⁠This, with a focus on digital literacy.

##### Screencasts

- [Demo Wednesdays Live: Quick Start to Markdown Publishing: Using Docsify-This](https://www.youtube.com/watch?v=FQKniYvXS90)
- [Open Publishing Ecosystems: DocsifyThis](https://www.youtube.com/watch?v=EjeqxOJ2ZxE)

---

### 5. Tips, Techniques, and Troubleshooting

- [Content Display Tips and Techniques](/?id=content-display-tips-and-techniques)
- [Making a Markdown File Available Online](/?id=making-a-markdown-file-available-online)
- [Improving Markdown Previews in Text Editors](/?id=improving-markdown-previews-in-text-editors)
- [Troubleshooting](/?id=troubleshooting)

---

#### Content Display Tips and Techniques

- [Batch Styling with Markdown File URL Parameters](/?id=batch-styling-with-markdown-file-url-parameters)
- [Understanding Path Handling in Docsify-This](/?id=understanding-path-handling-in-docsify-this) <!-- PATCH: relative-paths workaround docs; remove this line with the "Understanding Path Handling" section once fixed upstream -->
- [Matching Fonts with Your Destination Platform Content](/?id=matching-fonts-with-your-destination-platform-content)
- [Displaying Markdown Content During a Presentation](/?id=displaying-markdown-content-during-a-presentation)
- [Reducing Content Shift When Toggling the Sidebar](/?id=reducing-content-shift-when-toggling-the-sidebar)
- [Providing a Page Table of Contents within a Smaller Area](/?id=providing-a-page-table-of-contents-within-a-smaller-area)
- [Including Code Blocks](/?id=including-code-blocks)
- [Displaying Images in a Grid](/?id=displaying-images-in-a-grid)
- [Embedding a Responsive Docsify-This Page in HTML](/?id=embedding-a-responsive-docsify-this-page-in-html)
- [Including External Markdown Content](/?id=including-external-markdown-content)
- [Use of WikiLinks](/?id=use-of-wikilinks)
- [Display of AsciiDoc Files (file extension .adoc)](/?id=display-of-asciidoc-files-file-extension-adoc)
- [Display of HedgeDocs Files](/?id=display-of-hedgedocs-files)
- [Use of Camel Case (e.g. camelCase) Format for URL parameters](/?id=use-of-camel-case-eg-camelcase-format-for-url-parameters)
- [Use of New Web Editor GitHub.dev](/?id=use-of-new-web-editor-githubdev)

##### Batch Styling with Markdown File URL Parameters

For users who prefer more manual configuration and the ability to configure multiple styling options at once, you can append URL parameters directly to your file URL in the Web Page Builder Markdown File URL field instead of using the point-and-click form controls. For example:

Dark theme batch styling:

```
https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md&dark-mode=on&link-color=cc0000&link-color-dark-mode=ff9e9e
```

Moodle LMS batch styling:

```
https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md&font-family=system-ui,sans-serif&font-size=15px&link-color=0f6cbf&link-text-decoration=none&link-color-hover=03005d&link-text-decoration-hover=underline
```

This streamlined approach also enables authors to help other authors by sharing examples of Markdown file URLs to be styled based on provided URL parameters, all represented as shareable plain text.

<!-- PATCH START: relative-paths workaround docs (Docsify link issue). Remove this heading and the next two paragraphs, plus the matching table-of-contents line above, once fixed upstream. Review the following sidebar/basePath paragraph at that time: it may still be needed and would need its own heading. -->
##### Understanding Path Handling in Docsify-This

Docsify, the parent project of Docsify-This, currently handles paths inconsistently, which can cause links to break in nested directories. Until this issue is addressed, it is recommended to keep all content files at the root level and only nesting non-markdown assets. See [Docsify issue #1891](https://github.com/docsifyjs/docsify/issues/1891) for details.

If nesting content files is required, add the URL parameter ?relative-paths=true to your Docsify-This URL. Write links relative to the current file's folder: `filename.md` or `./filename.md` for the same folder, `subfolder/filename.md` for a child folder, and `../filename.md` or `../../filename.md` for parent folders. A site can use either full (root-relative) paths or relative paths with this parameter, but not both, so paths from the repository root such as `level1/foo.md` are not supported from within a nested file. For GitHub and Codeberg files, relative HTML image paths are also resolved from each file's folder. In the Web Page Builder, choose **Links Within a Site** under **Advanced Web Page Builder Options**, or add `?relative-paths=true` to the Markdown File URL. This is a temporary workaround for an upstream Docsify issue ([#2430](https://github.com/docsifyjs/docsify/issues/2430)) and will be removed once it is fixed.

<!-- PATCH END -->

Similarly, if your homepage file is nested more deeply than its `_sidebar.md`/`_navbar.md` files, add explicit `basePath` and `homepage` parameters to the Markdown File URL field, restating `homepage` relative to that `basePath` – for example: `.../docs/section/page.md?basePath=.../docs&homepage=section/page.md&sidebar=true&loadSidebar=_sidebar.md`.

##### Matching Fonts with Your Destination Platform Content

Use a page inspector to identify the font family and font size used in the platform you are embedding Docsify-This content in, and then pass that font family using the `font-family` ([encoded](https://meyerweb.com/eric/tools/dencoder/), where spaces are replaced with '%20') and `font-size` URL parameters to Docsify-This. For example, to match fonts with the Canvas LMS:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/cmpt-363-222-pages/main&homepage=topics.md&font-family=Lato%20Extended,Lato,Helvetica%20Neue,Helvetica,Arial,sans-serif&font-size=16px

##### Displaying Markdown Content During a Presentation

When presenting content to an audience, you can optimize display for better readability by adjusting font size, font family, content maximum width, and optionally enabling dark theme mode (all available in the Web Page Builder). For more interactive presentations, you can also include the Docsify Sidebar. For example, to display a specific section using a larger sans-serif font with white text on a dark background:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&font-family=Open%20Sans,sans-serif&font-size=36px&header-weight=600&dark-mode=on#/?id=introduction

Once viewing the presented page, you can refine the left/right margins and spacing above any navigated header by adjusting content maximum width (`max-width`, default unit is % and the suggested initial value is 80):  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&font-family=Open%20Sans,sans-serif&font-size=42px&header-weight=600&dark-mode=on&max-width=80#/?id=introduction

You can also adjust the `font-size` parameter to fine-tune the amount of text shown on the presented page.

If you want to toggle the Docsify sidebar for navigation during your presentation, set the content width to account for the sidebar display and minimize text reflow. For example, here is the sidebar included but automatically closed, using the more consistent content width unit of characters (ch):  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&font-family=Open%20Sans,sans-serif&font-size=36px&header-weight=600&dark-mode=on&max-width=50ch&sidebar=true&maxLevel=3&close-sidebar=true#/?id=introduction

> [!TIP]
> To scroll to specific section content to present, click on the nearest header and then bookmark the resulting Docsify-This page URL with the included anchor tag (like `#/?id=introduction` above).

##### Reducing Content Shift When Toggling the Sidebar

When the sidebar toggles in desktop view, the content area width can change if the width of the sidebar and content area is wider than the current Browser window, causing text reflow. To prevent this, set the `max-width` parameter to match or be slightly less than the content width when the sidebar is visible.

For example, to reduce the content width from the default 840px to minimize text repositioning when showing/hiding the sidebar:
https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&sidebar=true&maxLevel=3&max-width=810px

##### Providing a Page Table of Contents within a Smaller Area

If you want to include a Page Table of Contents with embedded Docsify-This content, but the destination platform screen area is not very wide, you might want to try the optional `toc-narrow` display option. For example, to use a narrower Table of Contents area that includes a smaller screen breakpoint:
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/cmpt-363/main/docs/222&homepage=week-01.md&toc-narrow=true

##### Including Code Blocks

Using [Prismjs](https://prismjs.com/) code blocks with syntax highlighting is supported for the languages [included with Docsify](https://docsify.js.org/#/language-highlight?id=language-highlighting) and as well Bash, Go, Java, Kotlin, PHP, Python and Swift. To embed a code block use the Markdown standard of triple backticks and start the block with the name of the language, for example to embed a block of Javascript code with syntax highlight the following would be used:

<pre>
```javascript
function test() {
  console.log("Hello world!");
}
```
</pre>

Which would then appear as:

```javascript
function test() {
  console.log("Hello world!");
}
```

##### Displaying Images in a Grid

3 or more images can be transformed into a responsive grid gallery by including them in lists. For example:

```markdown
- ![image1](path/to/image1.jpg)
- ![image2](path/to/image2.jpg)
- ![image3](path/to/image3.jpg)
```

If the source images are of different sizes, whitespace (padding) will be added to the sides or top/bottom to fill the space rather than cropping images.  

Change the number of columns (default is 3) with the optional **image-grid-columns** parameter, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/markdown-file-examples/main&homepage=image-grid.md&image-grid-columns=4

To accomodate a larger number of columns, the optional **image-grid-minWidth** parameter (default is 200px) can be adjusted, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/markdown-file-examples/main&homepage=image-grid.md&image-grid-columns=6&image-grid-minWidth=100

Use with the optional **zoom-images** parameter for the ability to view unlinked images at a larger size, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/markdown-file-examples/main&homepage=image-grid.md&image-grid-columns=4&zoom-images=true

Use the optional **image-captions** parameter to display alt text below images, for example:  
https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/markdown-file-examples/main&homepage=image-grid.md&image-grid-columns=4&zoom-images=true&image-captions=true&image-captions-text-align=center&image-captions-font-style=normal

##### Embedding a Responsive Docsify-This Page in HTML

A [fully responsive Docsify-This page can be embedded into an HTML page](https://demo.hibbittsdesign.org/embedded-docsify-this-page/), using the following as a working example:

```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo Embedded Docsify-This Page</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      overflow: hidden;
    }

    iframe {
      width: 100%;
      height: 100%;
      border: none;
    }
 </style>
</head>

<body>
  <iframe src="https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md#/"></iframe>
</body>

</html>
```

##### Including External Markdown Content

The content of external Markdown files can be embedded into Docsify-This web pages with the following:

```markdown
[included Markdown from same source location](example.md ":include")
```

```markdown
[included Markdown from URL](https://raw.githubusercontent.com/paulhibbitts/markdown-file-examples/main/itworks.md ":include")
```

For additional examples of including external content, view [Docsify Embeded Files](https://docsify.js.org/#/embed-files?id=embed-files).

##### Use of WikiLinks

[WikiLinks format](https://help.obsidian.md/Linking+notes+and+files/Internal+links) for links and images are supported, as also found in the desktop editor [Obsidian](https://obsidian.md) and other platforms.

##### Display of AsciiDoc Files (file extension .adoc)

The display of [AsciiDoc](https://asciidoc.org/) files ('.adoc' extension) via [DownDoc](https://github.com/opendevise/downdoc) is possible by manually passing the relevant filenames within a Docsify-This URL (not available in the Docsify-This.net Web Page Builder), for example: https://docsify-this.net?basePath=https://raw.githubusercontent.com/asciidoctor/asciidoctor-pdf/main/examples&homepage=basic-example.adoc&edit-link=https://github.com/asciidoctor/asciidoctor-pdf/blob/main/examples/basic-example.adoc

You can support the display of AsciiDoc files in the Web Page Builder of your own instance of Docsify-This by locating the function `getAllowedFileExtensions()` within the `index.html` file and add the file extension '.adoc' to the `return` statement, for example `return ".md,.adoc";`.

##### Display of HedgeDocs Files

The display of [HedgeDoc](https://hedgedoc.org/) files containing basic Markdown (as well as Mermaid and MathJax elements) is possible by manually using 'download' for the `homepage` URL parameter within a Docsify-This URL (not available in the Docsify-This.net Web Page Builder), for example: `https://docsify-this.net?basePath=https://your-hedgedoc-instance.org/NOTE-ID&homepage=download`

To add an Edit this Page link that opens the note in HedgeDoc's split-screen view, include the `edit-link` URL parameter, for example: `https://docsify-this.net?basePath=https://your-hedgedoc-instance.org&homepage=NOTE-ID/download&edit-link=https://your-hedgedoc-instance.org/NOTE-ID?both&toc=true&edit-link-text=Edit%20this%20Page%20in%20HedgeDoc`

This works with a HedgeDoc instance that shares its notes publicly, such as one you run yourself. The demo.hedgedoc.org instance asks visitors to accept its terms first, so its notes can't be shown by Docsify-This.

You can support HedgeDoc URLs in the Web Page Builder of your own instance of Docsify-This by locating the line `var hedgedocInstances = '';` within the `index.html` file and include your HedgeDoc instances separated by commas, for example `var hedgedocInstances = 'hedgedoc.example.org';`.

##### Use of Camel Case (e.g. camelCase) Format for URL Parameters

You can use [camel case](https://en.wikipedia.org/wiki/Camel_case) instead of hyphens for the names of Docsify-This URL parameters if prefered. For example, https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&toc=true&toc-headings=h2,h3&edit-link=https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md and https://docsify-this.net?basePath=https://raw.githubusercontent.com/hibbitts-design/docsify-this-one-page-article/main&homepage=home.md&toc=true&tocHeadings=h2,h3&editLink=https://github.com/hibbitts-design/docsify-this-one-page-article/blob/main/home.md are equivalent.

##### Use of New Web Editor GitHub.dev

To use the new GitHub.dev web editor (currently in Beta) for 'Edit this Page' links, change `github.com` to `github.dev` for GitHub.com files entered into the Web Page Builder Markdown File URL field.

---

#### Making a Markdown File Available Online

There are multiple ways to get a raw Markdown file available online, here are three options to help you get started:

**GitHub or Codeberg:**

1. Signup for a [GitHub](https://github.com) or [Codeberg](https://codeberg.org) account
2. Create a new repository and upload your Markdown file
3. View the uploaded file, and copy/paste that URL into the Docsify-This **Markdown File URL** field

**Gist (GitHub Gists):**

1. Signup for a [GitHub](https://github.com) account
1. Create a gist with your Markdown file at https://gist.github.com
1. Enter a filename ending with `.md` (e.g. `myfile.md`)
1. Choose **Create public gist** and tap on that button
1. Tap on **Raw** button in the upper right of your Gist field and copy/paste that URL into the Docsify-This **Markdown File URL** field

**Personal or Organizational Website:**

1. Obtain login information for your web server
2. Upload the Markdown file to your web server
3. Navigate to the location of that file, view the contents in your Browser, and copy/paste that URL into the Docsify-This **Markdown File URL** field

---

#### Improving Markdown Previews in Text Editors

Some text editors, such as [Microsoft Visual Studio](https://code.visualstudio.com/) (including the online [GitHub.dev web editor](https://docs.github.com/en/codespaces/the-githubdev-web-based-editor)), have the ability to link your own CSS so Markdown previews are more visually accurate. If your editor supports this ability, the below CSS files can be used.

Docsify-This (based on the Docsify Open Publishing Starter Kit) CSS:  
https://docsify-this.net/assets/css/editor.css

FontAwesome CSS:  
https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.css

**Enhanced Previews with Microsoft Visual Studio**

For an even closer visual representation of your Docsify-This pages in Microsoft Visual Studio, do the following:

1. Install and enable the [docsify-Preview](https://marketplace.visualstudio.com/items?itemName=dzylikecode.docsify-preview&ssr=false#overview) VSCode Extension
2. Download and unzip the [Docsify-This GitHub repository](https://github.com/hibbitts-design/docsify-this)
3. Place the folder of Markdown files to be rendered by Docsify-This inside of the unzipped repository `docs` folder
4. When viewing a Markdown file, right-click in the content area and select a **docsify Preview** option

_TIP: If you change the VSCode setting for **Workbench › Editor: Show Tabs** to **single** then the docsify preview area will remain in place as you edit multiple Markdown files._

---

#### Troubleshooting

- [A '404' File not Found message is Displayed](/?id=a-404-file-not-found-message-is-displayed)
- [The 'Edit this Page' Links are not Working](/?id=the-edit-this-page-links-are-not-working)
- [Updated Markdown file not Displayed in the Browser](/?id=updated-markdown-file-not-displayed-in-the-browser)
- [Unexpected Scroll Position when Using Browser Back Button](/?id=unexpected-scroll-position-when-using-browser-back-button)
- [Embedded Image not Displayed](/?id=embedded-image-not-displayed)
- [Embedded iFrame not Displayed](/?id=embedded-iframe-not-displayed)
- [Docsify Sidebar is not Displaying Header Levels](/?id=docsify-sidebar-is-not-displaying-header-levels)
- [Search Results do not Return all Expected Matches](/?id=search-results-do-not-return-all-expected-matches)
- [Search Results include Duplicate Matches](?id=search-results-include-duplicate-matches)
- [Multiple Embedded Scripts are not Working as Expected](/?id=multiple-embedded-scripts-are-not-working-as-expected)

##### A '404' File not Found message is Displayed

The provided **basePath** parameter and/or optional **homepage** parameter may not be correct, verify that these items lead to accessible content. This error message may also result from a [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/web/HTTP/CORS) policy, which restricts resources on a web page to be requested from another domain. If possible, relocate files to a domain that supports cross-origin requests or alternatively if the domain in question is under your control explore re-configuring [CORS related settings](https://www.w3.org/wiki/CORS_Enabled). You can confirm the cause of the 404 message by viewing the errors displayed in the [Browser Javascript Console](https://balsamiq.com/support/faqs/browserconsole/).

When displaying GitHub Markdown files, the branch name is assumed to be `main`, and other paths will likely cause a 404 file not found message. When displaying Codeberg Markdown files, the path is assumed to contain `/src/branch/main` and other paths will likely cause a 404 file not found message.

##### The 'Edit this Page' Links are not Working

On a site of several pages from GitHub or Codeberg, an `edit-link` to a page file in the same repository (such as `.../blob/main/home.md` or `.../src/branch/main/home.md`) links to the page being shown, including with a custom Navbar or Sidebar. For sites hosted elsewhere, these links can't be updated this way: pass a URL pointing to the Git Repository using the URL parameter `edit-link` instead, for example https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&loadNavbar=_navbar&edit-link=https://github.com//paulhibbitts/docsify-this-cmpt-363-222-site&edit-link-text=GitHub%20Repository and https://docsify-this.net?basePath=https://raw.githubusercontent.com/paulhibbitts/docsify-this-cmpt-363-222-site/main&homepage=home.md&loadNavbar=_navbar.md&sidebar=true&loadSidebar=_sidebar.md&edit-link=https://github.com/paulhibbitts/docsify-this-cmpt-363-222-site/tree/main&edit-link-text=GitHub%20Repository

##### Updated Markdown file not Displayed in the Browser

Docsify is likely displaying the last cached version. To ensure the most recent version of a file is loaded, do a [hard refresh of your Browser cache](https://www.makeuseof.com/hard-refresh-browser/).

##### Unexpected Scroll Position when Using Browser Back Button

If you experience unexpected scroll adjustments when using the browser back button in Chrome, this may be caused by a password manager extension which forces page reloads during navigation for security reasons. The suggested workaround is to add `docsify-this.net` to the blocked/excluded domains list.

##### Embedded Image not Displayed

The most likely cause for embedded images in Markdown not being displayed as expected is the use of relative paths (i.e. `![Alt Text](images/filename.jpg)`) - review image paths and ensure the full path to each image is used (i.e. `![Alt Text](/folder/images/filename.jpg)`). Likewise, if images in HTML are not being displayed as expected the likely cause is again the use of relative paths (i.e. `<img src="images/filename.jpg" alt="Alt Text">`) - use absolute URLs for HTML image sources (i.e. `<img src="https://raw.githubusercontent.com/user/repository/main/images/filename.jpg" alt="Alt Text">`).

##### Embedded iFrame not Displayed

Due to iframe cross-domain issues embedded content may not be able to be displayed. Use the included rich media embed service [embed.ly](https://embed.ly/) as a workaround.

For example, the following iFrame HTML:

```html
<iframe src="https://docs.google.com/presentation/d/e/2PACX-1vRnnRFelgw1ksq_p8Eryg3dnyLCRRLPf5fBgdwdv9p-tCIwcxqWvzDGrGbjxGHL7HqEJVpmV26ntk3a/embed?start=false&loop=false&delayms=3000" style="border: none;" width="780" height="585" allowfullscreen="true" mozallowfullscreen="true" webkitallowfullscreen="true"></iframe>
```

Would be changed to:

```html
<a
  class="embedly-card"
  data-card-controls="0"
  data-card-align="left"
  data-card-width="100%"
  href="https://docs.google.com/presentation/d/1BLaaOTsGxDmNcAhg6pdx3hl9IvI8NErg8Oe5ceh83fw/edit?usp=sharing"
  >Grav and Docsify Slides Placeholder</a
>
```

##### Docsify Sidebar is not Displaying Header Levels

When displaying a Docsify Sidebar or custom Sidebar, it is expected that page header levels start with a H1 level header.

##### Search Results do not Return all Expected Matches

When the search box is enabled in a Docsify custom Sidebar, only pages listed and linked in the Sidebar will be indexed for the search. Any pages linked in an optional Navbar will not be included in searches.

##### Search Results include Duplicate Matches

The most likely cause for this issue is using a page name as the homepage link in a custom Docsify Sidebar. Try to change the homepage link to the default value `/`, assuming the homepage filename is already being passed as a URL parameter.

##### Multiple Embedded Scripts are not Working as Expected

Docsify-This (as with Docsify itself) will only execute the first script included in a Markdown page, as described in the [Docsify documentation](https://docsify.js.org/#/configuration?id=executescript).

---

### 6. Support and Policies

- [Privacy Policy Summary](#privacy-policy-summary)
- [Content Responsibility](#content-responsibility)
- [Contact and Support](#contact-and-support)

---

#### Privacy Policy Summary

- This website is hosted by [GitHub Pages, which is GDPR compliant](https://github.blog/2018-04-19-updates-to-our-privacy-statement-and-terms-of-service/)
- Only this web page (containing the Web Page Builder) uses [Google Analytics in a GDPR manner](https://support.google.com/analytics/answer/9019185?hl=en#IP&zippy=%2Cin-this-article)
- Web pages generated by remote Markdown files are not tracked in any manner by Google Analytics
- The web service [H5P](https://h5p.org/privacy) is automatically loaded when displaying remote Markdown files
- The <a href="/#/contact.md">Contact page</a> embeds a form from [Tally](https://tally.so/help/privacy-policy)
- The open source JavaScript tools [Mermaid](https://mermaid.js.org/) and [MathJax](https://www.mathjax.org/) are automatically loaded via [jsDelivr](https://www.jsdelivr.com/terms) when displaying remote Markdown files
- The web service [Hypothes.is](https://web.hypothes.is/privacy/) is only loaded if chosen when displaying remote Markdown files
- The web service [Embed.ly](https://embed.ly/legal/privacy) is only loaded if [Embedly Card](https://embed.ly/cards) elements are present in remote Markdown files

---

#### Content Responsibility

**You are solely responsible for content you display via this service.** Docsify-This renders content from URLs you provide but does not host, store, or control that content. Users must comply with all applicable laws. To report problematic content, contact the platform hosting the displayed source content.

---

#### Contact and Support

- Follow [@hibbittsdesign@mastodon.social](https://mastodon.social/@hibbittsdesign) on Mastodon for updates, or subscribe via [RSS feed](https://mastodon.social/@hibbittsdesign.rss)
- 👩🏻‍💻🧑🏻‍💻 Join the [Docsify Discord](https://discord.gg/docsify) and visit the **#Docsify-This** Channel
- Add a ⭐️ [star on GitHub](https://github.com/hibbitts-design/docsify-this) to the Docsify-This project repository

What do you think about Docsify-This so far? Help shape its direction by sharing your experience in just a few minutes!

[:fa fa-comment fa-fw: Share your Docsify-This Experience](https://forms.gle/ViYu2ZdPmj6PeQ439 ":class=button-secondary-rounded")

<blockquote class="announcement">
  <h3 style="margin-top:0;">Curious about using Markdown for open education, open publishing, or OER?</h3>
  <p>If you're deciding which tool fits, or working through a migration, questions are welcome.</p>
  <p><a href="/#/contact.md">Get in touch →</a></p>
</blockquote>

By leveraging his extensive UX design expertise and systems-oriented approach, Paul helps teams and individuals utilize open content in a range of education and publication settings, especially in connection with his Markdown-based [Docsify](https://docsify.js.org/#/) and [Grav CMS](https://getgrav.org/) open-source projects. Professional services include user experience and workflow consulting, premium support subscriptions, workshops, and custom development. For team or organization support, feel free to send a note to [paul@hibbittsdesign.org](mailto:paul@hibbittsdesign.org).

</div>

---

This open-source project is by Paul Hibbitts of [HibbittsDesign.org](https://hibbittsdesign.org/).

**🙇🏻‍♂️Special Thanks**  
[Beau Shaw](https://github.com/DaddyWarbucks) for his [Remote Docsify](https://github.com/DaddyWarbucks/remote-docsify) example.  
[Alan Levine](https://github.com/cogdog) for the inspiration of a consolidated ReadMe collection.

[![Repo Updated Badge](https://badges.strrl.dev/updated/paulhibbitts/test-docsify-this)](https://badges.strrl.dev)

[:fab fa-github fa-fw: View Docsify-This on GitHub](https://github.com/hibbitts-design/docsify-this ":class=navpill")

</div>

</div>