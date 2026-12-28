
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type BookCardProps = {
  title: string;
  author: string;
  category: string;
  available: number;
  totalCopies: number;
  onPress: () => void;
};

export default function BookCard({
  title,
  author,
  category,
  available,
  totalCopies,
  onPress,
}: BookCardProps) {
  const isAvailable = available > 0;

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.bookIcon}>📚</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.author}>By {author}</Text>

        <View style={styles.footer}>
          <Text style={styles.category}>{category}</Text>

          <Text
            style={[
              styles.status,
              isAvailable ? styles.available : styles.unavailable,
            ]}
          >
            {isAvailable ? 'Available' : 'Unavailable'}
          </Text>
        </View>

        <Text style={styles.copies}>
          {available} / {totalCopies} copies available
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EDF3',
  },
  iconContainer: {
    width: 55,
    height: 65,
    backgroundColor: '#EEF3FA',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },
  bookIcon: {
    fontSize: 27,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 4,
  },
  author: {
    fontSize: 12,
    color: '#778397',
    marginBottom: 9,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 11,
    color: '#52647A',
    backgroundColor: '#F0F3F7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  status: {
    fontSize: 11,
    fontWeight: '600',
  },
  available: {
    color: '#168653',
  },
  unavailable: {
    color: '#D94B4B',
  },
  copies: {
    fontSize: 11,
    color: '#8A97A8',
    marginTop: 7,
  },
  arrow: {
    fontSize: 25,
    color: '#9AA6B5',
    marginLeft: 8,
  },
});
