# Peek detent: `resize()` goes to the old peek height first (Android)

Uses `@lodev09/react-native-true-sheet` 4.2.2, Expo 58 and React Native 0.88.2. All the code is in `App.tsx`.

```sh
npm install
npx expo run:android
```

1. Tap **Change peek height and resize to peek**. The sheet goes to the old peek height, then moves to the new one.
2. Tap **Back to 0.5** and repeat. The peek content alternates between 120 and 240.
3. Turn on **Wait two frames before resize** and repeat. The sheet goes straight to the new peek height.
