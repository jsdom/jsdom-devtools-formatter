const formatter = require('./index.js');
const header = require('./src/header.js');
const body = require('./src/body.js');
const hasBody = require('./src/hasBody.js');

describe('formatter', () => {
  it('has expected functions', () => {
    expect(formatter.header).toBe(header);
    expect(formatter.hasBody).toBe(hasBody);
    expect(formatter.body).toBe(body);
  })
});

describe('.install', () => {
  afterEach(() => {
    delete global.devtoolsFormatters;
  });

  it('setup formatter as expected', () => {
    formatter.install();
    expect(global.devtoolsFormatters).toEqual([formatter]);

    // only set it up once
    formatter.install();
    expect(global.devtoolsFormatters).toEqual([formatter]);
  })

  describe('.uninstall', () => {
    it('removes formatter as expected', () => {
      formatter.uninstall();
      expect(global.devtoolsFormatters).toEqual([]);

      // idempotent
      formatter.uninstall();
      expect(global.devtoolsFormatters).toEqual([]);
    })
  })
})
