// Config plugin: iOS UIBackgroundModes exactly as app.config.js lists them.
// expo-task-manager's own plugin (applied automatically because the package
// is installed) adds "fetch", but this app uses expo-task-manager only for
// Android's background notification task; iOS runs no background task, and
// an unused background mode is something App Review asks about.
const { withInfoPlist } = require('expo/config-plugins');

const withExactBackgroundModes = (config) => {
  const wanted = config.ios?.infoPlist?.UIBackgroundModes ?? [];
  return withInfoPlist(config, (c) => {
    c.modResults.UIBackgroundModes = [...wanted];
    return c;
  });
};

module.exports = withExactBackgroundModes;
