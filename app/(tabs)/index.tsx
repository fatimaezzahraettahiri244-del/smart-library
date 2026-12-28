
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { getBooks } from '../../services/bookService';
import { getLibraryStats } from '../../services/loanService';
import { Book } from '../../types/book';

import BookCard from '../../components/BookCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import StatCard from '../../components/StatCard';

type Stats = {
  totalBooks: number;
  availableCopies: number;
  activeLoans: number;
  completedLoans: number;
};

export default function HomeScreen() {
  const router = useRouter();

  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalBooks: 0,
    availableCopies: 0,
    activeLoans: 0,
    completedLoans: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadHomeData = async () => {
    try {
      setError('');

      const [booksData, statsData] = await Promise.all([
        getBooks(),
        getLibraryStats(),
      ]);

      setBooks(booksData);
      setStats(statsData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load library data.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHomeData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadHomeData();
  };

  const openBook = (book: Book) => {
    router.push({
      pathname: '/book-details',
      params: {
        id: book.id,
        title: book.title,
        author: book.author,
        category: book.category,
        totalCopies: String(book.totalCopies),
        activeLoans: String(book.activeLoans),
        availableCopies: String(book.availableCopies),
        description: book.description,
        publishedYear: String(book.publishedYear),
      },
    } as any);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      }
    >
      <ScreenHeader
        title="SmartLibrary"
        subtitle="Your university library, one tap away."
        icon="book-open"
      />

      <View style={styles.welcomeBox}>
        <Text style={styles.welcomeTitle}>
          Welcome to SmartLibrary!
        </Text>
        <Text style={styles.welcomeText}>
          Discover books, manage loans and explore your university library.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/(tabs)/two' as any)}
        >
          <Text style={styles.primaryButtonText}>
            Explore Catalogue →
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Library Overview</Text>
        <Text style={styles.sectionSubtitle}>
          Live library statistics
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.loader}
        />
      ) : error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadHomeData}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.statsGrid}>
            <StatCard
              title="Total Copies"
              value={stats.totalBooks}
              icon="library"
              color="#2563EB"
            />
            <StatCard
              title="Available"
              value={stats.availableCopies}
              icon="book-open"
              color="#16A34A"
            />
            <StatCard
              title="Active Loans"
              value={stats.activeLoans}
              icon="book"
              color="#EA580C"
            />
            <StatCard
              title="Returned"
              value={stats.completedLoans}
              icon="check-circle"
              color="#7C3AED"
            />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recently Added</Text>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/two' as any)}
            >
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>

          {books.length === 0 ? (
            <EmptyState
              title="No books available"
              message="The catalogue is currently empty."
              icon="book-open"
            />
          ) : (
            books.slice(0, 3).map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                available={book.availableCopies}
                totalCopies={book.totalCopies}
                onPress={() => openBook(book)}
              />
            ))
          )}
        </>
      )}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => router.push('/add-book' as any)}
        >
          <Text style={styles.actionIcon}>＋</Text>
          <Text style={styles.actionText}>Add Book</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/three' as any)}
        >
          <Text style={styles.actionIcon}>▤</Text>
          <Text style={styles.actionText}>My Loans</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/two' as any)}
        >
          <Text style={styles.actionIcon}>⌕</Text>
          <Text style={styles.actionText}>Catalogue</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        SmartLibrary © 2026 - University Library Management
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  welcomeBox: {
    backgroundColor: '#142D4E',
    padding: 22,
    borderRadius: 18,
    marginTop: 20,
    marginBottom: 25,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  welcomeText: {
    color: '#DCE6F2',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  primaryButtonText: {
    color: '#142D4E',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionHeader: {
    marginTop: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  sectionSubtitle: {
    color: '#718096',
    fontSize: 13,
    marginTop: 4,
  },
  seeAll: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  loader: {
    marginVertical: 35,
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    borderRadius: 12,
  },
  errorText: {
    color: '#B91C1C',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#142D4E',
    padding: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  actionIcon: {
    fontSize: 25,
    color: '#2563EB',
    marginBottom: 8,
  },
  actionText: {
    color: '#142D4E',
    fontWeight: '600',
    fontSize: 12,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 30,
  },
});
