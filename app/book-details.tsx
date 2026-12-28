
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { deleteBook, getBookById } from '../services/bookService';
import { createLoan } from '../services/loanService';

export default function BookDetailsScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    id: string;
    title: string;
    author: string;
    category: string;
    totalCopies: string;
    activeLoans: string;
    availableCopies: string;
    description: string;
    publishedYear: string;
  }>();

  const [borrowerName, setBorrowerName] = useState('');
  const [borrowerEmail, setBorrowerEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const available = Number(params.availableCopies || 0);
  const activeLoans = Number(params.activeLoans || 0);

  const handleBorrow = async () => {
    if (!borrowerName.trim() || !borrowerEmail.trim()) {
      Alert.alert('Missing Information', 'Please enter your name and email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(borrowerEmail.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (available <= 0) {
      Alert.alert('Unavailable', 'No copies are currently available.');
      return;
    }

    try {
      setLoading(true);

      await createLoan({
        bookId: params.id,
        borrowerName: borrowerName.trim(),
        borrowerEmail: borrowerEmail.trim(),
      });

      Alert.alert(
        'Success!',
        'The book has been borrowed successfully.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(tabs)/three' as any),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Borrowing Failed',
        error instanceof Error ? error.message : 'Unable to borrow this book.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Book',
      `Are you sure you want to delete "${params.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeleting(true);
              await deleteBook(params.id);

              Alert.alert('Deleted', 'The book has been deleted.', [
                {
                  text: 'OK',
                  onPress: () => router.replace('/(tabs)/two' as any),
                },
              ]);
            } catch (error) {
              Alert.alert(
                'Cannot Delete',
                error instanceof Error
                  ? error.message
                  : 'Unable to delete this book.'
              );
            } finally {
              setDeleting(false);
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    router.push({
      pathname: '/edit-book',
      params: { ...params },
    } as any);
  };

  const refreshBook = async () => {
    try {
      const book = await getBookById(params.id);

      Alert.alert(
        'Current Availability',
        `${book.availableCopies} copies available out of ${book.totalCopies}.`
      );
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'Unable to refresh book.'
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.bookHeader}>
        <Text style={styles.bookIcon}>📚</Text>
        <Text style={styles.title}>{params.title}</Text>
        <Text style={styles.author}>By {params.author}</Text>
        <Text style={styles.category}>{params.category}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Book Information</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Publication Year</Text>
          <Text style={styles.infoValue}>{params.publishedYear}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Total Copies</Text>
          <Text style={styles.infoValue}>{params.totalCopies}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Active Loans</Text>
          <Text style={styles.infoValue}>{activeLoans}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Available Copies</Text>
          <Text style={[
            styles.infoValue,
            { color: available > 0 ? '#16A34A' : '#DC2626' },
          ]}>
            {available}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={refreshBook}
        >
          <Text style={styles.refreshText}>Refresh Availability</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {params.description || 'No description available.'}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Borrow This Book</Text>

        {available > 0 ? (
          <>
            <Text style={styles.formLabel}>Your Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={borrowerName}
              onChangeText={setBorrowerName}
            />

            <Text style={styles.formLabel}>Your Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={borrowerEmail}
              onChangeText={setBorrowerEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TouchableOpacity
              style={[styles.borrowButton, loading && styles.disabled]}
              onPress={handleBorrow}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Borrow Book</Text>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <Text style={styles.unavailableText}>
            Sorry, this book is currently unavailable.
          </Text>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={handleEdit}
        >
          <Text style={styles.buttonText}>Edit Book</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.deleteButton, deleting && styles.disabled]}
          onPress={handleDelete}
          disabled={deleting}
        >
          {deleting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Delete Book</Text>
          )}
        </TouchableOpacity>
      </View>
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
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 15,
    paddingVertical: 8,
  },
  backText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 15,
  },
  bookHeader: {
    backgroundColor: '#142D4E',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 18,
  },
  bookIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  author: {
    color: '#DCE6F2',
    fontSize: 15,
    marginTop: 8,
  },
  category: {
    color: '#FFFFFF',
    backgroundColor: '#2563EB',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 13,
    overflow: 'hidden',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  infoLabel: {
    color: '#64748B',
    fontSize: 13,
  },
  infoValue: {
    color: '#142D4E',
    fontWeight: 'bold',
    fontSize: 13,
  },
  refreshButton: {
    backgroundColor: '#EFF6FF',
    padding: 11,
    borderRadius: 9,
    marginTop: 14,
    alignItems: 'center',
  },
  refreshText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  description: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 23,
  },
  formLabel: {
    color: '#334155',
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 13,
    color: '#142D4E',
  },
  borrowButton: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  unavailableText: {
    color: '#DC2626',
    lineHeight: 22,
  },
  actions: {
    gap: 12,
    marginTop: 5,
  },
  editButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  disabled: {
    opacity: 0.6,
  },
});
