
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import { getLoans, returnLoan } from '../../services/loanService';
import type { Loan } from '../../types/loan';

export default function LoansScreen() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [filter, setFilter] = useState<'active' | 'returned'>('active');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [returningId, setReturningId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadLoans() {
      try {
        setLoading(true);
        setError('');

        const result = await getLoans({ status: filter });

        if (isMounted) {
          setLoans(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load loans.',
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadLoans();

    return () => {
      isMounted = false;
    };
  }, [filter, retry]);

  function handleReturn(loan: Loan) {
    Alert.alert(
      'Confirm Return',
      `Are you sure you want to return "${loan.bookTitle}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Return Book',
          onPress: async () => {
            try {
              setReturningId(loan.id);

              await returnLoan(loan.id);

              Alert.alert(
                'Success',
                'The book has been returned successfully.',
              );

              setRetry((value) => value + 1);
            } catch (err) {
              Alert.alert(
                'Error',
                err instanceof Error
                  ? err.message
                  : 'Unable to return this book.',
              );
            } finally {
              setReturningId(null);
            }
          },
        },
      ],
    );
  }

  function renderLoan({ item }: { item: Loan }) {
    const isReturning = returningId === item.id;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.bookIcon}>
            <Text style={styles.icon}>📖</Text>
          </View>

          <View style={styles.bookInfo}>
            <Text style={styles.bookTitle}>
              {item.bookTitle}
            </Text>

            <Text style={styles.borrower}>
              Borrower: {item.borrowerName}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              item.status === 'active'
                ? styles.activeBadge
                : styles.returnedBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                item.status === 'active'
                  ? styles.activeText
                  : styles.returnedText,
              ]}
            >
              {item.status === 'active' ? 'Active' : 'Returned'}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.dateRow}>
          <View>
            <Text style={styles.dateLabel}>Borrow Date</Text>
            <Text style={styles.dateValue}>
              {item.borrowDate}
            </Text>
          </View>

          <View>
            <Text style={styles.dateLabel}>Due Date</Text>
            <Text style={styles.dateValue}>
              {item.dueDate}
            </Text>
          </View>
        </View>

        {item.returnDate && (
          <View style={styles.returnInfo}>
            <Text style={styles.returnLabel}>
              Returned on: {item.returnDate}
            </Text>
          </View>
        )}

        {item.status === 'active' && (
          <Pressable
            style={[
              styles.returnButton,
              isReturning && styles.disabledButton,
            ]}
            disabled={isReturning}
            onPress={() => handleReturn(item)}
          >
            {isReturning ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.returnButtonText}>
                Return Book
              </Text>
            )}
          </Pressable>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={loans}
        keyExtractor={(item) => item.id}
        renderItem={renderLoan}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <ScreenHeader
              title="My Loans"
              subtitle="Manage borrowed and returned books"
              icon="📋"
            />

            <View style={styles.filterContainer}>
              <Pressable
                style={[
                  styles.filterButton,
                  filter === 'active' && styles.selectedFilter,
                ]}
                onPress={() => setFilter('active')}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === 'active' && styles.selectedFilterText,
                  ]}
                >
                  Active Loans
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.filterButton,
                  filter === 'returned' && styles.selectedFilter,
                ]}
                onPress={() => setFilter('returned')}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === 'returned' && styles.selectedFilterText,
                  ]}
                >
                  History
                </Text>
              </Pressable>
            </View>

            <Text style={styles.sectionTitle}>
              {filter === 'active' ? 'Current Borrowings' : 'Loan History'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#142D4E" />
              <Text style={styles.loadingText}>
                Loading loans...
              </Text>
            </View>
          ) : error ? (
            <View style={styles.center}>
              <Text style={styles.errorText}>{error}</Text>

              <Pressable
                style={styles.retryButton}
                onPress={() => setRetry((value) => value + 1)}
              >
                <Text style={styles.retryText}>Try Again</Text>
              </Pressable>
            </View>
          ) : (
            <EmptyState
              title="No Loans Found"
              message="There are no loans in this section yet."
              icon="📭"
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
    paddingBottom: 35,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#E8EDF4',
    padding: 4,
    borderRadius: 12,
    marginBottom: 23,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 9,
  },
  selectedFilter: {
    backgroundColor: '#142D4E',
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  selectedFilterText: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E8EDF3',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookIcon: {
    width: 45,
    height: 48,
    backgroundColor: '#EEF3FA',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  icon: {
    fontSize: 23,
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  borrower: {
    fontSize: 11,
    color: '#8995A5',
    marginTop: 5,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
  },
  activeBadge: {
    backgroundColor: '#FFF1DC',
  },
  returnedBadge: {
    backgroundColor: '#DDF5E8',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  activeText: {
    color: '#D98216',
  },
  returnedText: {
    color: '#168653',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDF0F4',
    marginVertical: 14,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateLabel: {
    fontSize: 10,
    color: '#8995A5',
    marginBottom: 5,
  },
  dateValue: {
    fontSize: 12,
    color: '#142D4E',
    fontWeight: '600',
  },
  returnInfo: {
    marginTop: 12,
  },
  returnLabel: {
    fontSize: 11,
    color: '#168653',
  },
  returnButton: {
    backgroundColor: '#142D4E',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  disabledButton: {
    opacity: 0.6,
  },
  returnButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  center: {
    alignItems: 'center',
    padding: 25,
  },
  loadingText: {
    color: '#778397',
    marginTop: 12,
  },
  errorText: {
    color: '#D94B4B',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#142D4E',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 9,
    marginTop: 15,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
