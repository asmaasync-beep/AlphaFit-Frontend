import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Form States
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');

  // Handle Next Step with Strict Validation
  const handleNext = () => {
    if (step === 1) {
      // Check if name is empty
      if (!name.trim()) {
        Alert.alert("Error", "Please enter your name.");
        return;
      }
      
      // Strict Check: Name should NOT contain numbers
      const hasNumber = /\d/.test(name);
      if (hasNumber) {
        Alert.alert("Invalid Input", "Name cannot contain numbers! Please enter a valid name.");
        return;
      }
      
      setStep(2);
    } else if (step === 2) {
      const ageNum = parseInt(age);
      if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
        Alert.alert("Invalid Input", "Please enter a valid age between 1 and 120 years.");
        return;
      }
      setStep(3);
    } else if (step === 3) {
      const weightNum = parseFloat(weight);
      if (!weight || isNaN(weightNum) || weightNum < 20 || weightNum > 300) {
        Alert.alert("Invalid Input", "Please enter a realistic weight between 20 kg and 300 kg.");
        return;
      }
      // Finish setup and redirect to Home Dashboard
      router.replace('/(tabs)/home');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.stepIndicator}>Step {step} of 3</Text>

        {step === 1 && (
          <View>
            <Text style={styles.title}>What is your name?</Text>
            <Text style={styles.subtitle}>We'd love to know what to call you.</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Ahmed Khan"
              placeholderTextColor="#666"
              value={name}
              onChangeText={setName}
            />
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.title}>How old are you?</Text>
            <Text style={styles.subtitle}>This helps us tailor your fitness plan.</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 25"
              placeholderTextColor="#666"
              keyboardType="numeric"
              maxLength={3}
              value={age}
              onChangeText={setAge}
            />
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={styles.title}>What is your current weight?</Text>
            <Text style={styles.subtitle}>Enter your weight in kilograms (kg).</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 68"
              placeholderTextColor="#666"
              keyboardType="numeric"
              maxLength={3}
              value={weight}
              onChangeText={setWeight}
            />
          </View>
        )}

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {step === 3 ? 'Finish Setup' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  stepIndicator: {
    
    color: '#10B981',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 14,
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#2A2A2A',
    color: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333333',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});