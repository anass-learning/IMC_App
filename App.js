import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  // Image mapping based on BMI category
  const images = {
    maigreur: require('./assets/images/a1.png'),
    normal: require('./assets/images/a2.png'),
    surpoids: require('./assets/images/a3.png'),
    obesite_moderee: require('./assets/images/a4.png'),
    obesite_severe: require('./assets/images/a5.png'),
  };

  const calculateBMI = () => {
    if (weight && height) {
      const weightNum = parseFloat(weight);
      const heightNum = parseFloat(height) / 100; // Convert cm to m
      
      if (weightNum > 0 && heightNum > 0) {
        const bmiValue = weightNum / (heightNum * heightNum);
        setBmi(bmiValue.toFixed(2));
        
        // Determine category
        if (bmiValue < 18.5) {
          setCategory('maigreur');
        } else if (bmiValue >= 18.5 && bmiValue < 25) {
          setCategory('normal');
        } else if (bmiValue >= 25 && bmiValue < 30) {
          setCategory('surpoids');
        } else if (bmiValue >= 30 && bmiValue < 40) {
          setCategory('obesite_moderee');
        } else {
          setCategory('obesite_severe');
        }
      }
    }
  };

  const getCategoryText = () => {
    switch (category) {
      case 'maigreur':
        return 'Maigreur';
      case 'normal':
        return 'Normal';
      case 'surpoids':
        return 'Surpoids';
      case 'obesite_moderee':
        return 'Obésité Modérée';
      case 'obesite_severe':
        return 'Obésité Sévère';
      default:
        return '';
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>IMC For II-Master BDCC 1</Text>
        </View>

        {/* Question Image */}
        <View style={styles.questionContainer}>
          <Image
            source={require('./assets/images/i.png')}
            style={styles.questionImage}
            resizeMode="contain"
          />
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <Text style={styles.label}>Poids</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez votre poids"
              placeholderTextColor="#ccc"
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
            />
            <Text style={styles.unit}>Kg</Text>
          </View>

          <View style={styles.inputRow}>
            <Text style={styles.label}>Taille</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez votre taille"
              placeholderTextColor="#ccc"
              keyboardType="numeric"
              value={height}
              onChangeText={setHeight}
            />
            <Text style={styles.unit}>Cm</Text>
          </View>
        </View>

        {/* Calculate Button */}
        <TouchableOpacity style={styles.button} onPress={calculateBMI}>
          <Text style={styles.buttonText}>Calculer IMC</Text>
        </TouchableOpacity>

        {/* Result */}
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            Votre IMC est: {bmi ? bmi : ''}
          </Text>
          {category && (
            <Text style={styles.categoryText}>{getCategoryText()}</Text>
          )}
        </View>

        {/* Image Display */}
        {category && (
          <View style={styles.imageContainer}>
            <Image
              source={images[category]}
              style={styles.bodyImage}
              resizeMode="contain"
            />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  header: {
    paddingVertical: 20,
    paddingTop: 50,
    alignItems: 'center',
  },
  headerText: {
    color: '#0c0202ff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  questionContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  questionImage: {
    width: 125,
    height: 25,
  },
  inputContainer: {
    paddingHorizontal: 30,
    marginBottom: 30,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    width: 80,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    paddingVertical: 5,
  },
  unit: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    width: 50,
    textAlign: 'right',
  },
  button: {
    backgroundColor: '#7c6ba6',
    marginHorizontal: 50,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  categoryText: {
    fontSize: 18,
    color: '#7c6ba6',
    marginTop: 10,
    fontWeight: '600',
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  bodyImage: {
    width: 150,
    height: 200,
  },
});
