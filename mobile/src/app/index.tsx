import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Today
        </ThemedText>

        <ThemedView style={styles.cardContainer}>
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="cardTitle">
              Vape puffs
            </ThemedText>
            <ThemedText type="count" themeColor="vape">
              {24}
            </ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="cardTitle">
              Cigarettes
            </ThemedText>
            <ThemedText type="count" themeColor="cigarette">
              {3}
            </ThemedText>
          </ThemedView>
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
  card: {
    alignItems: 'center',
    padding: Spacing.three,
    gap: Spacing.two,
    borderRadius: Spacing.three,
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
