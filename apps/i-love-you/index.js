// App entry. The Android background notification task (Reply from a
// notification while the app is backgrounded or killed) must be defined at
// module scope before anything else loads (expo-notifications ->
// registerTaskAsync), so it is imported here, ahead of expo-router's entry.
// On the web lib/notificationTask.ts is an empty module.
import './lib/notificationTask';
import 'expo-router/entry';
