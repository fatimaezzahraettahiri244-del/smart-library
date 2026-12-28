
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { getBooks } from '../../services/bookService';
import type { Book } from '../../types/book';

import BookCard from '../../components/BookCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';

const categories = [
  'All',
  'Programming',
  'Computer Science',
  'Personal Development',
  'Fiction',
  'Database',
  'Artificial Intelligence',
  'Finance',
];

export default function CatalogueScreen() {
  const router = useRouter();

  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadBooks() {
      try {
        setLoading(true);
        setError('');

        const result = await getBooks({
          search: search.trim() || undefined,
          category: category === 'All' ? undefined : category,
          availableOnly,
        });

        if (isMounted) {
          setBooks(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load books.',
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadBooks();

    return () => {
      isMounted = false;
    };
  }, [search, category, availableOnly, retry]);

  function openBook(book: Book) {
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
    });
  }

  function renderBook({ item }: { item: Book }) {
    return (
      <BookCard
        title={item.title}
        author={item.author}
        category={item.category}
        available={item.availableCopies}
        totalCopies={item.totalCopies}
        onPress={() => openBook(item)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={renderBook}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <ScreenHeader
              title="Book Catalogue"
              subtitle="Discover and explore our collection"
              icon="📚"
            />

            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>🔍</Text>

              <TextInput
                style={styles.searchInput}
                placeholder="Search by title or author..."
                placeholderTextColor="#9AA6B5"
                value={search}
                onChangeText={setSearch}
              />
            </View>

            <Text style={styles.sectionTitle}>
              Categories
            </Text>

            <FlatList
              horizontal
              data={categories}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesList}
              renderItem={({ item }) => {
                const selected = category === item;

                return (
                  <Pressable
                    onPress={() => setCategory(item)}
                    style={[
                      styles.categoryButton,
                      selected && styles.selectedCategory,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.selectedCategoryText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              }}
            />

            <Pressable
              style={styles.filterButton}
              onPress={() => setAvailableOnly(!availableOnly)}
            >
              <View
                style={[
                  styles.checkbox,
                  availableOnly && styles.checkboxSelected,
                ]}
              >
                {availableOnly && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>

              <Text style={styles.filterText}>
                Show available books only
              </Text>
            </Pressable>

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>
                Books
              </Text>

              <Text style={styles.resultsCount}>
                {books.length} results
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <View style={styles.center}>
              <ActivityIndicator
                size="large"
                color="#142D4E"
              />
              <Text style={styles.loadingText}>
                Loading books...
              </Text>
            </View>
          ) : error ? (
            <View style={styles.center}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorTitle}>
                Something went wrong
              </Text>
              <Text style={styles.errorMessage}>
                {error}
              </Text>

              <Pressable
                style={styles.retryButton}
                onPress={() => setRetry((value) => value + 1)}
              >
                <Text style={styles.retryText}>
                  Try Again
                </Text>
              </Pressable>
            </View>
          ) : (
            <EmptyState
              title="No Books Found"
              message="Try another search or change your filters."
              icon="📚"
            />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
  listContent: {
    padding: 20,
    paddingBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 50,
    borderWidth: 1,
    borderColor: '#E5EAF0',
    marginBottom: 22,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#142D4E',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 12,
  },
  categoriesList: {
    paddingBottom: 12,
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5EAF0',
  },
  selectedCategory: {
    backgroundColor: '#142D4E',
    borderColor: '#142D4E',
  },
  categoryText: {
    fontSize: 12,
    color: '#52647A',
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 22,
  },
  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#9AA6B5',
    marginRight: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#142D4E',
    borderColor: '#142D4E',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  filterText: {
    fontSize: 12,
    color: '#52647A',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultsCount: {
    color: '#8995A5',
    fontSize: 12,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    marginTop: 20,
  },
  loadingText: {
    color: '#778397',
    marginTop: 12,
    fontSize: 13,
  },
  errorIcon: {
    fontSize: 35,
    marginBottom: 12,
  },
  errorTitle: {
    color: '#D94B4B',
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 8,
  },
  errorMessage: {
    color: '#778397',
    textAlign: 'center',
    fontSize: 12,
  },
  retryButton: {
    backgroundColor: '#142D4E',
    paddingHorizontal: 25,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 18,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
