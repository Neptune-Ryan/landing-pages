import pxToViewport from 'postcss-px-to-viewport-8-plugin';

export default {
  plugins: [
    pxToViewport({
      viewportWidth: 390,
      unitPrecision: 6,
      propList: ['*'],
      viewportUnit: 'vw',
      fontViewportUnit: 'vw',
      selectorBlackList: ['.ignore-vw'],
      minPixelValue: 1,
      mediaQuery: false,
      replace: true,
      exclude: [/node_modules/, /desktop/],
    }),
  ],
};
