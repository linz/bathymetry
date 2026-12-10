import base from '@linzjs/style/oxfmt.config';

export default {
  ...base,
  ignorePatterns: [
    ...base.ignorePatterns,
    'publish-odr-parameters/',
    // STAC items are imported unchanged to keep the collection link checksums valid
    'stac/**/*.json',
    '!stac/**/collection.json',
  ],
};
