import { useEffect, useRef, useState } from 'react';
import { Button, StyleSheet, Switch, Text, View } from 'react-native';
import { TrueSheet, TrueSheetPeek } from '@lodev09/react-native-true-sheet';

const SHORT = 120;
const TALL = 240;

export default function App() {
  const sheet = useRef<TrueSheet>(null);
  const [peekHeight, setPeekHeight] = useState(SHORT);
  const [presses, setPresses] = useState(0);
  const [waitTwoFrames, setWaitTwoFrames] = useState(false);

  // Runs after the commit that changed the peek content's height.
  useEffect(() => {
    if (presses === 0) return;
    if (!waitTwoFrames) {
      sheet.current?.resize(0);
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => sheet.current?.resize(0));
    });
  }, [presses]);

  return (
    <View style={styles.screen}>
      <Button
        title="Change peek height and resize to peek"
        onPress={() => {
          setPeekHeight((height) => (height === SHORT ? TALL : SHORT));
          setPresses((count) => count + 1);
        }}
      />
      <Button title="Back to 0.5" onPress={() => sheet.current?.resize(1)} />
      <View style={styles.row}>
        <Text>Wait two frames before resize</Text>
        <Switch value={waitTwoFrames} onValueChange={setWaitTwoFrames} />
      </View>

      <TrueSheet
        ref={sheet}
        detents={['peek', 0.5, 1]}
        initialDetentIndex={1}
        dimmed={false}
        dismissible={false}
        backgroundColor="#1e88e5"
      >
        <TrueSheetPeek>
          <View style={{ height: peekHeight, backgroundColor: '#e53935' }} />
        </TrueSheetPeek>
      </TrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: 80, paddingHorizontal: 16, gap: 16, backgroundColor: '#fff' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
