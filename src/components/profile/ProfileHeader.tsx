import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing } from '@/constants/theme';
import { useFitness } from '@/context/FitnessContext';
import { useTheme } from '@/hooks/use-theme';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

interface ProfileHeaderProps {
  onEditProfile?: () => void;
}

function getInitials(fullName?: string): string {
  const cleaned = fullName?.trim();
  if (!cleaned) return 'GU';

  const parts = cleaned.split(/\s+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return initials || 'GU';
}

export function ProfileHeader({ onEditProfile }: ProfileHeaderProps) {
  const { userProfile, isLoading } = useFitness();
  const { colorScheme } = useTheme();
  const [imageError, setImageError] = useState(false);

  const palette = colorScheme === 'dark' ? Colors.dark : Colors.light;

  useEffect(() => {
    setImageError(false);
  }, [userProfile?.avatarUrl]);

  const renderAvatar = () => {
    if (isLoading) {
      return (
        <ThemedView
          style={[
            styles.avatarPlaceholder,
            { backgroundColor: palette.backgroundElement },
          ]}
          type="backgroundElement"
        >
          <ActivityIndicator size="small" color={palette.textSecondary} />
        </ThemedView>
      );
    }

    if (userProfile?.avatarUrl && !imageError) {
      return (
        <Image
          source={{ uri: userProfile.avatarUrl }}
          style={styles.avatar}
          onError={() => setImageError(true)}
        />
      );
    }

    const initials = getInitials(userProfile?.fullName);

    return (
      <ThemedView
        style={[
          styles.avatarPlaceholder,
          { backgroundColor: palette.backgroundElement },
        ]}
        type="backgroundElement"
      >
        <ThemedText type="title" style={styles.avatarInitials}>
          {initials}
        </ThemedText>
      </ThemedView>
    );
  };

  return (
    <ThemedView
      style={[
        styles.headerContainer,
        { borderBottomColor: palette.backgroundSelected },
      ]}
      type="background"
    >
      <View style={styles.avatarContainer}>{renderAvatar()}</View>

      <View style={styles.textContainer}>
        {isLoading ? (
          <ThemedView
            style={[
              styles.textPlaceholder,
              { backgroundColor: palette.backgroundElement },
            ]}
            type="backgroundElement"
          />
        ) : (
          <ThemedText type="title" style={styles.fullName} numberOfLines={1}>
            {userProfile?.fullName?.trim() || 'Guest User'}
          </ThemedText>
        )}

        {isLoading ? (
          <ThemedView
            style={[
              styles.textPlaceholderSmall,
              { backgroundColor: palette.backgroundElement },
            ]}
            type="backgroundElement"
          />
        ) : (
          userProfile?.handle && (
            <ThemedText
              type="small"
              themeColor="textSecondary"
              numberOfLines={1}
            >
              {userProfile.handle}
            </ThemedText>
          )
        )}
      </View>

      {!isLoading && onEditProfile && (
        <TouchableOpacity
          onPress={onEditProfile}
          activeOpacity={0.75}
          style={[
            styles.editButton,
            {
              backgroundColor: palette.backgroundElement,
              borderColor: palette.backgroundSelected,
            },
          ]}
        >
          <ThemedText type="small" style={styles.editButtonText}>
            Edit
          </ThemedText>
        </TouchableOpacity>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.four,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  avatarContainer: {
    marginRight: Spacing.three,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontWeight: '700',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  fullName: {
    marginBottom: 4,
  },
  textPlaceholder: {
    height: 24,
    width: 150,
    borderRadius: 6,
    marginBottom: 6,
  },
  textPlaceholderSmall: {
    height: 16,
    width: 110,
    borderRadius: 6,
  },
  editButton: {
    paddingHorizontal: Spacing.three,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    marginLeft: Spacing.two,
  },
  editButtonText: {
    fontWeight: '600',
  },
});