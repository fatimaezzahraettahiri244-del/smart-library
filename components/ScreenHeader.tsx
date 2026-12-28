
import { StyleSheet, Text, View } from 'react-native';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  icon?: string;
};

export default function ScreenHeader({
  title,
  subtitle,
  icon = '📚',
}: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>

        {subtitle ? (
          <Text style={styles.subtitle}>{subtitle}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E8EFF8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },
  icon: {
    fontSize: 23,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  subtitle: {
    fontSize: 13,
    color: '#778397',
    marginTop: 4,
  },
});
