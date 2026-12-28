
import { StyleSheet, Text, View } from 'react-native';

type StatCardProps = {
  title: string;
  value: string | number;
  icon: string;
  color: string;
};

export default function StatCard({
  title,
  value,
  icon,
  color,
}: StatCardProps) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: color + '20' },
        ]}
      >
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E8EDF3',
    marginHorizontal: 4,
    alignItems: 'center',
    minHeight: 125,
    justifyContent: 'center',
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 19,
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  title: {
    fontSize: 11,
    color: '#778397',
    marginTop: 4,
    textAlign: 'center',
  },
});
