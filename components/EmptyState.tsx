
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

type EmptyStateProps = {
  title?: string;
  message?: string;
  icon?: string;
};

export default function EmptyState({
  title = 'No Results Found',
  message = 'There is nothing to display at the moment.',
  icon = '📭',
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    marginTop: 25,
  },
  iconContainer: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: '#EEF3FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  icon: {
    fontSize: 38,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 13,
    color: '#8995A5',
    textAlign: 'center',
    lineHeight: 20,
  },
});
