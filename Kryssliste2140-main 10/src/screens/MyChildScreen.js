/**
 * @fileoverview MyChildScreen - Dedikert skjerm for foreldre
 * Viser kun foreldrenes egne barn med full oversikt og hurtighandlinger
 * @module screens/MyChildScreen
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Linking,
  Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { getChildrenForParent, checkInChild, checkOutChild } from '../data/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Avatar, Card } from '../components';
import { colors } from '../theme';

/** Minimum touch target for tilgjengelighet (WCAG 2.1) */
const MIN_TOUCH_TARGET = 44;

/**
 * MyChildScreen - Hovedskjerm for foreldre
 * Viser oversikt over egne barn med status og hurtighandlinger
 * @param {Object} props - Komponentprops
 * @param {Object} props.navigation - React Navigation objekt
 */
const MyChildScreen = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { isDark } = useTheme();
  
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Theme colors
  const bgColor = isDark ? colors.dark.bg.primary : colors.neutral[50];
  const cardBg = isDark ? colors.dark.surface.default : colors.white;
  const textColor = isDark ? colors.dark.text.primary : colors.neutral[800];
  const subtextColor = isDark ? colors.dark.text.secondary : colors.neutral[500];
  const borderColor = isDark ? colors.dark.border.default : colors.neutral[100];
  const actionsBg = isDark ? colors.dark.bg.tertiary : colors.neutral[50];

  // Laster barn ved oppstart
  useEffect(() => {
    loadMyChildren();
  }, []);

  /**
   * Henter forelderens barn fra Firebase
   * Bruker RBAC til å filtrere kun egne barn
   */
  const loadMyChildren = async () => {
    try {
      console.log('👨‍👩‍👧 MyChildScreen: Henter barn for', user?.email);
      const myChildren = await getChildrenForParent(user?.email);
      setChildren(myChildren);
      console.log('✅ Fant', myChildren.length, 'barn');
    } catch (error) {
      console.error('❌ Feil ved henting av barn:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  /**
   * Håndterer pull-to-refresh
   */
  const onRefresh = () => {
    setRefreshing(true);
    loadMyChildren();
  };

  /**
   * Sjekker inn et barn
   * @param {Object} child - Barnobjekt
   */
  const handleCheckIn = async (child) => {
    try {
      await checkInChild(child.id, user?.name);
      loadMyChildren(); // Oppdater listen
    } catch (error) {
      console.error('Feil ved innsjekking:', error);
    }
  };

  /**
   * Sjekker ut et barn
   * @param {Object} child - Barnobjekt
   */
  const handleCheckOut = async (child) => {
    try {
      await checkOutChild(child.id, user?.name);
      loadMyChildren();
    } catch (error) {
      console.error('Feil ved utsjekking:', error);
    }
  };

  /**
   * Åpner e-postklient for å kontakte barnehagen
   * @param {string} email - E-postadresse
   */
  const handleContact = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

  /**
   * Formaterer dagens dato
   * @returns {string} Formatert dato
   */
  const getFormattedDate = () => {
    const locale = i18n.language === 'nb' ? 'nb-NO' : i18n.language === 'en' ? 'en-US' : i18n.language;
    return new Date().toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  };

  /**
   * Rendrer et barnekort med status og handlinger
   * @param {Object} child - Barnobjekt
   */
  const renderChildCard = (child) => (
    <Card key={child.id} style={styles.childCard}>
      {/* Header med barn-info */}
      <TouchableOpacity
        style={styles.childHeader}
        onPress={() => navigation.navigate('ChildProfile', { id: child.id })}
        accessibilityRole="button"
        accessibilityLabel={`${t('myChild.profile')} ${child.name}`}
      >
        <View style={styles.childAvatarContainer}>
          <Avatar
            initials={child.avatar}
            size="xlarge"
            variant={child.isCheckedIn ? 'success' : 'neutral'}
          />
          {/* Status-indikator */}
          <View style={[
            styles.statusIndicator,
            { borderColor: cardBg },
            child.isCheckedIn ? styles.statusIndicatorActive : styles.statusIndicatorInactive
          ]} />
        </View>
        
        <View style={styles.childInfo}>
          <Text style={[styles.childName, { color: textColor }]}>{child.name}</Text>
          <Text style={[styles.childMeta, { color: subtextColor }]}>
            {child.age} {t('myChild.years')} • {child.group}
          </Text>
          
          {/* Status-badge */}
          <View style={[
            styles.statusBadge,
            child.isCheckedIn 
              ? { backgroundColor: isDark ? colors.dark.success.muted : colors.success[50] }
              : { backgroundColor: isDark ? colors.dark.bg.tertiary : colors.neutral[100] }
          ]}>
            <Ionicons
              name={child.isCheckedIn ? 'checkmark-circle' : 'home'}
              size={16}
              color={child.isCheckedIn 
                ? (isDark ? colors.dark.success.default : colors.success[600])
                : subtextColor}
            />
            <Text style={[
              styles.statusText,
              child.isCheckedIn 
                ? { color: isDark ? colors.dark.success.default : colors.success[700] }
                : { color: subtextColor }
            ]}>
              {child.isCheckedIn 
                ? `${t('myChild.inKindergarten')} ${child.checkedInAt}` 
                : `${t('myChild.pickedUp')} ${child.checkedOutAt || ''}`}
            </Text>
          </View>
        </View>
        
        <Ionicons name="chevron-forward" size={24} color={subtextColor} />
      </TouchableOpacity>

      {/* Hurtighandlinger */}
      <View style={[styles.actionsContainer, { backgroundColor: actionsBg, borderTopColor: borderColor }]}>
        <Text style={[styles.actionsTitle, { color: subtextColor }]}>{t('myChild.quickActions')}</Text>
        
        <View style={styles.actionButtons}>
          {/* Sjekk inn/ut knapp */}
          {child.isCheckedIn ? (
            <TouchableOpacity
              style={[styles.actionButton, styles.checkOutButton, { 
                backgroundColor: isDark ? colors.dark.surface.default : colors.white,
                borderColor: isDark ? colors.dark.danger.default : colors.red[200]
              }]}
              onPress={() => handleCheckOut(child)}
              accessibilityRole="button"
              accessibilityLabel={`${t('myChild.checkOut')} ${child.name}`}
            >
              <Ionicons name="log-out-outline" size={20} color={isDark ? colors.dark.danger.default : colors.red[600]} />
              <Text style={[styles.checkOutButtonText, { color: isDark ? colors.dark.danger.default : colors.red[600] }]}>
                {t('myChild.checkOut')}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.actionButton, styles.checkInButton]}
              onPress={() => handleCheckIn(child)}
              accessibilityRole="button"
              accessibilityLabel={`${t('myChild.checkIn')} ${child.name}`}
            >
              <Ionicons name="log-in-outline" size={20} color={colors.white} />
              <Text style={styles.checkInButtonText}>{t('myChild.checkIn')}</Text>
            </TouchableOpacity>
          )}

          {/* Se profil knapp */}
          <TouchableOpacity
            style={[styles.actionButton, styles.profileButton, {
              backgroundColor: isDark ? colors.dark.surface.default : colors.white,
              borderColor: isDark ? colors.dark.primary.default : colors.primary[200]
            }]}
            onPress={() => navigation.navigate('ChildProfile', { id: child.id })}
            accessibilityRole="button"
            accessibilityLabel={`${t('myChild.profile')} ${child.name}`}
          >
            <Ionicons name="person-outline" size={20} color={isDark ? colors.dark.primary.default : colors.primary[600]} />
            <Text style={[styles.profileButtonText, { color: isDark ? colors.dark.primary.default : colors.primary[600] }]}>
              {t('myChild.profile')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Kontaktinfo for andre foresatte */}
      {child.parents && child.parents.length > 1 && (
        <View style={[styles.otherParentsContainer, { borderTopColor: borderColor }]}>
          <Text style={[styles.otherParentsTitle, { color: subtextColor }]}>{t('myChild.otherGuardians')}</Text>
          {child.parents
            .filter(p => p.email !== user?.email)
            .map((parent, index) => (
              <TouchableOpacity
                key={index}
                style={styles.parentItem}
                onPress={() => handleContact(parent.email)}
                accessibilityRole="button"
                accessibilityLabel={`Contact ${parent.name}`}
              >
                <View style={styles.parentInfo}>
                  <Text style={[styles.parentName, { color: textColor }]}>{parent.name}</Text>
                  <Text style={[styles.parentRelation, { color: subtextColor }]}>{parent.relation}</Text>
                </View>
                <Ionicons name="mail-outline" size={20} color={isDark ? colors.dark.primary.default : colors.primary[500]} />
              </TouchableOpacity>
            ))}
        </View>
      )}
    </Card>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[colors.primary[500]]}
          tintColor={colors.primary[500]}
        />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeText, { color: textColor }]}>
            {t('myChild.hello')}, {user?.name?.split(' ')[0]}!
          </Text>
          <Text style={[styles.dateText, { color: subtextColor }]}>{getFormattedDate()}</Text>
        </View>
        
        <LinearGradient
          colors={[colors.primary[500], colors.primary[600]]}
          style={styles.headerIcon}
        >
          <Ionicons name="heart" size={24} color={colors.white} />
        </LinearGradient>
      </View>

      {/* Tittel */}
      <View style={styles.titleSection}>
        <Text style={[styles.title, { color: textColor }]}>{t('myChild.title')}</Text>
        <Text style={[styles.subtitle, { color: subtextColor }]}>
          {children.length === 1 
            ? t('myChild.overviewSingle')
            : t('myChild.overviewMultiple', { count: children.length })}
        </Text>
      </View>

      {/* Barn-liste */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: subtextColor }]}>{t('loading')}</Text>
        </View>
      ) : children.length === 0 ? (
        <Card style={styles.emptyCard}>
          <Ionicons name="information-circle-outline" size={48} color={subtextColor} />
          <Text style={[styles.emptyTitle, { color: textColor }]}>{t('myChild.noChildren')}</Text>
          <Text style={[styles.emptyText, { color: subtextColor }]}>
            {t('myChild.noChildrenDesc')}
          </Text>
        </Card>
      ) : (
        children.map(renderChildCard)
      )}

      {/* Informasjonsboks */}
      <Card style={[styles.infoCard, { 
        backgroundColor: isDark ? colors.dark.primary.subtle : colors.primary[50],
        borderColor: isDark ? colors.dark.primary.muted : colors.primary[100]
      }]}>
        <View style={styles.infoHeader}>
          <Ionicons name="information-circle" size={24} color={isDark ? colors.dark.primary.default : colors.primary[500]} />
          <Text style={[styles.infoTitle, { color: isDark ? colors.dark.primary.default : colors.primary[700] }]}>
            {t('myChild.tips')}
          </Text>
        </View>
        <Text style={[styles.infoText, { color: isDark ? colors.dark.text.secondary : colors.primary[700] }]}>
          {t('myChild.tipsText')}
        </Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeSection: {},
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
  },
  dateText: {
    fontSize: 14,
    marginTop: 4,
    textTransform: 'capitalize',
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleSection: {
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  childCard: {
    marginBottom: 16,
    padding: 0,
    overflow: 'hidden',
  },
  childHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 16,
    minHeight: MIN_TOUCH_TARGET,
  },
  childAvatarContainer: {
    position: 'relative',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
  },
  statusIndicatorActive: {
    backgroundColor: colors.success[500],
  },
  statusIndicatorInactive: {
    backgroundColor: colors.neutral[400],
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    fontSize: 18,
    fontWeight: '700',
  },
  childMeta: {
    fontSize: 14,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '500',
  },
  actionsContainer: {
    padding: 16,
    borderTopWidth: 1,
  },
  actionsTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    minHeight: MIN_TOUCH_TARGET,
  },
  checkInButton: {
    backgroundColor: colors.success[500],
  },
  checkInButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  checkOutButton: {
    borderWidth: 2,
  },
  checkOutButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  profileButton: {
    borderWidth: 2,
  },
  profileButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  otherParentsContainer: {
    padding: 16,
    borderTopWidth: 1,
  },
  otherParentsTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  parentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    minHeight: MIN_TOUCH_TARGET,
  },
  parentInfo: {},
  parentName: {
    fontSize: 14,
    fontWeight: '600',
  },
  parentRelation: {
    fontSize: 12,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
  emptyCard: {
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  infoCard: {
    marginTop: 8,
    borderWidth: 1,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default MyChildScreen;
