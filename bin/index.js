#!/usr/bin/env node

import inquirer from 'inquirer';
import fs from 'fs-extra';
import path from 'path';
import { createFile } from '../utils/fileUtils.js';
import chalk from 'chalk';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TEMPLATES = path.join(__dirname, '../templates');

async function run() {
  const cwd = process.cwd();
  const srcPath = fs.existsSync(path.join(cwd, 'src')) ? 'src' : '';
  const appPath = path.join(cwd, srcPath, 'app');

  const answers = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'includeRedux',
      message: 'Do you want to include Redux Toolkit setup?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'includeRTK',
      message: 'Do you want to include RTK Query as well?',
      default: true,
      when: (ans) => ans.includeRedux,
    },
  ]);

  // Create layout and providerClient
  await createFile(path.join(appPath, 'layout.js'), path.join(TEMPLATES, 'layout.js'));
  await createFile(path.join(cwd, srcPath, 'lib', 'providerClient.jsx'), path.join(TEMPLATES, 'providerClient.jsx'));

  if (answers.includeRedux) {
    const reduxBase = path.join(cwd, srcPath, 'lib', 'store');
    await createFile(path.join(reduxBase, 'index.js'), path.join(TEMPLATES, 'redux/index.js'));
    await createFile(path.join(reduxBase, 'rootReducer.js'), path.join(TEMPLATES, 'redux/rootReducer.js'));
    await createFile(path.join(reduxBase, 'features/exampleSlice.js'), path.join(TEMPLATES, 'redux/features/exampleSlice.js'));

    if (answers.includeRTK) {
      await createFile(path.join(reduxBase, 'api/baseApi.js'), path.join(TEMPLATES, 'redux/api/baseApi.js'));
    }
  }

  console.log(chalk.green('\n✅ Layout and optional Redux setup created successfully!\n'));
}

run();
