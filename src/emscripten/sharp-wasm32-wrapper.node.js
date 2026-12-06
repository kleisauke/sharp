/*!
  SPDX-FileCopyrightText: 2013 Lovell Fuller and others
  SPDX-License-Identifier: Apache-2.0
*/

import Module from './sharp-wasm32.node.js';
import { createContext } from '@emnapi/runtime';

const emnapiCtx = createContext({ autoDestroy: false });
const sharpModule = await Module({
  preRun: (module) => {
    module.ENV.VIPS_CONCURRENCY = Number(process.env.VIPS_CONCURRENCY) || 1;
  }
});
const sharp = sharpModule.emnapiInit({ context: emnapiCtx });

sharp.syncArrayBuffer = (arrayBuffer) => {
  sharpModule.emnapiSyncMemory(true, arrayBuffer);
};

process.once('exit', () => {
  sharpModule._uv_library_shutdown();
  sharpModule._vips_shutdown();
  emnapiCtx.destroy();
});

export default sharp;
