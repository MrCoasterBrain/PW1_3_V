import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';

const SKILLS = ['JavaScript', 'React', 'React Native', 'UI/UX', 'Team Lead'];

export default function App() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      {/* ScrollView: карточка прокручивается, если не помещается на экран */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Карточка */}
        <View style={styles.card}>
          {/* Аватар */}
          <Image
            style={styles.avatar}
            source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
            resizeMode="cover"
          />

          {/* Текстовый блок */}
          <View style={styles.textContainer}>
            <Text style={styles.name}>Егор Панин</Text>
            <Text style={styles.title}>Senior Frontend Developer</Text>
            <Text style={styles.bio}>
              Люблю <Text style={styles.bioBold}>React Native</Text>,{' '}
              <Text style={styles.bioItalic}>путешествия</Text> и кофе.
              Разрабатываю мобильные приложения уже{' '}
              <Text style={styles.bioBold}>5 лет</Text>.
            </Text>
          </View>

          {/* Навыки */}
          <Text style={styles.sectionTitle}>Навыки</Text>
          <View style={styles.skillsContainer}>
            {SKILLS.map((skill) => (
              <Text key={skill} style={styles.skill}>
                {skill}
              </Text>
            ))}
          </View>

          {/* Кнопка */}
          <TouchableOpacity
            style={[styles.button, subscribed && styles.buttonActive]}
            activeOpacity={0.7}
            onPress={() => setSubscribed(!subscribed)}
          >
            <Text style={[styles.buttonText, subscribed && styles.buttonTextActive]}>
              {subscribed ? 'Вы подписаны' : 'Подписаться'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center', // центрируем карточку по вертикали
    alignItems: 'center', // и по горизонтали
    paddingVertical: 24,
  },
  card: {
    width: '80%',
    maxWidth: 400,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    // Тень для iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    // Тень для Android
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // делаем круг
    marginBottom: 16,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  bioBold: {
    fontWeight: 'bold',
    color: '#555',
  },
  bioItalic: {
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  skillsContainer: {
    flexDirection: 'row', // горизонтальный список
    flexWrap: 'wrap', // перенос на новую строку
    justifyContent: 'center',
    marginBottom: 12,
  },
  skill: {
    backgroundColor: '#E8F0FE',
    color: '#1A56DB',
    fontSize: 13,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    overflow: 'hidden', // чтобы borderRadius работал у Text на iOS
    marginRight: 8,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  buttonActive: {
    backgroundColor: 'white',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  buttonTextActive: {
    color: '#007AFF',
  },
});
