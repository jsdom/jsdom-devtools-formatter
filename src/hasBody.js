const isElement = require('./isElement.js');
const findInlineText = require('./findInlineText.js');

module.exports = x => isElement(x) && x.childNodes.length > 0 && !findInlineText(x)
