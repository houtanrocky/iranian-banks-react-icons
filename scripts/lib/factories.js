'use strict';

// Serialized into each framework module by build.js.
function svgProps(data, name, props, instance) {
  var attrs = Object.assign({
    viewBox: data.viewBox, xmlns: 'http://www.w3.org/2000/svg',
  }, props);
  var title = attrs.title;
  var prefix = attrs.idPrefix || attrs['id-prefix'] || instance;
  var content = data.content;
  if (instance) {
    // Encode punctuation so arbitrary prefixes cannot break attributes or fragment URLs.
    var safe = String(prefix).replace(/[^a-zA-Z0-9-]/g, function (c) {
      return '_' + c.charCodeAt(0).toString(16) + '_';
    });
    content = content.replace(/(\bid="|href="#|url\(#)([\w-]+)/g, '$1i' + safe + '-$2');
  }
  if (title) {
    var text = String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    content = '<title>' + text + '</title>' + content;
  }
  if (attrs.size != null) {
    if (attrs.width == null) attrs.width = attrs.size;
    if (attrs.height == null) attrs.height = attrs.size;
  }
  if (attrs.color != null && attrs.fill == null && !name.endsWith('ColorIcon')) attrs.fill = 'currentColor';
  if (title || attrs['aria-label'] || attrs['aria-labelledby']) {
    if (attrs.role == null) attrs.role = 'img';
  } else if (attrs.role == null && attrs['aria-hidden'] == null && attrs.tabIndex == null &&
    attrs.tabindex == null && !attrs.onClick && !attrs['aria-describedby']) {
    attrs['aria-hidden'] = 'true';
  }
  delete attrs.title;
  delete attrs.size;
  delete attrs.idPrefix;
  delete attrs['id-prefix'];
  delete attrs.children;
  delete attrs.textContent;
  delete attrs.innerHTML;
  return { attrs: attrs, content: content };
}

function createReactIcon(data, name) {
  var hasIds = data.content.includes('id="');
  var Icon = React.forwardRef(function (props, ref) {
    var instance;
    if (hasIds) {
      // The branch is constant for a given component and React version.
      instance = React.useId ? React.useId() : React.useState(function () { return ++nextId; })[0];
    }
    var svg = svgProps(data, name, props, instance);
    return React.createElement('svg', Object.assign({ ref: ref, xmlnsXlink: 'http://www.w3.org/1999/xlink' },
      svg.attrs, { dangerouslySetInnerHTML: { __html: svg.content } }));
  });
  Icon.displayName = name;
  return Icon;
}

function createVueIcon(data, name) {
  var hasIds = data.content.includes('id="');
  return Vue.defineComponent({
    name: name,
    inheritAttrs: false,
    setup: function (_, context) {
      var instance = hasIds && (Vue.useId ? Vue.useId() : ++nextId);
      return function () {
        var svg = svgProps(data, name, context.attrs, instance);
        return Vue.h('svg', Object.assign({ 'xmlns:xlink': 'http://www.w3.org/1999/xlink' },
          svg.attrs, { innerHTML: svg.content }));
      };
    },
  });
}

module.exports = { svgProps, createReactIcon, createVueIcon };
