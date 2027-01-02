import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ConsumptionCardProps = {
  title: string;
  count: number;
  themeColor: 'vape' | 'cigarette';
  onLog: () => void;
  onUndo: () => void;
  canUndo: boolean;
};

export function ConsumptionCard({
  title,
  count,
  themeColor,
  onLog,
  onUndo,
  canUndo,
}: ConsumptionCardProps) {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="cardTitle">
        {title}
      </ThemedText>
      <ThemedText type="count" themeColor={themeColor}>
        {count}
      </ThemedText>

      <View style={styles.actionRow}>
        <Pressable
          onPress={onLog}
          accessibilityRole="button"
          accessibilityLabel={
            themeColor === 'vape' ? 'Log vape puff' : 'Log cigarette'
          }
          style={({ pressed }) => [
            styles.button,
            styles.logButton,
            { backgroundColor: theme[themeColor] },
            pressed && styles.buttonPressed,
          ]}
        >
          <ThemedText type="buttonLabel" themeColor="background">
            + Log
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={onUndo}
          disabled={!canUndo}
          accessibilityRole="button"
          accessibilityLabel={
            themeColor === 'vape'
              ? 'Undo last vape puff'
              : 'Undo last cigarette'
          }
          style={({ pressed }) => [
            styles.button,
            styles.undoButton,
            { backgroundColor: theme.backgroundSelected },
            canUndo && pressed && styles.buttonPressed,
            !canUndo && styles.buttonDisabled,
          ]}
        >
          <ThemedText type="buttonLabel">
            Undo
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: Spacing.three,
    gap: Spacing.two,
    borderRadius: Spacing.three,
  },
  actionRow: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    gap: Spacing.two,
  },
  button: {
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logButton: {
    flex: 2,
  },
  undoButton: {
    flex: 1,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
