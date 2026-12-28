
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

import { updateBook } from '../services/bookService';
import { UpdateBookInput } from '../types/book';

const categories = [
  'Programming',
  'Computer Science',
  'Database',
  'Artificial Intelligence',
  'Personal Development',
  'Novel',
  'Business',
];

export default function EditBookScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    id: string;
    title: string;
    author: string;
    category: string;
    totalCopies: string;
    activeLoans: string;
    description: string;
    publishedYear: string;
  }>();

  const [title, setTitle] = useState(params.title || '');
  const [author, setAuthor] = useState(params.author || '');
  const [category, setCategory] = useState(params.category || '');
  const [totalCopies, setTotalCopies] = useState(
    params.totalCopies || '1'
  );
  const [description, setDescription] = useState(
    params.description || ''
  );
  const [publishedYear, setPublishedYear] = useState(
    params.publishedYear || '2026'
  );

  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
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
    const activeLoans = Number(params.activeLoans || 0);

    if (!Number.isInteger(copies) || copies < 1) {
      Alert.alert('Invalid Copies', 'Enter a valid number of copies.');
      return;
    }

    if (copies < activeLoans) {
      Alert.alert(
        'Invalid Copies',
        `There are already ${activeLoans} active loans. Total copies cannot be lower than active loans.`
      );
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

    const bookData: UpdateBookInput = {
      title: title.trim(),
      author: author.trim(),
      category,
      totalCopies: copies,
      description: description.trim(),
      publishedYear: year,
    };

    try {
      setLoading(true);

      await updateBook(params.id, bookData);

      Alert.alert(
        'Success!',
        'Book information updated successfully.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(tabs)/two' as any),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Update Failed',
        error instanceof Error
          ? error.message
          : 'Unable to update the book.'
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
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headerIcon}>✎</Text>
        <Text style={styles.headerTitle}>Edit Book</Text>
        <Text style={styles.headerSubtitle}>
          Update the information of this book.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Book Title *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Book title"
        />

        <Text style={styles.label}>Author *</Text>
        <TextInput
          style={styles.input}
          value={author}
          onChangeText={setAuthor}
          placeholder="Author name"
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
          value={totalCopies}
          onChangeText={setTotalCopies}
          keyboardType="numeric"
          placeholder="Number of copies"
        />

        <Text style={styles.helper}>
          Active loans: {params.activeLoans || '0'}
        </Text>

        <Text style={styles.label}>Publication Year *</Text>
        <TextInput
          style={styles.input}
          value={publishedYear}
          onChangeText={setPublishedYear}
          keyboardType="numeric"
          placeholder="Publication year"
        />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          placeholder="Book description"
        />

        <TouchableOpacity
          style={[styles.saveButton, loading && styles.disabled]}
          onPress={handleUpdate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>
              Save Changes
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={loading}
        >
          <Text style={styles.cancelText}>Cancel</Text>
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
    marginBottom: 12,
  },
  backText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 15,
  },
  header: {
    backgroundColor: '#142D4E',
    padding: 23,
    borderRadius: 17,
    marginBottom: 20,
  },
  headerIcon: {
    color: '#FFFFFF',
    fontSize: 32,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DCE6F2',
    marginTop: 8,
    fontSize: 13,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 19,
  },
  label: {
    color: '#142D4E',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 9,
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
  helper: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 7,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  disabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  cancelText: {
    color: '#64748B',
    fontWeight: '600',
  },
});
