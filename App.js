import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  const [selectedSubject, setSelectedSubject] = React.useState(null);

  const subjects = [
    { id: 1, name: 'Biochemia i biofizyka', date: '20.06', status: 'DO WRANIA', color: '#FFF4E6', textColor: '#8B6914' },
    { id: 2, name: 'Etyka', date: '21.06', status: 'DO WRANIA', color: '#E8F0FF', textColor: '#4A5F8D' },
    { id: 3, name: 'Fizjologia', date: '21.06', status: 'OPRACOWANO', color: '#FFE6CC', textColor: '#8B5A2B' },
    { id: 4, name: 'Organizacja pracy', date: '22.06', status: 'OPRACOWANO', color: '#F0E6FF', textColor: '#6B4C9A' },
    { id: 5, name: 'Anatomia', date: '25.06', status: 'OPRACOWANO', color: '#FFE6F0', textColor: '#8B3A62' },
    { id: 6, name: 'Psychologia', date: '25.06', status: 'OPRACOWANO', color: '#E6F5FF', textColor: '#4A6B8D' },
    { id: 7, name: 'Badania fizykalne', date: '26.06', status: 'DO WRANIA', color: '#E6F9F0', textColor: '#2B6B4C' },
    { id: 8, name: 'Podstawy Pielęgniarstwa', date: '29.06', status: 'DO WRANIA', color: '#E6F5E6', textColor: '#4A8D4A' },
  ];

  const renderSubjectCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.color }]}
      onPress={() => setSelectedSubject(item)}
    >
      <View style={styles.cardContent}>
        <View style={styles.statusBadge}>
          <Text style={[styles.statusText, { color: item.textColor }]}>{item.status}</Text>
        </View>
      </View>
      <Text style={[styles.date, { color: item.textColor }]}>{item.date}</Text>
      <Text style={[styles.subjectName, { color: item.textColor }]}>{item.name}</Text>
    </TouchableOpacity>
  );

  if (selectedSubject) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setSelectedSubject(null)}>
            <MaterialCommunityIcons name="chevron-left" size={30} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{selectedSubject.name}</Text>
        </View>

        <ScrollView style={styles.detailContent}>
          <View style={styles.tabsContainer}>
            <TouchableOpacity style={[styles.tab, styles.tabActive]}>
              <MaterialCommunityIcons name="book" size={24} color="#5B9EFF" />
              <Text style={styles.tabText}>Teoria</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <MaterialCommunityIcons name="pencil" size={24} color="#999" />
              <Text style={[styles.tabText, { color: '#999' }]}>Praktyka</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <MaterialCommunityIcons name="file-pdf" size={24} color="#999" />
              <Text style={[styles.tabText, { color: '#999' }]}>Materiały</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contentBox}>
            <Text style={styles.contentTitle}>Pytania teorii:</Text>
            <Text style={styles.contentText}>1. Czym się zajmuje {selectedSubject.name.toLowerCase()}?</Text>
            <Text style={styles.contentText}>2. Jakie są główne zagadnienia?</Text>
            <Text style={styles.contentText}>3. Co musisz wiedzieć na egzaminie?</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="book-open" size={30} color="#5B9EFF" />
        <Text style={styles.headerTitle}>SPRZĄTAM BURDEL</Text>
      </View>
      <Text style={styles.subtitle}>PIELĘGNIARSTWO</Text>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>PRZEDMIOTY W SESJI:</Text>
        <FlatList
          data={subjects}
          renderItem={renderSubjectCard}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          numColumns={2}
          columnWrapperStyle={styles.row}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#1A2847',
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  subtitle: {
    backgroundColor: '#1A2847',
    color: '#7A8BA0',
    fontSize: 14,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  scrollView: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#7A8BA0',
    marginVertical: 15,
    marginLeft: 8,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  card: {
    flex: 1,
    marginHorizontal: 6,
    padding: 16,
    borderRadius: 12,
    justifyContent: 'space-between',
    minHeight: 150,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusBadge: {
    backgroundColor: '#00000020',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 12,
    marginTop: 12,
    opacity: 0.7,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  detailContent: {
    flex: 1,
    padding: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#E8F0FF',
    borderRadius: 12,
    padding: 8,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 12,
    color: '#5B9EFF',
    marginTop: 4,
    fontWeight: 'bold',
  },
  contentBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A2847',
    marginBottom: 12,
  },
  contentText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default HomeScreen;