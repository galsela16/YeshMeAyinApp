import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';

const colors = {
  background: '#FDFBF7', 
  primary: '#E06A3B',    
  text: '#222222',       
  textLight: '#777777',  
  cardBg: '#FFFFFF',     
  border: '#EAEAEA',     
};

const INGREDIENTS_DATA = [
  { id: 'eggs', name: 'ביצים', category: 'חלבונים' },
  { id: 'tuna', name: 'טונה בשימורים', category: 'חלבונים' },
  { id: 'chicken', name: 'חזה עוף', category: 'חלבונים' },
  { id: 'onion', name: 'בצל', category: 'ירקות' },
  { id: 'tomato', name: 'עגבנייה', category: 'ירקות' },
  { id: 'potato', name: 'תפוח אדמה', category: 'ירקות' },
  { id: 'pasta', name: 'פסטה', category: 'מזווה' },
  { id: 'rice', name: 'אורז', category: 'מזווה' },
  { id: 'cheese', name: 'גבינה צהובה', category: 'חלבי' },
];

export default function App() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  const toggleIngredient = (id) => {
    if (selectedIngredients.includes(id)) {
      setSelectedIngredients(selectedIngredients.filter(item => item !== id));
    } else {
      setSelectedIngredients([...selectedIngredients, id]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>יש מאין</Text>
        <Text style={styles.subtitle}>מה נבשל היום עם מה שיש?</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>המצרכים שלי</Text>
        
        <View style={styles.grid}>
          {INGREDIENTS_DATA.map((ingredient) => {
            const isSelected = selectedIngredients.includes(ingredient.id);
            return (
              <TouchableOpacity
                key={ingredient.id}
                style={[
                  styles.card,
                  isSelected && styles.cardSelected
                ]}
                activeOpacity={0.7}
                onPress={() => toggleIngredient(ingredient.id)}
              >
                <Text style={[
                  styles.cardText,
                  isSelected && styles.cardTextSelected
                ]}>
                  {ingredient.name}
                </Text>
                <Text style={styles.categoryText}>{ingredient.category}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {selectedIngredients.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.button} activeOpacity={0.9}>
            <Text style={styles.buttonText}>
              בשל לי משהו ({selectedIngredients.length})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 16,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'left',
  },
  subtitle: {
    fontSize: 16,
    color: colors.textLight,
    marginTop: 4,
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingBottom: 100, 
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginVertical: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%', 
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'flex-start',
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#FFF2EC', 
  },
  cardText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  cardTextSelected: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  categoryText: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: colors.background,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});