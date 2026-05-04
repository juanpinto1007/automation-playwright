import dotenv from 'dotenv';

dotenv.config({ path: `.env.${process.env.NODE_ENV || 'dev'}` });

const worldParameters = { foo: 'bar' };

const config = {
  requireModule: ['ts-node/register'],
  require: ['src/**/*.ts', 'features/**/*.ts'],
  format: [
    'json:reports/cucumber-report.json',
    'html:reports/report.html',
    'summary',
    'progress-bar',
    '@cucumber/pretty-formatter',
  ],
  formatOptions: { snippetInterface: 'async-await' },
  worldParameters,
};

export default config;
