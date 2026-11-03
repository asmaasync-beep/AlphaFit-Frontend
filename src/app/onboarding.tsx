import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  // Form States
  const [gender, setGender] = useState('Male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('Build Muscle');
  const [level, setLevel] = useState('Beginner');
  const [schedule, setSchedule] = useState('3 days');

  const handleContinue = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Step 3 ke baad user tabs/home par chala jaye ga
      router.replace('/(tabs)/home' as any);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Top Header with Back button and Progress Bars */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, step >= 1 && styles.activeBar]} />
          <View style={[styles.progressBar, step >= 2 && styles.activeBar]} />
          <View style={[styles.progressBar, step >= 3 && styles.activeBar]} />
        </View>
      </View>

      <Text style={styles.stepText}>Step {step} of 3</Text>

      {/* STEP 1: Tell us about yourself */}
      {step === 1 && (
        <View style={styles.stepContainer}>
          <Text style={styles.title}>Tell us about yourself</Text>
          <Text style={styles.subtitle}>This helps us personalise your workouts.</Text>

          {/* Gender Selector */}
          <View style={styles.row}>
            {['Male', 'Female', 'Other'].map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.pillButton, gender === g && styles.activePill]}
                onPress={() => setGender(g)}
              >
                <Text style={[styles.pillText, gender === g && styles.activePillText]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Age Input */}
          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>Age (years)</Text>
            <TextInput
              style={styles.textInput}
              keyboardType="numeric"
              placeholder="e.g., 24"
              placeholderTextColor="#666"
              value={age}
              onChangeText={setAge}
            />
          </View>

          {/* Height & Weight Row */}
          <View style={styles.rowInputs}>
            <View style={styles.halfCard}>
              <Text style={styles.inputLabel}>Height (cm)</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                placeholder="175"
                placeholderTextColor="#666"
                value={height}
                onChangeText={setHeight}
              />
            </View>
            <View style={styles.halfCard}>
              <Text style={styles.inputLabel}>Weight (kg)</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                placeholder="72"
                placeholderTextColor="#666"
                value={weight}
                onChangeText={setWeight}
              />
            </View>
          </View>
        </View>
      )}

      {/* STEP 2: What's your main goal? */}
      {step === 2 && (
        <View style={styles.stepContainer}>
          <Text style={styles.title}>What's your main goal?</Text>
          <Text style={styles.subtitle}>We'll recommend workouts that match it.</Text>

          {[
            { title: 'Lose Weight', desc: 'Burn fat and get lean' },
            { title: 'Build Muscle', desc: 'Gain strength and muscle mass' },
            { title: 'Maintain Weight', desc: 'Keep active and healthy' },
          ].map((item) => (
            <TouchableOpacity
              key={item.title}
              style={[styles.goalCard, selectedGoal === item.title && styles.activeGoalCard]}
              onPress={() => setSelectedGoal(item.title)}
            >
              <View>
                <Text style={[styles.goalTitle, selectedGoal === item.title && styles.activeGoalTitle]}>
                  {item.title}
                </Text>
                <Text style={styles.goalDesc}>{item.desc}</Text>
              </View>
              {selectedGoal === item.title && <Ionicons name="checkmark-circle" size={24} color="#10B981" />}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* STEP 3: Your level & schedule */}
      {step === 3 && (
        <View style={styles.stepContainer}>
          <Text style={styles.title}>Your level & schedule</Text>
          <Text style={styles.subtitle}>You can change this anytime in Profile</Text>

          {[
            { title: 'Beginner', desc: 'New to working out' },
            { title: 'Intermediate', desc: 'Train 1-3 times a week' },
            { title: 'Advanced', desc: 'Train 4+ times a week' },
          ].map((item) => (
            <TouchableOpacity
              key={item.title}
              style={[styles.goalCard, level === item.title && styles.activeGoalCard]}
              onPress={() => setLevel(item.title)}
            >
              <View>
                <Text style={[styles.goalTitle, level === item.title && styles.activeGoalTitle]}>
                  {item.title}
                </Text>
                <Text style={styles.goalDesc}>{item.desc}</Text>
              </View>
              {level === item.title && <Ionicons name="checkmark-circle" size={24} color="#10B981" />}
            </TouchableOpacity>
          ))}

          <Text style={styles.sectionHeader}>Weekly Schedule</Text>
          <View style={styles.row}>
            {['2 days', '3 days', '4 days', '5 days'].map((d) => (
              <TouchableOpacity
                key={d}
                style={[styles.schedulePill, schedule === d && styles.activePill]}
                onPress={() => setSchedule(d)}
              >
                <Text style={[styles.pillText, schedule === d && styles.activePillText]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Bottom Button */}
      <TouchableOpacity style={styles.mainButton} onPress={handleContinue}>
        <Text style={styles.mainButtonText}>{step === 3 ? 'Finish Setup' : 'Continue'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    padding: 24,
    paddingTop: 60,
  },
    header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  progressBarContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#2A2A2A',
    borderRadius: 2,
  },
  activeBar: {
    backgroundColor: '#10B981',
  },
  stepText: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
  },
  stepContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  pillButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  schedulePill: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  activePill: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  pillText: {
    color: '#fff',
    fontWeight: '600',
  },
  activePillText: {
    color: '#000',
  },
  inputCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  inputLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 6,
  },
  textInput: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 16,
  },
  halfCard: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  goalCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  activeGoalCard: {
    borderColor: '#10B981',
    backgroundColor: '#1A2E26',
  },
  goalTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  activeGoalTitle: {
    color: '#10B981',
  },
  goalDesc: {
    color: '#888',
    fontSize: 12,
  },
  sectionHeader: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 12,
  },
  mainButton: {
    backgroundColor: '#10B981',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 'auto',
  },
  mainButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});