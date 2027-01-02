import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { ConsumptionCard } from '@/components/consumption-card';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Today
        </ThemedText>

        <ThemedView style={styles.cardContainer}>
          <ConsumptionCard
            title="Vape puffs"
            count={24}
            themeColor="vape"
            onLog={() => console.log('Vape recording requested')}
            onUndo={() => console.log('Vape undo requested')}
            canUndo={true}
          />

          <ConsumptionCard
            title="Cigarettes"
            count={3}
            themeColor="cigarette"
            onLog={() => console.log('Cigarette recording requested')}
            onUndo={() => console.log('Cigarette undo requested')}
            canUndo={true}
          />
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  cardContainer: {
    gap: Spacing.three,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'stretch',
    gap: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  title: {
    textAlign: 'left',
  },
});
