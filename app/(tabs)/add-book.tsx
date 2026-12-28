
import { useRouter } from 'expo-router';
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

import { createBook } from '../../services/bookService';
import { CreateBookInput } from '../../types/book';

const categories = [
  'Programming',
  'Computer Science',
  'Database',
  'Artificial Intelligence',
  'Personal Development',
  'Novel',
  'Business',
];

export default function AddBookScreen() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [totalCopies, setTotalCopies] = useState('1');
  const [description, setDescription] = useState('');
  const [publishedYear, setPublishedYear] = useState('2026');
  const [loading, setLoading] = useState(false);

  const handleAddBook = async () => {
    if (
      !title.trim() ||
      !author.trim() ||
      !category ||
      !description.trim() ||
      !totalCopies.trim() ||
      !publishedYear.trim()
    ) {
      Alert.alert('Missing Information', 'Please complete all fields.');
      return;
    }

    const copies = Number(totalCopies);
    const year = Number(publishedYear);

    if (!Number.isInteger(copies) || copies < 1) {
      Alert.alert('Invalid Copies', 'Enter a valid number of copies.');
      return;
    }

    if (
      !Number.isInteger(year) ||
      year < 1000 ||
      year > 2026
    ) {
      Alert.alert('Invalid Year', 'Enter a valid publication year.');
      return;
    }

    const bookData: CreateBookInput = {
      title: title.trim(),
      author: author.trim(),
      category,
      totalCopies: copies,
      description: description.trim(),
      publishedYear: year,
    };

    try {
      setLoading(true);

      await createBook(bookData);

      Alert.alert(
        'Success!',
        'The book has been added to the library.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(tabs)/two' as any),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error
          ? error.message
          : 'Unable to add the book.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.headerIcon}>＋</Text>
        <Text style={styles.headerTitle}>Add New Book</Text>
        <Text style={styles.headerSubtitle}>
          Complete the information below to add a book to the library.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Book Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter book title"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Author *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter author name"
          placeholderTextColor="#94A3B8"
          value={author}
          onChangeText={setAuthor}
        />

        <Text style={styles.label}>Category *</Text>
        <View style={styles.categories}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.selectedCategory,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.selectedCategoryText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Total Copies *</Text>
        <TextInput
          style={styles.input}
          placeholder="Number of copies"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={totalCopies}
          onChangeText={setTotalCopies}
        />

        <Text style={styles.label}>Publication Year *</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: 2024"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={publishedYear}
          onChangeText={setPublishedYear}
        />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Write a short description about the book..."
          placeholderTextColor="#94A3B8"
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[
            styles.submitButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleAddBook}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>
              ＋ Add Book
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={loading}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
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
  header: {
    backgroundColor: '#142D4E',
    padding: 24,
    borderRadius: 18,
    marginBottom: 22,
  },
  headerIcon: {
    color: '#FFFFFF',
    fontSize: 34,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DCE6F2',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
  },
  label: {
    color: '#142D4E',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 9,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 13,
    color: '#142D4E',
    fontSize: 14,
  },
  descriptionInput: {
    height: 110,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: '#F8FAFC',
  },
  selectedCategory: {
    backgroundColor: '#142D4E',
    borderColor: '#142D4E',
  },
  categoryText: {
    color: '#475569',
    fontSize: 12,
  },
  selectedCategoryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    color: '#64748B',
    fontWeight: '600',
  },
});
