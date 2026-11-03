import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.locationBadge}>
          <Text style={styles.locationText}>🏠 HOME</Text>
        </View>
        <TouchableOpacity>
          <View style={styles.avatarPlaceholder} />
        </TouchableOpacity>
      </View>

      {/* Greeting */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingText}>Good Morning, Ahmed 🔥</Text>
        <Text style={styles.subGreetingText}>Friday, May 1 · Let's crush it today!</Text>
      </View>

      {/* Today's Motive Card */}
      <View style={styles.motiveCard}>
        <View style={styles.badgeRow}>
          <Ionicons name="flash" size={14} color="#10B981" />
          <Text style={styles.badgeText}>Today's motive</Text>
        </View>
        <Text style={styles.motiveText}>Discipline today, strength tomorrow.</Text>
      </View>

      {/* Consistency Score Card */}
      <View style={styles.scoreCard}>
        <View>
          <Text style={styles.cardLabel}>Consistency Score</Text>
          <View style={styles.scoreRow}>
            <Text style={styles.scoreNumber}>96</Text>
            <Text style={styles.scorePositive}>+20% vs last week</Text>
          </View>
        </View>
        <View style={styles.circularProgress}>
          <Text style={styles.circularText}>80%</Text>
        </View>
      </View>

      {/* Today's Plan Card */}
      <View style={styles.planCard}>
        <Text style={styles.cardLabel}>Today's Plan</Text>
        <Text style={styles.planTitle}>Upper Body Strength</Text>
        <Text style={styles.planSub}>30 min · Medium · 220 kcal</Text>
        
        <TouchableOpacity 
          style={styles.workoutButton}
          onPress={() => router.push('/(tabs)/workout' as any)}
        >
          <Text style={styles.workoutButtonText}>Start Workout</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Stats Section */}
      <Text style={styles.sectionTitle}>Quick Stats</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Ionicons name="footsteps" size={18} color="#aaa" />
          <Text style={styles.statValue}>6,342</Text>
          <Text style={styles.statLabel}>Steps</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="flame" size={18} color="#EF4444" />
          <Text style={styles.statValue}>1,240</Text>
          <Text style={styles.statLabel}>Calories</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="moon" size={18} color="#F59E0B" />
          <Text style={styles.statValue}>7.2h</Text>
          <Text style={styles.statLabel}>Sleep</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="barbell" size={18} color="#3B82F6" />
          <Text style={styles.statValue}>72 kg</Text>
          <Text style={styles.statLabel}>Weight</Text>
        </View>
      </View>

      {/* Smart Suggestions */}
      <View style={styles.suggestionCard}>
        <View style={styles.badgeRow}>
          <Ionicons name="flash" size={14} color="#F59E0B" />
          <Text style={styles.suggestionHeader}>Smart Suggestions</Text>
        </View>
        <Text style={styles.suggestionText}>You usually workout at 6 PM. Don't break your streak! 🔥</Text>
        <TouchableOpacity style={styles.insightLink}>
          <Text style={styles.insightText}>→ View all insights</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationBadge: {
    backgroundColor: '#1E2923',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  locationText: {
    color: '#10B981',
    fontWeight: 'bold',
    fontSize: 12,
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#333',
  },
  greetingSection: {
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  subGreetingText: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  motiveCard: {
    backgroundColor: '#1A3324',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  badgeText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
  },
  motiveText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  scoreCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  cardLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 4,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  scoreNumber: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  scorePositive: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '600',
  },
  circularProgress: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circularText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  planCard: {
    backgroundColor: '#1A3324',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  planTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  planSub: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 16,
  },
  workoutButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  workoutButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  statValue: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  statLabel: {
    color: '#888',
    fontSize: 11,
  },
  suggestionCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  suggestionHeader: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '600',
  },
  suggestionText: {
    color: '#ccc',
    fontSize: 13,
    marginVertical: 6,
  },
  insightLink: {
    marginTop: 4,
  },
  insightText: {
    color: '#10B981',
    fontWeight: '600',
    fontSize: 12,
  },
});